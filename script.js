// Atlas Finance - Five-Year Investment Game
// The fictional news, returns and lessons are in scenario.js. This file has the game rules,
// the calculations and the page logic.
// All amounts are in today's money: every return is after inflation.

// The six assets. Each year's returns for them are in scenario.js.
// exampleStart is the Year 1 game example, not a recommendation.
// tip is shown in Learn and play.
const gameAssets = [
  { id: "sp500", name: "S&P 500", description: "Simulated exposure to an index fund tracking large US companies.", color: "#2a6fc4", exampleStart: 40,
    tip: "Often does well when company profits beat expectations, and badly in slowdowns." },
  { id: "bonds", name: "Government bonds", description: "Simulated intermediate-term US government bonds.", color: "#1a9e8f", exampleStart: 30,
    tip: "Usually gain when interest rates fall, and lose when rates rise faster than expected." },
  { id: "gold", name: "Gold", description: "A simulated investment in gold.", color: "#d9a404", exampleStart: 20,
    tip: "Often bought for protection when inflation surprises upward, and less wanted when inflation cools." },
  { id: "bitcoin", name: "Bitcoin", description: "A simulated investment in Bitcoin, a digital currency.", color: "#d0522d", exampleStart: 10,
    tip: "Moves the most of all: big gains when new buyers rush in, big falls on bad crypto news." },
  { id: "deposit", name: "Bank deposit", description: "Savings that earn the bank's interest rate. Safe, but the interest may not keep up with rising prices.", color: "#a51d61", exampleStart: 0,
    tip: "Steady: it earns its interest rate, which may not keep up when inflation is high." },
  { id: "cash", name: "Cash", description: "Money kept as cash. It earns nothing, so it loses buying power whenever prices rise.", color: "#5025d0", exampleStart: 0,
    tip: "Never changes in dollars, so it loses buying power by the inflation rate every year." }
];

// Game rules
const startingValue = 100000;                  // every game starts with $100,000 of pretend money
const safetyLine = 90000;                      // goal: never end a year below this
const totalYears = gameScenario.years.length;  // 5 years

// The personal goals a player can choose before Year 1
const goalNames = { grow: "Grow", protect: "Protect", comeback: "Comeback" };

// The three ways to play. Each one switches some help on or off.
//   hints: "open" (shown), "button" (shown when asked) or "none"
//   tradingCost: percent of the money moved that is paid as a fee
const gameModes = {
  learn: { name: "Learn and play", hints: "open", surpriseLabels: true, assetTips: true, tellNoise: true, lessons: true, tradingCost: 0 },
  play: { name: "Just play", hints: "button", surpriseLabels: false, assetTips: false, tellNoise: true, lessons: false, tradingCost: 0 },
  expert: { name: "Expert challenge", hints: "none", surpriseLabels: false, assetTips: false, tellNoise: false, lessons: false, tradingCost: 0.5 }
};

// Parts of the page that this code changes
const modePicker = document.getElementById("mode-picker");
const modeHeading = document.getElementById("mode-heading");
const nameInput = document.getElementById("player-name");
const nameMessage = document.getElementById("name-message");
const statusPlayer = document.getElementById("status-player");
const leaderboardResult = document.getElementById("leaderboard-result");
const gameStatus = document.getElementById("game-status");
const yearDots = document.getElementById("year-dots");
const stepTrail = document.getElementById("step-trail");
const goalHelp = document.getElementById("goal-help");
const goalNextButton = document.getElementById("goal-next");
const newsHelp = document.getElementById("news-help");
const newsBackButton = document.getElementById("news-back");
const newsNextButton = document.getElementById("news-next");
const allocationBackButton = document.getElementById("allocation-back");
const assetRows = document.getElementById("asset-rows");
const totalText = document.getElementById("total");
const message = document.getElementById("message");
const chartCanvas = document.getElementById("allocation-chart");
const chartError = document.getElementById("chart-error");
const chartNote = document.getElementById("chart-note");
const chartList = document.getElementById("chart-list");
const statusYear = document.getElementById("status-year");
const statusValue = document.getElementById("status-value");
const statusGoal = document.getElementById("status-goal");
const statusMode = document.getElementById("status-mode");
const statusNext = document.getElementById("status-next");
const goalPicker = document.getElementById("goal-picker");
const newsBox = document.getElementById("news");
const newsHeading = document.getElementById("news-heading");
const newsCount = document.getElementById("news-count");
const newsNote = document.getElementById("news-note");
const newsCards = document.getElementById("news-cards");
const builderBox = document.getElementById("builder");
const allocationFieldset = document.getElementById("allocation");
const allocationLegend = document.getElementById("allocation-legend");
const allocationNote = document.getElementById("allocation-note");
const mixButtons = document.getElementById("mix-buttons");
const holdButton = document.getElementById("hold-button");
const rebalanceButton = document.getElementById("rebalance-button");
const confirmHelp = document.getElementById("confirm-help");
const confirmButton = document.getElementById("confirm-button");
const resultsBox = document.getElementById("results");
const resultsHeading = document.getElementById("results-heading");
const resultsDetails = document.getElementById("results-details");
const continueHelp = document.getElementById("continue-help");
const continueButton = document.getElementById("continue-button");
const finalBox = document.getElementById("final");
const finalHeading = document.getElementById("final-heading");
const finalDetails = document.getElementById("final-details");
const playAgainButton = document.getElementById("play-again-button");

// Everything the game remembers between clicks. startNewGame() fills it in.
let game = null;

// Add one row to the page for each asset
for (const asset of gameAssets) {
  assetRows.innerHTML += `
    <div class="asset-row" id="${asset.id}-row">
      <div class="asset-title">
        <input type="checkbox" id="${asset.id}-check" checked>
        <label for="${asset.id}-check">${asset.name}</label>
        <span class="swatch" style="background-color: ${asset.color}"></span>
      </div>
      <p class="asset-description">${asset.description}</p>
      <p class="asset-tip" id="${asset.id}-tip" hidden>Tip: ${asset.tip}</p>
      <div class="asset-amount">
        <input type="range" id="${asset.id}-slider" min="0" max="100" step="1"
               value="${asset.exampleStart}" aria-label="${asset.name} percent slider">
        <input type="number" id="${asset.id}-number" min="0" max="100" step="1" inputmode="numeric"
               value="${asset.exampleStart}" aria-label="${asset.name} percent number box">
        <span>%</span>
      </div>
    </div>`;
}

// Finds one control of an asset, for example control(asset, "slider")
function control(asset, part) {
  return document.getElementById(asset.id + "-" + part);
}

// Turns a typed number into a whole number from 0 to 100
function cleanPercent(typed) {
  const rounded = Math.round(typed);
  if (rounded < 0) {
    return 0;
  }
  if (rounded > 100) {
    return 100;
  }
  return rounded;
}

// Greys out an asset's row and locks its controls when it is not chosen
function setRowOn(asset, isOn) {
  control(asset, "slider").disabled = !isOn;
  control(asset, "number").disabled = !isOn;
  control(asset, "row").classList.toggle("asset-off", !isOn);
}

// Puts an allocation into the controls. ticked says which assets are ticked.
function setAllocation(percents, ticked) {
  for (const asset of gameAssets) {
    control(asset, "check").checked = ticked[asset.id];
    control(asset, "slider").value = percents[asset.id];
    control(asset, "number").value = percents[asset.id];
    setRowOn(asset, ticked[asset.id]);
  }
}

// Create the pie chart once. updatePortfolio() fills it in.
let pieChart = null;
if (typeof Chart === "undefined") {
  // The Chart.js file did not load, for example because it is missing
  chartCanvas.hidden = true;
  chartError.hidden = false;
} else {
  pieChart = new Chart(chartCanvas, {
    type: "pie",
    data: { labels: [], datasets: [{ data: [], backgroundColor: [] }] },
    options: {
      animation: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function (slice) {
              return slice.label + ": " + slice.raw + "%";
            }
          }
        }
      }
    }
  });
}

// Shows the total and whether it equals 100%
function showTotal(total, chosenCount, note) {
  totalText.textContent = total + "%";

  let text;
  if (chosenCount === 0) {
    text = "Choose at least one asset to start building your portfolio.";
  } else if (total === 100) {
    text = "Your allocation adds up to exactly 100%.";
  } else if (total < 100) {
    text = "Your allocation adds up to " + total + "%. Add " + (100 - total) + "% more to reach 100%.";
  } else {
    text = "Your allocation adds up to " + total + "%. Remove " + (total - 100) + "% to get down to 100%.";
  }

  if (note) {
    text = note + " " + text;
  }
  message.textContent = text;

  if (total === 100) {
    message.className = "message message-ok";
  } else {
    message.className = "message message-warning";
  }
}

// Updates the list and the pie chart
function showChart(total, chosen) {
  const pieces = chosen.slice();
  if (total < 100) {
    pieces.push({ name: "Not allocated yet", color: "#d9d9d9", percent: 100 - total });
  }

  // The list shows every piece, even at 0%
  chartList.innerHTML = "";
  for (const piece of pieces) {
    chartList.innerHTML += `
      <li>
        <span class="swatch" style="background-color: ${piece.color}"></span>
        ${piece.name}
        <span class="list-percent">${piece.percent}%</span>
      </li>`;
  }

  chartNote.hidden = total <= 100;

  // The chart only gets slices that are bigger than 0%
  if (pieChart !== null) {
    const labels = [];
    const values = [];
    const colors = [];
    for (const piece of pieces) {
      if (piece.percent > 0) {
        labels.push(piece.name);
        values.push(piece.percent);
        colors.push(piece.color);
      }
    }
    pieChart.data.labels = labels;
    pieChart.data.datasets[0].data = values;
    pieChart.data.datasets[0].backgroundColor = colors;

    // A single slice is a full circle, so it needs no white dividing line
    if (values.length === 1) {
      pieChart.data.datasets[0].borderWidth = 0;
    } else {
      pieChart.data.datasets[0].borderWidth = 2;
    }

    pieChart.update();
  }
}

// Reads the allocation from the page. Unticked assets count as 0%.
function readPortfolio() {
  let total = 0;
  const chosen = [];
  const percents = {};
  const ticked = {};

  for (const asset of gameAssets) {
    ticked[asset.id] = control(asset, "check").checked;
    if (ticked[asset.id]) {
      const percent = Number(control(asset, "slider").value);
      total = total + percent;
      chosen.push({ id: asset.id, name: asset.name, color: asset.color, percent: percent });
      percents[asset.id] = percent;
    } else {
      percents[asset.id] = 0;
    }
  }

  return { total: total, chosen: chosen, percents: percents, ticked: ticked };
}

// Refreshes the total, the message, the list, the chart and the confirm button
function updatePortfolio(note) {
  const portfolio = readPortfolio();
  showTotal(portfolio.total, portfolio.chosen.length, note);
  showChart(portfolio.total, portfolio.chosen);
  updateConfirmState();
}

// Adds a plus sign to positive numbers, for example +6%
function signedPercent(number) {
  if (number > 0) {
    return "+" + number + "%";
  }
  return number + "%";
}

// ---------- Money and percentage formatting ----------

// Rounds a dollar amount to the nearest cent. Used for display, and before comparing with
// the $90,000 and $100,000 lines, so a tiny computer rounding error (like 89,999.99999999)
// cannot change a result. The game itself keeps full precision.
function toCents(value) {
  return Math.round(value * 100) / 100;
}

// Shows a dollar amount rounded to the cent, for example $104,230.55
function formatMoney(value) {
  return toCents(value).toLocaleString("en-US", { style: "currency", currency: "USD" });
}

// Shows a gain or loss with a sign, for example +$10,400.00 or -$9,123.45
function formatSignedMoney(value) {
  const cents = toCents(value);
  if (cents > 0) {
    return "+" + formatMoney(cents);
  }
  if (cents < 0) {
    return "-" + formatMoney(-cents);
  }
  return "$0.00";
}

// Shows a percentage change with a sign and two decimals, for example +10.40%
function formatSignedPercent(value) {
  const rounded = Math.round(value * 100) / 100;
  if (rounded > 0) {
    return "+" + rounded.toFixed(2) + "%";
  }
  if (rounded < 0) {
    return rounded.toFixed(2) + "%";
  }
  return "0.00%";
}

// ---------- Calculations ----------

// Works out one year, using the formulas from the game rules:
//   amount invested in an asset = (portfolio value - trading cost) x allocation % / 100
//   asset ending value          = amount invested x (1 + annual return % / 100)
// The new portfolio value is all the ending values added up.
// The trading cost is only used in Expert challenge; it is 0 everywhere else.
function calculateYear(startValue, percents, returns, fee = 0) {
  const investable = startValue - fee;
  const assets = [];
  let endValue = 0;

  for (const asset of gameAssets) {
    const invested = investable * percents[asset.id] / 100;
    const ending = invested * (1 + returns[asset.id] / 100);
    endValue = endValue + ending;
    assets.push({
      id: asset.id,
      name: asset.name,
      percent: percents[asset.id],
      invested: invested,
      returnPercent: returns[asset.id],
      ending: ending
    });
  }

  // Prices moved, so each asset's share of the portfolio has changed ("drift")
  for (const item of assets) {
    item.heldPercent = item.ending / endValue * 100;
  }

  return { startValue: startValue, fee: fee, endValue: endValue, assets: assets };
}

// Expert challenge: moving money costs a percentage of the amount moved.
// The amount moved is half of all the percentage changes added up, because every dollar
// that is sold is also bought somewhere else. Keeping the proposed drifted mix moves nothing.
function tradingCost(value, percents, proposal, costPercent) {
  let changed = 0;
  for (const asset of gameAssets) {
    changed = changed + Math.abs(percents[asset.id] - proposal[asset.id]);
  }
  const moved = value * (changed / 2) / 100;
  return moved * costPercent / 100;
}

// True if a year-end value is below $90,000. Exactly $90,000 is not below.
function endsBelowSafetyLine(value) {
  return toCents(value) < safetyLine;
}

// Turns exact shares (like 42.73, 27.44, 16.67, 13.16) into whole numbers that add up to exactly 100.
// Method: round every share down, then hand out the missing points one at a time to the
// largest leftover decimals. On a tie the asset listed first wins, so the result is always the same.
function wholePercents(exactShares) {
  const result = {};
  const leftovers = [];
  let used = 0;

  for (const asset of gameAssets) {
    const roundedDown = Math.floor(exactShares[asset.id]);
    result[asset.id] = roundedDown;
    used = used + roundedDown;
    leftovers.push({ id: asset.id, part: exactShares[asset.id] - roundedDown });
  }

  let missing = 100 - used;
  while (missing > 0) {
    let biggest = leftovers[0];
    for (const item of leftovers) {
      if (item.part > biggest.part) {
        biggest = item;
      }
    }
    result[biggest.id] = result[biggest.id] + 1;
    biggest.part = -1;   // each asset gets at most one extra point
    missing = missing - 1;
  }

  return result;
}

// Picks the end-of-game result.
// "Above $100,000" means more than $100,000: finishing at exactly $100,000 is not a profit.
function finalOutcome(finalValue, fellBelow) {
  const finalCents = toCents(finalValue);

  if (finalCents > startingValue && !fellBelow) {
    return { title: "Strong finish", text: "You finished above $100,000, and no year ended below $90,000." };
  }
  if (finalCents > startingValue) {
    return { title: "Profitable but risky", text: "You finished above $100,000, but at least one year ended below $90,000. In real life, a drop like that can be hard to sit through." };
  }
  if (finalCents >= safetyLine) {
    let text = "You finished between $90,000 and $100,000, so you kept most of your money, but it did not grow.";
    if (fellBelow) {
      text = text + " Your portfolio ended a year below $90,000 but recovered.";
    }
    return { title: "Capital preserved", text: text };
  }
  return { title: "Capital-preservation goal missed", text: "You finished below $90,000, so the goal of protecting your starting money was missed." };
}

// Judges the personal goal the player chose before Year 1
function goalResult(goal, history, finalValue, fellBelow) {
  if (goal === "grow") {
    if (toCents(finalValue) > startingValue) {
      return { achieved: true, text: "You finished above $100,000." };
    }
    return { achieved: false, text: "You finished at " + formatMoney(finalValue) + ", which is not above $100,000." };
  }

  if (goal === "protect") {
    if (!fellBelow) {
      return { achieved: true, text: "No year ended below $90,000." };
    }
    return { achieved: false, text: "At least one year ended below $90,000." };
  }

  // Comeback: find the worst year, the one with the biggest percentage loss
  let worst = history[0];
  for (const result of history) {
    if (result.endValue / result.startValue < worst.endValue / worst.startValue) {
      worst = result;
    }
  }
  if (toCents(worst.endValue) >= toCents(worst.startValue)) {
    return { achieved: true, text: "No year lost money, so there was nothing to recover from." };
  }
  if (worst.year === totalYears) {
    return { achieved: false, text: "Your worst year was the last one, so there was no time left to recover." };
  }
  if (toCents(finalValue) > toCents(worst.startValue)) {
    return { achieved: true, text: "Your worst year was Year " + worst.year + ". You started it with " + formatMoney(worst.startValue) + " and finished the game higher, at " + formatMoney(finalValue) + "." };
  }
  return { achieved: false, text: "Your worst year was Year " + worst.year + ". You started it with " + formatMoney(worst.startValue) + " but finished the game at " + formatMoney(finalValue) + "." };
}

// Last year's big winner can leave you more exposed this year. If an asset's share grew
// through drift and the player kept it, this works out what that extra share did.
function consequenceNote(result, percents) {
  if (game.lastAllocation === null || game.proposal === null) {
    return "";
  }

  let biggest = null;
  for (const item of result.assets) {
    const before = game.lastAllocation.percents[item.id];
    const kept = game.proposal[item.id];
    if (percents[item.id] === kept && kept > before) {
      const extra = (result.startValue - result.fee) * (kept - before) / 100 * item.returnPercent / 100;
      if (biggest === null || Math.abs(extra) > Math.abs(biggest.extra)) {
        biggest = { name: item.name, before: before, kept: kept, extra: extra };
      }
    }
  }

  if (biggest === null || Math.abs(biggest.extra) < 50) {
    return "";
  }
  return "You kept the drifted mix for " + biggest.name + ": " + biggest.kept + "% of your portfolio instead of the " +
    biggest.before + "% you chose last year. That extra share changed this year's result by " + formatSignedMoney(biggest.extra) + ".";
}

// What if the player had held or rebalanced instead? Only from Year 2, when both choices exist.
function whatIfNote(result) {
  if (game.proposal === null) {
    return "";
  }

  const mode = gameModes[game.mode];
  const returns = gameScenario.years[result.year - 1].returns;
  const held = calculateYear(result.startValue, game.proposal, returns, 0);
  let rebalanceFee = 0;
  if (mode.tradingCost > 0) {
    rebalanceFee = tradingCost(result.startValue, game.lastAllocation.percents, game.proposal, mode.tradingCost);
  }
  const rebalanced = calculateYear(result.startValue, game.lastAllocation.percents, returns, rebalanceFee);

  return "What if? Keeping the drifted mix would have ended the year at " + formatMoney(held.endValue) +
    ". Rebalancing to last year's split would have ended it at " + formatMoney(rebalanced.endValue) +
    ". Your choice ended it at " + formatMoney(result.endValue) + ".";
}

// "How was this calculated?" lines: one for each asset the player owned
function mathLines(result) {
  const investable = result.startValue - result.fee;
  let lines = "";
  if (result.fee > 0) {
    lines += `<li>Trading cost for the money you moved: ${formatMoney(result.fee)}, so ${formatMoney(investable)} was invested.</li>`;
  }
  for (const item of result.assets) {
    if (item.percent > 0) {
      let growth = "(1 + " + item.returnPercent + "%)";
      if (item.returnPercent < 0) {
        growth = "(1 - " + (-item.returnPercent) + "%)";
      }
      lines += `<li>${item.name}: ${item.percent}% of ${formatMoney(investable)} = ${formatMoney(item.invested)}, then &times; ${growth} = ${formatMoney(item.ending)}</li>`;
    }
  }
  lines += `<li>Add up the ending values: ${formatMoney(result.endValue)}</li>`;
  return lines;
}

// ---------- News and goal ----------

// Shows this year's five stories, each with a "likely matters / probably noise" choice.
// How much help each story gets depends on the mode.
function showNews(year) {
  const mode = gameModes[game.mode];
  newsCards.innerHTML = "";

  for (let i = 0; i < year.news.length; i++) {
    const card = year.news[i];

    let surprise = "";
    if (mode.surpriseLabels) {
      surprise = `<p class="surprise">${card.surprise}</p>`;
    }

    let hint = "";
    if (mode.hints === "open") {
      hint = `<details class="hint-box" open><summary>Hint</summary><p>${card.hint}</p></details>`;
    } else if (mode.hints === "button") {
      hint = `<details class="hint-box"><summary>Need a hint?</summary><p>${card.hint}</p></details>`;
    }

    newsCards.innerHTML += `
      <li class="news-card">
        <h4 id="news-${i}-title">${card.headline}</h4>
        <p>${card.detail}</p>
        <p class="expectation">Expected: <strong>${card.expected}</strong> &middot; Actual: <strong>${card.actual}</strong></p>
        ${surprise}
        <div class="tag-choice" role="radiogroup" aria-labelledby="news-${i}-title">
          <label><input type="radio" name="tag-${i}" value="matters"> Likely matters</label>
          <label><input type="radio" name="tag-${i}" value="noise"> Probably noise</label>
        </div>
        ${hint}
      </li>`;
  }
}

// Reads how the player marked each story: "matters", "noise", or null if not marked yet
function readTags() {
  const tags = [];
  const count = gameScenario.years[game.year - 1].news.length;
  for (let i = 0; i < count; i++) {
    const picked = document.querySelector('input[name="tag-' + i + '"]:checked');
    if (picked === null) {
      tags.push(null);
    } else {
      tags.push(picked.value);
    }
  }
  return tags;
}

// Reads the personal goal: "grow", "protect", "comeback", or null if none is chosen yet
function readGoal() {
  const picked = document.querySelector('input[name="goal"]:checked');
  if (picked === null) {
    return null;
  }
  return picked.value;
}

// Locks or unlocks everything the player can choose: goal, news marks and allocation
function setChoicesLocked(isLocked) {
  allocationFieldset.disabled = isLocked;
  goalPicker.disabled = isLocked;
  for (const radio of newsCards.querySelectorAll("input")) {
    radio.disabled = isLocked;
  }
}

// Decides whether Confirm can be pressed, and says what is still missing
function updateConfirmState() {
  if (game === null || game.phase === "setup") {
    return;
  }

  const missing = [];

  if (game.year === 1 && readGoal() === null) {
    missing.push("choose your personal goal");
  }

  // The goal step's Next button waits for a goal
  goalNextButton.disabled = readGoal() === null;
  if (readGoal() === null) {
    goalHelp.textContent = "Pick a goal to continue.";
  } else {
    goalHelp.textContent = "";
  }

  const tags = readTags();
  let unmarked = 0;
  for (const tag of tags) {
    if (tag === null) {
      unmarked = unmarked + 1;
    }
  }
  newsCount.textContent = "Marked " + (tags.length - unmarked) + " of " + tags.length;
  if (unmarked === 1) {
    missing.push("mark 1 more news story");
  } else if (unmarked > 1) {
    missing.push("mark " + unmarked + " more news stories");
  }

  // The news step's Next button waits until every story is marked
  newsNextButton.disabled = unmarked > 0;
  if (unmarked === 1) {
    newsHelp.textContent = "Mark 1 more story to continue.";
  } else if (unmarked > 1) {
    newsHelp.textContent = "Mark " + unmarked + " more stories to continue.";
  } else {
    newsHelp.textContent = "";
  }

  if (readPortfolio().total !== 100) {
    missing.push("make your allocation add up to exactly 100%");
  }

  confirmButton.disabled = game.phase !== "choose" || missing.length > 0;
  if (missing.length > 0) {
    confirmHelp.textContent = "Before you confirm: " + missing.join(", ") + ".";
  } else {
    confirmHelp.textContent = "Ready. Press Confirm when you are happy with your choices.";
  }
}

// ---------- Showing the game ----------

// Updates the bar at the top of the game: year, money, goal, mode and what to do next
function updateStatus(yearText, nextStep) {
  statusPlayer.textContent = game.playerName;
  statusYear.textContent = yearText;
  statusValue.textContent = formatMoney(game.value);
  if (game.goal === null) {
    statusGoal.textContent = "not chosen yet";
  } else {
    statusGoal.textContent = goalNames[game.goal];
  }
  statusMode.textContent = gameModes[game.mode].name;
  statusNext.textContent = nextStep;

  // Five steps of a progress bar: filled for finished years, outlined for this year, dim for the years to come.
  // "Year 2 of 5" in the status text says the same thing in words.
  let steps = "";
  for (let number = 1; number <= totalYears; number++) {
    let stepClass = "step";
    if (number <= game.history.length) {
      stepClass = "step step-done";
    } else if (number === game.year) {
      stepClass = "step step-now";
    }
    steps += `<li class="${stepClass}">Year ${number}</li>`;
  }
  yearDots.innerHTML = steps;

  // The steps of this year: Goal (Year 1 only), News, Allocation, Results. The current one is highlighted.
  let trailNames = ["News", "Allocation", "Results"];
  if (game.year === 1) {
    trailNames = ["Goal", "News", "Allocation", "Results"];
  }
  let current = "";
  if (game.phase === "choose") {
    current = { goal: "Goal", news: "News", allocation: "Allocation" }[game.step];
  } else if (game.phase === "result") {
    current = "Results";
  }
  let trail = "";
  if (current !== "") {
    const currentIndex = trailNames.indexOf(current);
    for (let i = 0; i < trailNames.length; i++) {
      let trailClass = "";
      if (i < currentIndex) {
        trailClass = "trail-done";
      } else if (i === currentIndex) {
        trailClass = "trail-now";
      }
      trail += `<li class="${trailClass}">${trailNames[i]}</li>`;
    }
  }
  stepTrail.innerHTML = trail;

  // Lets style.css give each year's news cards their own color
  document.getElementById("game").dataset.year = game.year;
}

// Counts the big number from the old balance to the new one in about a second.
// Players who ask their device for less motion see the final number straight away.
function animateMoney(element, from, to) {
  const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lessMotion) {
    element.textContent = formatMoney(to);
    return;
  }

  const startTime = performance.now();
  function step(now) {
    const progress = Math.min((now - startTime) / 1000, 1);
    element.textContent = formatMoney(from + (to - from) * progress);
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }
  requestAnimationFrame(step);
}

// Shows the "How do you want to play?" choice and hides the rest of the game
function showSetup() {
  game = { phase: "setup" };
  nameInput.value = rememberedName();
  nameMessage.hidden = true;
  modePicker.hidden = false;
  gameStatus.hidden = true;
  goalPicker.hidden = true;
  newsBox.hidden = true;
  builderBox.hidden = true;
  resultsBox.hidden = true;
  finalBox.hidden = true;
}

// Shows this year's news and unlocks the choices
function showYear() {
  const year = gameScenario.years[game.year - 1];
  const mode = gameModes[game.mode];

  newsHeading.textContent = "Year " + game.year + " news (fictional)";
  if (mode.tellNoise) {
    newsNote.textContent = "Prices react to surprises, so compare what people expected with what actually happened. Two of the five stories are noise. Mark each one before you confirm.";
  } else {
    newsNote.textContent = "Prices react to surprises. Some stories are noise, but you are not told how many. Mark each one before you confirm.";
  }
  showNews(year);

  for (const asset of gameAssets) {
    control(asset, "tip").hidden = !mode.assetTips;
  }

  allocationLegend.textContent = "Choose your Year " + game.year + " allocation";
  if (game.year === 1) {
    allocationNote.textContent = "Game example, not a recommendation: 40% S&P 500, 30% government bonds, 20% gold and 10% Bitcoin. Change it however you like.";
  } else {
    allocationNote.textContent = "Proposed Year " + game.year + " allocation: what you held at the end of Year " + (game.year - 1) +
      " after prices moved, rounded to whole percentages. Keep this drifted mix, rebalance to last year's split, or set your own. Nothing is applied until you confirm.";
    if (mode.tradingCost > 0) {
      allocationNote.textContent = allocationNote.textContent + " Moving money away from the drifted mix costs " + mode.tradingCost + "% of the amount moved.";
    }
  }
  confirmButton.textContent = "Confirm Year " + game.year + " choices";

  modePicker.hidden = true;
  gameStatus.hidden = false;
  mixButtons.hidden = game.year === 1;
  newsBackButton.hidden = game.year !== 1;
  resultsBox.hidden = true;
  finalBox.hidden = true;
  confirmButton.hidden = false;
  confirmHelp.hidden = false;
  allocationBackButton.hidden = false;
  setChoicesLocked(false);
  updatePortfolio();

  // Year 1 starts with the personal goal, the other years start with the news
  if (game.year === 1) {
    showStep("goal");
  } else {
    showStep("news");
  }
}

// Shows one step of the year on its own screen: "goal", "news" or "allocation"
function showStep(step) {
  game.step = step;
  goalPicker.hidden = step !== "goal";
  newsBox.hidden = step !== "news";
  builderBox.hidden = step !== "allocation";

  let nextStep = "Next step: choose your personal goal.";
  if (step === "news") {
    nextStep = "Next step: read the five news stories and mark each one.";
  } else if (step === "allocation") {
    nextStep = "Next step: choose your allocation and confirm.";
  }
  updateStatus("Year " + game.year + " of " + totalYears, nextStep);
  updateConfirmState();

  // Start each step at the top, with the status panel in view
  gameStatus.scrollIntoView();
  gameStatus.focus({ preventScroll: true });
}

// A short, friendly line under the big number. It always says the amount in words too.
function cheerLine(change) {
  const cents = toCents(change);
  if (cents > 0) {
    return `<p class="cheer cheer-good">Good year: ${formatSignedMoney(change)}</p>`;
  }
  if (cents < 0) {
    return `<p class="cheer cheer-bad">Tough year: ${formatSignedMoney(change)}. Every investor has these. Here is why.</p>`;
  }
  return `<p class="cheer">No change this year.</p>`;
}

// Shows what happened in the year that was just confirmed: the money first, then why
function showResult(result) {
  const year = gameScenario.years[result.year - 1];
  const mode = gameModes[game.mode];
  const change = result.endValue - result.startValue;
  const changePercent = change / result.startValue * 100;

  // One table row per asset, and which assets helped and hurt the most in dollars
  let rows = "";
  let helped = null;
  let hurt = null;
  for (const item of result.assets) {
    const gain = item.ending - item.invested;
    if (toCents(gain) > 0 && (helped === null || gain > helped.gain)) {
      helped = { name: item.name, gain: gain };
    }
    if (toCents(gain) < 0 && (hurt === null || gain < hurt.gain)) {
      hurt = { name: item.name, gain: gain };
    }
    rows += `
      <tr>
        <th scope="row">${item.name}</th>
        <td>${item.percent}%</td>
        <td>${formatMoney(item.invested)}</td>
        <td>${signedPercent(item.returnPercent)}</td>
        <td>${formatSignedMoney(gain)}</td>
        <td>${formatMoney(item.ending)}</td>
        <td>${item.heldPercent.toFixed(1)}%</td>
      </tr>`;
  }

  let helpedText = "No asset gained money this year.";
  if (helped !== null) {
    helpedText = "Helped most: " + helped.name + ", " + formatSignedMoney(helped.gain) + ".";
  }
  let hurtText = "No asset lost money this year.";
  if (hurt !== null) {
    hurtText = "Hurt most: " + hurt.name + ", " + formatSignedMoney(hurt.gain) + ".";
  }

  let feeRow = "";
  if (result.fee > 0) {
    feeRow = `<div><dt>Trading cost</dt><dd>-${formatMoney(result.fee)}</dd></div>`;
  }

  let consequence = "";
  if (result.consequence !== "") {
    consequence = `<p class="sample-note">${result.consequence}</p>`;
  }

  let whatIf = "";
  if (result.whatIf !== "") {
    whatIf = `<p class="what-if">${result.whatIf}</p>`;
  }

  const inflationNote = "Prices rose " + year.inflation + "% this year (fictional). Cash lost that much buying power, and the bank deposit paid " +
    year.depositRate + "% interest, so after inflation it returned " + signedPercent(year.returns.deposit) + ".";

  let driftNote = "";
  if (result.year < totalYears) {
    driftNote = `<p class="hint">The shares changed because prices moved. Next year's proposed allocation starts from them.</p>`;
  }

  let check = "Year-end check: your portfolio ended the year at " + formatMoney(result.endValue) + ", which is not below $90,000.";
  let checkClass = "message message-ok";
  if (result.belowLine) {
    check = "Year-end check: your portfolio ended the year below $90,000, at " + formatMoney(result.endValue) + ". You can still keep playing.";
    checkClass = "message message-warning";
  }

  // The reveal: each story, whether it had an effect, what the player said, and why
  let reveal = "";
  for (let i = 0; i < year.news.length; i++) {
    const card = year.news[i];
    let badge = `<span class="badge badge-noise">No assigned effect in this scenario</span>`;
    if (card.relevant) {
      badge = `<span class="badge badge-matters">Mattered in this scenario</span>`;
    }
    let said = "Probably noise";
    if (result.tags[i] === "matters") {
      said = "Likely matters";
    }
    let verdict = "Not this time.";
    if (result.tagRight[i]) {
      verdict = "Correct.";
    }
    reveal += `
      <li class="reveal-item">
        <p><strong>${card.headline}</strong></p>
        <p>${badge}</p>
        <p class="hint">Expected: ${card.expected} &middot; Actual: ${card.actual}</p>
        <p>You said: ${said}. ${verdict}</p>
        <p>${card.explanation}</p>
      </li>`;
  }

  // Learn and play: the idea of the year and one check question
  let lesson = "";
  if (mode.lessons) {
    let options = "";
    for (let i = 0; i < year.lesson.options.length; i++) {
      options += `<label><input type="radio" name="check" value="${i}"> ${year.lesson.options[i]}</label>`;
    }
    lesson = `
      <div class="lesson">
        <h4>This year's idea: ${year.lesson.idea}</h4>
        <p>${year.lesson.text}</p>
        <fieldset class="check-question" id="check-question">
          <legend>Check yourself: ${year.lesson.question}</legend>
          ${options}
          <button type="button" id="check-button" class="button-small">Check my answer</button>
        </fieldset>
        <p id="check-feedback" class="check-feedback" role="status"></p>
      </div>`;
  }

  resultsHeading.textContent = "Year " + result.year + " results";
  resultsDetails.innerHTML = `
    <p class="big-change" aria-hidden="true">${formatMoney(result.startValue)} &rarr; <strong id="count-up">${formatMoney(result.startValue)}</strong></p>
    ${cheerLine(change)}
    <dl class="result-summary">
      <div><dt>Starting value</dt><dd>${formatMoney(result.startValue)}</dd></div>
      ${feeRow}
      <div><dt>Ending value</dt><dd>${formatMoney(result.endValue)}</dd></div>
      <div><dt>Gain or loss</dt><dd>${formatSignedMoney(change)} (${formatSignedPercent(changePercent)})</dd></div>
    </dl>
    <p>${helpedText} ${hurtText}</p>
    ${consequence}
    ${whatIf}
    <p class="hint">${inflationNote}</p>
    <div class="table-wrap" tabindex="0" role="region" aria-label="Year ${result.year} results for each asset">
      <table>
        <thead>
          <tr>
            <th scope="col">Asset</th>
            <th scope="col">Your allocation</th>
            <th scope="col">Invested</th>
            <th scope="col">Return after inflation</th>
            <th scope="col">Gain or loss</th>
            <th scope="col">Ending value</th>
            <th scope="col">Share after the year</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <details class="why math">
      <summary>How was this calculated?</summary>
      <ul class="math-lines">${mathLines(result)}</ul>
    </details>
    ${driftNote}
    <p class="${checkClass}">${check}</p>
    <details class="why">
      <summary>Reveal what mattered this year (you read ${result.newsCorrect} of ${year.news.length} stories correctly)</summary>
      <p class="hint">The fictional story of Year ${result.year}: ${year.theme}.</p>
      <ul class="reveal-list">${reveal}</ul>
    </details>
    ${lesson}`;

  let nextStep = "Next step: review your results and reveal what mattered, then continue to Year " + (result.year + 1) + ".";
  continueButton.textContent = "Continue to Year " + (result.year + 1);
  if (result.year === totalYears) {
    nextStep = "Next step: review your results and reveal what mattered, then see your final result.";
    continueButton.textContent = "See your final result";
  }

  // In Learn and play, Continue waits until the check question is answered
  continueButton.disabled = mode.lessons;
  continueHelp.hidden = !mode.lessons;
  if (mode.lessons) {
    nextStep = "Next step: review your results, then answer the check question to continue.";
  }

  goalPicker.hidden = true;
  newsBox.hidden = true;
  builderBox.hidden = true;
  resultsBox.hidden = false;
  updateStatus("Year " + result.year + " of " + totalYears, nextStep);
  gameStatus.scrollIntoView();
  resultsHeading.focus({ preventScroll: true });
  animateMoney(document.getElementById("count-up"), result.startValue, result.endValue);
}

// Learn and play: checks the answer to this year's question, explains it and unlocks Continue
function checkAnswer() {
  const result = game.history[game.history.length - 1];
  if (game.phase !== "result" || result.quizAnswered) {
    return;
  }

  const feedback = document.getElementById("check-feedback");
  const picked = document.querySelector('input[name="check"]:checked');
  if (picked === null) {
    feedback.textContent = "Pick an answer first.";
    feedback.className = "check-feedback";
    return;
  }

  const lesson = gameScenario.years[result.year - 1].lesson;
  result.quizAnswered = true;
  result.quizRight = Number(picked.value) === lesson.answer;
  if (result.quizRight) {
    feedback.textContent = "Correct. " + lesson.why;
    feedback.className = "check-feedback message message-ok";
  } else {
    feedback.textContent = "Not quite. The answer is: " + lesson.options[lesson.answer] + ". " + lesson.why;
    feedback.className = "check-feedback message message-warning";
  }

  document.getElementById("check-question").disabled = true;
  continueButton.disabled = false;
  continueHelp.hidden = true;
  updateStatus("Year " + result.year + " of " + totalYears, "Next step: continue when you are ready.");
}

// Shows the end-of-game result, the personal goal and the five-year history
function showFinal() {
  const mode = gameModes[game.mode];
  const outcome = finalOutcome(game.value, game.fellBelow);
  const goal = goalResult(game.goal, game.history, game.value, game.fellBelow);

  let rows = "";
  let newsRight = 0;
  let newsTotal = 0;
  let quizRight = 0;
  let ideas = "";
  for (const result of game.history) {
    const changePercent = (result.endValue - result.startValue) / result.startValue * 100;
    newsRight = newsRight + result.newsCorrect;
    newsTotal = newsTotal + result.tags.length;
    let below = "No";
    if (result.belowLine) {
      below = "Yes";
    }
    rows += `
      <tr>
        <th scope="row">Year ${result.year}</th>
        <td>${formatMoney(result.startValue)}</td>
        <td>${formatMoney(result.endValue)}</td>
        <td>${formatSignedPercent(changePercent)}</td>
        <td>${below}</td>
        <td>${result.newsCorrect} of ${result.tags.length}</td>
      </tr>`;

    if (mode.lessons) {
      let mark = "To review";
      if (result.quizRight) {
        mark = "Correct";
        quizRight = quizRight + 1;
      }
      ideas += `<li><strong>${mark}:</strong> ${gameScenario.years[result.year - 1].lesson.idea}</li>`;
    }
  }

  let goalText = "not achieved";
  let goalClass = "message message-warning";
  if (goal.achieved) {
    goalText = "achieved";
    goalClass = "message message-ok";
  }

  let learning = "";
  if (mode.lessons) {
    learning = `
      <h4>What you learned</h4>
      <p>You answered <strong>${quizRight} of ${game.history.length}</strong> check questions correctly.</p>
      <ul class="ideas-list">${ideas}</ul>`;
  }

  finalHeading.textContent = "Final result: " + outcome.title;
  finalDetails.innerHTML = `
    <p class="final-value">Final value: <strong>${formatMoney(game.value)}</strong> in today's money (you started with ${formatMoney(startingValue)})</p>
    <p>Mode: ${mode.name}</p>
    <p>${outcome.text}</p>
    <p class="${goalClass}"><strong>Your goal, ${goalNames[game.goal]}: ${goalText}.</strong> ${goal.text}</p>
    <p>News reading: you read <strong>${newsRight} of ${newsTotal}</strong> stories correctly.</p>
    ${learning}
    <div class="table-wrap" tabindex="0" role="region" aria-label="Five-year results history">
      <table>
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Start</th>
            <th scope="col">End</th>
            <th scope="col">Change</th>
            <th scope="col">Ended below $90,000?</th>
            <th scope="col">News read correctly</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="hint">This was a fictional scenario made up for learning. It does not show how real investments will perform.</p>`;

  goalPicker.hidden = true;
  newsBox.hidden = true;
  builderBox.hidden = true;
  resultsBox.hidden = true;
  finalBox.hidden = false;
  updateStatus("All " + totalYears + " years played", "Next step: read your final result, then press Play again to choose a mode and start over.");
  finalBox.scrollIntoView();
  finalHeading.focus({ preventScroll: true });
  sendScore();
}

// Sends the final value to the online leaderboard and says what happened
async function sendScore() {
  const boardName = boardNames[game.mode];
  const value = toCents(game.value);

  if (leaderboardUrl === "") {
    leaderboardResult.textContent = "The leaderboard is not connected yet, so this score was not saved.";
    return;
  }

  leaderboardResult.textContent = "Saving your score to the " + boardName + " leaderboard...";
  try {
    const answer = await saveScore(game.playerName, game.mode, value);
    const place = "You are number " + answer.rank + " of " + answer.players + " on the " + boardName + " board.";
    if (answer.saved) {
      leaderboardResult.textContent = "Saved, " + game.playerName + ". " + place;
    } else {
      leaderboardResult.textContent = "Your best " + boardName + " game, " + formatMoney(answer.best) +
        ", stays on the board because only each name's best game counts. " + place;
    }
  } catch (error) {
    leaderboardResult.textContent = "Could not reach the leaderboard, so this score was not saved. Check the internet connection.";
  }
}

// ---------- Playing the game ----------

// Starts a fresh game in the chosen mode and clears all balances, decisions, results, goals and risk flags
function startNewGame(modeName, playerName) {
  game = {
    playerName: playerName,  // the name shown on the leaderboard
    mode: modeName,          // "learn", "play" or "expert"
    year: 1,                 // the year being played, from 1 to 5
    value: startingValue,    // current portfolio value, kept at full precision
    phase: "choose",         // "choose" an allocation, see a "result", or "finished"
    step: "goal",            // while choosing: the "goal", "news" or "allocation" screen
    history: [],             // one saved result for each completed year
    fellBelow: false,        // becomes true if any year ends below $90,000
    goal: null,              // the personal goal, fixed when Year 1 is confirmed
    lastAllocation: null,    // the split confirmed last year, for the rebalance button
    proposal: null           // this year's drifted mix, for the hold button
  };

  // Clear the goal choice and start from the game example
  for (const radio of goalPicker.querySelectorAll("input")) {
    radio.checked = false;
  }
  const example = {};
  const allTicked = {};
  for (const asset of gameAssets) {
    example[asset.id] = asset.exampleStart;
    allTicked[asset.id] = true;
  }
  setAllocation(example, allTicked);

  resultsDetails.innerHTML = "";
  finalDetails.innerHTML = "";
  showYear();
}

// Confirming applies one year's returns.
// The phase check means a second click can never apply the same year twice.
function confirmYear() {
  if (game.phase !== "choose") {
    return;
  }

  // Check everything again here, even though the button is greyed out when something is missing
  const portfolio = readPortfolio();
  const tags = readTags();
  const goal = readGoal();
  if (portfolio.total !== 100 || tags.includes(null) || (game.year === 1 && goal === null)) {
    updateConfirmState();
    return;
  }

  game.phase = "result";       // changed first, so nothing below can run twice
  if (game.year === 1) {
    game.goal = goal;          // the personal goal is fixed once Year 1 is confirmed
  }
  setChoicesLocked(true);
  confirmButton.hidden = true;
  confirmHelp.hidden = true;

  // Expert challenge: moving money away from the drifted mix costs a small fee (Year 1 is free)
  const mode = gameModes[game.mode];
  let fee = 0;
  if (mode.tradingCost > 0 && game.proposal !== null) {
    fee = tradingCost(game.value, portfolio.percents, game.proposal, mode.tradingCost);
  }

  const year = gameScenario.years[game.year - 1];
  const result = calculateYear(game.value, portfolio.percents, year.returns, fee);
  result.year = game.year;
  result.belowLine = endsBelowSafetyLine(result.endValue);

  // Score the news reading: "likely matters" is right for relevant stories, "probably noise" for the others
  result.tags = tags;
  result.tagRight = [];
  result.newsCorrect = 0;
  for (let i = 0; i < tags.length; i++) {
    const saidMatters = tags[i] === "matters";
    const right = saidMatters === year.news[i].relevant;
    result.tagRight.push(right);
    if (right) {
      result.newsCorrect = result.newsCorrect + 1;
    }
  }

  // Learning notes that compare with last year's choices (worked out before they are replaced)
  result.consequence = consequenceNote(result, portfolio.percents);
  result.whatIf = whatIfNote(result);
  result.quizAnswered = false;
  result.quizRight = false;

  game.history.push(result);
  game.value = result.endValue;        // next year starts from the new balance
  if (result.belowLine) {
    game.fellBelow = true;
  }
  game.lastAllocation = { percents: portfolio.percents, ticked: portfolio.ticked };

  showResult(result);
}

// Moves on to the next year, or to the final result after Year 5
function continueGame() {
  if (game.phase !== "result") {
    return;
  }

  // In Learn and play, the check question has to be answered first
  const lastResult = game.history[game.history.length - 1];
  if (gameModes[game.mode].lessons && !lastResult.quizAnswered) {
    return;
  }

  if (game.year === totalYears) {
    game.phase = "finished";
    showFinal();
    return;
  }

  // Propose next year's allocation from what the player holds now (the drifted mix)
  const exactShares = {};
  for (const item of lastResult.assets) {
    exactShares[item.id] = item.heldPercent;
  }
  game.proposal = wholePercents(exactShares);
  setAllocation(game.proposal, game.lastAllocation.ticked);

  game.year = game.year + 1;
  game.phase = "choose";
  showYear();
}

// ---------- Buttons and controls ----------

// Listen for changes in each asset's row
for (const asset of gameAssets) {
  const checkbox = control(asset, "check");
  const slider = control(asset, "slider");
  const numberBox = control(asset, "number");

  checkbox.addEventListener("change", function () {
    setRowOn(asset, checkbox.checked);
    updatePortfolio();
  });

  // Moving the slider updates the number box
  slider.addEventListener("input", function () {
    numberBox.value = slider.value;
    updatePortfolio();
  });

  // Typing in the number box updates the slider
  numberBox.addEventListener("input", function () {
    const typed = Number(numberBox.value);
    const clean = cleanPercent(typed);
    slider.value = clean;

    let note = "";
    if (typed !== clean) {
      numberBox.value = clean;
      note = asset.name + " was changed to " + clean + "% because percentages must be whole numbers from 0 to 100.";
    }
    updatePortfolio(note);
  });

  // When the user leaves the box, tidy it up (for example, a blank box becomes 0)
  numberBox.addEventListener("blur", function () {
    numberBox.value = slider.value;
  });
}

// Choosing a mode starts the game
modePicker.addEventListener("click", function (event) {
  const card = event.target.closest("button[data-mode]");
  if (card === null) {
    return;
  }
  // A name is needed for the leaderboard
  const name = cleanName(nameInput.value);
  if (name === "") {
    nameMessage.textContent = "Enter your name or a nickname first. It goes on the leaderboard.";
    nameMessage.hidden = false;
    nameInput.focus();
    return;
  }
  nameMessage.hidden = true;
  rememberName(name);
  startNewGame(card.dataset.mode, name);
});

// Marking a news story or picking a goal can make Confirm ready
newsCards.addEventListener("change", updateConfirmState);
goalPicker.addEventListener("change", function () {
  statusGoal.textContent = goalNames[readGoal()];
  updateConfirmState();
});

// Hold: go back to the drifted mix that was proposed for this year
holdButton.addEventListener("click", function () {
  setAllocation(game.proposal, game.lastAllocation.ticked);
  updatePortfolio("Using the drifted mix (holding).");
});

// Rebalance: go back to the split confirmed last year
rebalanceButton.addEventListener("click", function () {
  setAllocation(game.lastAllocation.percents, game.lastAllocation.ticked);
  updatePortfolio("Rebalanced to last year's split.");
});

// The check question's button is created with the results, so listen on the results box
resultsDetails.addEventListener("click", function (event) {
  if (event.target.id === "check-button") {
    checkAnswer();
  }
});

// A double-click sends two clicks. After the first one the page scrolls to the next step,
// so the second click could land on a different button, checkbox, slider or reveal.
// event.detail is 2 for that second click, so it is ignored on every control in the game.
// "true" means this check runs before the control itself hears the click.
const gameSection = document.getElementById("game");
function ignoreSecondClick(event) {
  if (event.detail > 1 && event.target.closest("input, label, button, summary")) {
    event.preventDefault();
    event.stopPropagation();
  }
}
gameSection.addEventListener("mousedown", ignoreSecondClick, true);
gameSection.addEventListener("click", ignoreSecondClick, true);

// Next and Back move between the steps of a year. Nothing is applied until Confirm.
goalNextButton.addEventListener("click", function () {
  if (game.phase === "choose" && readGoal() !== null) {
    showStep("news");
  }
});
newsBackButton.addEventListener("click", function () {
  if (game.phase === "choose") {
    showStep("goal");
  }
});
newsNextButton.addEventListener("click", function () {
  if (game.phase === "choose" && !readTags().includes(null)) {
    showStep("allocation");
  }
});
allocationBackButton.addEventListener("click", function () {
  if (game.phase === "choose") {
    showStep("news");
  }
});

confirmButton.addEventListener("click", confirmYear);
continueButton.addEventListener("click", continueGame);

// Play again goes back to the mode choice
playAgainButton.addEventListener("click", function () {
  showSetup();
  modePicker.scrollIntoView();
  modeHeading.focus({ preventScroll: true });
});

// When the page opens, ask how the player wants to play
showSetup();
