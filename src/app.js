import React, { useEffect, useMemo, useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import {
  DISCLAIMER,
  dailyTips,
  glossary,
  lessons,
  mockStocks,
  quizLevels,
  ranks,
} from "./data.js";
import { defaultPortfolio, defaultProgress, loadState, saveState } from "./storage.js";

const h = React.createElement;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function App() {
  const [tab, setTab] = useState("home");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [progress, setProgress] = usePersistentState("progress", defaultProgress);
  const [portfolio, setPortfolio] = usePersistentState("portfolio", defaultPortfolio);
  const [prices, setPrices] = useState(() => mockStocks.map((stock) => ({ ...stock })));

  // Mock price movement for the paper simulator. This never touches real market data.
  useEffect(() => {
    const timer = setInterval(() => {
      setPrices((current) =>
        current.map((stock) => {
          const drift = (Math.random() - 0.48) * stock.volatility;
          const nextPrice = Math.max(1, stock.price * (1 + drift));
          return { ...stock, price: Number(nextPrice.toFixed(2)) };
        })
      );
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const completeLesson = (id) => {
    setProgress((current) => {
      if (current.completedLessons.includes(id)) return current;
      return { ...current, completedLessons: [...current.completedLessons, id] };
    });
  };

  const progressPercent = Math.round((progress.completedLessons.length / lessons.length) * 100);

  const pages = {
    home: h(Home, { progressPercent, progress, setTab, setSelectedLesson }),
    lessons: selectedLesson
      ? h(LessonDetail, {
          lesson: lessons.find((lesson) => lesson.id === selectedLesson),
          onBack: () => setSelectedLesson(null),
          onComplete: completeLesson,
          completed: progress.completedLessons.includes(selectedLesson),
        })
      : h(Lessons, { progress, onOpen: setSelectedLesson }),
    simulator: h(Simulator, { prices, portfolio, setPortfolio }),
    quiz: h(QuizPage, { progress, setProgress }),
    glossary: h(Glossary),
    profile: h(Profile, { progress, portfolio, prices }),
  };

  return h(
    "div",
    { className: "app-shell" },
    h(
      "main",
      { className: "screen" },
      h("div", { className: "status-pill" }, "Simulation-first education. No financial advice."),
      pages[tab]
    ),
    h(TabBar, { tab, setTab, onLeaveLesson: () => setSelectedLesson(null) })
  );
}

function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => loadState(key, fallback));
  useEffect(() => saveState(key, value), [key, value]);
  return [value, setValue];
}

function Home({ progressPercent, progress, setTab, setSelectedLesson }) {
  const nextLesson = lessons.find((lesson) => !progress.completedLessons.includes(lesson.id)) || lessons[0];
  const tip = dailyTips[new Date().getDate() % dailyTips.length];

  return h(
    Page,
    { eyebrow: "TradeWise Academy", title: "Learn the market before you risk the money." },
    h(
      "section",
      { className: "hero-card glass-card" },
      h("div", null, h("p", { className: "muted" }, "Welcome back"), h("h2", null, "Build skill with calm, repeatable practice.")),
      h(ProgressRing, { value: progressPercent })
    ),
    h(
      "section",
      { className: "action-grid" },
      h(
        "button",
        {
          className: "primary-button",
          onClick: () => {
            setSelectedLesson(nextLesson.id);
            setTab("lessons");
          },
        },
        "Continue Learning"
      ),
      h("button", { className: "secondary-button", onClick: () => setTab("simulator") }, "Open Simulator")
    ),
    h(
      "section",
      { className: "card tip-card" },
      h("span", { className: "card-label" }, "Daily trading tip"),
      h("p", null, tip)
    ),
    h(DisclaimerCard, { title: "Risk warning", text: DISCLAIMER }),
    h(
      "section",
      { className: "lesson-strip" },
      lessons.slice(0, 4).map((lesson) =>
        h(
          "button",
          {
            key: lesson.id,
            className: "mini-lesson",
            onClick: () => {
              setSelectedLesson(lesson.id);
              setTab("lessons");
            },
          },
          h("span", null, lesson.minutes + " min"),
          h("strong", null, lesson.title)
        )
      )
    )
  );
}

function Lessons({ progress, onOpen }) {
  return h(
    Page,
    { eyebrow: "Lessons", title: "Beginner concepts, plain language." },
    h(
      "section",
      { className: "lesson-grid" },
      lessons.map((lesson, index) =>
        h(
          "button",
          { className: "lesson-card card", key: lesson.id, onClick: () => onOpen(lesson.id) },
          h("span", { className: "lesson-number" }, String(index + 1).padStart(2, "0")),
          h("div", null, h("h3", null, lesson.title), h("p", null, lesson.explanation.slice(0, 108) + "...")),
          h("span", { className: progress.completedLessons.includes(lesson.id) ? "badge done" : "badge" }, progress.completedLessons.includes(lesson.id) ? "Complete" : lesson.minutes + " min")
        )
      )
    )
  );
}

function LessonDetail({ lesson, onBack, onComplete, completed }) {
  const [selected, setSelected] = useState("");
  const [showAdhd, setShowAdhd] = useState(false);
  const isCorrect = selected && selected === lesson.quiz.answer;

  return h(
    Page,
    { eyebrow: "Lesson", title: lesson.title },
    h("button", { className: "back-button", onClick: onBack }, "Back to lessons"),
    h(
      "article",
      { className: "detail-card card" },
      h("p", { className: "lead" }, lesson.explanation),
      h(
        "button",
        { className: "adhd-button", onClick: () => setShowAdhd((value) => !value) },
        showAdhd ? "Hide ADHD explainer" : "ADHD explainer"
      ),
      showAdhd && h("div", { className: "adhd-panel" }, h("strong", null, "Fast-focus version"), h("p", null, lesson.adhd)),
      h("h3", null, "Key terms"),
      h("div", { className: "chips" }, lesson.keyTerms.map((term) => h("span", { key: term }, term))),
      h("h3", null, "Example scenario"),
      h("p", null, lesson.scenario),
      h("h3", null, "Quick quiz"),
      h("p", null, lesson.quiz.question),
      h(
        "div",
        { className: "option-stack" },
        lesson.quiz.options.map((option) =>
          h(
            "button",
            {
              key: option,
              className: selected === option ? "quiz-option selected" : "quiz-option",
              onClick: () => setSelected(option),
            },
            option
          )
        )
      ),
      selected &&
        h(
          "p",
          { className: isCorrect ? "feedback correct" : "feedback wrong" },
          isCorrect ? "Correct. Nice and steady." : "Not quite. Review the example and try again."
        ),
      h(
        "button",
        { className: "primary-button full", disabled: !isCorrect || completed, onClick: () => onComplete(lesson.id) },
        completed ? "Lesson completed" : "Mark lesson complete"
      )
    )
  );
}

function Simulator({ prices, portfolio, setPortfolio }) {
  const [selectedSymbol, setSelectedSymbol] = useState(prices[0].symbol);
  const [quantity, setQuantity] = useState(1);
  const selected = prices.find((stock) => stock.symbol === selectedSymbol) || prices[0];
  const portfolioValue = getPortfolioValue(portfolio, prices);
  const totalPnl = portfolioValue - 10000;

  const trade = (side) => {
    const qty = Math.max(1, Number(quantity) || 1);
    const cost = Number((selected.price * qty).toFixed(2));
    setPortfolio((current) => {
      const owned = current.holdings[selected.symbol] || 0;
      if (side === "buy" && current.cash < cost) return current;
      if (side === "sell" && owned < qty) return current;
      const holdings = { ...current.holdings, [selected.symbol]: side === "buy" ? owned + qty : owned - qty };
      const historyItem = {
        id: crypto.randomUUID(),
        side,
        symbol: selected.symbol,
        qty,
        price: selected.price,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      return {
        ...current,
        cash: Number((current.cash + (side === "buy" ? -cost : cost)).toFixed(2)),
        holdings,
        realizedPnl: current.realizedPnl,
        history: [historyItem, ...current.history].slice(0, 12),
      };
    });
  };

  return h(
    Page,
    { eyebrow: "Paper Trading Simulator", title: "Practice process with fake market data." },
    h(DisclaimerCard, { title: "Simulation only — no real money", text: DISCLAIMER }),
    h(
      "section",
      { className: "sim-summary" },
      h(MetricCard, { label: "Fake cash", value: money.format(portfolio.cash) }),
      h(MetricCard, { label: "Portfolio value", value: money.format(portfolioValue) }),
      h(MetricCard, { label: "Profit/loss", value: money.format(totalPnl), tone: totalPnl >= 0 ? "positive" : "negative" })
    ),
    h(
      "section",
      { className: "market-list" },
      prices.map((stock) =>
        h(
          "button",
          {
            key: stock.symbol,
            className: selectedSymbol === stock.symbol ? "market-row selected" : "market-row",
            onClick: () => setSelectedSymbol(stock.symbol),
          },
          h("div", null, h("strong", null, stock.symbol), h("span", null, stock.name)),
          h("b", null, money.format(stock.price))
        )
      )
    ),
    h(
      "section",
      { className: "trade-ticket card" },
      h("span", { className: "card-label" }, "Mock order ticket"),
      h("h3", null, selected.symbol + " at " + money.format(selected.price)),
      h(
        "label",
        null,
        "Quantity",
        h("input", {
          type: "number",
          min: "1",
          value: quantity,
          onChange: (event) => setQuantity(event.target.value),
        })
      ),
      h("div", { className: "action-grid" }, h("button", { className: "buy-button", onClick: () => trade("buy") }, "Buy"), h("button", { className: "sell-button", onClick: () => trade("sell") }, "Sell"))
    ),
    h(Holdings, { portfolio, prices }),
    h(TradeHistory, { history: portfolio.history })
  );
}

function QuizPage({ progress, setProgress }) {
  const activeIndex = Math.min(progress.unlockedLevel, quizLevels.length - 1);
  const [levelIndex, setLevelIndex] = useState(activeIndex);
  const [answers, setAnswers] = useState({});
  const level = quizLevels[levelIndex];
  const score = level.questions.reduce((sum, item, index) => sum + (answers[index] === item.answer ? 1 : 0), 0);
  const complete = Object.keys(answers).length === level.questions.length;
  const passed = score >= level.pass;

  const saveScore = () => {
    setProgress((current) => ({
      ...current,
      quizScores: { ...current.quizScores, [level.id]: score },
      unlockedLevel: passed ? Math.min(quizLevels.length - 1, Math.max(current.unlockedLevel, levelIndex + 1)) : current.unlockedLevel,
    }));
  };

  return h(
    Page,
    { eyebrow: "Quiz", title: "Check your understanding." },
    h(
      "section",
      { className: "level-tabs" },
      quizLevels.map((quiz, index) =>
        h(
          "button",
          {
            key: quiz.id,
            disabled: index > progress.unlockedLevel,
            className: index === levelIndex ? "selected" : "",
            onClick: () => {
              setLevelIndex(index);
              setAnswers({});
            },
          },
          index > progress.unlockedLevel ? "Locked" : quiz.title
        )
      )
    ),
    h(
      "section",
      { className: "card quiz-card" },
      h("h2", null, level.title),
      level.questions.map((item, index) =>
        h(
          "div",
          { className: "quiz-block", key: item.question },
          h("p", null, item.question),
          h(
            "div",
            { className: "option-stack" },
            item.options.map((option) =>
              h(
                "button",
                {
                  key: option,
                  className: answers[index] === option ? "quiz-option selected" : "quiz-option",
                  onClick: () => setAnswers((current) => ({ ...current, [index]: option })),
                },
                option
              )
            )
          ),
          answers[index] &&
            h(
              "span",
              { className: answers[index] === item.answer ? "feedback correct" : "feedback wrong" },
              answers[index] === item.answer ? "Correct" : "Incorrect"
            )
        )
      ),
      h("div", { className: "score-line" }, h("strong", null, "Score: " + score + "/" + level.questions.length), h("span", null, "Pass: " + level.pass + "+")),
      h("button", { className: "primary-button full", disabled: !complete, onClick: saveScore }, passed ? "Save and unlock next level" : "Save score")
    )
  );
}

function Glossary() {
  const [query, setQuery] = useState("");
  const terms = glossary.filter(([term, definition]) => (term + definition).toLowerCase().includes(query.toLowerCase()));
  return h(
    Page,
    { eyebrow: "Glossary", title: "Trading words without the fog." },
    h("input", { className: "search", placeholder: "Search terms", value: query, onChange: (event) => setQuery(event.target.value) }),
    h(
      "section",
      { className: "glossary-list" },
      terms.map(([term, definition]) => h("article", { className: "card glossary-card", key: term }, h("h3", null, term), h("p", null, definition)))
    )
  );
}

function Profile({ progress, portfolio, prices }) {
  const percent = Math.round((progress.completedLessons.length / lessons.length) * 100);
  const rankIndex = Math.min(ranks.length - 1, Math.floor(percent / 25) + (Object.keys(progress.quizScores).length > 1 ? 1 : 0));
  const portfolioValue = getPortfolioValue(portfolio, prices);

  return h(
    Page,
    { eyebrow: "Profile", title: "Progress built on practice." },
    h(
      "section",
      { className: "profile-hero card" },
      h("span", { className: "rank-badge" }, ranks[rankIndex]),
      h("h2", null, percent + "% lessons complete"),
      h("p", null, "Ranks reflect educational progress only, not trading ability or expected results.")
    ),
    h(
      "section",
      { className: "sim-summary" },
      h(MetricCard, { label: "Completed lessons", value: progress.completedLessons.length + "/" + lessons.length }),
      h(MetricCard, { label: "Quiz levels passed", value: Object.keys(progress.quizScores).length + "/" + quizLevels.length }),
      h(MetricCard, { label: "Paper value", value: money.format(portfolioValue) })
    ),
    h(
      "section",
      { className: "rank-list card" },
      h("h3", null, "Beginner rank path"),
      ranks.map((rank, index) => h("div", { className: index <= rankIndex ? "rank-row active" : "rank-row", key: rank }, h("span", null, rank), h("b", null, index <= rankIndex ? "Unlocked" : "Practice")))
    )
  );
}

function Holdings({ portfolio, prices }) {
  const rows = Object.entries(portfolio.holdings).filter(([, qty]) => qty > 0);
  return h(
    "section",
    { className: "card holdings-card" },
    h("h3", null, "Holdings"),
    rows.length === 0
      ? h("p", { className: "muted" }, "No simulated positions yet.")
      : rows.map(([symbol, qty]) => {
          const price = prices.find((stock) => stock.symbol === symbol)?.price || 0;
          return h("div", { className: "holding-row", key: symbol }, h("span", null, symbol + " x " + qty), h("b", null, money.format(price * qty)));
        })
  );
}

function TradeHistory({ history }) {
  return h(
    "section",
    { className: "card history-card" },
    h("h3", null, "Trade history"),
    history.length === 0
      ? h("p", { className: "muted" }, "Mock buys and sells will appear here.")
      : history.map((item) =>
          h(
            "div",
            { className: "history-row", key: item.id },
            h("span", null, item.time),
            h("strong", { className: item.side === "buy" ? "positive" : "negative" }, item.side.toUpperCase()),
            h("span", null, item.qty + " " + item.symbol),
            h("b", null, money.format(item.price))
          )
        )
  );
}

function TabBar({ tab, setTab, onLeaveLesson }) {
  const tabs = [
    ["home", "Home"],
    ["lessons", "Lessons"],
    ["simulator", "Sim"],
    ["quiz", "Quiz"],
    ["glossary", "Terms"],
    ["profile", "Profile"],
  ];
  return h(
    "nav",
    { className: "tab-bar", "aria-label": "Primary navigation" },
    tabs.map(([id, label]) =>
      h(
        "button",
        {
          key: id,
          className: tab === id ? "active" : "",
          onClick: () => {
            if (id !== "lessons") onLeaveLesson();
            setTab(id);
          },
        },
        h("span", null, navIcon(id)),
        h("b", null, label)
      )
    )
  );
}

function navIcon(id) {
  return { home: "⌂", lessons: "▤", simulator: "↕", quiz: "✓", glossary: "Aa", profile: "◌" }[id];
}

function Page({ eyebrow, title, children }) {
  return h("div", { className: "page" }, h("header", { className: "page-header" }, h("p", null, eyebrow), h("h1", null, title)), children);
}

function DisclaimerCard({ title, text }) {
  return h("section", { className: "card disclaimer" }, h("span", { className: "card-label" }, title), h("p", null, text));
}

function ProgressRing({ value }) {
  return h("div", { className: "progress-ring", style: { "--progress": value + "%" } }, h("strong", null, value + "%"), h("span", null, "Progress"));
}

function MetricCard({ label, value, tone = "" }) {
  return h("article", { className: "metric-card card " + tone }, h("span", null, label), h("strong", null, value));
}

function getPortfolioValue(portfolio, prices) {
  const holdingsValue = Object.entries(portfolio.holdings).reduce((sum, [symbol, qty]) => {
    const price = prices.find((stock) => stock.symbol === symbol)?.price || 0;
    return sum + price * qty;
  }, 0);
  return Number((portfolio.cash + holdingsValue).toFixed(2));
}

createRoot(document.getElementById("root")).render(h(App));
