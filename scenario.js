// Atlas Finance - the fictional five-year scenario
//
// FICTIONAL EDUCATIONAL SCENARIO: every story, company, number and return in this file
// is invented for the game. It is not historical data and not a prediction.
//
// This file only holds content. The game rules and calculations are in script.js.
// All returns are AFTER INFLATION ("today's money"), so they show what money can really buy.
//
// Each year has:
//   theme       - the story of the year, shown after the player confirms
//   inflation   - how much prices rose this year, in percent
//   depositRate - the interest the bank deposit paid this year, in percent
//   returns     - one fixed annual return for each asset, in percent, after inflation.
//                 They are the same on every replay, whatever the player chooses.
//                 cash = minus inflation (it earns nothing while prices rise)
//                 deposit = deposit rate minus inflation
//   lesson      - the idea of the year, with one check question (shown in Learn and play)
//   news        - five cards in a fixed order: three relevant to this year's returns and
//                 two background stories with no assigned effect, mixed in on purpose.
//
// Each news card has:
//   headline, detail  - the story
//   expected, actual  - what people expected and what happened (prices react to surprises)
//   surprise          - a short label for the surprise (shown in Learn and play)
//   relevant          - true if the story is connected to this year's returns
//   hint              - a question to help the player think
//   explanation       - why it mattered (or didn't), shown after the year

const gameScenario = {
  years: [
    {
      theme: "Economic growth",
      inflation: 2.1,
      depositRate: 1.5,
      returns: { sp500: 18, bonds: 1, gold: -8, bitcoin: 45, deposit: -0.6, cash: -2.1 },
      lesson: {
        idea: "Prices react to surprises",
        text: "Markets usually react to the gap between what people expected and what happened, not to the news on its own. This year company profits and crypto sign-ups beat expectations, so the S&P 500 fund and Bitcoin rose, while lower-than-expected inflation made gold less wanted.",
        question: "Analysts expected profits to grow 4%, and companies reported 9%. What usually moves share prices most?",
        options: [
          "The surprise: the gap between what was expected and what happened",
          "The headline number on its own, whatever people expected",
          "How many news stories mention the company"
        ],
        answer: 0,
        why: "Prices already include what people expect. The surprise, 9% instead of 4%, is the new information that moves them."
      },
      news: [
        {
          headline: "Central bank names a new head of communications",
          detail: "The new director will run press briefings and the bank's public website.",
          expected: "A six-month search",
          actual: "Hired in two months",
          surprise: "Sooner than expected",
          relevant: false,
          hint: "Does this change how much companies earn, or what interest rates will be?",
          explanation: "The hire came sooner than expected, but a new spokesperson does not change the economy or any of the game's assets."
        },
        {
          headline: "Two large companies raise their profit forecasts",
          detail: "Velorra Semiconductors and Ostrand Freight now expect much higher earnings this year, citing strong orders from customers.",
          expected: "Profits up 4%",
          actual: "Profits up 9%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "Company profits are what share prices are built on. Was this better or worse than expected?",
          explanation: "Profits grew much faster than investors expected, so the simulated S&P 500 fund rose 18%."
        },
        {
          headline: "Crypto exchange reports two million new accounts in three months",
          detail: "Arclight Exchange says sign-ups were the highest in its history as more people tried buying digital currencies.",
          expected: "About 800,000 sign-ups",
          actual: "2 million sign-ups",
          surprise: "More than expected",
          relevant: true,
          hint: "What can happen to a price when far more new buyers arrive than expected?",
          explanation: "More than twice as many new buyers arrived as expected, and the simulated Bitcoin price jumped 45%. Prices that rise this fast can also fall fast."
        },
        {
          headline: "Rail operator unveils redesigned passenger seats",
          detail: "The new seats will be fitted on trains over the next two years.",
          expected: "250 trains",
          actual: "300 trains",
          surprise: "More than expected",
          relevant: false,
          hint: "Is this big enough to matter for the whole economy?",
          explanation: "A small surprise that does not change any of the game's assets."
        },
        {
          headline: "Inflation holds steady at 2.1%",
          detail: "Consumer prices rose at the same pace as last year, close to the central bank's 2% target.",
          expected: "2.6%",
          actual: "2.1%",
          surprise: "Lower than expected",
          relevant: true,
          hint: "Gold is often bought for protection against rising prices. What does lower-than-expected inflation suggest?",
          explanation: "Inflation came in lower than expected, so fewer investors wanted gold for protection, and it lost 8% after inflation. Cash lost 2.1% of its buying power, and the deposit's 1.5% interest stayed just behind inflation."
        }
      ]
    },
    {
      theme: "Inflation and rising interest rates",
      inflation: 6.4,
      depositRate: 3.0,
      returns: { sp500: -12, bonds: -10, gold: 16, bitcoin: -45, deposit: -3.4, cash: -6.4 },
      lesson: {
        idea: "Inflation and real returns",
        text: "Inflation means prices rise, so each dollar buys less. A return after inflation (a real return) is roughly the interest or gain minus inflation. When inflation is high, cash and low-interest savings lose buying power.",
        question: "Inflation was 6.4% and the bank deposit paid 3% interest. What did the deposit return after inflation?",
        options: [
          "+3%",
          "-3.4%",
          "+9.4%"
        ],
        answer: 1,
        why: "After inflation the return is roughly 3% interest minus 6.4% inflation, which is -3.4%. The deposit grew in dollars but bought less."
      },
      news: [
        {
          headline: "Inflation jumps to 6.4%, the highest in 15 years",
          detail: "Food and energy prices led the increase, and rents rose 7% from a year earlier.",
          expected: "5.5%",
          actual: "6.4%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "When prices rise faster than expected, what might people buy to protect their savings? What happens to cash?",
          explanation: "Inflation came in well above what economists expected. Investors bought gold for protection (+16% after inflation), and cash lost 6.4% of its buying power."
        },
        {
          headline: "New passport design enters circulation",
          detail: "The updated passport adds a plastic data page and new artwork.",
          expected: "Ready in March",
          actual: "Ready in June",
          surprise: "Later than expected",
          relevant: false,
          hint: "Does this affect company profits, interest rates, or demand for any of the assets?",
          explanation: "A delay, but not one that changes any of the game's assets."
        },
        {
          headline: "Central bank raises interest rates for the fourth time this year",
          detail: "The policy rate is now 4.75%, up from 1.5% in January, as officials try to slow inflation.",
          expected: "Rates stop at 4.0%",
          actual: "4.75%, with more possible",
          surprise: "Higher than expected",
          relevant: true,
          hint: "If new bonds pay more interest than expected, what happens to older bonds that pay less?",
          explanation: "Rates rose further than investors expected, so existing bonds lost value (-10% after inflation), and higher borrowing costs weighed on companies (S&P 500 fund -12%). The deposit's interest rose too, but its 3% average still trailed 6.4% inflation."
        },
        {
          headline: "Crypto lender freezes customer withdrawals",
          detail: "Pellmark Digital, which lends out customers' digital currencies, says it needs time to review its finances.",
          expected: "Withdrawals as normal",
          actual: "Withdrawals frozen",
          surprise: "Worse than expected",
          relevant: true,
          hint: "A week earlier the lender said everything was fine. How might other crypto owners react to this surprise?",
          explanation: "Nobody expected the freeze, and fear spread through the crypto market. The simulated Bitcoin price fell 45%."
        },
        {
          headline: "Record crowd finishes the national marathon",
          detail: "Organizers say the race raised $8 million for local charities.",
          expected: "45,000 runners",
          actual: "52,000 runners",
          surprise: "More than expected",
          relevant: false,
          hint: "Not every headline is about money. Does this one change any of the assets?",
          explanation: "A record, but it does not change any of the game's assets."
        }
      ]
    },
    {
      theme: "Economic slowdown",
      inflation: 3.0,
      depositRate: 4.5,
      returns: { sp500: -15, bonds: 7, gold: 4, bitcoin: -20, deposit: 1.5, cash: -3.0 },
      lesson: {
        idea: "Interest rates and bond prices",
        text: "Bonds pay a fixed interest. When interest rates are expected to fall, older bonds that pay more become more valuable, so their prices rise. When rates rise faster than expected, the opposite happens.",
        question: "Officials signal interest-rate cuts sooner than expected. What usually happens to bonds you already own?",
        options: [
          "They gain value, because they pay more interest than new bonds will",
          "They lose value, because lower rates are bad news",
          "Nothing, because bonds never change in value"
        ],
        answer: 0,
        why: "If new bonds will pay less, the older bonds that pay more are worth more. That is why government bonds returned +7% after inflation in Year 3."
      },
      news: [
        {
          headline: "Unemployment rises to 5.8% as hiring slows",
          detail: "Employers added the fewest jobs in four years, and job openings fell for the sixth month in a row.",
          expected: "5.2%",
          actual: "5.8%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "When more people than expected lose their jobs, what happens to spending and to risky investments?",
          explanation: "The job market was weaker than expected, so people spent less and investors sold riskier assets. The simulated Bitcoin price fell 20%."
        },
        {
          headline: "Halvard Machines and Brenmoor Retail cut their profit forecasts",
          detail: "Both companies say customers are delaying orders and buying less.",
          expected: "Profits up 3%",
          actual: "Profits down 6%",
          surprise: "Lower than expected",
          relevant: true,
          hint: "What happens to share prices when companies expect to earn less than investors hoped?",
          explanation: "Profits fell instead of growing, which pulled the simulated S&P 500 fund down 15%."
        },
        {
          headline: "Water utility finishes a 10-year pipe replacement project",
          detail: "The company replaced 1,200 miles of old pipes across three states.",
          expected: "Finished next year",
          actual: "Finished a year early",
          surprise: "Sooner than expected",
          relevant: false,
          hint: "Is this a local project or a change for the whole economy?",
          explanation: "Good news for that utility's customers, but it does not change any of the game's assets."
        },
        {
          headline: "Central bank signals it may cut interest rates soon",
          detail: "Officials say inflation has cooled to 3.0% and the economy may need support.",
          expected: "No cuts this year",
          actual: "Cuts signaled",
          surprise: "Earlier than expected",
          relevant: true,
          hint: "If interest rates may fall sooner than expected, what happens to bonds that already pay higher interest?",
          explanation: "Rate cuts came into view sooner than expected, so existing bonds gained value (+7% after inflation), and gold rose 4% as investors looked for safety. The deposit still paid 4.5%, which beat 3.0% inflation."
        },
        {
          headline: "New science museum opens in the capital",
          detail: "The museum's first exhibit is about the history of flight.",
          expected: "300,000 visitors in year one",
          actual: "410,000 tickets booked",
          surprise: "More than expected",
          relevant: false,
          hint: "Does this change profits, interest rates or demand for any of the assets?",
          explanation: "Popular, but it does not change any of the game's assets."
        }
      ]
    },
    {
      theme: "Recovery",
      inflation: 2.4,
      depositRate: 3.5,
      returns: { sp500: 24, bonds: 1, gold: -12, bitcoin: 70, deposit: 1.1, cash: -2.4 },
      lesson: {
        idea: "Drift and rebalancing",
        text: "When one asset rises much more than the others, it becomes a bigger part of your portfolio. That is drift. Rebalancing means moving back to the percentages you chose, which stops one asset from taking over your risk.",
        question: "Bitcoin rose 70% this year. If you keep the drifted mix next year, what happens to your risk?",
        options: [
          "More of your money depends on Bitcoin, so a Bitcoin fall would hurt more",
          "Your risk stays exactly the same as before",
          "Your risk falls, because Bitcoin just did well"
        ],
        answer: 0,
        why: "After a big rise Bitcoin makes up a larger share. Keeping that share means its next move, up or down, has a bigger effect on your portfolio."
      },
      news: [
        {
          headline: "Retail sales rise for the fifth month in a row",
          detail: "Shoppers spent more than a year earlier, led by cars and home goods.",
          expected: "Up 3%",
          actual: "Up 7%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "What does much stronger spending than expected mean for company profits?",
          explanation: "Spending beat expectations by a wide margin, lifting company profits. The simulated S&P 500 fund rose 24%."
        },
        {
          headline: "Weather service forecasts an average hurricane season",
          detail: "Forecasters say the season should be close to the long-term average.",
          expected: "15 named storms",
          actual: "14 named storms",
          surprise: "Close to expected",
          relevant: false,
          hint: "Is this unusual news, or close to what people already expected?",
          explanation: "Close to expectations, and it does not change any of the game's assets."
        },
        {
          headline: "Inflation falls back to 2.4%",
          detail: "Price rises slowed for the eighth month in a row, close to the central bank's target.",
          expected: "2.9%",
          actual: "2.4%",
          surprise: "Lower than expected",
          relevant: true,
          hint: "If inflation falls faster than expected, do people still need as much protection from rising prices?",
          explanation: "Inflation fell faster than expected, so fewer investors wanted gold (-12% after inflation). Interest rates barely moved: bonds returned 1% after inflation, and the deposit's 3.5% beat 2.4% inflation."
        },
        {
          headline: "Streaming series finale sets a viewing record",
          detail: "The last episode of a fantasy drama was watched in record numbers in its first week.",
          expected: "30 million homes",
          actual: "40 million homes",
          surprise: "More than expected",
          relevant: false,
          hint: "Popular is not the same as important for the economy. Does this story change any of the assets?",
          explanation: "A big audience, but it does not change any of the game's assets."
        },
        {
          headline: "Two large pension funds start buying Bitcoin",
          detail: "The funds say they will put part of their money into digital currencies.",
          expected: "No pension funds this year",
          actual: "Two funds, up to 1% each",
          surprise: "Sooner than expected",
          relevant: true,
          hint: "What can happen when very large buyers enter a small market sooner than expected?",
          explanation: "Very large buyers arrived much sooner than expected, and the simulated Bitcoin price jumped 70%."
        }
      ]
    },
    {
      theme: "Mixed signals and uncertainty",
      inflation: 3.1,
      depositRate: 3.0,
      returns: { sp500: 6, bonds: 1, gold: 2, bitcoin: -25, deposit: -0.1, cash: -3.1 },
      lesson: {
        idea: "Diversification when the future is unclear",
        text: "When signals are mixed and experts disagree, nobody knows which asset will do best. Spreading money across assets that react differently means no single surprise can do too much damage.",
        question: "Why might a spread-out portfolio be useful in a year with mixed signals?",
        options: [
          "No single surprise can do too much damage",
          "It guarantees the highest possible return",
          "It avoids every possible loss"
        ],
        answer: 0,
        why: "Diversification does not guarantee the best return or avoid all losses. It limits how much one bad surprise can hurt, like Bitcoin's -25% this year."
      },
      news: [
        {
          headline: "Election campaigns begin, with polls showing a close race",
          detail: "Both main candidates promise tax cuts for families.",
          expected: "One candidate 8 points ahead",
          actual: "Race tied",
          surprise: "Closer than expected",
          relevant: false,
          hint: "Big surprises do not always move prices. Does this clearly change profits or interest rates this year?",
          explanation: "A big surprise in the headlines, but in this scenario it did not move prices."
        },
        {
          headline: "Company profits grow 5%, slower than last year",
          detail: "Results are mixed: technology and health companies beat forecasts, while retailers fall short.",
          expected: "Profits up 5%",
          actual: "Profits up 5%",
          surprise: "As expected",
          relevant: true,
          hint: "When results match expectations exactly, is there much of a surprise for prices to react to?",
          explanation: "Profits grew exactly as expected, so there was little surprise. The simulated S&P 500 fund rose a modest 6%."
        },
        {
          headline: "Inflation edges up to 3.1% while job growth cools",
          detail: "Economists disagree about whether the central bank will raise or cut interest rates next.",
          expected: "3.0%",
          actual: "3.1%",
          surprise: "Close to expected",
          relevant: true,
          hint: "When the numbers land close to expectations and experts disagree, do bonds and gold have a clear direction?",
          explanation: "Inflation came in almost exactly as expected, so bonds (+1%) and gold (+2%) barely moved after inflation. The deposit's 3.0% interest roughly matched 3.1% inflation, and cash lost 3.1%."
        },
        {
          headline: "Lawmakers propose strict new rules for crypto exchanges",
          detail: "The plan would require exchanges such as Arclight to hold more cash in reserve and report trades every day.",
          expected: "Light-touch guidance",
          actual: "Strict reserve rules",
          surprise: "Stricter than expected",
          relevant: true,
          hint: "How might rules that are stricter than expected affect people who trade digital currencies?",
          explanation: "The rules were far stricter than expected, and the simulated Bitcoin price fell 25%."
        },
        {
          headline: "National airline adds new routes",
          detail: "The routes connect smaller cities and start next spring.",
          expected: "6 new routes",
          actual: "12 new routes",
          surprise: "More than expected",
          relevant: false,
          hint: "Does one airline's new routes change the economy as a whole?",
          explanation: "A pleasant surprise for travelers, but it does not change any of the game's assets."
        }
      ]
    }
  ]
};
