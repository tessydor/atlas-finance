// Atlas Finance - the fictional five-year scenario
//
// FICTIONAL EDUCATIONAL SCENARIO: every story, company, number and return in this file
// is invented for the game. It is not historical data and not a prediction.
//
// This file only holds content. The game rules and calculations are in script.js.
//
// Each year has:
//   theme   - the story of the year, shown after the player confirms
//   returns - one fixed annual return for each asset, in percent. They are set before the
//             player decides and are the same on every replay, whatever the player chooses.
//   news    - five cards in a fixed order. Three are relevant to this year's returns and two are
//             background stories with no price effect. The relevant ones are mixed in on purpose.
//
// Each news card has:
//   headline, detail - shown to the player now
//   relevant         - true if the story is connected to this year's returns
//   hint             - a question to help the player think (for Week 2, not shown yet)
//   explanation      - what the story meant, shown after the year (for Week 2, not shown yet)

const gameScenario = {
  years: [
    {
      theme: "Economic growth",
      returns: { sp500: 18, bonds: 1, gold: -8, bitcoin: 45 },
      news: [
        {
          headline: "Central bank names a new head of communications",
          detail: "The new director will run press briefings and the bank's public website.",
          relevant: false,
          hint: "Does this change how much companies earn, or what interest rates will be?",
          explanation: "Background story. A new spokesperson does not change the economy, so it had no effect on prices in this scenario."
        },
        {
          headline: "Two large companies raise their profit forecasts",
          detail: "Velorra Semiconductors and Ostrand Freight now expect higher earnings this year, citing strong orders from customers.",
          relevant: true,
          hint: "Company profits are what share prices are built on.",
          explanation: "Higher profit forecasts across large companies pushed the simulated S&P 500 fund up 18%."
        },
        {
          headline: "Crypto exchange reports two million new accounts in three months",
          detail: "Arclight Exchange says sign-ups were the highest in its history as more people tried buying digital currencies.",
          relevant: true,
          hint: "What can happen to a price when many new buyers arrive at once?",
          explanation: "A wave of new buyers drove the simulated Bitcoin price up 45%. Prices that rise this fast can also fall fast."
        },
        {
          headline: "Rail operator unveils redesigned passenger seats",
          detail: "The new seats will be fitted on 300 trains over the next two years.",
          relevant: false,
          hint: "Is this big enough to matter for the whole economy?",
          explanation: "Background story with no effect on prices in this scenario."
        },
        {
          headline: "Inflation holds steady at 2.1%",
          detail: "Consumer prices rose at the same pace as last year, close to the central bank's 2% target.",
          relevant: true,
          hint: "Gold is often bought for protection against rising prices. What does calm inflation suggest?",
          explanation: "With inflation calm and the economy strong, fewer investors wanted the protection of gold, which fell 8%. Government bonds returned a small 1%."
        }
      ]
    },
    {
      theme: "Inflation and rising interest rates",
      returns: { sp500: -12, bonds: -10, gold: 16, bitcoin: -45 },
      news: [
        {
          headline: "Inflation jumps to 6.4%, the highest in 15 years",
          detail: "Food and energy prices led the increase, and rents rose 7% from a year earlier.",
          relevant: true,
          hint: "When prices rise quickly, what might people buy to protect their savings?",
          explanation: "High inflation sent investors looking for protection, and the simulated gold price rose 16%."
        },
        {
          headline: "New passport design enters circulation",
          detail: "The updated passport adds a plastic data page and new artwork.",
          relevant: false,
          hint: "Does this affect company profits, interest rates, or demand for any of the four assets?",
          explanation: "Background story with no effect on prices in this scenario."
        },
        {
          headline: "Central bank raises interest rates for the fourth time this year",
          detail: "The policy rate is now 4.75%, up from 1.5% in January, as officials try to slow inflation.",
          relevant: true,
          hint: "If new bonds pay more interest, what happens to the value of older bonds that pay less?",
          explanation: "Higher rates made existing bonds less valuable, so government bonds returned -10%. Higher borrowing costs also weighed on companies, and the S&P 500 fund fell 12%."
        },
        {
          headline: "Crypto lender freezes customer withdrawals",
          detail: "Pellmark Digital, which lends out customers' digital currencies, says it needs time to review its finances.",
          relevant: true,
          hint: "How might other crypto owners react to this news?",
          explanation: "Fear spread through the crypto market, and the simulated Bitcoin price fell 45%."
        },
        {
          headline: "Record 52,000 runners finish the national marathon",
          detail: "Organizers say the race raised $8 million for local charities.",
          relevant: false,
          hint: "Not every headline is about money. Does this one change any of the four assets?",
          explanation: "Background story with no effect on prices in this scenario."
        }
      ]
    },
    {
      theme: "Economic slowdown",
      returns: { sp500: -15, bonds: 7, gold: 4, bitcoin: -20 },
      news: [
        {
          headline: "Unemployment rises to 5.8% as hiring slows",
          detail: "Employers added the fewest jobs in four years, and job openings fell for the sixth month in a row.",
          relevant: true,
          hint: "When fewer people have jobs, what happens to spending and company sales?",
          explanation: "A weaker job market meant less spending. Investors also sold riskier assets, and the simulated Bitcoin price fell 20%."
        },
        {
          headline: "Halvard Machines and Brenmoor Retail cut their profit forecasts",
          detail: "Both companies say customers are delaying orders and buying less.",
          relevant: true,
          hint: "What happens to share prices when companies expect to earn less?",
          explanation: "Falling profit forecasts pulled the simulated S&P 500 fund down 15%."
        },
        {
          headline: "Water utility finishes a 10-year pipe replacement project",
          detail: "The company replaced 1,200 miles of old pipes across three states.",
          relevant: false,
          hint: "Is this a local project or a change for the whole economy?",
          explanation: "Background story with no effect on prices in this scenario."
        },
        {
          headline: "Central bank signals it may cut interest rates soon",
          detail: "Officials say inflation has cooled to 3.0% and the economy may need support.",
          relevant: true,
          hint: "If interest rates are expected to fall, what happens to bonds that already pay higher interest?",
          explanation: "Expected rate cuts made existing bonds more valuable, and government bonds returned 7%. Gold rose 4% as investors looked for safer places."
        },
        {
          headline: "New science museum opens in the capital",
          detail: "The museum's first exhibit is about the history of flight.",
          relevant: false,
          hint: "Does this change profits, interest rates or demand for any of the four assets?",
          explanation: "Background story with no effect on prices in this scenario."
        }
      ]
    },
    {
      theme: "Recovery",
      returns: { sp500: 24, bonds: 1, gold: -12, bitcoin: 70 },
      news: [
        {
          headline: "Retail sales rise for the fifth month in a row",
          detail: "Shoppers spent 7% more than a year earlier, led by cars and home goods.",
          relevant: true,
          hint: "What does more spending mean for company profits?",
          explanation: "Stronger spending lifted company profits, and the simulated S&P 500 fund rose 24%."
        },
        {
          headline: "Weather service forecasts an average hurricane season",
          detail: "Forecasters expect 14 named storms, close to the long-term average.",
          relevant: false,
          hint: "Is this unusual news, or what people already expected?",
          explanation: "Background story with no effect on prices in this scenario."
        },
        {
          headline: "Inflation falls back to 2.4%",
          detail: "Price rises slowed for the eighth month in a row, close to the central bank's target.",
          relevant: true,
          hint: "If inflation is under control again, do people still need as much protection from rising prices?",
          explanation: "With inflation under control, fewer investors wanted gold for protection, and it fell 12%. Interest rates stayed about the same, so government bonds returned 1%."
        },
        {
          headline: "Streaming series finale sets a viewing record",
          detail: "The last episode of a fantasy drama was watched in 40 million homes in its first week.",
          relevant: false,
          hint: "Popular is not the same as important for the economy. Does this story change any of the four assets?",
          explanation: "Background story with no effect on prices in this scenario."
        },
        {
          headline: "Two large pension funds start buying Bitcoin",
          detail: "The funds say they will put up to 1% of their money into digital currencies.",
          relevant: true,
          hint: "What can happen when very large buyers enter a small market?",
          explanation: "New, very large buyers helped the simulated Bitcoin price jump 70%."
        }
      ]
    },
    {
      theme: "Mixed signals and uncertainty",
      returns: { sp500: 6, bonds: 1, gold: 2, bitcoin: -25 },
      news: [
        {
          headline: "Election campaigns begin, with polls showing a close race",
          detail: "Both main candidates promise tax cuts for families.",
          relevant: false,
          hint: "Big headlines do not always move prices. Does this clearly change profits or interest rates this year?",
          explanation: "A big headline, but in this scenario it had no direct effect on prices."
        },
        {
          headline: "Company profits grow 5%, slower than last year",
          detail: "Results are mixed: technology and health companies beat forecasts, while retailers fall short.",
          relevant: true,
          hint: "Profits are still growing, but more slowly. What might that mean for share prices?",
          explanation: "Profits still grew, so the simulated S&P 500 fund rose 6%, a smaller gain than in strong years."
        },
        {
          headline: "Inflation edges up to 3.1% while job growth cools",
          detail: "Economists disagree about whether the central bank will raise or cut interest rates next.",
          relevant: true,
          hint: "When experts disagree about interest rates, do bonds and gold have a clear direction?",
          explanation: "With mixed signals, interest rates barely moved. Government bonds returned 1% and gold 2%."
        },
        {
          headline: "Lawmakers propose strict new rules for crypto exchanges",
          detail: "The plan would require exchanges such as Arclight to hold more cash in reserve and report trades every day.",
          relevant: true,
          hint: "How might stricter rules affect people who buy and sell digital currencies?",
          explanation: "Worries about the new rules pushed the simulated Bitcoin price down 25%."
        },
        {
          headline: "National airline adds 12 new routes",
          detail: "The routes connect smaller cities and start next spring.",
          relevant: false,
          hint: "Does one airline's new routes change the economy as a whole?",
          explanation: "Background story with no effect on prices in this scenario."
        }
      ]
    }
  ]
};
