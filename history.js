// Atlas Finance - the real market years 1998 to 2002 (the rise and fall of the dot-com bubble)
//
// This file only holds content: the six investments, five dated market bulletins, what happened
// during each year, and each year's actual returns. The game rules are in script.js.
//
// RULES FOR THIS FILE
// - Every number and event has a source in the `sources` list below. SOURCES.md says how each
//   number was checked.
// - A bulletin only contains what was known on its date. What happened later in the year goes in
//   `after` (one line per story) and `events`, which the player sees only after locking in.
// - Returns are what actually happened in dollars that year ("nominal"), not adjusted for inflation.
//   Inflation is shown separately, so players can see what cash really lost.

const sources = {
  damodaran: {
    label: "Aswath Damodaran (NYU Stern), Historical Returns on Stocks, Bonds, Bills and Gold, 1928-2024 (updated January 2026)",
    url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html"
  },
  nasdaq100: {
    label: "Nasdaq-100 year-end closing levels and yearly changes (Wikipedia, Nasdaq-100 article, annual returns table)",
    url: "https://en.wikipedia.org/wiki/Nasdaq-100"
  },
  fedRates: {
    label: "Federal Reserve, Open Market Operations archive: federal funds target rate changes 1990-2008",
    url: "https://www.federalreserve.gov/monetarypolicy/openmarket_archive.htm"
  },
  fedDec2000: {
    label: "Federal Reserve, FOMC statement of December 19, 2000",
    url: "https://www.federalreserve.gov/boarddocs/press/general/2000/20001219/default.htm"
  },
  cpi: {
    label: "U.S. Bureau of Labor Statistics, Consumer Price Index for All Urban Consumers (series CUUR0000SA0)",
    url: "https://data.bls.gov/timeseries/CUUR0000SA0"
  },
  treasury: {
    label: "U.S. Department of the Treasury, Daily Treasury Par Yield Curve Rates (10-year yield on the last trading day of each year)",
    url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value=1998"
  },
  asiaCrisis: { label: "1997 Asian financial crisis (Wikipedia)", url: "https://en.wikipedia.org/wiki/1997_Asian_financial_crisis" },
  crash1997: { label: "October 27, 1997, mini-crash (Wikipedia)", url: "https://en.wikipedia.org/wiki/October_27,_1997,_mini-crash" },
  amazon: { label: "Amazon (company), history (Wikipedia)", url: "https://en.wikipedia.org/wiki/Amazon_(company)" },
  russia: { label: "1998 Russian financial crisis (Wikipedia)", url: "https://en.wikipedia.org/wiki/1998_Russian_financial_crisis" },
  ltcm: { label: "Long-Term Capital Management (Wikipedia)", url: "https://en.wikipedia.org/wiki/Long-Term_Capital_Management" },
  euro: { label: "Euro, history (Wikipedia)", url: "https://en.wikipedia.org/wiki/Euro" },
  goldAgreement: { label: "Washington Agreement on Gold (Wikipedia)", url: "https://en.wikipedia.org/wiki/Washington_Agreement_on_Gold" },
  y2k: { label: "Year 2000 problem (Wikipedia)", url: "https://en.wikipedia.org/wiki/Year_2000_problem" },
  qqq: { label: "Invesco QQQ, history of the fund (Wikipedia)", url: "https://en.wikipedia.org/wiki/Invesco_QQQ" },
  dotcom: { label: "Dot-com bubble (Wikipedia)", url: "https://en.wikipedia.org/wiki/Dot-com_bubble" },
  pets: { label: "Pets.com (Wikipedia)", url: "https://en.wikipedia.org/wiki/Pets.com" },
  election: { label: "Bush v. Gore (Wikipedia)", url: "https://en.wikipedia.org/wiki/Bush_v._Gore" },
  recession2001: { label: "Early 2000s recession (Wikipedia)", url: "https://en.wikipedia.org/wiki/Early_2000s_recession" },
  sept11: { label: "Economic effects of the September 11 attacks (Wikipedia)", url: "https://en.wikipedia.org/wiki/Economic_effects_of_the_September_11_attacks" },
  enron: { label: "Enron scandal (Wikipedia)", url: "https://en.wikipedia.org/wiki/Enron_scandal" },
  worldcom: { label: "WorldCom scandal (Wikipedia)", url: "https://en.wikipedia.org/wiki/WorldCom_scandal" },
  sox: { label: "Sarbanes-Oxley Act (Wikipedia)", url: "https://en.wikipedia.org/wiki/Sarbanes%E2%80%93Oxley_Act" }
};

// The six investments. `tracks` says exactly what each one follows, and `source` where its
// yearly numbers come from. `more` is the deeper explanation shown on tap. It only mentions
// things that were already true before January 1998, so it never gives away what comes next.
const marketAssets = [
  {
    id: "sp500", name: "S&P 500 fund", icon: "skyline", color: "#2a6fc4", exampleStart: 40,
    oneLiner: "A slice of 500 of the biggest US companies, from banks to soda makers.",
    tracks: "the S&P 500 index, with dividends reinvested",
    more: "You own a tiny piece of 500 large US companies. You gain when their share prices rise, and from dividends, the part of profits companies pay out. Risk: medium to high. It lost 25.9% in 1974.",
    source: "damodaran"
  },
  {
    id: "tech", name: "Tech stocks", icon: "computer", color: "#d0522d", exampleStart: 10,
    oneLiner: "The 100 biggest companies on the Nasdaq, mostly tech and internet firms.",
    tracks: "the Nasdaq-100 index (price change; its small dividends are not included)",
    more: "Companies like Microsoft, Intel and Cisco. Their prices depend on how fast people expect them to grow, so they swing much more than the S&P 500. Risk: high. It rose 42.5% in 1995 and fell 10.4% in 1990.",
    source: "nasdaq100"
  },
  {
    id: "bonds", name: "Government bonds", icon: "capitol", color: "#1a9e8f", exampleStart: 30,
    oneLiner: "Lend to the US government for 10 years and collect steady interest.",
    tracks: "a 10-year US Treasury bond: interest plus price change",
    more: "The government pays fixed interest every year. If interest rates in the economy fall, older bonds that pay more become worth more, and if rates rise, they are worth less. Risk: low to medium. It lost 8.0% in 1994.",
    source: "damodaran"
  },
  {
    id: "gold", name: "Gold", icon: "goldbars", color: "#d9a404", exampleStart: 20,
    oneLiner: "A metal many people buy as a store of value when they are worried.",
    tracks: "the price of one ounce of gold in US dollars at year end (LBMA)",
    more: "Gold pays no interest. Its price rises when people fear inflation, crises or a weak dollar, and sinks when they feel safe. Risk: medium to high. It rose 66.1% in 1974 and fell 21.4% in 1997.",
    source: "damodaran"
  },
  {
    id: "savings", name: "Savings (T-bills)", icon: "piggy", color: "#a51d61", exampleStart: 0,
    oneLiner: "Very safe short-term lending to the government that earns today's interest rate.",
    tracks: "3-month US Treasury bills, at the average rate during the year",
    more: "Like a high-interest savings account. The government borrows for three months at a time and pays interest close to the Federal Reserve's rate. You almost never lose dollars, but the rate can fall.",
    source: "damodaran"
  },
  {
    id: "cash", name: "Cash", icon: "bill", color: "#5025d0", exampleStart: 0,
    oneLiner: "Money kept as it is. It never changes in dollars and earns nothing.",
    tracks: "0% every year (inflation is shown separately)",
    more: "Cash keeps exactly the same number of dollars. It never loses dollars, but it earns nothing, so rising prices slowly shrink what it can buy.",
    source: null
  }
];

// One entry per round. `known` describes the market on the bulletin date (the end of the
// previous year). `returns` and `inflation` describe the year that follows and are only shown
// after the player locks in.
const marketYears = [
  // ---------------- Round 1: 1998 ----------------
  {
    year: 1998,
    bulletinDate: "Friday, January 2, 1998",
    endDate: "Thursday, December 31, 1998",
    known: {
      lastYear: 1997,
      lastReturns: { sp500: 33.10, tech: 20.63, bonds: 9.94, gold: -21.41, savings: 5.20, cash: 0 },
      sp500Level: 970.43, sp500Change: 31.01,
      nasdaq100Level: 990.80, nasdaq100Change: 20.63,
      goldPrice: 290.20, goldChange: -21.41,
      bondYield: 5.75,
      fedRate: 5.50,
      inflation: 1.8, inflationMonth: "Nov 1997"
    },
    stories: [
      {
        id: "y98-stocks", asset: "sp500", when: "1997",
        headline: "Stocks finish 1997 up 33%",
        detail: "Counting dividends, the S&P 500 returned 33.1% in 1997. It is the third year in a row above 20%.",
        hint: "The S&P 500 fund spreads your money across 500 big companies. After three great years, how much do you want riding on a fourth, and how would a sudden drop feel?",
        after: "Stocks rose again: the S&P 500 fund returned 28.3% in 1998. It was not smooth, though. In late summer Russia defaulted on its debt and a big hedge fund needed a rescue, which shook markets before they recovered.",
        sources: ["damodaran", "russia", "ltcm"]
      },
      {
        id: "y98-asia", asset: "bonds", when: "July to October 1997",
        headline: "Asian currency crisis; the Dow drops 554 points in a day",
        detail: "A currency crisis that began in Thailand in July 1997 spread to South Korea and Indonesia, and the IMF started a $40 billion rescue program. On October 27 the Dow fell 554 points (7.2%).",
        hint: "When investors get scared, many move money into US government bonds, which pay steady interest. If the crisis spreads, which of your choices might hold up best?",
        after: "The crisis did spread. Russia devalued its currency and defaulted on August 17, 1998, and investors rushed to safety. Government bonds returned 14.9% in 1998.",
        sources: ["asiaCrisis", "crash1997", "russia", "damodaran"]
      },
      {
        id: "y98-internet", asset: "tech", when: "May 1997",
        headline: "Internet shares draw crowds as Amazon.com goes public",
        detail: "The online bookstore Amazon.com sold its first shares to the public in May 1997. The tech-heavy Nasdaq-100 rose 20.6% last year.",
        hint: "Tech stocks give you more exposure to internet companies. What happens to your portfolio if those companies disappoint?",
        after: "Internet excitement grew fast. The Nasdaq-100 rose 85.3% in 1998, nearly doubling.",
        sources: ["amazon", "nasdaq100"]
      },
      {
        id: "y98-gold", asset: "gold", when: "1997",
        headline: "Gold slumps 21% to $290 an ounce",
        detail: "Gold ended 1997 at $290.20 an ounce, down from $369.25 a year earlier. Prices in shops are rising slowly: 1.8% over the past year.",
        hint: "People often buy gold when they fear inflation or a crisis. Inflation is low right now. What would have to change for gold to become popular again?",
        after: "Gold barely moved in 1998. It ended the year at $287.80, down 0.8%.",
        sources: ["damodaran", "cpi"]
      }
    ],
    returns: { sp500: 28.34, tech: 85.31, bonds: 14.92, gold: -0.83, savings: 4.91, cash: 0 },
    inflation: 1.61,
    yearEnd: { sp500Level: 1229.23, sp500Change: 26.67, nasdaq100Level: 1836.01, nasdaq100Change: 85.31, goldPrice: 287.80, goldChange: -0.83, bondYield: 4.65, fedRate: 4.75 },
    events: [
      { date: "Aug 17", text: "Russia devalues the ruble and defaults on its debt.", source: "russia" },
      { date: "Sep 23", text: "14 banks agree to a $3.65 billion rescue of the hedge fund Long-Term Capital Management, under the Federal Reserve's supervision.", source: "ltcm" },
      { date: "Sep 29 to Nov 17", text: "The Fed cuts its interest rate three times, from 5.50% to 4.75%.", source: "fedRates" },
      { date: "Dec 31", text: "The Nasdaq-100 closes at 1,836.01, up 85.3% for the year.", source: "nasdaq100" }
    ],
    lesson: {
      idea: "Nobody knows the surprises in advance",
      text: "In January 1998 investors only knew the past. The year's big surprises, a tech boom and Russia's default, came later. That is why many investors spread their money: holding several kinds of investments means you do not have to guess the surprises.",
      question: "On January 2, 1998, which of these could an investor know for sure?",
      options: [
        "That stocks had done well in 1997",
        "That tech stocks would nearly double in 1998",
        "That Russia would default in August 1998"
      ],
      answer: 0,
      why: "Only the past was known. The tech boom and Russia's default happened later in 1998."
    }
  },

  // ---------------- Round 2: 1999 ----------------
  {
    year: 1999,
    bulletinDate: "Monday, January 4, 1999",
    endDate: "Friday, December 31, 1999",
    known: {
      lastYear: 1998,
      lastReturns: { sp500: 28.34, tech: 85.31, bonds: 14.92, gold: -0.83, savings: 4.91, cash: 0 },
      sp500Level: 1229.23, sp500Change: 26.67,
      nasdaq100Level: 1836.01, nasdaq100Change: 85.31,
      goldPrice: 287.80, goldChange: -0.83,
      bondYield: 4.65,
      fedRate: 4.75,
      inflation: 1.5, inflationMonth: "Nov 1998"
    },
    stories: [
      {
        id: "y99-tech", asset: "tech", when: "1998",
        headline: "Tech stocks nearly double in 1998",
        detail: "The Nasdaq-100 rose 85.3% last year and closed at 1,836.01. Internet companies are the stars.",
        hint: "After a big jump, tech prices depend on buyers staying excited. How much of your money do you want riding on that excitement, and could you live with a fall?",
        after: "The excitement grew even bigger: the Nasdaq-100 rose 102.0% in 1999. A fund that follows it, QQQ, started trading on March 10, 1999.",
        sources: ["nasdaq100", "qqq"]
      },
      {
        id: "y99-rescue", asset: "bonds", when: "August to November 1998",
        headline: "Russia defaults, a hedge fund is rescued, the Fed cuts rates",
        detail: "Russia defaulted in August, the hedge fund LTCM needed a $3.65 billion rescue in September, and the Fed cut its rate three times, to 4.75%. Government bonds returned 14.9% in 1998.",
        hint: "Falling interest rates made existing bonds more valuable last year. Bond prices move the opposite way to interest rates. Which way do you think rates will go next, and how much would you bet on it?",
        after: "The scare passed and the economy boomed. The Fed raised rates three times from June 1999, and government bonds lost 8.3%.",
        sources: ["russia", "ltcm", "fedRates", "damodaran"]
      },
      {
        id: "y99-stocks", asset: "sp500", when: "1998",
        headline: "Stocks shake off the scare and end 1998 up 28%",
        detail: "Despite the Russia shock, the S&P 500 returned 28.3% in 1998 counting dividends. That makes four years in a row above 20%.",
        hint: "The S&P 500 fund holds the big tech companies too, plus banks, shops and factories. Is owning 500 companies a calmer way to join the boom?",
        after: "Stocks kept rising: the S&P 500 fund returned 20.9% in 1999.",
        sources: ["damodaran"]
      },
      {
        id: "y99-euro", asset: "gold", when: "January 1, 1999",
        headline: "Europe launches the euro",
        detail: "Eleven European countries switched to a shared currency, the euro, for banking and financial markets on January 1, 1999.",
        hint: "Some investors keep gold as money that no government controls. With a brand-new currency starting, could gold get more attention, or less?",
        after: "In September 1999, 15 European central banks agreed to limit their gold sales (the Washington Agreement on Gold). Gold ended 1999 at $290.25, up just 0.9%.",
        sources: ["euro", "goldAgreement", "damodaran"]
      }
    ],
    returns: { sp500: 20.89, tech: 101.95, bonds: -8.25, gold: 0.85, savings: 4.78, cash: 0 },
    inflation: 2.68,
    yearEnd: { sp500Level: 1469.25, sp500Change: 19.53, nasdaq100Level: 3707.83, nasdaq100Change: 101.95, goldPrice: 290.25, goldChange: 0.85, bondYield: 6.45, fedRate: 5.50 },
    events: [
      { date: "Mar 10", text: "QQQ, a fund that follows the Nasdaq-100, starts trading.", source: "qqq" },
      { date: "Jun 30 to Nov 16", text: "The Fed raises its interest rate three times, from 4.75% to 5.50%.", source: "fedRates" },
      { date: "Sep 26", text: "15 European central banks agree to limit gold sales.", source: "goldAgreement" },
      { date: "Dec 31", text: "The Nasdaq-100 closes at 3,707.83, up 102.0% for the year.", source: "nasdaq100" }
    ],
    lesson: {
      idea: "Prices and profits",
      text: "A share's price is what people will pay today for a company's future profits. In 1999 tech prices doubled again, far faster than most of those companies' profits grew. When prices run ahead of profits, they depend on buyers staying excited.",
      question: "In 1999 the Nasdaq-100 doubled. What does a rise like that depend on most?",
      options: [
        "Buyers expecting even more growth",
        "A rule that guarantees tech profits",
        "Prices always rising after a good year"
      ],
      answer: 0,
      why: "Nothing guarantees profits, and prices do not have to keep rising. A price that runs far ahead of profits holds up only while buyers keep expecting more growth."
    }
  },

  // ---------------- Round 3: 2000 ----------------
  {
    year: 2000,
    bulletinDate: "Monday, January 3, 2000",
    endDate: "Friday, December 29, 2000",
    known: {
      lastYear: 1999,
      lastReturns: { sp500: 20.89, tech: 101.95, bonds: -8.25, gold: 0.85, savings: 4.78, cash: 0 },
      sp500Level: 1469.25, sp500Change: 19.53,
      nasdaq100Level: 3707.83, nasdaq100Change: 101.95,
      goldPrice: 290.25, goldChange: 0.85,
      bondYield: 6.45,
      fedRate: 5.50,
      inflation: 2.6, inflationMonth: "Nov 1999"
    },
    stories: [
      {
        id: "y00-tech", asset: "tech", when: "1999",
        headline: "Tech doubles again: the Nasdaq-100 is up 102% in 1999",
        detail: "The Nasdaq-100 closed 1999 at 3,707.83, more than three and a half times its level two years ago.",
        hint: "Tech stocks give you the most exposure to the internet boom, and many of these companies earn little or no profit yet. What happens to your portfolio if investors decide prices ran too far?",
        after: "The Nasdaq peaked on March 10, 2000, then fell hard as many dot-com companies ran out of money. The Nasdaq-100 lost 36.8% in 2000.",
        sources: ["nasdaq100", "dotcom"]
      },
      {
        id: "y00-stocks", asset: "sp500", when: "1995 to 1999",
        headline: "Five years in a row of 20%-plus for stocks",
        detail: "Counting dividends, the S&P 500 returned 20.9% in 1999. It is the fifth year in a row above 20%.",
        hint: "Five great years in a row is rare. If you expect the run to continue, stocks are the place to be. If not, how much would you keep somewhere else?",
        after: "The run ended. The S&P 500 fund lost 9.0% in 2000, its first losing year since 1990.",
        sources: ["damodaran"]
      },
      {
        id: "y00-rates", asset: "bonds", when: "1999",
        headline: "The Fed raises rates to 5.5%, and bond prices fall",
        detail: "The Fed raised its rate three times in 1999, to 5.50%. Government bonds lost 8.3% for the year, but a new 10-year bond now pays about 6.5% interest.",
        hint: "Bonds now pay more interest than a year ago. If the Fed keeps raising rates, bond prices could fall again. If stocks stumble and investors look for safety, they could rise. How much protection do you want?",
        after: "Investors did run to safety: government bonds returned 16.7% in 2000, even though the Fed raised its rate again, to 6.50% in May.",
        sources: ["fedRates", "damodaran"]
      },
      {
        id: "y00-y2k", asset: "savings", when: "January 1, 2000",
        headline: "The Y2K computer bug passes quietly",
        detail: "Computers around the world rolled over to the year 2000 with few major errors, after years of warnings that they might fail.",
        hint: "With the scare over, where should your safe money sit? Savings in T-bills earn about the Fed's 5.5% rate, while cash earns nothing.",
        after: "Safe money did well: T-bills paid 6.0% in 2000, more than the S&P 500 fund (-9.0%) and tech stocks (-36.8%).",
        sources: ["y2k", "fedRates", "damodaran"]
      }
    ],
    returns: { sp500: -9.03, tech: -36.84, bonds: 16.66, gold: -5.44, savings: 6.00, cash: 0 },
    inflation: 3.39,
    yearEnd: { sp500Level: 1320.28, sp500Change: -10.14, nasdaq100Level: 2341.70, nasdaq100Change: -36.84, goldPrice: 274.45, goldChange: -5.44, bondYield: 5.12, fedRate: 6.50 },
    events: [
      { date: "Mar 10", text: "The Nasdaq Composite index peaks at 5,048.62.", source: "dotcom" },
      { date: "May 16", text: "The Fed raises its interest rate to 6.50%.", source: "fedRates" },
      { date: "Nov", text: "The online pet-supply shop Pets.com shuts down.", source: "pets" },
      { date: "Dec 19", text: "The Fed says the main risk now is a weakening economy.", source: "fedDec2000" }
    ],
    lesson: {
      idea: "Why bonds can help in a crash",
      text: "Tech prices had risen far faster than profits. When buyers stopped expecting endless growth, prices fell and companies with little profit, like Pets.com, closed. Government bonds rose because scared investors bought them and because long-term interest rates fell during the year, from 6.45% to 5.12%.",
      question: "In 2000 tech stocks fell 36.8% while government bonds returned 16.7%. Why can bonds help in a year like this?",
      options: [
        "Scared investors buy safe bonds, and falling rates raise bond prices",
        "Bonds always beat stocks",
        "The government sets bond prices by law"
      ],
      answer: 0,
      why: "Bonds do not always win, and their prices are not fixed. In a scare, demand for safe bonds rises, and when interest rates fall, older bonds that pay more become worth more."
    }
  },

  // ---------------- Round 4: 2001 ----------------
  {
    year: 2001,
    bulletinDate: "Tuesday, January 2, 2001",
    endDate: "Monday, December 31, 2001",
    known: {
      lastYear: 2000,
      lastReturns: { sp500: -9.03, tech: -36.84, bonds: 16.66, gold: -5.44, savings: 6.00, cash: 0 },
      sp500Level: 1320.28, sp500Change: -10.14,
      nasdaq100Level: 2341.70, nasdaq100Change: -36.84,
      goldPrice: 274.45, goldChange: -5.44,
      bondYield: 5.12,
      fedRate: 6.50,
      inflation: 3.4, inflationMonth: "Nov 2000"
    },
    stories: [
      {
        id: "y01-tech", asset: "tech", when: "2000",
        headline: "Tech crash: the Nasdaq-100 loses 37%",
        detail: "The Nasdaq-100 fell 36.8% in 2000 after peaking in March. The online pet-supply shop Pets.com shut down in November.",
        hint: "Tech stocks are much cheaper than a year ago. That could be a bargain, or the start of a longer slide. How much would you risk on a rebound?",
        after: "The slide continued. The Nasdaq-100 lost another 32.7% in 2001.",
        sources: ["nasdaq100", "pets"]
      },
      {
        id: "y01-stocks", asset: "sp500", when: "2000",
        headline: "Stocks have their first losing year since 1990",
        detail: "Counting dividends, the S&P 500 fund lost 9.0% in 2000, after nine years without a loss.",
        hint: "After a first losing year, some investors sell and some buy more. The S&P 500 fund still holds 500 companies, not only tech. Is that enough comfort for you?",
        after: "Stocks fell again: the S&P 500 fund lost 11.9% in 2001. The economy slipped into a recession in March, and after the September 11 attacks the New York Stock Exchange stayed closed until the following Monday.",
        sources: ["damodaran", "recession2001", "sept11"]
      },
      {
        id: "y01-fed", asset: "bonds", when: "December 19, 2000",
        headline: "The Fed warns the economy may be weakening",
        detail: "The Fed kept its rate at 6.50% but said the risks now point mainly toward economic weakness, citing shortfalls in sales and earnings.",
        hint: "When the Fed worries about weakness, it may cut rates. Lower rates make existing bonds worth more, but savings start paying less. Which of your choices would that change?",
        after: "The Fed cut its rate 11 times in 2001, from 6.50% to 1.75%. Government bonds returned 5.6%, and T-bills paid 3.5% on average.",
        sources: ["fedDec2000", "fedRates", "damodaran"]
      },
      {
        id: "y01-election", asset: "sp500", when: "December 12, 2000",
        headline: "The Supreme Court settles a disputed election",
        detail: "After weeks of Florida recounts, the Supreme Court's decision in Bush v. Gore ended the 2000 presidential election dispute.",
        hint: "A close election is huge news. Does it change what companies will earn this year? Think about whether a headline should move your money.",
        after: "The election was settled before the year began. In 2001 stock prices were driven more by the recession, falling profits and the September 11 attacks.",
        sources: ["election", "recession2001", "sept11"]
      }
    ],
    returns: { sp500: -11.85, tech: -32.65, bonds: 5.57, gold: 0.75, savings: 3.48, cash: 0 },
    inflation: 1.55,
    yearEnd: { sp500Level: 1148.08, sp500Change: -13.04, nasdaq100Level: 1577.05, nasdaq100Change: -32.65, goldPrice: 276.50, goldChange: 0.75, bondYield: 5.07, fedRate: 1.75 },
    events: [
      { date: "Jan 3", text: "The Fed starts cutting its interest rate, the first of 11 cuts this year.", source: "fedRates" },
      { date: "Mar", text: "The US economy enters a recession. Economists later dated it from March to November 2001.", source: "recession2001" },
      { date: "Sep 11", text: "Terrorist attacks. The New York Stock Exchange stays closed until the following Monday.", source: "sept11" },
      { date: "Dec 2", text: "The energy company Enron files for bankruptcy.", source: "enron" }
    ],
    lesson: {
      idea: "Interest rates and safe money",
      text: "When the Fed cuts rates, new T-bills and savings pay less. Bonds that already pay a higher rate become worth more. In 2001 the Fed cut 11 times, so savings earned less each month while bonds held up.",
      question: "The Fed cut its rate from 6.50% to 1.75% during 2001. What happened to the interest on new T-bills?",
      options: [
        "It fell",
        "It rose",
        "It stayed the same"
      ],
      answer: 0,
      why: "T-bill interest follows the Fed's rate closely, so when the Fed cut, new T-bills paid less. They averaged 3.5% in 2001, down from 6.0% in 2000."
    }
  },

  // ---------------- Round 5: 2002 ----------------
  {
    year: 2002,
    bulletinDate: "Wednesday, January 2, 2002",
    endDate: "Tuesday, December 31, 2002",
    known: {
      lastYear: 2001,
      lastReturns: { sp500: -11.85, tech: -32.65, bonds: 5.57, gold: 0.75, savings: 3.48, cash: 0 },
      sp500Level: 1148.08, sp500Change: -13.04,
      nasdaq100Level: 1577.05, nasdaq100Change: -32.65,
      goldPrice: 276.50, goldChange: 0.75,
      bondYield: 5.07,
      fedRate: 1.75,
      inflation: 1.9, inflationMonth: "Nov 2001"
    },
    stories: [
      {
        id: "y02-enron", asset: "sp500", when: "December 2, 2001",
        headline: "Enron, a giant energy company, goes bankrupt",
        detail: "Enron filed for bankruptcy after questions about its accounting. Investors are asking which other companies' numbers can be trusted.",
        hint: "If investors start doubting company accounts, share prices can fall even for healthy firms. How much of your money do you want in the S&P 500 fund while trust is shaky?",
        after: "More scandals followed. WorldCom filed for bankruptcy on July 21, 2002, and on July 30 the Sarbanes-Oxley Act tightened accounting rules. The S&P 500 fund lost 22.0% in 2002.",
        sources: ["enron", "worldcom", "sox", "damodaran"]
      },
      {
        id: "y02-fed", asset: "savings", when: "2001",
        headline: "Eleven rate cuts: the Fed's rate is down to 1.75%",
        detail: "The Fed cut its rate from 6.50% to 1.75% during 2001. Safe savings now pay far less than a year ago, while prices are rising 1.9% a year.",
        hint: "Savings are safe, but now pay about as much as prices are rising. Is safety worth earning almost nothing after inflation, or would bonds or gold suit you better?",
        after: "T-bills paid just 1.6% in 2002 while prices rose 2.4%, so savers lost a little buying power. Government bonds, which lock in a rate for years, returned 15.1%.",
        sources: ["fedRates", "cpi", "damodaran"]
      },
      {
        id: "y02-sept11", asset: "gold", when: "September 2001",
        headline: "After September 11, markets close for days",
        detail: "After the attacks, the New York Stock Exchange stayed closed until the following Monday. Gold ended 2001 at $276.50, up only 0.8% for the year.",
        hint: "In frightening times some investors buy gold as protection, yet gold has gone nowhere for four years. Is it protection worth having, or money that just sits still?",
        after: "Gold finally moved: it rose 25.6% in 2002, to $347.20 an ounce, while stocks kept falling.",
        sources: ["sept11", "damodaran"]
      },
      {
        id: "y02-tech", asset: "tech", when: "2000 to 2001",
        headline: "Tech is down 57% in two years",
        detail: "The Nasdaq-100 fell another 32.7% in 2001 and closed at 1,577.05, 57% below where it ended 1999.",
        hint: "Tech is far cheaper than at its peak. Buying now could pay off big if it recovers, or keep losing if it does not. How much would you risk?",
        after: "It kept losing: the Nasdaq-100 fell 37.6% in 2002 and closed at 984.36, about where it stood at the end of 1997.",
        sources: ["nasdaq100"]
      }
    ],
    returns: { sp500: -21.97, tech: -37.58, bonds: 15.12, gold: 25.57, savings: 1.64, cash: 0 },
    inflation: 2.38,
    yearEnd: { sp500Level: 879.82, sp500Change: -23.37, nasdaq100Level: 984.36, nasdaq100Change: -37.58, goldPrice: 347.20, goldChange: 25.57, bondYield: 3.83, fedRate: 1.25 },
    events: [
      { date: "Jul 21", text: "WorldCom files for bankruptcy.", source: "worldcom" },
      { date: "Jul 30", text: "The Sarbanes-Oxley Act tightens company accounting rules.", source: "sox" },
      { date: "Nov 6", text: "The Fed cuts its interest rate to 1.25%.", source: "fedRates" },
      { date: "Dec 31", text: "The S&P 500 closes at 879.82, its third losing year in a row.", source: "damodaran" }
    ],
    lesson: {
      idea: "Safe assets in a long fall",
      text: "A bear market is a long fall in share prices. From 2000 to 2002 the S&P 500 fund fell three years in a row, while government bonds gained every year and gold jumped in 2002. Owning investments that react differently softens a long fall.",
      question: "From 2000 to 2002, which investment gained every year?",
      options: [
        "Government bonds",
        "Tech stocks",
        "The S&P 500 fund"
      ],
      answer: 0,
      why: "Government bonds returned 16.7%, 5.6% and 15.1%, while tech stocks and the S&P 500 fund lost money each year."
    }
  }
];
