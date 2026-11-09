// Atlas Finance - Portfolio Builder

// SAMPLE DATA: made up for learning. These are not real investments.
// To add another asset, add one more line to this list.
const sampleAssets = [
  { id: "stocks", name: "Stocks (sample)", description: "Small pieces of many companies.", color: "#2a6fc4", startPercent: 50 },
  { id: "bonds", name: "Bonds (sample)", description: "Loans to governments or companies.", color: "#1a9e8f", startPercent: 30 },
  { id: "gold", name: "Gold (sample)", description: "A precious metal people hold as an asset.", color: "#d9a404", startPercent: 20 }
];

// Parts of the page that this code changes
const assetRows = document.getElementById("asset-rows");
const totalText = document.getElementById("total");
const message = document.getElementById("message");
const chartCanvas = document.getElementById("allocation-chart");
const chartError = document.getElementById("chart-error");
const chartNote = document.getElementById("chart-note");
const chartList = document.getElementById("chart-list");

// Add one row to the page for each sample asset
for (const asset of sampleAssets) {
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
               value="${asset.startPercent}" aria-label="${asset.name} percent slider">
        <input type="number" id="${asset.id}-number" min="0" max="100" step="1" inputmode="numeric"
               value="${asset.startPercent}" aria-label="${asset.name} percent number box">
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
  // The Chart.js file did not load, for example because there is no internet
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

// Reads the page and refreshes the total, the message, the list and the chart
function updatePortfolio(note) {
  let total = 0;
  const chosen = [];

  for (const asset of sampleAssets) {
    if (control(asset, "check").checked) {
      const percent = Number(control(asset, "slider").value);
      total = total + percent;
      chosen.push({ name: asset.name, color: asset.color, percent: percent });
    }
  }

  showTotal(total, chosen.length, note);
  showChart(total, chosen);
}

// Listen for changes in each asset's row
for (const asset of sampleAssets) {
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

// The Reset button puts every asset back to its starting percentage
document.getElementById("reset-button").addEventListener("click", function () {
  for (const asset of sampleAssets) {
    control(asset, "check").checked = true;
    control(asset, "slider").value = asset.startPercent;
    control(asset, "number").value = asset.startPercent;
    setRowOn(asset, true);
  }
  updatePortfolio("Portfolio reset to the example split.");
});

// Show the starting portfolio when the page opens
updatePortfolio();
