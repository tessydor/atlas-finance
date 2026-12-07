# Changelog

Real changes to Atlas Finance, newest first.

## Three scenarios (2026-12-07)

- The game now has three fictional five-year stories, and each game draws one at random: the original "Growth, inflation and recovery", plus two new ones, "Tech boom and bust" and "Energy shock". Each new story has its own five years of returns, inflation and deposit rates, five news stories per year (three that matter and two noise, as before) and a lesson with a check question every year, so there are now 75 news stories in total. All companies and events are invented.
- The status panel and the final screen show which story is being played. How to play and the Leaderboard page say that each game draws one of three stories.
- The stories share one leaderboard, so they were balance-tested to be similarly hard: holding the example mix ends at $104,449.07, $105,421.85 and $105,741.78; a 60/40 stocks and bonds mix, all-in S&P 500, all-in Bitcoin and all-cash strategies also end within a few percent of each other in every story. The original story has the highest perfect-play ceiling ($324,313) because of its large Bitcoin years; the new ones top out at about $262,000 and $239,000.
- Checked that every year has five stories with three that matter, that deposit and cash returns follow the inflation rules, and that every percentage in the explanations matches the year's numbers. Each story was played to the end in the game, and the final balances matched an independent Python calculation to the cent. Score saving was blocked during these tests, so no test scores reached the leaderboard.
- File links now carry a version tag (`?v=3`) so browsers load the new scenario file together with the new game script.

## Animations (2026-12-07)

- Short animations that run once: each game screen fades up when it appears, cards arrive one after another, the current year's progress bar fills in and the current step pops, results table rows appear one by one, and the final value pops in.
- Home: the four numbers fade up in turn and the example mix bar fills from the left.
- The pie chart now glides to its new slices when a percentage changes.
- Everything is skipped on devices set to reduce motion. The game's calculations did not change.

## Back to the light inner pages (2026-12-07)

- A dark grid look for How to play, Play and Leaderboard was published earlier the same day and then undone at the owner's request, because it did not look good. The inner pages are back to the light grey background with white cards; the homepage keeps its dark first screen.

## Leaderboard connected (2026-12-07)

- Created the Firebase project `atlas-finance-show` with a Realtime Database in Singapore (asia-southeast1), started in locked mode, then published the rules from `firebase-rules.json`. Google Analytics and Gemini were turned off for the project.
- `leaderboard.js` now holds the database address, so finished games are saved and the Leaderboard page shows real scores.
- Tested on the real database: a new score is saved; a lower score, a score above $325,000, a delete, an unknown mode and a write outside the scores are all refused. A full game in Just play saved its score and showed "number 1 of 2", and the Leaderboard page listed it. The test scores were deleted afterwards, so the boards start empty.

## News and allocation on one screen (2026-12-06)

- The news and the allocation are now one step instead of two, so players can look back at the stories while they choose their percentages without pressing Back. The five news cards come first and the allocation builder follows right under them.
- Each year's steps are now Goal (Year 1 only), News and allocation, Results. The goal screen's button reads "Next: news and allocation".
- Confirm stays grey until every story is marked and the allocation adds up to 100%, and the line above it says what is still missing. "Back to your goal" appears only in Year 1; the "Next: choose your allocation" and "Back to the news" buttons were removed.
- The game's calculations did not change: the same choices still end at the same values.

## Online at atlasfinance.me (2026-12-01)

- Added a `CNAME` file with `atlasfinance.me`, the domain bought on GoDaddy, so GitHub Pages serves the site at that address. The code is published in the public repository `tessydor/atlas-finance`.
- Commit authors now use GitHub's private no-reply email instead of the NYU email, and the earlier commits were rewritten the same way before publishing, so their commit IDs changed.

## Leaderboard for the IMA Show (2026-11-30)

- Players now type a name or nickname before choosing a mode. The name is shown in the status panel and remembered on that device for Play again.
- New Leaderboard page (`leaderboard.html`) with one board per mode, each showing the top 10 by final portfolio value, with the change from $100,000. Only each name's best game counts. The page refreshes every 15 seconds so it can run on a screen at the booth.
- At the end of a game the score is sent to the leaderboard, and the final screen says whether it was saved and the player's place on the board.
- Scores are stored in a free online database (Firebase Realtime Database) and read and written with plain `fetch`, so no extra library was added. This is a change from the course plan, which said to avoid databases: visitors play on their own phones through a QR code, and scores saved only in a phone's browser could not appear on a shared board.
- `firebase-rules.json` holds the database rules: anyone can read the boards, a score can only be added or raised (never lowered or deleted), names must be 1 to 20 characters, and scores above $325,000 are refused, because the best possible game ends at $324,313.15.
- The database is not connected yet. Until its address is added to `leaderboard.js`, the game works as before and says the score was not saved.
- Tested with a local stand-in database that follows the same rules: saving, best game counts, ranking, a name containing HTML shown as plain text, refused scores, and the message when the database cannot be reached.

## Separate pages (2026-11-30)

- The site is now three pages instead of one long page: Home (`index.html`, the first screen), How to play (`how-to-play.html`, the rules and "What is portfolio allocation?") and Play (`play.html`, the game). The menu has a link to each and marks the page you are on.
- Inside Play, the game shows one step at a time instead of stacking everything: mode, then each year's goal (Year 1 only), news, allocation and results, then the final result. The status panel stays on top and now shows this year's steps (Goal, News, Allocation, Results) with the current one highlighted.
- "Next" buttons move to the next step and stay off until the step is done (a goal is chosen, every story is marked). "Back" buttons return to the previous step and keep your answers. Nothing is applied until Confirm, as before.
- The game's calculations did not change: the same choices still end at the same values.

## New look (2026-11-29)

- The plain design looked too plain, so the page got a new look. A first, playful try with emojis and a blue-purple gradient was replaced the same day, before any commit, because it still looked plain and the emojis cheapened the project. The new styles sit at the end of `style.css` and restyle the plain ones above them.
- The rules follow Taste Skill (tasteskill.dev), applied by hand; the skill itself was not installed. The first screen stands alone, the page has one button pair, one card style and one radius scale, and it has no emojis or violet gradients.
- New first screen: a dark screen with a faint grid, a large heading ("Five years. $100,000. Every call is yours."), the "Start the game" button, four facts (pretend money, years, assets, news stories), and a card that shows the Year 1 example mix as a colored bar.
- New header with a small CSS logo. Lime main buttons with dark text, outline buttons, white cards with thin borders on a light grey page.
- The game rules are now numbered cards (01 to 07).
- Mode cards show a difficulty meter and a level: Beginner, Standard, Hard.
- The status bar is a dark panel with a five-step progress bar (Year 1 to Year 5) and labeled values for progress, portfolio value, goal and mode.
- Each year's news cards have their own color line on top.
- Results show a bigger balance and a "Good year: +$10,400.00" or "Tough year: ..." label in green or red, always with the words and amount. The final value is shown large.
- Movement (the first screen sliding in, buttons lifting, the "Good year" label popping in once) is skipped on devices set to reduce motion. The game's calculations did not change.
- Rewrote `DESIGN.md` to describe the new look.

## Design notes (2026-11-29)

- Added `DESIGN.md`: a description of the game's look in the DESIGN.md format (colors and their roles, fonts, spacing, components, and do's and don'ts), so later changes stay in the same plain style. No code changed.

## Game modes and learning (2026-11-23)

- The game now starts with "How do you want to play?": Learn and play, Just play, or Expert challenge. Every mode plays the same five fictional years.
- Learn and play: hints are open, each story has a surprise label (for example "Higher than expected"), each asset has a tip, and each year ends with the idea of the year and a check question. Continue waits until the question is answered, and the final screen lists which ideas were answered correctly.
- Just play: no lessons, and hints only on request.
- Expert challenge: no hints, the number of noise stories is not given, and moving money away from the drifted mix costs 0.5% of the amount moved (Year 1 is free).
- In every mode: a "What if?" line comparing holding and rebalancing (from Year 2), and a "How was this calculated?" box that shows each asset's sum.
- Play again returns to the mode choice.

## Five-year game, Week 2 (2026-11-23)

- News is now a mystery: before confirming, players mark each of the five stories as "likely matters" or "probably noise", with an optional hint for each. Confirm stays off until every story is marked.
- Every story shows what was expected and what actually happened, because prices react to surprises. The returns of the four original assets did not change.
- After each year the balance counts up or down, the assets that helped and hurt most are named in dollars, and the table has a "Gain or loss" column. A reveal shows which stories mattered and why, and how many the player read correctly. Background stories are marked "No assigned effect in this scenario".
- A note explains when keeping a drifted mix changed the result, for example a bigger Bitcoin share after a good year.
- A personal goal (Grow, Protect or Comeback) is chosen before Year 1 and judged on the final screen, along with the news-reading score.
- From Year 2, "Keep the drifted mix" and "Rebalance to last year's split" buttons.
- New assets: Bank deposit and Cash. All amounts are now in today's money (after inflation), so cash loses the inflation rate each year and the deposit earns its interest rate minus inflation.

## Five-year game, Week 1 (2026-11-16)

- Replaced Three Storms with a five-year investment learning game. The player starts with $100,000 and plays five fictional years, and the balance carries over from year to year.
- Each year: five fictional news cards, an allocation that must total exactly 100%, a confirm step that locks the allocation, the year's result, and a Continue button.
- Four simulated assets: S&P 500, government bonds, gold and Bitcoin. The Year 1 game example (40/30/20/10) is labeled as not a recommendation.
- Added `scenario.js` with the five fictional years: one fixed return per asset per year, and five news cards per year with hint, relevance and explanation fields for Week 2.
- Results show each asset's invested amount, simulated return, ending value and share after the year. The next year's proposed allocation rounds those shares to whole numbers that add up to 100.
- The game tracks whether any year ends below $90,000 and shows one of four outcomes after Year 5, with a five-year history and a Play again button.
- A double-click can no longer apply a year twice, or click a control that has scrolled under the pointer.
- Updated the welcome text and removed the Three Storms wording.

## Three Storms game (2026-11-09)

- Turned the project into a small learning game: build one portfolio that loses no more than 10% in each of three made-up storms.
- Added three sample storms, a "Test my portfolio" button, storm cards that stay hidden until the first test, survived or sank results for each storm, and a win message.
- The test only runs when the total is exactly 100%, and changing the portfolio clears the old results.
- Renamed the Reset button to "Start over" (it also hides the storms again) and the front-page button to "Play Three Storms".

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
