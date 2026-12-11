// Atlas Finance - the IMA Show leaderboard
// Scores are kept in a free Firebase Realtime Database and read and written with fetch.
// play.html uses saveScore() at the end of a game. leaderboard.html shows the boards.

// The database address from the Firebase console, for example
// "https://atlas-finance-show-default-rtdb.firebaseio.com"
// While it is empty, the game still works and the leaderboard says it is not connected.
const leaderboardUrl = "https://atlas-finance-show-default-rtdb.asia-southeast1.firebasedatabase.app";

// One board for each mode, because the help and the fees are different in each mode
const boardNames = { learn: "Learn and play", play: "Just play", expert: "Expert challenge" };

// How many names each board shows
const boardSize = 10;

// The database has two folders of scores:
//   "history": games of the real years 1998 to 2002. These are the IMA Show prize boards.
//   "scores": games of the earlier fictional version. Kept so players can still see them,
//             but closed, because those scores came from different returns and cannot be compared.
const prizeFolder = "history";
const oldFolder = "scores";

// ---------- Names ----------

// Tidies a typed name: no spaces at the ends, single spaces inside, at most 20 characters
function cleanName(typed) {
  return typed.trim().replace(/\s+/g, " ").slice(0, 20);
}

// The database key for a name. The same name in any capitals is the same player.
// Firebase keys cannot contain . $ # [ ] or /, so those become _
function nameKey(name) {
  return name.toLowerCase().replace(/[.$#\[\]\/]/g, "_");
}

// Makes a name safe to put inside HTML, because anyone can type anything as a name
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Remembers the name on this device, so Play again does not ask twice
function rememberName(name) {
  try {
    localStorage.setItem("atlasPlayerName", name);
  } catch (error) {
    // Private windows can block localStorage. The game works without it.
  }
}

function rememberedName() {
  try {
    return localStorage.getItem("atlasPlayerName") || "";
  } catch (error) {
    return "";
  }
}

// ---------- Reading and writing the database ----------

function boardAddress(folder, mode) {
  return leaderboardUrl + "/" + folder + "/" + mode + ".json";
}

// New scores are only ever saved in the prize folder
function playerAddress(mode, name) {
  return leaderboardUrl + "/" + prizeFolder + "/" + mode + "/" + encodeURIComponent(nameKey(name)) + ".json";
}

// Loads one board and returns it sorted from the highest final value down
async function loadBoard(folder, mode) {
  const response = await fetch(boardAddress(folder, mode));
  if (!response.ok) {
    throw new Error("The leaderboard answered " + response.status);
  }
  const data = await response.json();
  const rows = [];
  if (data !== null) {
    for (const key in data) {
      rows.push({ key: key, name: String(data[key].name), value: Number(data[key].value) });
    }
  }
  rows.sort(function (a, b) {
    return b.value - a.value;
  });
  return rows;
}

// Saves a finished game. Only a name's best game counts, so a lower score is not sent.
// Returns { saved, best, rank, players } so the final screen can explain what happened.
async function saveScore(name, mode, value) {
  const address = playerAddress(mode, name);

  const oldResponse = await fetch(address);
  if (!oldResponse.ok) {
    throw new Error("The leaderboard answered " + oldResponse.status);
  }
  const old = await oldResponse.json();

  let saved = false;
  if (old === null || value > old.value) {
    // { ".sv": "timestamp" } asks Firebase to fill in its own clock time
    const response = await fetch(address, {
      method: "PUT",
      body: JSON.stringify({ name: name, value: value, time: { ".sv": "timestamp" } })
    });
    if (!response.ok) {
      throw new Error("The leaderboard answered " + response.status);
    }
    saved = true;
  }

  const rows = await loadBoard(prizeFolder, mode);
  const key = nameKey(name);
  let rank = 0;
  let best = value;
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].key === key) {
      rank = i + 1;
      best = rows[i].value;
    }
  }
  return { saved: saved, best: best, rank: rank, players: rows.length };
}

// ---------- The leaderboard page ----------

const boardsBox = document.getElementById("boards");

function money(value) {
  return "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Draws one board: rank, name, final value and the change from $100,000
function drawBoard(listId, rows) {
  const list = document.getElementById(listId);
  const myKey = nameKey(rememberedName());

  if (rows.length === 0) {
    // The earlier fictional boards are closed, so nobody can be the first there
    if (listId.startsWith("old-")) {
      list.innerHTML = `<li class="board-empty">No scores in this mode.</li>`;
    } else {
      list.innerHTML = `<li class="board-empty">No scores yet. Be the first.</li>`;
    }
    return;
  }

  let html = "";
  const shown = rows.slice(0, boardSize);
  for (let i = 0; i < shown.length; i++) {
    const row = shown[i];
    const change = (row.value - 100000) / 100000 * 100;
    let sign = "";
    if (change > 0) {
      sign = "+";
    }
    let rowClass = "";
    if (i === 0) {
      rowClass = "board-first";
    }
    let you = "";
    if (myKey !== "" && row.key === myKey) {
      rowClass = rowClass + " board-you";
      you = ` <span class="you-label">You</span>`;
    }
    html += `
      <li class="${rowClass}">
        <span class="board-rank">${i + 1}</span>
        <span class="board-name">${escapeHtml(row.name)}${you}</span>
        <span class="board-value">${money(row.value)}<small>${sign}${change.toFixed(2)}%</small></span>
      </li>`;
  }
  list.innerHTML = html;
}

// Loads the three prize boards, and again every 15 seconds so a screen at the booth stays up to date
async function refreshBoards() {
  const status = document.getElementById("board-status");

  if (leaderboardUrl === "") {
    status.textContent = "The leaderboard is not connected to its database yet.";
    return;
  }

  try {
    for (const mode in boardNames) {
      drawBoard("board-" + mode, await loadBoard(prizeFolder, mode));
    }
    status.textContent = "Updated at " + new Date().toLocaleTimeString() + ". Refreshes every 15 seconds.";
    // A green dot shows the boards are live; it pulses once at every refresh (style.css)
    status.classList.add("status-live");
    status.classList.remove("status-live-pulse");
    void status.offsetWidth;            // restart the pulse animation
    status.classList.add("status-live-pulse");
  } catch (error) {
    status.textContent = "Could not load the leaderboard. Check the internet connection. It will try again in 15 seconds.";
    status.classList.remove("status-live", "status-live-pulse");
  }
}

// Loads the closed boards of the earlier fictional game once. They no longer change.
async function loadOldBoards() {
  const status = document.getElementById("old-status");
  try {
    for (const mode in boardNames) {
      drawBoard("old-" + mode, await loadBoard(oldFolder, mode));
    }
    status.textContent = "";
  } catch (error) {
    status.textContent = "Could not load the earlier boards.";
  }
}

if (boardsBox !== null && leaderboardUrl !== "") {
  refreshBoards();
  setInterval(refreshBoards, 15000);
  loadOldBoards();
} else if (boardsBox !== null) {
  refreshBoards();
}
