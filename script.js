// Atlas Finance - Five-Year Investment Game
// The fictional news and returns are in scenario.js. This file has the game rules,
// the calculations and the page logic.

// The four assets. Each year's returns for them are in scenario.js.
// exampleStart is the Year 1 game example, not a recommendation.
const gameAssets = [
  { id: "sp500", name: "S&P 500", description: "Simulated exposure to an index fund tracking large US companies.", color: "#2a6fc4", exampleStart: 40 },
  { id: "bonds", name: "Government bonds", description: "Simulated intermediate-term US government bonds.", color: "#1a9e8f", exampleStart: 30 },
  { id: "gold", name: "Gold", description: "A simulated investment in gold.", color: "#d9a404", exampleStart: 20 },
  { id: "bitcoin", name: "Bitcoin", description: "A simulated investment in Bitcoin, a digital currency.", color: "#d0522d", exampleStart: 10 }
];

// Game rules
const startingValue = 100000;                  // every game starts with $100,000 of pretend money
const safetyLine = 90000;                      // goal: never end a year below this
const totalYears = gameScenario.years.length;  // 5 years

// Parts of the page that this code changes
const assetRows = document.getElementById("asset-rows");
const totalText = document.getElementById("total");
const message = document.getElementById("message");
const chartCanvas = document.getElementById("allocation-chart");
const chartError = document.getElementById("chart-error");
const chartNote = document.getElementById("chart-note");
const chartList = document.getElementById("chart-list");
const statusYear = document.getElementById("status-year");
const statusValue = document.getElementById("status-value");
const statusNext = document.getElementById("status-next");
const newsBox = document.getElementById("news");
const newsHeading = document.getElementById("news-heading");
const newsCards = document.getElementById("news-cards");
const builderBox = document.getElementById("builder");
const allocationFieldset = document.getElementById("allocation");
const allocationLegend = document.getElementById("allocation-legend");
const allocationNote = document.getElementById("allocation-note");
const confirmButton = document.getElementById("confirm-button");
const resultsBox = document.getElementById("results");
const resultsHeading = document.getElementById("results-heading");
const resultsDetails = document.getElementById("results-details");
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

  for (const asset of gameAssets) {
    if (control(asset, "check").checked) {
      const percent = Number(control(asset, "slider").value);
      total = total + percent;
      chosen.push({ id: asset.id, name: asset.name, color: asset.color, percent: percent });
      percents[asset.id] = percent;
    } else {
      percents[asset.id] = 0;
    }
  }

  return { total: total, chosen: chosen, percents: percents };
}

// Refreshes the total, the message, the list, the chart and the confirm button
function updatePortfolio(note) {
  const portfolio = readPortfolio();
  showTotal(portfolio.total, portfolio.chosen.length, note);
  showChart(portfolio.total, portfolio.chosen);

  // Confirming only works while choosing, and only at exactly 100%
  confirmButton.disabled = game.phase !== "choose" || portfolio.total !== 100;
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
//   amount invested in an asset = portfolio value x allocation % / 100
//   asset ending value          = amount invested x (1 + annual return % / 100)
// The new portfolio value is all the ending values added up.
function calculateYear(startValue, percents, returns) {
  const assets = [];
  let endValue = 0;

  for (const asset of gameAssets) {
    const invested = startValue * percents[asset.id] / 100;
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

  return { startValue: startValue, endValue: endValue, assets: assets };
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

// ---------- Showing the game ----------

// Updates the bar at the top of the game: year, money and what to do next
function updateStatus(yearText, nextStep) {
  statusYear.textContent = yearText;
  statusValue.textContent = formatMoney(game.value);
  statusNext.textContent = nextStep;
}

// Shows this year's news and unlocks the allocation
function showYear() {
  const year = gameScenario.years[game.year - 1];

  newsHeading.textContent = "Year " + game.year + " news (fictional)";
  newsCards.innerHTML = "";
  for (const card of year.news) {
    newsCards.innerHTML += `
      <li class="news-card">
        <h4>${card.headline}</h4>
        <p>${card.detail}</p>
      </li>`;
  }

  allocationLegend.textContent = "Choose your Year " + game.year + " allocation";
  if (game.year === 1) {
    allocationNote.textContent = "Game example, not a recommendation: 40% S&P 500, 30% government bonds, 20% gold and 10% Bitcoin. Change it however you like.";
  } else {
    allocationNote.textContent = "Proposed Year " + game.year + " allocation: what you held at the end of Year " + (game.year - 1) +
      " after prices moved, rounded to whole percentages. Keep it, or change it to rebalance. Nothing is applied until you confirm.";
  }
  confirmButton.textContent = "Confirm Year " + game.year + " allocation";

  newsBox.hidden = false;
  builderBox.hidden = false;
  resultsBox.hidden = true;
  finalBox.hidden = true;
  confirmButton.hidden = false;
  allocationFieldset.disabled = false;

  updateStatus("Year " + game.year + " of " + totalYears, "Next step: read the five news stories, then choose your allocation and confirm it.");
  updatePortfolio();
}

// Shows what happened in the year that was just confirmed
function showResult(result) {
  const year = gameScenario.years[result.year - 1];
  const change = result.endValue - result.startValue;
  const changePercent = change / result.startValue * 100;

  let rows = "";
  for (const item of result.assets) {
    rows += `
      <tr>
        <th scope="row">${item.name}</th>
        <td>${item.percent}%</td>
        <td>${formatMoney(item.invested)}</td>
        <td>${signedPercent(item.returnPercent)}</td>
        <td>${formatMoney(item.ending)}</td>
        <td>${item.heldPercent.toFixed(1)}%</td>
      </tr>`;
  }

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

  resultsHeading.textContent = "Year " + result.year + " results";
  resultsDetails.innerHTML = `
    <p class="hint">The fictional story of Year ${result.year}: ${year.theme}.</p>
    <dl class="result-summary">
      <div><dt>Starting value</dt><dd>${formatMoney(result.startValue)}</dd></div>
      <div><dt>Ending value</dt><dd>${formatMoney(result.endValue)}</dd></div>
      <div><dt>Gain or loss</dt><dd>${formatSignedMoney(change)} (${formatSignedPercent(changePercent)})</dd></div>
    </dl>
    <div class="table-wrap" tabindex="0" role="region" aria-label="Year ${result.year} results for each asset">
      <table>
        <thead>
          <tr>
            <th scope="col">Asset</th>
            <th scope="col">Your allocation</th>
            <th scope="col">Invested</th>
            <th scope="col">Simulated return</th>
            <th scope="col">Ending value</th>
            <th scope="col">Share after the year</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${driftNote}
    <p class="${checkClass}">${check}</p>`;

  let nextStep = "Next step: review your results, then continue to Year " + (result.year + 1) + ".";
  continueButton.textContent = "Continue to Year " + (result.year + 1);
  if (result.year === totalYears) {
    nextStep = "Next step: review your results, then see your final result.";
    continueButton.textContent = "See your final result";
  }

  resultsBox.hidden = false;
  updateStatus("Year " + result.year + " of " + totalYears, nextStep);
  resultsBox.scrollIntoView();
  resultsHeading.focus({ preventScroll: true });
}

// Shows the end-of-game result and the five-year history
function showFinal() {
  const outcome = finalOutcome(game.value, game.fellBelow);

  let rows = "";
  for (const result of game.history) {
    const changePercent = (result.endValue - result.startValue) / result.startValue * 100;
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
      </tr>`;
  }

  finalHeading.textContent = "Final result: " + outcome.title;
  finalDetails.innerHTML = `
    <p class="final-value">Final value: <strong>${formatMoney(game.value)}</strong> (you started with ${formatMoney(startingValue)})</p>
    <p>${outcome.text}</p>
    <div class="table-wrap" tabindex="0" role="region" aria-label="Five-year results history">
      <table>
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Start</th>
            <th scope="col">End</th>
            <th scope="col">Change</th>
            <th scope="col">Ended below $90,000?</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="hint">This was a fictional scenario made up for learning. It does not show how real investments will perform.</p>`;

  newsBox.hidden = true;
  builderBox.hidden = true;
  resultsBox.hidden = true;
  finalBox.hidden = false;
  updateStatus("All " + totalYears + " years played", "Next step: read your final result, then press Play again to start over.");
  finalBox.scrollIntoView();
  finalHeading.focus({ preventScroll: true });
}

// ---------- Playing the game ----------

// Starts a fresh game and clears all balances, decisions, results and risk flags
function startNewGame() {
  game = {
    year: 1,                 // the year being played, from 1 to 5
    value: startingValue,    // current portfolio value, kept at full precision
    phase: "choose",         // "choose" an allocation, see a "result", or "finished"
    history: [],             // one saved result for each completed year
    fellBelow: false         // becomes true if any year ends below $90,000
  };

  // Year 1 starts from the game example
  for (const asset of gameAssets) {
    control(asset, "check").checked = true;
    control(asset, "slider").value = asset.exampleStart;
    control(asset, "number").value = asset.exampleStart;
    setRowOn(asset, true);
  }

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

  const portfolio = readPortfolio();
  if (portfolio.total !== 100) {
    message.textContent = "Your allocation must add up to exactly 100% before you can confirm it.";
    message.className = "message message-warning";
    return;
  }

  game.phase = "result";               // changed first, so nothing below can run twice
  allocationFieldset.disabled = true;  // lock the allocation for this year
  confirmButton.hidden = true;

  const year = gameScenario.years[game.year - 1];
  const result = calculateYear(game.value, portfolio.percents, year.returns);
  result.year = game.year;
  result.belowLine = endsBelowSafetyLine(result.endValue);

  game.history.push(result);
  game.value = result.endValue;        // next year starts from the new balance
  if (result.belowLine) {
    game.fellBelow = true;
  }

  showResult(result);
}

// Moves on to the next year, or to the final result after Year 5
function continueGame() {
  if (game.phase !== "result") {
    return;
  }

  if (game.year === totalYears) {
    game.phase = "finished";
    showFinal();
    return;
  }

  // Propose next year's allocation from what the player holds now
  const lastResult = game.history[game.history.length - 1];
  const exactShares = {};
  for (const item of lastResult.assets) {
    exactShares[item.id] = item.heldPercent;
  }
  const proposal = wholePercents(exactShares);
  for (const asset of gameAssets) {
    control(asset, "slider").value = proposal[asset.id];
    control(asset, "number").value = proposal[asset.id];
  }

  game.year = game.year + 1;
  game.phase = "choose";
  showYear();
  newsBox.scrollIntoView();
  newsHeading.focus({ preventScroll: true });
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

// A double-click sends two clicks. After the first one the page scrolls to the next step,
// so the second click could land on a different button, checkbox or slider.
// event.detail is 2 for that second click, so it is ignored on every control in the game.
// "true" means this check runs before the control itself hears the click.
const gameSection = document.getElementById("game");
function ignoreSecondClick(event) {
  if (event.detail > 1 && event.target.closest("input, label, button")) {
    event.preventDefault();
    event.stopPropagation();
  }
}
gameSection.addEventListener("mousedown", ignoreSecondClick, true);
gameSection.addEventListener("click", ignoreSecondClick, true);

confirmButton.addEventListener("click", confirmYear);
continueButton.addEventListener("click", continueGame);

playAgainButton.addEventListener("click", function () {
  startNewGame();
  gameSection.scrollIntoView();
  newsHeading.focus({ preventScroll: true });
});

// Start the first game when the page opens
startNewGame();
