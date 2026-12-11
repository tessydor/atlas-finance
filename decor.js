// Atlas Finance - floating decorations on Home, How to play and Leaderboard
// 1. Draws a pixel icon (from icons.js) into every element with a data-icon attribute.
// 2. Moves the floating objects a little with the mouse, so they seem to sit at different depths.
// 3. Lets visitors pop the dot-com bubbles on Home. A popped bubble comes back on its next trip up.
// 4. The "Pause motion" button on Home stops everything that floats. The choice is remembered.
// 5. Cards below the first screen slide in once when they scroll into view.
// When the device asks for reduced motion, style.css keeps everything still and hides the button.

const lessMotionWanted = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 1. Pixel icons ----------
// For example <span data-icon="piggy" data-size="40"></span> becomes a 40px pixel piggy bank.
for (const spot of document.querySelectorAll("[data-icon]")) {
  spot.innerHTML = pixelIcon(spot.dataset.icon, Number(spot.dataset.size || 40));
}

// ---------- 4. Pause motion (set up first, because the mouse movement checks it) ----------
const motionButton = document.getElementById("motion-toggle");

function setMotionPaused(paused) {
  document.body.classList.toggle("motion-paused", paused);
  if (motionButton) {
    motionButton.textContent = paused ? "Play motion" : "Pause motion";
  }
}

function rememberedMotion() {
  try {
    return localStorage.getItem("atlasMotion") || "";
  } catch (error) {
    return "";   // Private windows can block localStorage. The page works without it.
  }
}

setMotionPaused(rememberedMotion() === "paused");

if (motionButton) {
  motionButton.addEventListener("click", function () {
    const paused = !document.body.classList.contains("motion-paused");
    setMotionPaused(paused);
    try {
      localStorage.setItem("atlasMotion", paused ? "paused" : "on");
    } catch (error) {
      // Nothing to do: the button still works on this page.
    }
  });
}

// ---------- 2. Depth with the mouse ----------
// Only on computers with a mouse, and only while motion is on. Objects with a bigger
// data-depth move further, so they look closer.
const hasMouse = window.matchMedia("(pointer: fine)").matches;

if (hasMouse && !lessMotionWanted) {
  for (const zone of document.querySelectorAll(".float-zone")) {
    const movers = zone.querySelectorAll("[data-depth]");

    zone.addEventListener("pointermove", function (event) {
      if (document.body.classList.contains("motion-paused")) {
        return;
      }
      const box = zone.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;    // -0.5 (left) to 0.5 (right)
      const y = (event.clientY - box.top) / box.height - 0.5;    // -0.5 (top) to 0.5 (bottom)
      for (const mover of movers) {
        const depth = Number(mover.dataset.depth);
        mover.style.translate = `${(-x * depth).toFixed(1)}px ${(-y * depth).toFixed(1)}px`;
      }
    });

    zone.addEventListener("pointerleave", function () {
      for (const mover of movers) {
        mover.style.translate = "";
      }
    });
  }
}

// ---------- 3. Dot-com bubbles ----------
for (const bubble of document.querySelectorAll(".bubble")) {
  const path = bubble.parentElement;   // the invisible column the bubble rises along

  bubble.addEventListener("click", function () {
    bubble.classList.add("bubble-popped");
  });

  // When the column starts its next trip up, the bubble is back at the bottom, whole again
  path.addEventListener("animationiteration", function (event) {
    if (event.target === path) {
      bubble.classList.remove("bubble-popped");
    }
  });
}

// ---------- 5. Cards that slide in when they scroll into view ----------
// The "reveal-ready" class hides them first. It is only added when this script runs,
// so without JavaScript (or with reduced motion) every card is simply visible.
const revealItems = document.querySelectorAll(".reveal");

if (revealItems.length > 0 && !lessMotionWanted && "IntersectionObserver" in window) {
  document.documentElement.classList.add("reveal-ready");
  const watcher = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        watcher.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });
  for (const item of revealItems) {
    watcher.observe(item);
  }
}
