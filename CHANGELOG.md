# Changelog

Real changes to Atlas Finance, newest first.

## A livelier site: floating objects and a fuller Home (2026-12-11)

**Home**
- Home is now a full page instead of the first screen only. Under the header runs the market ticker with the numbers at the 1997 close, the same values the 1998 bulletin uses in `history.js`.
- The first screen gained a tilted clipping of the first bulletin ("Internet shares draw crowds as Amazon.com goes public"), a window title bar on the "January 1998 example mix" card, a lime line under "$100,000.", four floating pixel tiles, two spinning gold coins, and six dot-com bubbles (.com, www, IPO, Y2K, e-mail, online) that rise slowly behind everything. Clicking a bubble pops it.
- New sections under it: "How one year works" (three cards whose small pictures act out each step), "Three ways to play" (the words and level bars of the game's mode cards), four of the seven achievements in the game's own words, and a last call to play.
- With a mouse, the floating objects move a little with the pointer, so they seem to sit at different depths.
- A "Pause motion" button stops the bubbles, tiles, coins and ticker, and the choice is remembered on the device. With reduced motion nothing moves, there are no bubbles and every section is simply there.

**Other pages**
- How to play: floating tiles by the heading, an icon on each of the eight rules, and a picture of the 60% bonds / 40% gold example under "What is a mix?".
- Leaderboard: floating tiles by the heading, silver and bronze circles for second and third place, and a green dot before "Updated at ..." that pulses once at each refresh (it goes away if the boards cannot load).
- Every page ends with a footer: "A student project for the IMA Show at NYU Shanghai. Pretend money only, not financial advice." and a "Data sources" link to `SOURCES.md`.
- The floating tiles on these pages drift in and settle within five seconds. Only Home's first screen keeps moving.

**Code**
- New file `decor.js` (113 lines): it draws the pixel tiles, moves them with the mouse, pops the bubbles, runs the Pause motion button and slides Home's sections in as they scroll into view.
- Two new pixel icons in `icons.js`, a newspaper and a gold coin (13 in all).
- File links now carry `?v=5`. The game itself did not change.

**Checks (automated only, no user testing yet)**
- A script drove headless Chrome over all four pages at 1280, 1024, 960, 920, 900, 768, 390 and 360px and ran 100 checks: no page scrolls sideways, no floating object covers words, no bubble with a word rises through a line of text, a clicked bubble pops and comes back on its next trip, Pause motion stops everything and is remembered after a reload, reduced motion keeps everything still, the keyboard skips the decorations, every rule has its own icon, and the leaderboard shows the live dot and the three podium colors. The bubble check was confirmed to fail on the earlier bubble positions.
- The checks found three problems, fixed before this version: all eight rule icons had landed in the first rule; between about 900 and 940px wide, bubbles with words would have risen behind the text; and the "See how a year works" link sat where a bubble rises, so it moved under the text.
- The game's 68 checks from the previous version still pass, and the ticker numbers, headlines, counts, mode texts and achievement texts on Home were compared with `history.js`, `script.js` and `play.html`.

## Real history: the dot-com years (2026-12-11)

**The setting**
- The five rounds are now the real years 1998 to 2002, the rise and fall of the dot-com bubble. The three fictional scenarios (`scenario.js`) were removed, and so was Chart.js (`chart.umd.min.js`), which only drew the pie chart. The new data file is `history.js`.
- Six investments, each with a pixel icon, a one-line explanation, what it tracks and a source: S&P 500 fund, Tech stocks (the Nasdaq-100, replacing Bitcoin, which did not exist until 2009), Government bonds, Gold, Savings (T-bills, replacing Bank deposit) and Cash.
- Returns are now the real yearly returns in dollars, before inflation, so Cash earns 0%. Each year's inflation is shown beside the results, and the "Kept up with prices" achievement asks the player to finish above $112,149, what $100,000 needed to keep its buying power. Before this, every amount was after inflation.
- Each year opens with "The Atlas Market Bulletin", dated the first trading day of January, with four stories that were known that morning and the market numbers at the previous year's close. Every story has a Source tap, and the bulletin lists the sources of its numbers. The year's real returns appear only after the player locks in.
- `SOURCES.md` lists where every number comes from and how it was checked.

**The first year, for someone new**
- One decision and one main button per screen: name, mode, goal, the bulletin, "Where will you put your $100,000?", "Which note guided you?" (Learn and play only) and the results.
- Each investment card has a slider and a number box, with the dollar amount beside them ("= $20,000"). A bar pinned to the bottom says how much is placed and how much is left to place, and "Put the rest here" fills the remainder. Year 1 starts empty, with an optional example mix. A "What is this?" tap holds the longer explanation.

**From the news to the decision**
- "Keep this story" in the bulletin. Kept stories appear at the top of the investment screen and next to the investment they are about, with an optional "How could this matter?" hint (not in the Expert challenge). The hint connects the story to a choice without giving away the result.
- After the year, one kept story comes back beside the player's choice and what actually happened: the note the player said guided them in Learn and play, otherwise the kept story about the investment that moved their money most. "The full story" tap shows every story, the year's dated events and a returns table.

**Results that feel like a game**
- A late-1990s financial-website look on the game page only: a market ticker under the header (with a Pause button), pixel icons drawn in `icons.js`, result boxes that look like old program windows, block bars and a newspaper-style bulletin.
- The portfolio counts from its starting to its ending value, and a "biggest mover" box names the investment that changed it most, with every investment's dollar change under it. A gain gets a pop and pixel confetti. A loss gets a card that explains where it came from and gives a reason to keep playing.
- Seven achievements, most of them not about profit: Spread it out, Shock absorber, Rode the wave, Safe harbor, Kept up with prices, Bounce back and Grew it.
- These replace the yearly "How was this calculated?" box, the hold-versus-rebalance comparison and the pie chart.
- With reduced motion the ticker stands still, the count shows the end value at once and there is no confetti.

**The ending**
- The final screen shows the final balance, the worst year, the largest drop from a year-end high (the $100,000 start counts as a high), the goal result, a pixel chart, a five-year recap of each year's mix and result, the achievements and four other paths through the same years.

**Leaderboard**
- New scores go to a new database folder, `history`. The earlier fictional runs stay in `scores` and appear on the Leaderboard page in a closed section, "Earlier fictional runs (not part of the prize)", so prize scores stay comparable.
- `firebase-rules.json` now accepts new scores only in `history`, raises the limit to $580,000 (the best possible game ends at $578,750.13) and makes `scores` read-only. Published in the Firebase console on 2026-12-11, together with this version of the site. Before publishing, the console's Rules Playground simulated 22 requests against them, and each was allowed or refused as intended (only "lower than your best score" could not be simulated, because the new folder was still empty).

**Other pages**
- Home: new text, the facts are now 5 real years, 6 investments and 20 news stories, and the example card is "January 1998 example mix" with Tech stocks instead of Bitcoin.
- How to play: eight rules, "The six investments" (built from `history.js`) and "What is a mix?".
- File links now carry `?v=4`.

**Checks (automated only, no user testing yet)**
- A script compared every number and date in `history.js` with downloaded copies of the sources: 263 checks, 0 mismatches after three fixes (Treasury closing yields instead of Damodaran's, the S&P 500 close at the end of 2001, and gold's 1974 return).
- A script played four full games in a browser (desktop with motion, Expert with reduced motion, a 390px phone, and an all-cash game) and ran 68 checks, including the first-year tasks: finding a clue, opening an explanation, reading the dollars placed and the explanation of the result. The last run caught the money counter showing $99,607.28 for one frame at the start of a gain year: the browser can time the first frame a few milliseconds before the animation starts. The counter now always stays between the start and end values. Every value on screen matched a separate Python calculation (95 values). The phone recap was also checked at 360px.
- The leaderboard was tested against a local stand-in that follows the new rules, so no test scores reached the real database.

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
