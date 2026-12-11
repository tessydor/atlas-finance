// Atlas Finance - the dot-com years, 1998 to 2002
// The real years, their news and their sources are in history.js. The pixel icons are in icons.js.
// This file has the game rules, the calculations and the page logic.
// Each year has the same steps: read the dated bulletin, keep the stories that seem to matter,
// decide where the money goes while those notes stay visible, then see what really happened.

// ---------- Game rules ----------

const startingValue = 100000;           // every game starts with $100,000 of pretend money
const safetyLine = 90000;               // the Protect goal: never end a year below this
const totalYears = marketYears.length;  // 5 rounds: 1998 to 2002

// The personal goals a player can choose before the first year
const goalNames = { grow: "Grow", protect: "Protect", comeback: "Bounce back" };

// The three ways to play. Each one switches some help on or off.
//   hints: show "How could this matter?" buttons next to the player's notes
//   lessons: a short lesson and a check question after each year
//   askReason: ask which note guided the choice before locking in
//   tradingCost: percent of the money moved that is paid as a fee (Expert only)
const gameModes = {
  learn: { name: "Learn and play", hints: true, lessons: true, askReason: true, tradingCost: 0 },
  play: { name: "Just play", hints: true, lessons: false, askReason: false, tradingCost: 0 },
  expert: { name: "Expert challenge", hints: false, lessons: false, askReason: false, tradingCost: 0.5 }
};

// What $100,000 needed to grow to by the end of 2002 just to buy as much as it did in January 1998
let keepUpValue = startingValue;
for (const year of marketYears) {
  keepUpValue = keepUpValue * (1 + year.inflation / 100);
}

// Achievements: profit is only one way to earn one. "year" ones are checked after every year,
// "final" ones after the last year.
const achievementList = [
  { id: "spread", when: "year", name: "Spread it out", icon: "medal",
    how: "Hold at least four different investments (5% or more each) in one year." },
  { id: "cushion", when: "year", name: "Shock absorber", icon: "shield",
    how: "In a year when the S&P 500 fund loses money, lose less than half as much as it does, or gain." },
  { id: "rider", when: "year", name: "Rode the wave", icon: "computer",
    how: "Grow your portfolio by 25% or more in one year." },
  { id: "harbor", when: "final", name: "Safe harbor", icon: "capitol",
    how: "Never fall more than 20% below your best year-end value so far. Your $100,000 start counts too." },
  { id: "keepup", when: "final", name: "Kept up with prices", icon: "piggy",
    how: "Finish above " + formatWholeMoney(keepUpValue) + ", what $100,000 needed to keep its buying power through 2002." },
  { id: "bounce", when: "final", name: "Bounce back", icon: "bounce",
    how: "Lose money in a year, then finish the game higher than where that year started." },
  { id: "grow", when: "final", name: "Grew it", icon: "sprout",
    how: "Finish above $100,000." }
];

// ---------- Parts of the page that this code changes ----------

const steps = ["name", "mode", "goal", "bulletin", "invest", "reason", "reveal", "final"];
const nameInput = document.getElementById("player-name");
const nameMessage = document.getElementById("name-message");
const gameStatus = document.getElementById("game-status");
const yearSteps = document.getElementById("year-steps");
const statusLine = document.getElementById("status-line");
const ticker = document.getElementById("ticker");
const tickerText = document.getElementById("ticker-text");
const tickerTrack = document.getElementById("ticker-track");
const goalHelp = document.getElementById("goal-help");
const goalNextButton = document.getElementById("goal-next");
const storyList = document.getElementById("story-list");
const bulletinHelp = document.getElementById("bulletin-help");
const bulletinNextButton = document.getElementById("bulletin-next");
const bulletinBackButton = document.getElementById("bulletin-back");
const notesBox = document.getElementById("notes-box");
const mixButtons = document.getElementById("mix-buttons");
const feeNote = document.getElementById("fee-note");
const assetList = document.getElementById("asset-list");
const mixStrip = document.getElementById("mix-strip");
const moneyText = document.getElementById("money-text");
const lockButton = document.getElementById("lock-button");
const reasonOptions = document.getElementById("reason-options");
const reasonNextButton = document.getElementById("reason-next");
const revealBody = document.getElementById("reveal-body");
const continueHelp = document.getElementById("continue-help");
const continueButton = document.getElementById("continue-button");
const finalBody = document.getElementById("final-body");
const leaderboardResult = document.getElementById("leaderboard-result");

// Everything the game remembers between clicks. startNewGame() fills it in.
let game = null;

// ---------- Small helpers ----------

// Rounds a dollar amount to the cent. Comparisons with $90,000 and $100,000 use this,
// so a tiny computer rounding error (like 89,999.99999999) cannot change a result.
function toCents(value) {
  return Math.round(value * 100) / 100;
}

// $104,230.55
function formatMoney(value) {
  return toCents(value).toLocaleString("en-US", { style: "currency", currency: "USD" });
}

// $104,231, for amounts that are easier to read without cents
function formatWholeMoney(value) {
  return Math.round(value).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

// +$10,400.00 or -$9,123.45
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

// +10.40% or -9.03%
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

// +33.1% or -21.4%, for short labels
function shortPercent(value) {
  const rounded = Math.round(value * 10) / 10;
  if (rounded > 0) {
    return "+" + rounded.toFixed(1) + "%";
  }
  return rounded.toFixed(1) + "%";
}

// True when the device asks for less motion
function lessMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function findAsset(id) {
  return marketAssets.find(function (asset) { return asset.id === id; });
}

function findStory(round, id) {
  return marketYears[round].stories.find(function (story) { return story.id === id; });
}

// "January 2, 1998" from "Friday, January 2, 1998"
function shortDate(longDate) {
  return longDate.slice(longDate.indexOf(",") + 2);
}

// A "Sources" tap: a closed details box with links. ids are keys of the sources list in history.js.
function sourceTap(ids, label) {
  let items = "";
  for (const id of ids) {
    const source = sources[id];
    items += `<li><a href="${source.url}" target="_blank" rel="noopener">${source.label}</a></li>`;
  }
  return `<details class="source-tap"><summary>${label || "Source"}</summary><ul>${items}</ul></details>`;
}

// ---------- Calculations ----------

// Works out one year:
//   amount invested in an investment = (portfolio value - trading cost) x its % / 100
//   its ending value                 = amount invested x (1 + that year's return % / 100)
// The new portfolio value is all the ending values added up. The trading cost is only used in
// the Expert challenge; it is 0 everywhere else.
function calculateYear(startValue, percents, returns, fee) {
  const investable = startValue - fee;
  const assets = [];
  let endValue = 0;

  for (const asset of marketAssets) {
    const invested = investable * percents[asset.id] / 100;
    const ending = invested * (1 + returns[asset.id] / 100);
    endValue = endValue + ending;
    assets.push({
      id: asset.id,
      name: asset.name,
      percent: percents[asset.id],
      invested: invested,
      returnPercent: returns[asset.id],
      ending: ending,
      change: ending - invested
    });
  }

  // Prices moved, so each investment's share of the portfolio has changed ("drift")
  for (const item of assets) {
    item.heldPercent = endValue > 0 ? item.ending / endValue * 100 : 0;
  }

  return { startValue: startValue, fee: fee, endValue: endValue, assets: assets };
}

// Expert challenge: moving money costs a percentage of the amount moved. The amount moved is half
// of all the percentage changes added up, because every dollar sold is bought somewhere else.
function tradingCost(value, percents, proposal, costPercent) {
  let changed = 0;
  for (const asset of marketAssets) {
    changed = changed + Math.abs(percents[asset.id] - proposal[asset.id]);
  }
  const moved = value * (changed / 2) / 100;
  return moved * costPercent / 100;
}

// Turns exact shares (like 42.73, 27.44, ...) into whole numbers that add up to exactly 100.
// Round every share down, then give the missing points one at a time to the largest leftover
// decimals. On a tie the investment listed first wins, so the result is always the same.
function wholePercents(exactShares) {
  const result = {};
  const leftovers = [];
  let used = 0;

  for (const asset of marketAssets) {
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
    biggest.part = -1;   // each investment gets at most one extra point
    missing = missing - 1;
  }
  return result;
}

// An allocation with every investment at 0%
function emptyMix() {
  const mix = {};
  for (const asset of marketAssets) {
    mix[asset.id] = 0;
  }
  return mix;
}

// The game example (40% S&P 500 fund, 30% bonds, 20% gold, 10% tech). Not a recommendation.
function exampleMix() {
  const mix = {};
  for (const asset of marketAssets) {
    mix[asset.id] = asset.exampleStart;
  }
  return mix;
}

function totalPercent(percents) {
  let total = 0;
  for (const asset of marketAssets) {
    total = total + percents[asset.id];
  }
  return total;
}

// The year with the biggest percentage loss (or smallest gain)
function worstYear(history) {
  let worst = history[0];
  for (const result of history) {
    if (result.endValue / result.startValue < worst.endValue / worst.startValue) {
      worst = result;
    }
  }
  return worst;
}

// The largest percentage drop from an earlier high point. High points are year-end values,
// and the starting $100,000 counts as one too.
function largestDrop(history) {
  let peak = { label: "the start", value: startingValue };
  let drop = { percent: 0, from: null, to: null };
  for (const result of history) {
    const change = (result.endValue / peak.value - 1) * 100;
    if (change < drop.percent) {
      drop = { percent: change, from: peak.label, to: "the end of " + result.year, fromValue: peak.value, toValue: result.endValue };
    }
    if (result.endValue > peak.value) {
      peak = { label: "the end of " + result.year, value: result.endValue };
    }
  }
  return drop;
}

// Plays the five real years with a fixed plan, for the "other paths" on the final screen.
// rebalance: true goes back to the same mix every year; false keeps the drifted mix.
function simulatePlan(mix, rebalance) {
  let value = startingValue;
  let percents = mix;
  for (const year of marketYears) {
    const result = calculateYear(value, percents, year.returns, 0);
    value = result.endValue;
    if (!rebalance) {
      const shares = {};
      for (const item of result.assets) {
        shares[item.id] = item.heldPercent;
      }
      percents = shares;   // exact drift, so "hold" really means "never trade"
    }
  }
  return value;
}

// Judges the personal goal the player chose before the first year
function goalResult(goal, history, finalValue, fellBelow) {
  if (goal === "grow") {
    if (toCents(finalValue) > startingValue) {
      return { achieved: true, text: "You finished above $100,000." };
    }
    return { achieved: false, text: "You finished at " + formatMoney(finalValue) + ", not above $100,000." };
  }
  if (goal === "protect") {
    if (!fellBelow) {
      return { achieved: true, text: "No year ended below $90,000." };
    }
    return { achieved: false, text: "At least one year ended below $90,000." };
  }
  // Bounce back: after the worst year, finish higher than where that year started
  const worst = worstYear(history);
  if (toCents(worst.endValue) >= toCents(worst.startValue)) {
    return { achieved: false, text: "You never had a losing year, so there was nothing to bounce back from." };
  }
  if (worst.year === marketYears[totalYears - 1].year) {
    return { achieved: false, text: "Your worst year was the last one, " + worst.year + ", so there was no time left to recover." };
  }
  if (toCents(finalValue) > toCents(worst.startValue)) {
    return { achieved: true, text: "Your worst year was " + worst.year + ". You started it with " + formatMoney(worst.startValue) + " and finished the game higher, at " + formatMoney(finalValue) + "." };
  }
  return { achieved: false, text: "Your worst year was " + worst.year + ". You started it with " + formatMoney(worst.startValue) + " but finished the game at " + formatMoney(finalValue) + "." };
}

// Checks the "year" achievements after a year and returns the ones earned for the first time
function yearAchievements(result, round) {
  const earned = [];
  const year = marketYears[round];
  let held = 0;
  for (const item of result.assets) {
    if (item.percent >= 5) {
      held = held + 1;
    }
  }
  const yearPercent = (result.endValue / result.startValue - 1) * 100;
  const sp500Percent = year.returns.sp500;

  if (held >= 4) {
    earned.push("spread");
  }
  if (sp500Percent < 0 && yearPercent > sp500Percent / 2) {
    earned.push("cushion");
  }
  if (yearPercent >= 25) {
    earned.push("rider");
  }
  return earned.filter(function (id) { return !(id in game.achievements); });
}

// Checks the "final" achievements at the end of the game
function finalAchievements() {
  const earned = [];
  if (largestDrop(game.history).percent >= -20) {
    earned.push("harbor");
  }
  if (toCents(game.value) > toCents(keepUpValue)) {
    earned.push("keepup");
  }
  const worst = worstYear(game.history);
  if (toCents(worst.endValue) < toCents(worst.startValue) && worst.year !== marketYears[totalYears - 1].year &&
      toCents(game.value) > toCents(worst.startValue)) {
    earned.push("bounce");
  }
  if (toCents(game.value) > startingValue) {
    earned.push("grow");
  }
  return earned.filter(function (id) { return !(id in game.achievements); });
}

function achievementById(id) {
  return achievementList.find(function (a) { return a.id === id; });
}

// ---------- Showing one step at a time ----------

function showStep(name) {
  for (const step of steps) {
    document.getElementById("step-" + step).hidden = step !== name;
  }
  const inGame = name !== "name" && name !== "mode";
  gameStatus.hidden = !inGame;
  ticker.hidden = !inGame || name === "goal";
  if (inGame) {
    updateStatus();
  }

  // Start each step at the top, with the step's question in focus for keyboard and screen readers
  window.scrollTo(0, 0);
  const title = document.querySelector("#step-" + name + " .step-title");
  if (title) {
    title.focus({ preventScroll: true });
  }
}

// The five years at the top, and one line with the portfolio value, goal and mode
function updateStatus() {
  let items = "";
  for (let i = 0; i < totalYears; i++) {
    let cls = "year-step";
    if (i < game.history.length) {
      cls += " year-done";
    } else if (i === game.round && game.phase !== "finished") {
      cls += " year-now";
    }
    items += `<li class="${cls}">${marketYears[i].year}</li>`;
  }
  yearSteps.innerHTML = items;

  let goal = "not chosen yet";
  if (game.goal !== null) {
    goal = goalNames[game.goal];
  }
  statusLine.innerHTML = `<strong>${escapeHtml(game.playerName)}</strong> &middot; Portfolio <strong>${formatMoney(game.value)}</strong> &middot; Goal: ${goal} &middot; ${gameModes[game.mode].name}`;
}

// The market ticker. "known" shows the latest prices on the bulletin date (the end of the
// previous year). "yearEnd" shows where the year finished, after the player has locked in.
function showTicker(round, view) {
  const year = marketYears[round];
  let data = year.known;
  let label = "Markets at the " + year.known.lastYear + " close";
  let inflation = `Inflation ${year.known.inflation.toFixed(1)}% (${year.known.inflationMonth})`;
  if (view === "yearEnd") {
    data = year.yearEnd;
    label = "Markets at the " + year.year + " close";
    inflation = `Inflation in ${year.year} ${year.inflation.toFixed(1)}%`;
  }

  function change(value) {
    const arrow = value >= 0 ? "&#9650;" : "&#9660;";
    const cls = value >= 0 ? "tick-up" : "tick-down";
    return `<span class="${cls}">${arrow}${Math.abs(value).toFixed(1)}%</span>`;
  }

  const items = [
    `<span class="tick-label">${label}:</span>`,
    `S&amp;P 500 ${data.sp500Level.toFixed(2)} ${change(data.sp500Change)}`,
    `Nasdaq-100 ${data.nasdaq100Level.toLocaleString("en-US", { minimumFractionDigits: 2 })} ${change(data.nasdaq100Change)}`,
    `Gold $${data.goldPrice.toFixed(2)} ${change(data.goldChange)}`,
    `10-yr Treasury ${data.bondYield.toFixed(2)}%`,
    `Fed rate ${data.fedRate.toFixed(2)}%`,
    inflation
  ];
  const line = items.map(function (item) { return `<span class="tick">${item}</span>`; }).join("");
  // Two copies side by side make the scrolling loop seamless. Without motion only the first shows.
  tickerTrack.innerHTML = `<span class="ticker-copy">${line}</span><span class="ticker-copy ticker-copy-2">${line}</span>`;
  tickerText.textContent = "Market ticker. " + tickerTrack.querySelector(".ticker-copy").textContent;
  ticker.classList.remove("ticker-flash");
  if (view === "yearEnd" && !lessMotion()) {
    void ticker.offsetWidth;            // restart the flash animation
    ticker.classList.add("ticker-flash");
  }
}

// ---------- Setup: name and mode ----------

function showNameStep() {
  nameInput.value = rememberedName();
  nameMessage.hidden = true;
  showStep("name");
}

function nameNext() {
  const name = cleanName(nameInput.value);
  if (name === "") {
    nameMessage.textContent = "Type a name or nickname first. It goes on the leaderboard.";
    nameMessage.hidden = false;
    nameInput.focus();
    return;
  }
  nameMessage.hidden = true;
  rememberName(name);
  showStep("mode");
}

// Starts a fresh game in the chosen mode
function startNewGame(modeName) {
  game = {
    playerName: cleanName(nameInput.value),
    mode: modeName,
    goal: null,
    round: 0,                 // 0 = 1998 ... 4 = 2002
    value: startingValue,     // kept at full precision
    phase: "choose",          // "choose", "result" or "finished"
    kept: [],                 // ids of the stories kept this year
    reason: null,             // the note that guided the choice (Learn and play)
    percents: emptyMix(),     // the allocation being built
    proposal: null,           // this year's drifted mix, from the year before
    lastAllocation: null,     // last year's chosen mix
    history: [],              // one saved result per finished year
    fellBelow: false,         // true if any year ends below $90,000
    achievements: {},         // achievement id -> the year it was earned
    quizAnswered: false
  };
  for (const radio of document.querySelectorAll('input[name="goal"]')) {
    radio.checked = false;
  }
  goalNextButton.disabled = true;
  goalHelp.textContent = "Pick a goal to continue.";
  showStep("goal");
}

// ---------- Step: goal ----------

function readGoal() {
  const picked = document.querySelector('input[name="goal"]:checked');
  return picked === null ? null : picked.value;
}

// ---------- Step: the bulletin ----------

function showBulletin() {
  const year = marketYears[game.round];
  const mode = gameModes[game.mode];
  document.getElementById("bulletin-eyebrow").textContent = shortDate(year.bulletinDate) + " · Year " + (game.round + 1) + " of " + totalYears;
  document.getElementById("bulletin-date").textContent = year.bulletinDate;
  let intro = "Here is the news investors could read this morning. Keep the stories you think could matter for your money. You'll take them with you to the next screen.";
  if (!mode.lessons) {
    intro = "This morning's news. Keep the stories you want to take with you.";
  }
  document.getElementById("bulletin-intro").textContent = intro;

  let html = "";
  for (const story of year.stories) {
    const kept = game.kept.includes(story.id);
    html += `
      <li class="story${kept ? " story-kept" : ""}" data-story="${story.id}">
        <p class="story-when">${story.when}</p>
        <h3 class="story-headline">${story.headline}</h3>
        <p class="story-detail">${story.detail}</p>
        <div class="story-actions">
          <button type="button" class="keep-button" data-keep="${story.id}" aria-pressed="${kept}">
            ${pixelIcon("bookmark", 18)}<span>${kept ? "Kept" : "Keep this story"}</span>
          </button>
          ${sourceTap(story.sources, "Source")}
        </div>
      </li>`;
  }
  storyList.innerHTML = html;

  // Sources for the ticker numbers and every story of the bulletin, in one list
  const ids = ["damodaran", "nasdaq100", "treasury", "fedRates", "cpi"];
  for (const story of year.stories) {
    for (const id of story.sources) {
      if (!ids.includes(id)) {
        ids.push(id);
      }
    }
  }
  document.getElementById("bulletin-sources").innerHTML = ids.map(function (id) {
    return `<li><a href="${sources[id].url}" target="_blank" rel="noopener">${sources[id].label}</a></li>`;
  }).join("");

  bulletinBackButton.hidden = game.round !== 0;
  updateBulletinState();
  showTicker(game.round, "known");
  showStep("bulletin");
}

function toggleKeep(storyId) {
  if (game.phase !== "choose") {
    return;
  }
  if (game.kept.includes(storyId)) {
    game.kept = game.kept.filter(function (id) { return id !== storyId; });
  } else {
    game.kept.push(storyId);
  }
  // Keep the notes in the bulletin's order
  const order = marketYears[game.round].stories.map(function (s) { return s.id; });
  game.kept.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });

  const card = storyList.querySelector(`[data-story="${storyId}"]`);
  const kept = game.kept.includes(storyId);
  card.classList.toggle("story-kept", kept);
  const button = card.querySelector(".keep-button");
  button.setAttribute("aria-pressed", String(kept));
  button.querySelector("span").textContent = kept ? "Kept" : "Keep this story";
  updateBulletinState();
}

function updateBulletinState() {
  const count = game.kept.length;
  bulletinNextButton.textContent = "Next: where will your money go?";
  bulletinNextButton.disabled = count === 0;
  if (count === 0) {
    bulletinHelp.textContent = "Keep at least one story to take with you.";
  } else if (count === 1) {
    bulletinHelp.textContent = "1 story kept.";
  } else {
    bulletinHelp.textContent = count + " stories kept.";
  }
}

// ---------- Step: where the money goes ----------

function showInvest() {
  const year = marketYears[game.round];
  const mode = gameModes[game.mode];
  document.getElementById("invest-eyebrow").textContent = shortDate(year.bulletinDate) + " · Your decision";
  document.getElementById("invest-title").textContent = "Where will you put your " + formatWholeMoney(game.value) + "?";

  let intro = "Move a slider or type a percentage. You'll see the dollars next to each investment and how much is left to place.";
  if (game.round > 0) {
    intro = "Your money moved with prices last year, so your mix has shifted. Keep it as it is, go back to last year's split, or change it.";
  }
  document.getElementById("invest-intro").textContent = intro;

  // The kept stories, in short, with a link to the investment each one is about
  let notes = "";
  for (const id of game.kept) {
    const story = findStory(game.round, id);
    const asset = findAsset(story.asset);
    notes += `<li>${pixelIcon("bookmark", 14)} <span>${story.headline}</span> <a href="#asset-${asset.id}" class="note-link">About ${asset.name}</a></li>`;
  }
  notesBox.innerHTML = `<h3>Your notes from the bulletin</h3><ul>${notes}</ul>` +
    (mode.hints ? `<p class="hint">Each note also sits next to the investment it is about, with an optional hint.</p>` : "") +
    `<button type="button" class="button-small" data-back>Back to the news</button>`;

  // Quick mixes
  if (game.round === 0) {
    mixButtons.innerHTML = `<button type="button" class="button-small" data-mix="example">Start from an example mix</button>
      <button type="button" class="button-small" data-mix="clear">Clear all</button>`;
  } else {
    mixButtons.innerHTML = `<button type="button" class="button-small" data-mix="hold">Keep what you have</button>
      <button type="button" class="button-small" data-mix="rebalance">Back to last year's split</button>`;
  }

  feeNote.hidden = !(mode.tradingCost > 0 && game.proposal !== null);

  // One card per investment
  let html = "";
  for (const asset of marketAssets) {
    const percent = game.percents[asset.id];
    const lastReturn = year.known.lastReturns[asset.id];
    let rowNotes = "";
    for (const id of game.kept) {
      const story = findStory(game.round, id);
      if (story.asset === asset.id) {
        rowNotes += `
          <div class="row-note">
            <p>${pixelIcon("bookmark", 14)} <span class="row-note-label">Your note:</span> ${story.headline}</p>
            ${mode.hints ? `<button type="button" class="hint-toggle" data-hint="${story.id}" aria-expanded="false">How could this matter?</button>
            <p class="hint-text" id="hint-${story.id}" hidden>${story.hint}</p>` : ""}
          </div>`;
      }
    }
    html += `
      <div class="asset-card${rowNotes ? " asset-noted" : ""}" id="asset-${asset.id}">
        <div class="asset-head">
          <span class="asset-icon">${pixelIcon(asset.icon, 44)}</span>
          <div class="asset-words">
            <h3 class="asset-name"><span class="swatch" style="background-color: ${asset.color}"></span>${asset.name}</h3>
            <p class="asset-line">${asset.oneLiner}</p>
          </div>
          <span class="last-year ${lastReturn < 0 ? "last-down" : "last-up"}">In ${year.known.lastYear}: ${shortPercent(lastReturn)}</span>
        </div>
        <details class="more-tap">
          <summary>What is this?</summary>
          <p>${asset.more}</p>
          <p><strong>Tracks:</strong> ${asset.tracks}.</p>
          <p><strong>Last year (${year.known.lastYear}):</strong> ${formatSignedPercent(lastReturn)}.</p>
          ${asset.source ? `<p><strong>Source:</strong> <a href="${sources[asset.source].url}" target="_blank" rel="noopener">${sources[asset.source].label}</a></p>` : ""}
        </details>
        ${rowNotes}
        <div class="amount-line">
          <label class="visually-hidden" for="slider-${asset.id}">${asset.name}, percent of your money</label>
          <input type="range" id="slider-${asset.id}" data-asset="${asset.id}" min="0" max="100" step="1" value="${percent}">
          <span class="percent-box">
            <input type="number" id="number-${asset.id}" data-asset="${asset.id}" min="0" max="100" step="1" inputmode="numeric" value="${percent}" aria-label="${asset.name}, percent">
            <span>%</span>
          </span>
          <output class="dollars" id="dollars-${asset.id}" for="slider-${asset.id}"></output>
          <button type="button" class="add-rest" data-rest="${asset.id}" hidden>Put the rest here</button>
        </div>
      </div>`;
  }
  assetList.innerHTML = html;
  updateMoney();
  showStep("invest");
}

// Turns typed text into a whole number from 0 to 100
function cleanPercent(typed) {
  const number = Math.round(Number(typed));
  if (!isFinite(number) || number < 0) {
    return 0;
  }
  if (number > 100) {
    return 100;
  }
  return number;
}

function setPercent(assetId, percent) {
  game.percents[assetId] = percent;
  document.getElementById("slider-" + assetId).value = percent;
  document.getElementById("number-" + assetId).value = percent;
}

function setMix(mix) {
  for (const asset of marketAssets) {
    setPercent(asset.id, mix[asset.id]);
  }
  updateMoney();
}

// Updates the dollars next to every investment, the money bar and the lock button
function updateMoney() {
  const value = game.value;
  const total = totalPercent(game.percents);
  const placed = value * total / 100;
  const left = value - placed;

  // The colored strip: one piece per investment, and grey for money not placed yet
  let strip = "";
  for (const asset of marketAssets) {
    const percent = game.percents[asset.id];
    document.getElementById("dollars-" + asset.id).textContent = "= " + formatWholeMoney(value * percent / 100);
    const restButton = assetList.querySelector(`[data-rest="${asset.id}"]`);
    restButton.hidden = !(total < 100);
    restButton.textContent = "Put the rest here (" + (100 - total) + "%)";
    document.getElementById("asset-" + asset.id).classList.toggle("asset-chosen", percent > 0);
    if (percent > 0) {
      strip += `<span style="width: ${Math.min(percent, 100)}%; background-color: ${asset.color}"></span>`;
    }
  }
  if (total < 100) {
    strip += `<span class="strip-left" style="width: ${100 - total}%"></span>`;
  }
  mixStrip.innerHTML = strip;

  const mode = gameModes[game.mode];
  let fee = 0;
  if (mode.tradingCost > 0 && game.proposal !== null && total === 100) {
    fee = tradingCost(value, game.percents, game.proposal, mode.tradingCost);
    feeNote.textContent = "Expert rule: moving money away from what you already hold costs 0.5% of the amount moved. Your changes cost " + formatMoney(fee) + " so far.";
  } else if (mode.tradingCost > 0 && game.proposal !== null) {
    feeNote.textContent = "Expert rule: moving money away from what you already hold costs 0.5% of the amount moved.";
  }

  if (total === 100) {
    moneyText.innerHTML = `<strong>All ${formatWholeMoney(value)} placed.</strong> Ready when you are.`;
  } else if (total < 100) {
    moneyText.innerHTML = `<strong>${formatWholeMoney(placed)}</strong> placed &middot; <strong>${formatWholeMoney(left)}</strong> left to place (${100 - total}%)`;
  } else {
    moneyText.innerHTML = `<strong>You've placed ${formatWholeMoney(-left)} too much</strong> (${total}%). Lower something by ${total - 100}%.`;
  }
  moneyText.classList.toggle("money-ready", total === 100);
  moneyText.classList.toggle("money-over", total > 100);

  lockButton.textContent = mode.askReason ? "Next: lock in my choices" : "Lock in my " + formatWholeMoney(value);
  lockButton.disabled = total !== 100 || game.phase !== "choose";
}

// ---------- Step (Learn and play): which note guided the choice ----------

function showReason() {
  // If the player went back and un-kept the story they had picked, they pick again
  if (game.reason !== null && game.reason !== "none" && !game.kept.includes(game.reason)) {
    game.reason = null;
  }
  let html = `<legend class="visually-hidden">The note that guided you most</legend>`;
  for (const id of game.kept) {
    const story = findStory(game.round, id);
    const asset = findAsset(story.asset);
    const percent = game.percents[asset.id];
    html += `
      <label class="reason-card">
        <input type="radio" name="reason" value="${story.id}"${game.reason === story.id ? " checked" : ""}>
        <span><strong>${story.headline}</strong>
        <span class="reason-meta">About ${asset.name}: you put ${percent}% there (${formatWholeMoney(game.value * percent / 100)}).</span></span>
      </label>`;
  }
  html += `
    <label class="reason-card">
      <input type="radio" name="reason" value="none"${game.reason === "none" ? " checked" : ""}>
      <span><strong>None of them</strong> <span class="reason-meta">I mostly spread my money out.</span></span>
    </label>`;
  reasonOptions.innerHTML = html;
  reasonNextButton.textContent = "Lock in and see " + marketYears[game.round].year;
  reasonNextButton.disabled = game.reason === null;
  showStep("reason");
}

// ---------- Locking in a year ----------

function lockIn() {
  if (game.phase !== "choose" || totalPercent(game.percents) !== 100) {
    return;
  }
  game.phase = "result";   // changed first, so a second click can never apply the year twice

  const year = marketYears[game.round];
  const mode = gameModes[game.mode];
  let fee = 0;
  if (mode.tradingCost > 0 && game.proposal !== null) {
    fee = tradingCost(game.value, game.percents, game.proposal, mode.tradingCost);
  }

  const percents = Object.assign({}, game.percents);
  const result = calculateYear(game.value, percents, year.returns, fee);
  result.year = year.year;
  result.round = game.round;
  result.percents = percents;
  result.kept = game.kept.slice();
  result.reason = game.reason;
  result.belowLine = toCents(result.endValue) < safetyLine;
  result.quizRight = false;

  // The note to bring back after the year: the one the player picked, or otherwise the kept
  // story whose investment changed the player's money the most
  let featured = null;
  if (game.reason !== null && game.reason !== "none") {
    featured = game.reason;
  } else {
    let biggest = -1;
    for (const id of game.kept) {
      const story = findStory(game.round, id);
      const item = result.assets.find(function (a) { return a.id === story.asset; });
      if (Math.abs(item.change) > biggest) {
        biggest = Math.abs(item.change);
        featured = id;
      }
    }
  }
  result.featured = featured;

  game.history.push(result);
  game.value = result.endValue;
  if (result.belowLine) {
    game.fellBelow = true;
  }
  game.lastAllocation = percents;

  result.newAchievements = yearAchievements(result, game.round);
  for (const id of result.newAchievements) {
    game.achievements[id] = year.year;
  }

  showReveal(result);
}

// ---------- Step: what happened ----------

// Counts the big number from the old value to the new one in about a second
function animateMoney(element, from, to, done) {
  if (lessMotion()) {
    element.textContent = formatMoney(to);
    if (done) {
      done();
    }
    return;
  }
  const startTime = performance.now();
  function step(now) {
    // The first frame's time can be a little earlier than startTime, so keep progress between 0 and 1.
    const progress = Math.max(0, Math.min((now - startTime) / 1100, 1));
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = formatMoney(from + (to - from) * eased);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else if (done) {
      done();
    }
  }
  requestAnimationFrame(step);
}

// A row of square "pixels", like a 1990s bar chart. Losses grow to the left, gains to the right.
function pixelBar(change, biggest) {
  const blocksPerSide = 12;
  let count = biggest > 0 ? Math.round(Math.abs(change) / biggest * blocksPerSide) : 0;
  if (count === 0 && Math.abs(change) >= 1) {
    count = 1;
  }
  let left = "";
  let right = "";
  for (let i = 0; i < blocksPerSide; i++) {
    const delay = `style="animation-delay: ${0.9 + i * 0.04}s"`;
    // Losses fill from the middle outwards, so the bar's right end touches the middle line
    const lossOn = change < 0 && i >= blocksPerSide - count;
    const gainOn = change > 0 && i < count;
    left += `<span class="px${lossOn ? " px-loss" : ""}" ${lossOn ? `style="animation-delay: ${0.9 + (blocksPerSide - 1 - i) * 0.04}s"` : ""}></span>`;
    right += `<span class="px${gainOn ? " px-gain" : ""}" ${gainOn ? delay : ""}></span>`;
  }
  return `<span class="px-bar" aria-hidden="true"><span class="px-side px-left">${left}</span><span class="px-mid"></span><span class="px-side px-right">${right}</span></span>`;
}

function showReveal(result) {
  const round = result.round;
  const year = marketYears[round];
  const mode = gameModes[game.mode];
  const change = result.endValue - result.startValue;
  const changePercent = change / result.startValue * 100;
  const gained = toCents(change) > 0;
  const lost = toCents(change) < 0;

  document.getElementById("reveal-eyebrow").textContent = shortDate(year.endDate) + " · Results";
  document.getElementById("reveal-title").textContent = year.year + " is over. Here's what happened.";

  // Which investment changed the player's money the most, in dollars
  const held = result.assets.filter(function (a) { return a.percent > 0; });
  let mover = held[0];
  for (const item of held) {
    if (Math.abs(item.change) > Math.abs(mover.change)) {
      mover = item;
    }
  }
  const moverAsset = findAsset(mover.id);
  let biggest = 0;
  for (const item of held) {
    biggest = Math.max(biggest, Math.abs(item.change));
  }

  // 1. The score: the portfolio counts from its old value to its new one
  let mood = "An even year.";
  if (gained) {
    mood = changePercent >= 15 ? "Great year!" : "Good year!";
  } else if (lost) {
    mood = "Rough year.";
  }
  let html = `
    <div class="window score-window ${gained ? "score-gain" : lost ? "score-loss" : ""}">
      <div class="window-bar"><span>portfolio_${year.year}.exe</span><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>
      <div class="window-body">
        <p class="score-mood">${mood}</p>
        <p class="score-count" aria-hidden="true">${formatMoney(result.startValue)} &rarr; <strong id="count-up">${formatMoney(result.startValue)}</strong></p>
        <p class="score-change">${formatSignedMoney(change)} <span>(${formatSignedPercent(changePercent)})</span></p>
        <p class="visually-hidden">Your portfolio went from ${formatMoney(result.startValue)} to ${formatMoney(result.endValue)}, a change of ${formatSignedMoney(change)} or ${formatSignedPercent(changePercent)}.</p>
        ${gained ? `<span class="sparkles" aria-hidden="true">${"<i></i>".repeat(12)}</span>` : ""}
      </div>
    </div>`;

  // 2. The biggest mover, and a pixel bar for every investment the player held
  let bars = "";
  for (const item of held) {
    const asset = findAsset(item.id);
    bars += `
      <li class="${item.id === mover.id ? "bar-top" : ""}">
        <span class="bar-icon">${pixelIcon(asset.icon, 22)}</span>
        <span class="bar-name">${asset.name} <small>${item.percent}% &middot; ${formatSignedPercent(item.returnPercent)}</small></span>
        ${pixelBar(item.change, biggest)}
        <span class="bar-money ${item.change < 0 ? "money-down" : "money-up"}">${formatSignedMoney(item.change)}</span>
      </li>`;
  }
  let moverText = `<strong>${moverAsset.name} added ${formatMoney(mover.change)}</strong>
    Your ${formatWholeMoney(mover.invested)} there grew by ${mover.returnPercent.toFixed(2)}%.`;
  if (toCents(mover.change) < 0) {
    moverText = `<strong>${moverAsset.name} took away ${formatMoney(-mover.change)}</strong>
      Your ${formatWholeMoney(mover.invested)} there shrank by ${Math.abs(mover.returnPercent).toFixed(2)}%.`;
  } else if (toCents(mover.change) === 0) {
    moverText = `<strong>Nothing moved</strong> Your money was in cash, which stays the same number of dollars.`;
  }
  html += `
    <div class="window mover-window">
      <div class="window-bar"><span>biggest_mover.gif</span><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>
      <div class="window-body">
        <div class="mover-top">
          <span class="mover-icon">${pixelIcon(moverAsset.icon, 56)}</span>
          <p><span class="mover-label">Biggest mover</span>${moverText}</p>
        </div>
        <ul class="bar-list">${bars}</ul>
        ${result.fee > 0 ? `<p class="hint">Trading cost paid before the year started: ${formatMoney(result.fee)}.</p>` : ""}
      </div>
    </div>`;

  // 3. The handoff: the player's note, their choice, and what actually happened
  if (result.featured !== null) {
    const story = findStory(round, result.featured);
    const asset = findAsset(story.asset);
    const item = result.assets.find(function (a) { return a.id === story.asset; });
    let choice = `You put <strong>${item.percent}% (${formatWholeMoney(item.invested)})</strong> in ${asset.name}.`;
    let outcome = `That money ${item.change >= 0 ? "grew" : "shrank"} to <strong>${formatMoney(item.ending)}</strong> (${formatSignedMoney(item.change)}).`;
    if (item.percent === 0) {
      choice = `You put <strong>nothing</strong> in ${asset.name}.`;
      outcome = `So this story did not change your money. ${asset.name} returned ${formatSignedPercent(item.returnPercent)} this year.`;
    }
    const intro = result.reason === story.id ? "You said this note guided you most" : "One of your notes";
    html += `
      <div class="handoff">
        <p class="handoff-label">${intro}</p>
        <div class="handoff-row">
          <div class="handoff-step"><span class="handoff-tag">Your note, ${shortDate(year.bulletinDate)}</span><p>${pixelIcon("bookmark", 14)} ${story.headline}</p></div>
          <div class="handoff-step"><span class="handoff-tag">Your choice</span><p>${pixelIcon(asset.icon, 18)} ${choice}</p></div>
          <div class="handoff-step handoff-result"><span class="handoff-tag">What happened</span><p>${story.after}</p><p>${outcome}</p></div>
        </div>
        ${allStoriesBox(year, result)}
      </div>`;
  }

  // 4. A losing year gets a clear reason and a reason to keep going
  if (lost) {
    const worstItem = held.reduce(function (a, b) { return b.change < a.change ? b : a; });
    let why = "";
    if (toCents(worstItem.change) < 0) {
      const worstAsset = findAsset(worstItem.id);
      // Explain with a story about that investment, unless the note above already told that story
      const story = year.stories.find(function (s) { return s.asset === worstItem.id && s.id !== result.featured; });
      why = `Most of the loss came from <strong>${worstAsset.name}</strong>: your ${formatWholeMoney(worstItem.invested)} there fell ${Math.abs(worstItem.returnPercent).toFixed(2)}% (${formatSignedMoney(worstItem.change)}).${story ? " " + story.after : ""}`;
    } else {
      why = `None of your investments lost money. The loss is the ${formatMoney(result.fee)} trading cost you paid for moving money in January.`;
    }
    html += `
      <div class="loss-card">
        <h3>Why you lost money</h3>
        <p>${why}</p>
        <h3>Why keep going</h3>
        <p>${keepGoingText(result)}</p>
      </div>`;
  }

  // 5. Goal progress and achievements earned this year
  html += goalProgressBox(result);

  // 6. Every investment's real return this year, with what it tracks
  let rows = "";
  for (const item of result.assets) {
    const asset = findAsset(item.id);
    rows += `
      <tr>
        <th scope="row"><span class="table-icon">${pixelIcon(asset.icon, 18)}</span>${asset.name}<small>Tracks ${asset.tracks}</small></th>
        <td class="${item.returnPercent < 0 ? "money-down" : ""}">${formatSignedPercent(item.returnPercent)}</td>
        <td>${item.percent}%</td>
        <td class="${item.change < 0 ? "money-down" : item.change > 0 ? "money-up" : ""}">${item.percent > 0 ? formatSignedMoney(item.change) : "-"}</td>
      </tr>`;
  }
  const sourceIds = [];
  for (const asset of marketAssets) {
    if (asset.source && !sourceIds.includes(asset.source)) {
      sourceIds.push(asset.source);
    }
  }
  sourceIds.push("cpi");
  html += `
    <div class="returns-card">
      <h3>How every investment did in ${year.year}</h3>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Returns of every investment in ${year.year}">
        <table>
          <thead><tr><th scope="col">Investment</th><th scope="col">${year.year} return</th><th scope="col">Your share</th><th scope="col">Your gain or loss</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="hint">Prices in shops rose ${year.inflation.toFixed(2)}% in ${year.year}, so cash kept its dollars but bought a little less.</p>
      ${sourceTap(sourceIds, "Sources for these numbers")}
    </div>`;

  // 7. Learn and play: the idea of the year and a check question
  if (mode.lessons) {
    let options = "";
    year.lesson.options.forEach(function (option, index) {
      options += `<label><input type="radio" name="check" value="${index}"> ${option}</label>`;
    });
    html += `
      <div class="lesson">
        <h3>The idea of ${year.year}: ${year.lesson.idea}</h3>
        <p>${year.lesson.text}</p>
        <fieldset class="check-question" id="check-question">
          <legend>Check yourself: ${year.lesson.question}</legend>
          ${options}
          <button type="button" id="check-button" class="button-small">Check my answer</button>
        </fieldset>
        <p id="check-feedback" class="check-feedback" role="status"></p>
      </div>`;
  }

  revealBody.innerHTML = html;

  if (round === totalYears - 1) {
    continueButton.textContent = "See your five-year result";
  } else {
    continueButton.textContent = "Open the " + shortDate(marketYears[round + 1].bulletinDate) + " bulletin";
  }
  continueButton.disabled = mode.lessons;
  continueHelp.hidden = !mode.lessons;
  game.quizAnswered = false;

  showTicker(round, "yearEnd");
  showStep("reveal");

  const counter = document.getElementById("count-up");
  animateMoney(counter, result.startValue, result.endValue, function () {
    revealBody.querySelector(".score-window").classList.add("score-done");
  });
}

// The full case study of the year: every story of the bulletin and what came of it, plus the
// dated events. Closed until the player opens it.
function allStoriesBox(year, result) {
  let stories = "";
  for (const story of year.stories) {
    const kept = result.kept.includes(story.id);
    stories += `<li><strong>${story.headline}</strong>${kept ? ` <span class="kept-tag">You kept this</span>` : ""}<br>${story.after}${sourceTap(story.sources, "Sources")}</li>`;
  }
  let events = "";
  for (const event of year.events) {
    events += `<li><span class="event-date">${event.date}</span> ${event.text} ${sourceTap([event.source], "Source")}</li>`;
  }
  return `
    <details class="full-story">
      <summary>The full story of ${year.year}</summary>
      <h4>What happened during the year</h4>
      <ul class="event-list">${events}</ul>
      <h4>Every story from the bulletin, and what came of it</h4>
      <ul class="story-outcomes">${stories}</ul>
    </details>`;
}

// A reason to keep playing after a losing year, tied to the player's goal
function keepGoingText(result) {
  const left = totalYears - 1 - result.round;
  let text = "You still have " + formatMoney(game.value) + " to invest.";
  if (left === 0) {
    return text + " This was the last year, so let's look at your whole five-year story.";
  }
  if (game.goal === "protect") {
    if (!game.fellBelow) {
      text += " Your Protect goal is still on track: no year has ended below $90,000.";
    } else {
      text += " Your Protect goal slipped this year, but you can still earn Shock absorber, Kept up with prices and Bounce back.";
    }
  } else if (game.goal === "grow") {
    const needed = (startingValue / game.value - 1) * 100;
    if (needed > 0) {
      text += ` To finish above $100,000 you need about ${needed.toFixed(1)}% more over the next ${left} year${left === 1 ? "" : "s"}.`;
    } else {
      text += " You are still above $100,000, so your Grow goal is on track.";
    }
  } else {
    text += ` Losing years are where a Bounce back starts: finish above ${formatMoney(result.startValue)}, where this year began, to complete it.`;
  }
  return text + " The next bulletin has new clues.";
}

// Goal progress after a year, and any achievement earned this year
function goalProgressBox(result) {
  let progress = "";
  if (game.goal === "protect") {
    progress = game.fellBelow ? "At least one year has ended below $90,000." : "No year has ended below $90,000 so far.";
  } else if (game.goal === "grow") {
    progress = toCents(game.value) > startingValue ? "You're above $100,000." : "You're below $100,000 right now.";
  } else {
    const worst = worstYear(game.history);
    progress = toCents(worst.endValue) < toCents(worst.startValue)
      ? "Your worst year so far is " + worst.year + ", which started at " + formatMoney(worst.startValue) + ". Finish above that to bounce back."
      : "No losing year yet.";
  }
  let earned = "";
  for (const id of result.newAchievements) {
    const a = achievementById(id);
    earned += `<li class="badge-new">${pixelIcon(a.icon, 32)}<span><strong>Achievement unlocked: ${a.name}</strong>${a.how}</span></li>`;
  }
  return `
    <div class="goal-box">
      <p><span class="goal-icon">${pixelIcon(game.goal === "grow" ? "sprout" : game.goal === "protect" ? "shield" : "bounce", 24)}</span>
      <strong>Your goal: ${goalNames[game.goal]}.</strong> ${progress}</p>
      ${earned ? `<ul class="badge-list">${earned}</ul>` : ""}
    </div>`;
}

// Learn and play: checks the answer to this year's question and unlocks Continue
function checkAnswer() {
  const result = game.history[game.history.length - 1];
  if (game.phase !== "result" || game.quizAnswered) {
    return;
  }
  const feedback = document.getElementById("check-feedback");
  const picked = document.querySelector('input[name="check"]:checked');
  if (picked === null) {
    feedback.textContent = "Pick an answer first.";
    feedback.className = "check-feedback";
    return;
  }
  const lesson = marketYears[result.round].lesson;
  game.quizAnswered = true;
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
}

// ---------- Moving on ----------

function continueGame() {
  if (game.phase !== "result") {
    return;
  }
  if (gameModes[game.mode].lessons && !game.quizAnswered) {
    return;
  }
  if (game.round === totalYears - 1) {
    game.phase = "finished";
    showFinal();
    return;
  }

  // Next year starts from what the player holds now: last year's mix after prices moved
  const lastResult = game.history[game.history.length - 1];
  const shares = {};
  for (const item of lastResult.assets) {
    shares[item.id] = item.heldPercent;
  }
  game.proposal = wholePercents(shares);
  game.percents = Object.assign({}, game.proposal);
  game.round = game.round + 1;
  game.kept = [];
  game.reason = null;
  game.phase = "choose";
  showBulletin();
}

// ---------- The end of the game ----------

// A small pixel chart of the year-end values, drawn on a tiny canvas and scaled up so every
// pixel shows, like a 1990s web chart
function drawPixelChart(canvas, values) {
  const width = 120;
  const height = 44;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0e1a2b";
  ctx.fillRect(0, 0, width, height);

  const top = Math.max.apply(null, values.concat([startingValue])) * 1.05;
  const bottom = Math.min.apply(null, values.concat([startingValue])) * 0.95;
  function yFor(value) {
    return Math.round((height - 5) - (value - bottom) / (top - bottom) * (height - 10));
  }
  function xFor(index) {
    return Math.round(4 + index * (width - 9) / (values.length - 1));
  }

  // Grid dots and the $100,000 starting line
  ctx.fillStyle = "#1f3352";
  for (let x = 0; x < width; x += 6) {
    for (let y = 2; y < height; y += 6) {
      ctx.fillRect(x, y, 1, 1);
    }
  }
  const startY = yFor(startingValue);
  ctx.fillStyle = "#a3adbd";
  for (let x = 0; x < width; x += 3) {
    ctx.fillRect(x, startY, 2, 1);
  }

  // The line, drawn pixel by pixel between the year-end points
  ctx.fillStyle = "#c6f16d";
  for (let i = 0; i < values.length - 1; i++) {
    const x0 = xFor(i);
    const y0 = yFor(values[i]);
    const x1 = xFor(i + 1);
    const y1 = yFor(values[i + 1]);
    const stepsNeeded = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let s = 0; s <= stepsNeeded; s++) {
      const x = Math.round(x0 + (x1 - x0) * s / stepsNeeded);
      const y = Math.round(y0 + (y1 - y0) * s / stepsNeeded);
      ctx.fillRect(x, y, 2, 2);
    }
  }
  // A bigger square on each year-end point
  for (let i = 0; i < values.length; i++) {
    ctx.fillStyle = values[i] >= startingValue ? "#c6f16d" : "#ff8a7a";
    ctx.fillRect(xFor(i) - 1, yFor(values[i]) - 1, 4, 4);
  }
}

function showFinal() {
  const mode = gameModes[game.mode];
  const newOnes = finalAchievements();
  for (const id of newOnes) {
    game.achievements[id] = "end";
  }
  const change = game.value - startingValue;
  const worst = worstYear(game.history);
  const worstPercent = (worst.endValue / worst.startValue - 1) * 100;
  const drop = largestDrop(game.history);
  const goal = goalResult(game.goal, game.history, game.value, game.fellBelow);

  document.getElementById("final-title").textContent = "You finished with " + formatMoney(game.value);

  // The four key numbers
  let dropText = "Your portfolio never ended a year below an earlier high.";
  let dropValue = "0.00%";
  if (drop.from !== null) {
    dropValue = formatSignedPercent(drop.percent);
    dropText = "From " + drop.from + " (" + formatWholeMoney(drop.fromValue) + ") to " + drop.to + " (" + formatWholeMoney(drop.toValue) + ").";
  }
  let html = `
    <div class="stat-grid">
      <div class="stat"><span class="stat-label">Final balance</span><strong>${formatMoney(game.value)}</strong><span class="stat-note">${formatSignedMoney(change)} (${formatSignedPercent(change / startingValue * 100)}) since January 1998</span></div>
      <div class="stat"><span class="stat-label">Worst year</span><strong>${worst.year}: ${formatSignedPercent(worstPercent)}</strong><span class="stat-note">${formatMoney(worst.startValue)} to ${formatMoney(worst.endValue)}</span></div>
      <div class="stat"><span class="stat-label">Largest drop from a high</span><strong>${dropValue}</strong><span class="stat-note">${dropText}</span></div>
      <div class="stat${goal.achieved ? " stat-yes" : ""}"><span class="stat-label">Your goal: ${goalNames[game.goal]}</span><strong>${goal.achieved ? "Achieved" : "Not this time"}</strong><span class="stat-note">${goal.text}</span></div>
    </div>`;

  // The pixel chart of the five year-ends
  const values = [startingValue].concat(game.history.map(function (r) { return r.endValue; }));
  let labels = `<span>Jan 1998</span>`;
  for (const result of game.history) {
    labels += `<span>${result.year}</span>`;
  }
  html += `
    <div class="window chart-window">
      <div class="window-bar"><span>my_portfolio.gif</span><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>
      <div class="window-body">
        <canvas id="final-chart" class="pixel-chart" role="img" aria-label="Pixel chart of your portfolio at the end of each year. The same numbers are in the table below."></canvas>
        <p class="chart-labels" aria-hidden="true">${labels}</p>
        <p class="hint">Green squares are above $100,000, red ones below. The dashed line is your starting $100,000.</p>
      </div>
    </div>`;

  // Each year's mix next to its result
  let rows = "";
  for (const result of game.history) {
    let strip = "";
    const top = result.assets.filter(function (a) { return a.percent > 0; })
      .sort(function (a, b) { return b.percent - a.percent; });
    for (const item of result.assets) {
      if (item.percent > 0) {
        strip += `<span style="width: ${item.percent}%; background-color: ${findAsset(item.id).color}"></span>`;
      }
    }
    const names = top.slice(0, 2).map(function (a) { return a.percent + "% " + findAsset(a.id).name; }).join(", ");
    const more = top.length > 2 ? " + " + (top.length - 2) + " more" : "";
    const percent = (result.endValue / result.startValue - 1) * 100;
    rows += `
      <tr>
        <th scope="row">${result.year}</th>
        <td><span class="mini-strip" aria-hidden="true">${strip}</span><span class="mix-words">${names}${more}</span></td>
        <td><span class="${percent < 0 ? "money-down" : "money-up"}">${formatSignedPercent(percent)}</span><span class="recap-value">to ${formatMoney(result.endValue)}</span></td>
      </tr>`;
  }
  html += `
    <div class="recap">
      <h3>Your five years</h3>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Your mix and result for each year">
        <table>
          <thead><tr><th scope="col">Year</th><th scope="col">Your mix</th><th scope="col">Result</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;

  // Achievements: earned ones, and the ones still to earn (a reason to play again)
  let badges = "";
  for (const a of achievementList) {
    const got = a.id in game.achievements;
    badges += `<li class="${got ? "badge-got" : "badge-locked"}">${pixelIcon(a.icon, 32)}<span><strong>${a.name}</strong>${got ? "Earned" + (game.achievements[a.id] === "end" ? " at the finish" : " in " + game.achievements[a.id]) + ". " : "Not yet: "}${a.how}</span></li>`;
  }
  const count = Object.keys(game.achievements).length;
  html += `
    <div class="achievements">
      <h3>Achievements: ${count} of ${achievementList.length}</h3>
      <ul class="badge-list">${badges}</ul>
    </div>`;

  // Other paths through the same five years
  const paths = [
    { name: "All in the S&P 500 fund", value: simulatePlan({ sp500: 100, tech: 0, bonds: 0, gold: 0, savings: 0, cash: 0 }, false) },
    { name: "All in tech stocks", value: simulatePlan({ sp500: 0, tech: 100, bonds: 0, gold: 0, savings: 0, cash: 0 }, false) },
    { name: "All in government bonds", value: simulatePlan({ sp500: 0, tech: 0, bonds: 100, gold: 0, savings: 0, cash: 0 }, false) },
    { name: "The example mix (40/30/20/10), reset every January", value: simulatePlan(exampleMix(), true) }
  ];
  let pathItems = "";
  for (const path of paths) {
    pathItems += `<li><span>${path.name}</span><strong>${formatMoney(path.value)}</strong></li>`;
  }
  html += `
    <div class="paths">
      <h3>Other paths through the same five years</h3>
      <ul class="path-list">${pathItems}<li class="path-you"><span>You</span><strong>${formatMoney(game.value)}</strong></li></ul>
      <p class="hint">Play again to try a different path. Can you earn an achievement you missed?</p>
    </div>`;

  if (mode.lessons) {
    let right = 0;
    for (const result of game.history) {
      if (result.quizRight) {
        right = right + 1;
      }
    }
    html += `<p class="hint">Check questions answered correctly: ${right} of ${game.history.length}.</p>`;
  }

  finalBody.innerHTML = html;
  drawPixelChart(document.getElementById("final-chart"), values);
  updateStatus();
  showTicker(totalYears - 1, "yearEnd");
  showStep("final");
  sendScore();
}

// Sends the final value to the IMA Show leaderboard (historical runs only)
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
    leaderboardResult.textContent = "Could not save this score to the leaderboard right now. Check the internet connection.";
  }
}

// ---------- Buttons and controls ----------

// Goal icons on the goal cards
for (const span of document.querySelectorAll(".goal-icon[data-icon]")) {
  span.innerHTML = pixelIcon(span.dataset.icon, 32);
}

// Moving text must be easy to stop, so the ticker has a Pause button
const tickerPause = document.getElementById("ticker-pause");
tickerPause.addEventListener("click", function () {
  const paused = ticker.classList.toggle("ticker-paused");
  tickerPause.textContent = paused ? "Resume" : "Pause";
});

document.getElementById("name-next").addEventListener("click", nameNext);
nameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    nameNext();
  }
});
document.getElementById("mode-back").addEventListener("click", showNameStep);
document.getElementById("step-mode").addEventListener("click", function (event) {
  const card = event.target.closest("button[data-mode]");
  if (card) {
    startNewGame(card.dataset.mode);
  }
});

document.getElementById("step-goal").addEventListener("change", function () {
  game.goal = readGoal();
  goalNextButton.disabled = game.goal === null;
  goalHelp.textContent = game.goal === null ? "Pick a goal to continue." : "";
  updateStatus();
});
goalNextButton.addEventListener("click", function () {
  if (game.goal !== null) {
    showBulletin();
  }
});

storyList.addEventListener("click", function (event) {
  const button = event.target.closest("[data-keep]");
  if (button) {
    toggleKeep(button.dataset.keep);
  }
});
bulletinBackButton.addEventListener("click", function () {
  showStep("goal");
});
bulletinNextButton.addEventListener("click", function () {
  if (game.kept.length > 0) {
    showInvest();
  }
});

// Sliders and number boxes: one listener for all the investment cards
assetList.addEventListener("input", function (event) {
  const id = event.target.dataset.asset;
  if (!id || game.phase !== "choose") {
    return;
  }
  if (event.target.type === "range") {
    setPercent(id, cleanPercent(event.target.value));
  } else if (event.target.value !== "") {
    setPercent(id, cleanPercent(event.target.value));
  } else {
    game.percents[id] = 0;
    document.getElementById("slider-" + id).value = 0;
  }
  updateMoney();
});
// A blank number box becomes 0 when the player leaves it
assetList.addEventListener("focusout", function (event) {
  const id = event.target.dataset.asset;
  if (id && event.target.type === "number") {
    event.target.value = game.percents[id];
  }
});
assetList.addEventListener("click", function (event) {
  const rest = event.target.closest("[data-rest]");
  if (rest && game.phase === "choose") {
    const id = rest.dataset.rest;
    const left = 100 - totalPercent(game.percents);
    if (left > 0) {
      setPercent(id, game.percents[id] + left);
      updateMoney();
    }
    return;
  }
  const hint = event.target.closest("[data-hint]");
  if (hint) {
    const text = document.getElementById("hint-" + hint.dataset.hint);
    text.hidden = !text.hidden;
    hint.setAttribute("aria-expanded", String(!text.hidden));
  }
});
notesBox.addEventListener("click", function (event) {
  if (event.target.closest("[data-back]")) {
    showStep("bulletin");
    return;
  }
  const link = event.target.closest(".note-link");
  if (link) {
    event.preventDefault();
    const card = document.querySelector(link.getAttribute("href"));
    card.scrollIntoView({ behavior: lessMotion() ? "auto" : "smooth", block: "center" });
    card.classList.remove("asset-flash");
    void card.offsetWidth;
    card.classList.add("asset-flash");
  }
});
mixButtons.addEventListener("click", function (event) {
  const button = event.target.closest("[data-mix]");
  if (!button || game.phase !== "choose") {
    return;
  }
  const kind = button.dataset.mix;
  if (kind === "example") {
    setMix(exampleMix());
  } else if (kind === "clear") {
    setMix(emptyMix());
  } else if (kind === "hold") {
    setMix(game.proposal);
  } else if (kind === "rebalance") {
    setMix(game.lastAllocation);
  }
});
lockButton.addEventListener("click", function () {
  if (totalPercent(game.percents) !== 100 || game.phase !== "choose") {
    return;
  }
  if (gameModes[game.mode].askReason) {
    showReason();
  } else {
    lockIn();
  }
});

reasonOptions.addEventListener("change", function () {
  const picked = document.querySelector('input[name="reason"]:checked');
  game.reason = picked === null ? null : picked.value;
  reasonNextButton.disabled = game.reason === null;
});
document.getElementById("reason-back").addEventListener("click", function () {
  showStep("invest");
});
reasonNextButton.addEventListener("click", function () {
  if (game.reason !== null) {
    lockIn();
  }
});

revealBody.addEventListener("click", function (event) {
  if (event.target.id === "check-button") {
    checkAnswer();
  }
});
continueButton.addEventListener("click", continueGame);
document.getElementById("play-again-button").addEventListener("click", function () {
  showStep("mode");
});

// A double-click sends two clicks. After the first one the page moves to the next step, so the
// second click could land on a different control. event.detail is 2 for that second click, so it
// is ignored on every control in the game. "true" means this check runs before the control's own.
const gameSection = document.getElementById("game");
function ignoreSecondClick(event) {
  if (event.detail > 1 && event.target.closest("input, label, button, summary")) {
    event.preventDefault();
    event.stopPropagation();
  }
}
gameSection.addEventListener("mousedown", ignoreSecondClick, true);
gameSection.addEventListener("click", ignoreSecondClick, true);

// When the page opens, ask for a name
showNameStep();
