export const DISCLAIMER =
  "TradeWise Academy is for educational purposes only and does not provide financial advice. Trading involves risk, including the possible loss of money.";

export const ranks = ["Rookie", "Chart Reader", "Risk Manager", "Paper Trader", "Strategy Builder"];

export const lessons = [
  {
    id: "market",
    title: "What is the stock market?",
    minutes: 6,
    explanation:
      "The stock market is a network where people buy and sell ownership shares in public companies. Prices move because buyers and sellers constantly reassess company news, earnings, interest rates, and overall risk appetite.",
    adhd:
      "Think of the market like a live scoreboard for company ownership. Your goal as a learner is not to memorize every flashing number, but to notice the few signals that matter: price, volume, risk, and your plan.",
    keyTerms: ["Share", "Exchange", "Ticker", "Market hours"],
    scenario:
      "A company reports stronger earnings than expected. More buyers may become interested, but the price can still fall if expectations were already too high.",
    quiz: {
      question: "What does a stock usually represent?",
      options: ["A small ownership share", "A guaranteed income stream", "A government bond"],
      answer: "A small ownership share",
    },
  },
  {
    id: "asset-types",
    title: "Stocks vs ETFs vs options",
    minutes: 7,
    explanation:
      "Stocks represent ownership in one company. ETFs are baskets of securities that can spread exposure across many assets. Options are contracts with rights and deadlines, and they can be complex and risky for beginners.",
    adhd:
      "Use three buckets: one company, many-company basket, contract with a timer. If your brain starts mixing them together, ask: what do I own, how many things does it track, and can it expire?",
    keyTerms: ["Stock", "ETF", "Option contract", "Expiration"],
    scenario:
      "A beginner might paper trade an ETF first to learn order flow without concentrating all practice around one company.",
    quiz: {
      question: "Which instrument is usually a basket of securities?",
      options: ["ETF", "Single stock", "Market order"],
      answer: "ETF",
    },
  },
  {
    id: "day-trading",
    title: "What is day trading?",
    minutes: 8,
    explanation:
      "Day trading means opening and closing a position in the same trading day. It requires fast decisions, strict risk limits, and emotional discipline. It can produce major losses, especially when traders use leverage or ignore a plan.",
    adhd:
      "Day trading compresses time. Less time means less room for improvising. Before any simulated trade, write the entry, exit, stop, and reason in one sentence.",
    keyTerms: ["Intraday", "Position", "Leverage", "Trade plan"],
    scenario:
      "A trader buys a mock stock at 10:00 AM and sells it at 10:22 AM. That is a day trade in the simulator, but it is still practice only.",
    quiz: {
      question: "What defines a day trade?",
      options: ["Opening and closing the same position in one trading day", "Holding for one year", "Buying only ETFs"],
      answer: "Opening and closing the same position in one trading day",
    },
  },
  {
    id: "candlesticks",
    title: "Candlesticks explained",
    minutes: 7,
    explanation:
      "A candlestick summarizes price movement for a time period. It shows the open, high, low, and close. The candle body shows the distance between open and close, while the wicks show the high and low.",
    adhd:
      "Read candles like a four-part weather report: where it started, how high it reached, how low it dipped, and where it ended.",
    keyTerms: ["Open", "High", "Low", "Close", "Wick"],
    scenario:
      "A long upper wick can show that buyers pushed price up, but sellers brought it back down before the candle closed.",
    quiz: {
      question: "What do candle wicks usually show?",
      options: ["High and low prices", "Company revenue", "Account balance"],
      answer: "High and low prices",
    },
  },
  {
    id: "support-resistance",
    title: "Support and resistance",
    minutes: 7,
    explanation:
      "Support is a price area where buying interest has appeared before. Resistance is an area where selling interest has appeared before. They are zones, not magic lines, and they can fail.",
    adhd:
      "Imagine price bouncing around a room. The floor is support, the ceiling is resistance, but both can break, so never treat them as promises.",
    keyTerms: ["Support", "Resistance", "Breakout", "Retest"],
    scenario:
      "A mock stock has bounced near $48 three times. A learner marks $48 as possible support and plans risk before practicing any trade.",
    quiz: {
      question: "Support and resistance are best treated as:",
      options: ["Zones that can fail", "Guaranteed turning points", "Direct buy signals"],
      answer: "Zones that can fail",
    },
  },
  {
    id: "volume-volatility",
    title: "Volume and volatility",
    minutes: 6,
    explanation:
      "Volume measures how many shares or contracts trade. Volatility describes how much price moves. High volume can improve execution, while high volatility can increase both opportunity and risk.",
    adhd:
      "Volume is crowd size. Volatility is how wild the dance floor is. Big crowd plus big movement means you need extra risk control.",
    keyTerms: ["Volume", "Average volume", "Volatility", "Range"],
    scenario:
      "A stock moving 4% in minutes may look exciting, but a beginner should first calculate how quickly a stop loss could be reached.",
    quiz: {
      question: "What does volatility describe?",
      options: ["How much price moves", "How many lessons are complete", "How many shares a company has issued"],
      answer: "How much price moves",
    },
  },
  {
    id: "risk-reward",
    title: "Risk/reward ratio",
    minutes: 8,
    explanation:
      "Risk/reward compares how much you could lose if the trade fails with how much you might gain if the plan works. It is a planning tool, not a prediction.",
    adhd:
      "Before the trade, ask: what am I risking, what is the planned target, and is this worth practicing? Keep the math visible.",
    keyTerms: ["Risk", "Reward", "Target", "Position size"],
    scenario:
      "If a paper trade risks $50 to aim for $100, the planned risk/reward is 1:2. That does not mean the trade will work.",
    quiz: {
      question: "Risk/reward is mainly used to:",
      options: ["Plan possible loss and target", "Guarantee a win", "Avoid learning stop losses"],
      answer: "Plan possible loss and target",
    },
  },
  {
    id: "stop-losses",
    title: "Stop losses",
    minutes: 7,
    explanation:
      "A stop loss is an order or planned exit used to limit downside. Stops can slip in fast markets, but planning exits before entering helps reduce emotional decision-making.",
    adhd:
      "A stop is the line you choose while calm, so your future stressed self has fewer decisions to make.",
    keyTerms: ["Stop order", "Slippage", "Exit plan", "Downside"],
    scenario:
      "A learner enters a paper trade at $40 and plans to exit if price reaches $39.20, risking $0.80 per share in the simulation.",
    quiz: {
      question: "A stop loss is intended to help manage:",
      options: ["Downside risk", "Guaranteed profit", "Dividend payments"],
      answer: "Downside risk",
    },
  },
  {
    id: "paper-trading",
    title: "Paper trading",
    minutes: 5,
    explanation:
      "Paper trading uses simulated money to practice process, order entry, journaling, and risk management. It does not fully recreate real emotions or live execution conditions.",
    adhd:
      "Treat paper trading like a flight simulator. The point is repetition and checklists, not proving you are ready after one good practice run.",
    keyTerms: ["Simulation", "Journal", "Mock balance", "Practice plan"],
    scenario:
      "A beginner practices twenty simulated trades and reviews whether they followed rules, rather than focusing only on fake profit or loss.",
    quiz: {
      question: "Paper trading is useful because it:",
      options: ["Lets you practice without real money", "Removes all trading risk forever", "Predicts future results"],
      answer: "Lets you practice without real money",
    },
  },
  {
    id: "psychology",
    title: "Trading psychology",
    minutes: 8,
    explanation:
      "Trading psychology is the study of how emotions affect decisions. Fear, excitement, boredom, and revenge trading can push people away from their plan.",
    adhd:
      "Name the feeling before you click. If the feeling is louder than the plan, pause and write one sentence about what you are about to do.",
    keyTerms: ["FOMO", "Revenge trading", "Discipline", "Trading journal"],
    scenario:
      "After a losing paper trade, a learner wants to immediately double size. The better educational move is to pause and review the journal.",
    quiz: {
      question: "Revenge trading usually means:",
      options: ["Trying to win back losses impulsively", "Using a planned stop", "Studying market history"],
      answer: "Trying to win back losses impulsively",
    },
  },
  {
    id: "pdt-rule",
    title: "Pattern Day Trader rule",
    minutes: 9,
    explanation:
      "FINRA defines pattern day trading as 4 or more day trades within 5 business days, if those trades are more than 6% of total trades in the margin account during that period. Pattern day traders are generally required to maintain $25,000 in equity in a margin account. This is educational information, not legal or financial advice.",
    adhd:
      "Remember it as 4, 5, 6, 25: 4+ day trades, 5 business days, more than 6% of trades, generally $25,000 equity in a margin account.",
    keyTerms: ["FINRA", "Margin account", "Day trade", "$25,000 equity"],
    scenario:
      "A learner makes four same-day round trips in a margin account over one week. They should understand how the PDT rule may apply before trading with real money.",
    quiz: {
      question: "Under FINRA's PDT rule, the basic day-trade count threshold is:",
      options: ["4 or more within 5 business days", "1 trade per month", "10 trades in one day"],
      answer: "4 or more within 5 business days",
    },
  },
  {
    id: "mistakes",
    title: "Common beginner mistakes",
    minutes: 7,
    explanation:
      "Common mistakes include trading without a plan, risking too much, ignoring stops, chasing moves, overtrading, and confusing educational examples with recommendations.",
    adhd:
      "Use a pre-trade checklist: setup, risk, stop, target, size, emotion. If one box is blank, the trade goes back to practice mode.",
    keyTerms: ["Overtrading", "Chasing", "Plan", "Checklist"],
    scenario:
      "A beginner sees a fast-moving stock online and enters without a risk plan. In TradeWise, that becomes a journal note and a lesson, not a recommendation.",
    quiz: {
      question: "Which habit helps beginners most?",
      options: ["Using a clear plan and risk limit", "Chasing every fast move", "Ignoring losses"],
      answer: "Using a clear plan and risk limit",
    },
  },
];

export const glossary = [
  ["Bid", "The highest price a buyer is currently willing to pay."],
  ["Ask", "The lowest price a seller is currently willing to accept."],
  ["Spread", "The difference between the bid and ask."],
  ["Volume", "The number of shares or contracts traded during a period."],
  ["Volatility", "The degree of price movement over time."],
  ["Liquidity", "How easily something can be bought or sold without large price movement."],
  ["Candlestick", "A chart mark showing open, high, low, and close for a period."],
  ["Stop loss", "A planned exit or order intended to limit downside risk."],
  ["Limit order", "An order to buy or sell at a specified price or better."],
  ["Market order", "An order to buy or sell immediately at available market prices."],
  ["Margin", "Borrowed funds from a broker, which can amplify gains and losses."],
  ["Pattern day trader", "A FINRA designation tied to frequent day trading in margin accounts."],
  ["Risk/reward", "A comparison of planned potential loss against planned potential gain."],
];

export const dailyTips = [
  "Paper trade a setup at least 20 times before judging it.",
  "Decide your stop before you enter, not after emotions join the room.",
  "A missed trade is not a loss. Chasing can become one.",
  "Keep position size small enough that you can still think clearly.",
  "Journal whether you followed your plan, not just whether the trade worked.",
];

export const mockStocks = [
  { symbol: "TWSE", name: "TradeWise Education", price: 42.1, volatility: 0.025 },
  { symbol: "NOVA", name: "Nova Index ETF", price: 118.75, volatility: 0.014 },
  { symbol: "PAPR", name: "PaperTech Labs", price: 23.4, volatility: 0.031 },
  { symbol: "CALM", name: "Calm Capital", price: 67.2, volatility: 0.018 },
];

export const quizLevels = [
  {
    id: "basics",
    title: "Level 1: Market Basics",
    pass: 2,
    questions: [
      {
        question: "What is TradeWise Academy?",
        options: ["An educational simulator", "A broker", "A financial advisor"],
        answer: "An educational simulator",
      },
      {
        question: "What can trading involve?",
        options: ["Possible loss of money", "Guaranteed profits", "No emotional pressure"],
        answer: "Possible loss of money",
      },
      {
        question: "Paper trading uses:",
        options: ["Simulated money", "A live brokerage account", "Direct recommendations"],
        answer: "Simulated money",
      },
    ],
  },
  {
    id: "risk",
    title: "Level 2: Risk Control",
    pass: 2,
    questions: [
      {
        question: "A stop loss is mainly about:",
        options: ["Managing downside", "Guaranteeing gains", "Avoiding a trade plan"],
        answer: "Managing downside",
      },
      {
        question: "Risk/reward compares:",
        options: ["Planned loss and planned target", "Bid and ask only", "Lessons and ranks"],
        answer: "Planned loss and planned target",
      },
      {
        question: "High volatility can mean:",
        options: ["Larger price swings and risk", "No losses are possible", "The market is closed"],
        answer: "Larger price swings and risk",
      },
    ],
  },
  {
    id: "rules",
    title: "Level 3: Rules and Psychology",
    pass: 2,
    questions: [
      {
        question: "FINRA's PDT definition includes:",
        options: ["4+ day trades within 5 business days when more than 6% of total trades", "Any one ETF purchase", "Holding a stock overnight"],
        answer: "4+ day trades within 5 business days when more than 6% of total trades",
      },
      {
        question: "Pattern day traders are generally required to maintain:",
        options: ["$25,000 equity in a margin account", "$500 in a cash account", "No minimum ever"],
        answer: "$25,000 equity in a margin account",
      },
      {
        question: "Revenge trading is:",
        options: ["Impulsively trying to win losses back", "Following a written plan", "Practicing with a journal"],
        answer: "Impulsively trying to win losses back",
      },
    ],
  },
];
