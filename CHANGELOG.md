# Changelog

Real changes to Atlas Finance, newest first.

## Week 2 (2026-11-09): Portfolio Builder

- Added a "Build a sample portfolio" button to the intro that jumps to the builder, and renamed the "Dashboard" menu link to "Portfolio Builder".
- Replaced the "Coming soon" box with the Portfolio Builder: three sample assets (stocks, bonds, gold) with a checkbox, slider and number box each, the total allocation with a validation message, a reset button, a short explanation of allocation and a "Sample data only" note.
- Added `script.js`, the project's first JavaScript. It keeps each percentage a whole number from 0 to 100, adds up the total, and updates the message, list and chart on every change.
- Added a pie chart using Chart.js 4.5.1, loaded from cdnjs. If it cannot load, the page shows a note and the list of percentages still works.
- Added the builder's styles to `style.css`. The chart moves under the controls on narrow screens.
- Put back the closing `</p>` tag of the intro paragraph.
- Added a local copy of Chart.js (`chart.umd.min.js`) so the chart works without an internet connection.
- Removed the About section and its menu link.

## Week 1 (2026-11-02): Homepage

- Created the project folder with a Git repository.
- Added `index.html`: a header with the title and a menu (Home, Dashboard, About), a short intro, an empty "Coming soon" box for the future portfolio dashboard, an About section and a footer.
- Added `style.css`: Arial font, white page, dark-blue header bar, content in an 800px column in the middle of the page, dashed placeholder box.
- Added `.gitignore` so Git skips the `.DS_Store` files that macOS creates.
- Removed the footer.
- Edited the intro text (removed "what if").
- Shortened the About section and removed the code comments from `index.html`.
