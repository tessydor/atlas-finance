// Atlas Finance - the three fictional five-year scenarios
//
// FICTIONAL EDUCATIONAL SCENARIO: every story, company, number and return in this file
// is invented for the game. It is not historical data and not a prediction.
//
// This file only holds content. The game rules and calculations are in script.js.
// Each game picks one of the three scenarios at random (see the end of this file).
// The three were balance-tested so that ordinary strategies end within a few percent of each other.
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

const growthScenario = {
  name: "Growth, inflation and recovery",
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

// ---------- Scenario: Tech boom and bust ----------

const techScenario = {
  name: "Tech boom and bust",
  years: [
    {
      theme: "A tech boom",
      inflation: 2,
      depositRate: 1.2,
      returns: { sp500: 26, bonds: -4, gold: -5, bitcoin: 60, deposit: -0.8, cash: -2 },
      lesson: {
        idea: "Booms lift risky assets most",
        text: "When the economy and company profits surprise on the upside, investors move money into riskier assets that can grow fastest, such as shares and Bitcoin. Safer assets like bonds and gold are less wanted, so they can lose value even in a good year.",
        question: "Company profits and Bitcoin demand both beat expectations by a wide margin. Which assets usually gain most in a year like this?",
        options: [
          "Riskier assets, such as shares and Bitcoin",
          "Safe assets, such as bonds and gold",
          "Cash, because prices are stable"
        ],
        answer: 0.0,
        why: "In a boom, investors want growth, so riskier assets rise most. This year the S&P 500 fund rose 26% and Bitcoin 60%, while bonds and gold fell."
      },
      news: [
        {
          headline: "Chip maker triples its sales forecast",
          detail: "Nexovia Systems says demand for its AI chips is far above plan, and other tech companies report strong orders too.",
          expected: "Sales up 6%",
          actual: "Sales up 18%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "Share prices are built on expected profits. Was this better or worse than people expected?",
          explanation: "Sales grew three times faster than expected, and other tech companies followed. The simulated S&P 500 fund rose 26% after inflation."
        },
        {
          headline: "City opens its largest public library",
          detail: "The new building has 2 million books and a rooftop garden.",
          expected: "Opening in autumn",
          actual: "Opened in spring",
          surprise: "Sooner than expected",
          relevant: false,
          hint: "Does a library change company profits, interest rates or demand for any asset?",
          explanation: "A nice surprise for readers, but it does not change any of the game's assets."
        },
        {
          headline: "Payment app adds Bitcoin buying for 40 million users",
          detail: "Corvane Pay customers can now buy Bitcoin with one tap inside the app.",
          expected: "Launch next year",
          actual: "Launched this spring",
          surprise: "Sooner than expected",
          relevant: true,
          hint: "What can happen to a price when millions of new buyers can suddenly reach it?",
          explanation: "Millions of new buyers arrived a year earlier than expected, and the simulated Bitcoin price jumped 60%. Prices that rise this fast can also fall fast."
        },
        {
          headline: "Bond yields climb as investors move into shares",
          detail: "Investors sold government bonds and gold to buy fast-growing tech companies.",
          expected: "10-year yield 2.0%",
          actual: "10-year yield 2.6%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "When people sell bonds, their price falls and their yield rises. What happens to safe assets when everyone wants growth?",
          explanation: "Safe assets were out of favor: bonds lost 4% and gold 5% after inflation. Inflation stayed low at 2.0%, so cash lost only 2% of its buying power."
        },
        {
          headline: "Film festival sells out in a record 20 minutes",
          detail: "Organizers say all 30,000 tickets went on the first morning.",
          expected: "Sold out in a week",
          actual: "Sold out in 20 minutes",
          surprise: "Faster than expected",
          relevant: false,
          hint: "Popular, but is it big enough to move the whole economy?",
          explanation: "A record for the festival, but it does not change any of the game's assets."
        }
      ]
    },
    {
      theme: "The bubble bursts",
      inflation: 4,
      depositRate: 2,
      returns: { sp500: -30, bonds: 6, gold: 5, bitcoin: -50, deposit: -2, cash: -4 },
      lesson: {
        idea: "Bubbles and putting too much in one place",
        text: "When prices rise much faster than profits, a bubble can form. When the surprises turn bad, the assets that rose most often fall most. Spreading money across assets that react differently limits how much one crash can hurt.",
        question: "A portfolio was 70% in the S&P 500 fund and Bitcoin when the bubble burst. What would have reduced the loss most?",
        options: [
          "Spreading the money across assets that react differently",
          "Buying more of what rose most last year",
          "Checking prices more often"
        ],
        answer: 0.0,
        why: "Bonds (+6%) and gold (+5%) rose while shares and Bitcoin crashed. A spread-out portfolio lost much less than one built on last year's winners."
      },
      news: [
        {
          headline: "Nexovia misses its sales target, and tech shares tumble",
          detail: "The chip maker says customers cancelled orders. Other tech companies warn of weaker sales.",
          expected: "Sales up 15%",
          actual: "Sales down 5%",
          surprise: "Worse than expected",
          relevant: true,
          hint: "Last year's prices assumed fast growth would continue. What happens when it suddenly stops?",
          explanation: "Investors had paid for fast growth that did not arrive. The simulated S&P 500 fund fell 30% after inflation."
        },
        {
          headline: "Phone maker unveils a new logo",
          detail: "The company's familiar blue circle becomes a green square.",
          expected: "Logo unchanged",
          actual: "New logo",
          surprise: "Unexpected",
          relevant: false,
          hint: "Does a logo change what the company or the economy earns?",
          explanation: "A surprise for fans, but it does not change any of the game's assets."
        },
        {
          headline: "Crypto exchange hacked, 90,000 Bitcoin stolen",
          detail: "Haldor Exchange halts trading and says customer funds are missing.",
          expected: "Business as usual",
          actual: "Exchange halted after hack",
          surprise: "Worse than expected",
          relevant: true,
          hint: "How might other Bitcoin owners react when a big exchange suddenly fails?",
          explanation: "Fear spread through the crypto market after the hack. The simulated Bitcoin price fell 50%."
        },
        {
          headline: "Investors rush to government bonds and gold",
          detail: "Demand at the government's bond sale was the highest in ten years, and gold dealers report long queues.",
          expected: "Bids for 2x the bonds on sale",
          actual: "Bids for 4x the bonds on sale",
          surprise: "Higher than expected",
          relevant: true,
          hint: "When investors are scared, where do they often move their money?",
          explanation: "Investors ran to safety: bonds rose 6% and gold 5% after inflation. Inflation rose to 4.0%, so cash lost 4% of its buying power and the deposit lost 2%."
        },
        {
          headline: "Stadium gets a new name after sponsorship deal",
          detail: "The national stadium will carry a bank's name for the next ten years.",
          expected: "Old name kept",
          actual: "Renamed",
          surprise: "Unexpected",
          relevant: false,
          hint: "Does a new name on a stadium change the economy?",
          explanation: "A change for football fans, but not for any of the game's assets."
        }
      ]
    },
    {
      theme: "Rate cuts and repair",
      inflation: 1.8,
      depositRate: 0.8,
      returns: { sp500: 12, bonds: 4, gold: -2, bitcoin: 5, deposit: -1, cash: -1.8 },
      lesson: {
        idea: "When interest rates fall, bond prices rise",
        text: "Existing bonds pay a fixed interest rate. When new bonds start paying less because rates were cut, the older bonds with higher interest become more valuable, so their prices rise. Lower rates also help companies borrow and grow.",
        question: "The central bank cut rates by more than expected. What usually happens to bonds people already own?",
        options: [
          "Their prices rise, because their higher interest is now worth more",
          "Their prices fall, because rates went down",
          "Nothing changes for existing bonds"
        ],
        answer: 0.0,
        why: "New bonds now pay less, so older bonds that pay more are worth more. Bonds rose 4% after inflation this year."
      },
      news: [
        {
          headline: "Central bank cuts rates to 1%",
          detail: "Officials say they want to help the economy recover after the crash.",
          expected: "Cut of 0.25%",
          actual: "Cut of 0.75%",
          surprise: "Bigger than expected",
          relevant: true,
          hint: "If new bonds will pay less interest, what happens to older bonds that pay more?",
          explanation: "The bigger-than-expected cut made existing bonds more valuable (+4% after inflation) and cheaper borrowing helped companies."
        },
        {
          headline: "Company profits stop falling",
          detail: "Most large companies report profits only slightly below last year, after warnings of a deep drop.",
          expected: "Profits down 10%",
          actual: "Profits down 2%",
          surprise: "Better than expected",
          relevant: true,
          hint: "Was this better or worse than investors feared?",
          explanation: "Profits were much better than feared, so the simulated S&P 500 fund recovered 12% after inflation."
        },
        {
          headline: "Crypto conference moves to a bigger hall",
          detail: "Organizers expect more visitors and moved the event to the city's largest venue.",
          expected: "3,000 visitors",
          actual: "5,000 visitors",
          surprise: "More than expected",
          relevant: false,
          hint: "Does a bigger conference hall change the price of Bitcoin?",
          explanation: "Bitcoin rose a little (+5%), but not because of the venue. This story had no assigned effect."
        },
        {
          headline: "Inflation falls to 1.8%",
          detail: "Prices rose more slowly than last year as energy costs eased.",
          expected: "2.5%",
          actual: "1.8%",
          surprise: "Lower than expected",
          relevant: true,
          hint: "If prices rise more slowly than feared, do people need gold for protection?",
          explanation: "With inflation lower than expected, gold was less wanted (-2% after inflation). Cash lost 1.8% of its buying power, and the deposit's 0.8% interest stayed behind inflation."
        },
        {
          headline: "New national park opens in the mountains",
          detail: "The park covers 2,000 square kilometers of forest and lakes.",
          expected: "1,500 km²",
          actual: "2,000 km²",
          surprise: "Bigger than expected",
          relevant: false,
          hint: "Is this about money at all?",
          explanation: "Good news for hikers, but it does not change any of the game's assets."
        }
      ]
    },
    {
      theme: "The second boom",
      inflation: 2.2,
      depositRate: 1.5,
      returns: { sp500: 22, bonds: 0.0, gold: -4, bitcoin: 30, deposit: -0.7, cash: -2.2 },
      lesson: {
        idea: "Selling after a crash can miss the recovery",
        text: "After a crash it can feel safest to sell everything. But markets often recover before the news feels good, and the biggest gains can come soon after the worst losses.",
        question: "An investor sold all their shares at the end of the crash year and kept cash. What did they miss?",
        options: [
          "The recovery: the S&P 500 fund rose 12% and then 22%",
          "Nothing: cash was the best choice both years",
          "Only a small gain of about 1%"
        ],
        answer: 0.0,
        why: "The S&P 500 fund rose 12% in Year 3 and 22% in Year 4. Cash lost buying power both years."
      },
      news: [
        {
          headline: "Online shops report record holiday sales",
          detail: "Sales at the largest online retailers grew far faster than analysts forecast.",
          expected: "Sales up 8%",
          actual: "Sales up 20%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "Strong sales mean strong profits. Was this a surprise?",
          explanation: "Sales beat forecasts by a wide margin, and the simulated S&P 500 fund rose 22% after inflation."
        },
        {
          headline: "Car maker recalls 300 cup holders",
          detail: "A supplier used the wrong plastic in one batch of cup holders.",
          expected: "No recall",
          actual: "300 parts recalled",
          surprise: "Unexpected",
          relevant: false,
          hint: "Is 300 cup holders big enough to matter for the economy?",
          explanation: "A small fix that does not change any of the game's assets."
        },
        {
          headline: "Two large pension funds announce Bitcoin holdings",
          detail: "Both funds say they now keep 2% of their money in Bitcoin.",
          expected: "No pension funds buying",
          actual: "2% of two large funds",
          surprise: "More than expected",
          relevant: true,
          hint: "What happens to a price when very large new buyers appear?",
          explanation: "Large, steady buyers arrived when nobody expected them, and the simulated Bitcoin price rose 30%."
        },
        {
          headline: "Famous chef opens a restaurant on the river",
          detail: "Tables are booked for the next six months.",
          expected: "Booked for one month",
          actual: "Booked for six months",
          surprise: "More than expected",
          relevant: false,
          hint: "Popular, but does it change any of the assets?",
          explanation: "Busy for the chef, but no effect on the game's assets."
        },
        {
          headline: "Inflation report: 2.2%, lower than feared",
          detail: "Prices rose at about the same pace as last year.",
          expected: "2.8%",
          actual: "2.2%",
          surprise: "Lower than expected",
          relevant: true,
          hint: "If inflation is calm, do investors need gold or bonds for safety?",
          explanation: "Calm inflation and a booming economy left little demand for safety: gold fell 4% and bonds were flat after inflation. Cash lost 2.2% of its buying power."
        }
      ]
    },
    {
      theme: "A late-cycle wobble",
      inflation: 5,
      depositRate: 3,
      returns: { sp500: -4, bonds: -5, gold: 6, bitcoin: -15, deposit: -2, cash: -5 },
      lesson: {
        idea: "Gold and inflation surprises",
        text: "Gold pays no interest, but many investors buy it when inflation rises faster than expected, to protect what their money can buy. When inflation surprises upward, cash and bonds usually lose buying power.",
        question: "Inflation came in at 5% instead of the 3% expected. Which asset do many investors buy for protection?",
        options: [
          "Gold",
          "Long-term bonds",
          "Cash"
        ],
        answer: 0.0,
        why: "Gold rose 6% after inflation, while bonds fell 5% and cash lost 5% of its buying power."
      },
      news: [
        {
          headline: "Inflation jumps to 5.0%",
          detail: "Rents and food prices rose quickly in the second half of the year.",
          expected: "3.0%",
          actual: "5.0%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "When prices rise faster than expected, what happens to cash? What might people buy instead?",
          explanation: "Inflation surprised upward. Gold rose 6% after inflation, cash lost 5% of its buying power, and the deposit's 3% interest stayed 2% behind."
        },
        {
          headline: "Phone company launches three new colors",
          detail: "The new colors are called sand, moss and storm.",
          expected: "Two new colors",
          actual: "Three new colors",
          surprise: "More than expected",
          relevant: false,
          hint: "Does a color change the economy?",
          explanation: "A choice for shoppers, not a change for any of the game's assets."
        },
        {
          headline: "Central bank raises rates sooner than planned",
          detail: "Officials raised rates by 1% to slow rising prices.",
          expected: "No change this year",
          actual: "Up 1%",
          surprise: "Earlier than expected",
          relevant: true,
          hint: "If new bonds pay more, what happens to old ones? And to companies that borrow?",
          explanation: "The surprise rate rise lowered bond prices (-5% after inflation) and made borrowing more expensive, so the S&P 500 fund slipped 4%."
        },
        {
          headline: "Crypto exchange fined and stops new sign-ups",
          detail: "A regulator fined Arcfield Exchange for weak checks on customers.",
          expected: "Small warning",
          actual: "Large fine, sign-ups paused",
          surprise: "Worse than expected",
          relevant: true,
          hint: "What happens to demand when one of the main ways to buy is suddenly closed?",
          explanation: "Fewer new buyers could get in, and the simulated Bitcoin price fell 15%."
        },
        {
          headline: "Airport adds direct flights to the coast",
          detail: "Three airlines will fly the new route twice a day.",
          expected: "One airline",
          actual: "Three airlines",
          surprise: "More than expected",
          relevant: false,
          hint: "Is this big enough to matter for the whole economy?",
          explanation: "Good for travelers, but no effect on the game's assets."
        }
      ]
    }
  ]
};

// ---------- Scenario: Energy shock ----------

const energyScenario = {
  name: "Energy shock",
  years: [
    {
      theme: "A steady start",
      inflation: 2.3,
      depositRate: 2,
      returns: { sp500: 12, bonds: 0.0, gold: -3, bitcoin: -10, deposit: -0.3, cash: -2.3 },
      lesson: {
        idea: "Cash loses buying power",
        text: "Cash earns nothing, so whenever prices rise, each dollar buys a little less. Even in a calm year with low inflation, money kept as cash quietly loses value in real terms.",
        question: "Inflation was 2.3% and cash earns no interest. What did cash return after inflation?",
        options: [
          "-2.3%",
          "0%",
          "+2.3%"
        ],
        answer: 0.0,
        why: "Cash still had the same number of dollars, but prices rose 2.3%, so it bought 2.3% less."
      },
      news: [
        {
          headline: "Factories report their busiest quarter in five years",
          detail: "Orders for machines, cars and building materials rose across the country.",
          expected: "Activity index 52",
          actual: "Activity index 57",
          surprise: "Higher than expected",
          relevant: true,
          hint: "Busy factories usually mean higher profits. Was this a surprise?",
          explanation: "Business was stronger than expected, and the simulated S&P 500 fund rose 12% after inflation."
        },
        {
          headline: "Zoo welcomes twin red pandas",
          detail: "The city zoo says visitor numbers doubled the following weekend.",
          expected: "One cub",
          actual: "Twins",
          surprise: "More than expected",
          relevant: false,
          hint: "Cute, but does it change any of the assets?",
          explanation: "Lovely news, but no effect on the game's assets."
        },
        {
          headline: "Regulator rejects the first Bitcoin fund",
          detail: "Officials say the fund's plan to protect investors was not strong enough.",
          expected: "Fund approved",
          actual: "Fund rejected",
          surprise: "Worse than expected",
          relevant: true,
          hint: "Many investors were waiting to buy through this fund. What happens when it is rejected?",
          explanation: "The expected new buyers did not arrive, and the simulated Bitcoin price fell 10%."
        },
        {
          headline: "National football team hires a new coach",
          detail: "The coach has won three league titles abroad.",
          expected: "Coach from home",
          actual: "Coach from abroad",
          surprise: "Unexpected",
          relevant: false,
          hint: "Does a football coach change the economy?",
          explanation: "Big news for fans, but not for any of the game's assets."
        },
        {
          headline: "Inflation in line with forecasts at 2.3%",
          detail: "Prices rose at a steady pace, close to the central bank's target.",
          expected: "2.3%",
          actual: "2.3%",
          surprise: "As expected",
          relevant: true,
          hint: "If inflation is exactly as expected, do investors rush to gold or sell bonds?",
          explanation: "No surprise meant little movement: bonds were flat and gold slipped 3% after inflation. Cash lost 2.3% of its buying power, and the deposit's 2.0% interest stayed just behind."
        }
      ]
    },
    {
      theme: "Oil supply shock",
      inflation: 7.5,
      depositRate: 3.5,
      returns: { sp500: -22, bonds: -8, gold: 14, bitcoin: -30, deposit: -4, cash: -7.5 },
      lesson: {
        idea: "Supply shocks and inflation",
        text: "When something essential like oil suddenly costs much more, almost everything costs more to make and deliver. Company profits get squeezed, inflation jumps, and cash, bonds and shares can all lose value at the same time.",
        question: "Why did the S&P 500 fund fall when the oil price nearly doubled?",
        options: [
          "Higher energy costs squeezed company profits",
          "Oil companies are the whole stock market",
          "Shares always fall when oil makes the news"
        ],
        answer: 0.0,
        why: "Most companies use energy to make and move their products, so higher oil prices cut their profits. The fund fell 22% after inflation."
      },
      news: [
        {
          headline: "Storm shuts major oil pipeline; oil price nearly doubles",
          detail: "Repairs will take months, and supply is short across the region.",
          expected: "$80 a barrel",
          actual: "$150 a barrel",
          surprise: "Higher than expected",
          relevant: true,
          hint: "Almost every company uses energy. What happens to their costs and profits?",
          explanation: "Energy costs jumped for nearly every company, and the simulated S&P 500 fund fell 22% after inflation."
        },
        {
          headline: "City museum reopens after renovation",
          detail: "The museum's new glass roof took three years to build.",
          expected: "Two-year renovation",
          actual: "Three-year renovation",
          surprise: "Later than expected",
          relevant: false,
          hint: "Does this change company profits, interest rates or any asset?",
          explanation: "A delay for visitors, but no effect on the game's assets."
        },
        {
          headline: "Inflation hits 7.5%",
          detail: "Fuel, heating and food prices led the rise.",
          expected: "4.5%",
          actual: "7.5%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "When inflation surprises upward, what happens to cash and bonds? What do people buy for protection?",
          explanation: "Inflation surprised far above forecasts. Gold rose 14% after inflation, bonds fell 8%, cash lost 7.5% of its buying power, and the deposit lost 4%."
        },
        {
          headline: "Crypto miners switch off machines as electricity prices soar",
          detail: "Several large mining companies say running costs are now higher than their earnings.",
          expected: "Mining as usual",
          actual: "Large miners shut down",
          surprise: "Worse than expected",
          relevant: true,
          hint: "If the companies that keep the network running are in trouble, how might Bitcoin owners react?",
          explanation: "Worry about the miners and the wider sell-off of risky assets pushed the simulated Bitcoin price down 30%."
        },
        {
          headline: "Tennis champion announces retirement",
          detail: "She won eleven major titles over fifteen years.",
          expected: "Retiring next year",
          actual: "Retiring now",
          surprise: "Sooner than expected",
          relevant: false,
          hint: "Not every headline is about money. Does this one change any of the assets?",
          explanation: "Sad news for tennis fans, but no effect on the game's assets."
        }
      ]
    },
    {
      theme: "High rates, cooling prices",
      inflation: 4,
      depositRate: 5.5,
      returns: { sp500: 4, bonds: 3, gold: -8, bitcoin: 20, deposit: 1.5, cash: -4 },
      lesson: {
        idea: "When saving beats inflation",
        text: "A bank deposit only grows your real buying power when its interest rate is higher than inflation. After the oil shock, banks paid more on savings while inflation was falling, so the deposit finally beat inflation.",
        question: "The deposit paid 5.5% interest while inflation was 4.0%. What was its return after inflation?",
        options: [
          "+1.5%",
          "+5.5%",
          "-4.0%"
        ],
        answer: 0.0,
        why: "After inflation the return is roughly 5.5% minus 4.0%, which is +1.5%. For the first time in this story, saving in the bank grew what the money could buy."
      },
      news: [
        {
          headline: "Inflation falls faster than expected, to 4.0%",
          detail: "Fuel prices eased after the pipeline was repaired.",
          expected: "5.5%",
          actual: "4.0%",
          surprise: "Lower than expected",
          relevant: true,
          hint: "If inflation falls faster than feared, what happens to gold and to bonds?",
          explanation: "Less fear of inflation meant less demand for gold (-8% after inflation), and bonds recovered a little (+3%)."
        },
        {
          headline: "Ferry company adds evening trips",
          detail: "Boats will now run until midnight on weekends.",
          expected: "Until 10 p.m.",
          actual: "Until midnight",
          surprise: "Later than expected",
          relevant: false,
          hint: "Does this change the economy?",
          explanation: "Handy for night owls, but no effect on the game's assets."
        },
        {
          headline: "Banks raise savings rates to 5.5%",
          detail: "High interest rates mean banks now pay much more on deposits.",
          expected: "4.5%",
          actual: "5.5%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "If the deposit pays more than prices rise, what happens to its real return?",
          explanation: "The deposit paid 5.5% while inflation was 4.0%, so it grew 1.5% after inflation. Cash, which pays nothing, still lost 4%."
        },
        {
          headline: "Regulator approves Bitcoin fund on second try",
          detail: "Large investors can now buy Bitcoin through a regular fund.",
          expected: "Rejected again",
          actual: "Approved",
          surprise: "Better than expected",
          relevant: true,
          hint: "Remember why the price fell in Year 1. What changes now?",
          explanation: "The buyers who were turned away in Year 1 could now get in, and the simulated Bitcoin price rose 20%."
        },
        {
          headline: "Chess tournament breaks viewing record",
          detail: "Two million people watched the final game online.",
          expected: "500,000 viewers",
          actual: "2 million viewers",
          surprise: "More than expected",
          relevant: false,
          hint: "Is this about company profits or interest rates?",
          explanation: "A big audience for chess, but no effect on the game's assets."
        }
      ]
    },
    {
      theme: "The recovery rally",
      inflation: 2.5,
      depositRate: 3,
      returns: { sp500: 24, bonds: 4, gold: -3, bitcoin: 50, deposit: 0.5, cash: -2.5 },
      lesson: {
        idea: "Rebalancing buys what has fallen",
        text: "If you set a plan such as 40% shares, a crash shrinks the share part of your portfolio. Rebalancing back to the plan means buying more of what fell, while it is cheaper, which can help when prices recover.",
        question: "After the oil shock, shares had become a smaller part of a portfolio. What did rebalancing back to the original plan mean?",
        options: [
          "Buying more shares while they were cheaper",
          "Selling shares to buy more cash",
          "Moving everything into gold"
        ],
        answer: 0.0,
        why: "Rebalancing tops up whatever has fallen below its target. Here that meant buying shares before they rose 24%."
      },
      news: [
        {
          headline: "Oil falls back to $75 a barrel",
          detail: "New supply and the repaired pipeline brought prices down faster than forecast.",
          expected: "$95 a barrel",
          actual: "$75 a barrel",
          surprise: "Lower than expected",
          relevant: true,
          hint: "Cheaper energy lowers costs for almost every company. What happens to profits?",
          explanation: "Lower energy costs lifted profits, and the simulated S&P 500 fund rose 24% after inflation."
        },
        {
          headline: "New bridge design chosen after public vote",
          detail: "The winning design is a white arch over the river.",
          expected: "Steel design",
          actual: "White arch",
          surprise: "Unexpected",
          relevant: false,
          hint: "Does a bridge design change any of the assets this year?",
          explanation: "A choice for the city, but no effect on the game's assets."
        },
        {
          headline: "Central bank cuts rates as inflation cools",
          detail: "Officials lowered rates by 1% after inflation fell close to target.",
          expected: "No change",
          actual: "Down 1%",
          surprise: "Bigger than expected",
          relevant: true,
          hint: "What happens to existing bonds when new ones pay less?",
          explanation: "The surprise cut made existing bonds more valuable (+4% after inflation). The deposit's rate stayed just above inflation."
        },
        {
          headline: "Bitcoin fund attracts $20 billion in its first year",
          detail: "The new fund became one of the most popular ever launched.",
          expected: "$5 billion",
          actual: "$20 billion",
          surprise: "More than expected",
          relevant: true,
          hint: "What happens to a price when four times more money arrives than expected?",
          explanation: "Far more money flowed in than expected, and the simulated Bitcoin price rose 50%. Gold, no longer needed for protection, slipped 3%."
        },
        {
          headline: "Pop star adds ten more concert dates",
          detail: "All tickets for the first twenty shows sold out.",
          expected: "Twenty concerts",
          actual: "Thirty concerts",
          surprise: "More than expected",
          relevant: false,
          hint: "Popular, but big enough to move the economy?",
          explanation: "Good for fans, but no effect on the game's assets."
        }
      ]
    },
    {
      theme: "Back to normal",
      inflation: 2.2,
      depositRate: 2.5,
      returns: { sp500: 4, bonds: 2, gold: 1, bitcoin: -20, deposit: 0.3, cash: -2.2 },
      lesson: {
        idea: "No surprise, small move",
        text: "When news turns out exactly as expected, prices usually move very little, because the expected news was already in the price. The big moves come from surprises.",
        question: "Company profits grew 4%, exactly as forecast. What usually happens to share prices?",
        options: [
          "They move little, because the news was already expected",
          "They jump, because profits grew",
          "They fall, because growth slowed"
        ],
        answer: 0.0,
        why: "The good news was already expected, so the S&P 500 fund rose only 4%, while the surprise collapse of a crypto exchange moved Bitcoin a lot."
      },
      news: [
        {
          headline: "Company profits grow 4%, as forecast",
          detail: "Most large companies reported results close to what analysts predicted.",
          expected: "Profits up 4%",
          actual: "Profits up 4%",
          surprise: "As expected",
          relevant: true,
          hint: "If results match the forecast, is there anything new for prices to react to?",
          explanation: "With no surprise, the simulated S&P 500 fund rose a modest 4% after inflation."
        },
        {
          headline: "City changes the marathon route",
          detail: "The race will now finish in the old harbor.",
          expected: "Same route",
          actual: "New finish line",
          surprise: "Unexpected",
          relevant: false,
          hint: "Does a race route change the economy?",
          explanation: "A change for runners, but no effect on the game's assets."
        },
        {
          headline: "Crypto exchange collapses after fraud is uncovered",
          detail: "Investigators say Brightvale Exchange used customer money for its own trades.",
          expected: "Business as usual",
          actual: "Exchange collapsed",
          surprise: "Worse than expected",
          relevant: true,
          hint: "How might Bitcoin owners react when a large exchange turns out to be a fraud?",
          explanation: "Trust in crypto fell sharply, and the simulated Bitcoin price dropped 20%."
        },
        {
          headline: "Space agency names its new telescope",
          detail: "The telescope will be called Lumen.",
          expected: "Name next year",
          actual: "Named this year",
          surprise: "Sooner than expected",
          relevant: false,
          hint: "Is this about money at all?",
          explanation: "Exciting for astronomers, but no effect on the game's assets."
        },
        {
          headline: "Deposit rates hold at 2.5% as inflation settles at 2.2%",
          detail: "Banks kept savings rates steady.",
          expected: "Rates cut to 2.0%",
          actual: "Rates stay at 2.5%",
          surprise: "Higher than expected",
          relevant: true,
          hint: "Is the deposit still paying more than prices rise?",
          explanation: "The deposit paid 2.5% while inflation was 2.2%, a small gain of 0.3% after inflation. Bonds (+2%) and gold (+1%) barely moved, and cash lost 2.2%."
        }
      ]
    }
  ]
};

// ---------- All scenarios ----------

// The game picks one of these at random when a game starts.
const gameScenarios = [growthScenario, techScenario, energyScenario];

// The scenario of the game being played. script.js replaces it at the start of each game.
let gameScenario = gameScenarios[0];
