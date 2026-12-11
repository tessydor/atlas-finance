---
version: alpha
name: Atlas Finance
description: The design language of Atlas Finance, a five-year investment learning game set in the real years 1998 to 2002, made as a student project. A clean fintech base - a dark ink first screen with a faint grid, one lime accent for the main buttons, a light grey page with white cards, numbers set like a trading screen, and no emojis - with a late-1990s financial-website layer - a market ticker, pixel-art icons and charts, a newspaper-style bulletin and result boxes that look like old program windows - that is strongest on the game page. Home adds floating pixel tiles, rising dot-com bubbles you can pop and a newspaper clipping, with a Pause motion button. Every value below is taken from style.css, script.js, icons.js, decor.js and the HTML pages.

colors:
  ink: "#0e1a2b"
  ink-card: "#16263d"
  lime: "#c6f16d"
  lime-hover: "#b4e64c"
  page: "#f3f5f8"
  card: "#ffffff"
  card-border: "#e1e6ee"
  text: "#1b2433"
  text-muted: "#5b6678"
  text-soft: "#3b4658"
  on-ink: "#ffffff"
  on-ink-soft: "#c3cad6"
  on-ink-label: "#a3adbd"
  disabled-fill: "#d5dae2"
  disabled-text: "#4a5568"
  gain: "#1b5e20"
  gain-fill: "#e3f6e5"
  loss: "#9b1c1c"
  loss-fill: "#fdecea"
  money-up: "#1b6e2a"
  money-down: "#b3261e"
  podium-silver: "#c3cad6"
  podium-bronze: "#e0a872"
  chosen-fill: "#f4fbe6"
  paper: "#fffdf7"
  paper-line: "#e6e0d2"
  hint-fill: "#eef4ff"
  link-blue: "#1f4f8f"
  ticker-text: "#e8edf5"
  ticker-up: "#7ee081"
  ticker-down: "#ff9b8f"
  pixel-gain: "#2e9e44"
  pixel-loss: "#d64545"
  chart-sp500: "#2a6fc4"
  chart-tech: "#d0522d"
  chart-bonds: "#1a9e8f"
  chart-gold: "#d9a404"
  chart-savings: "#a51d61"
  chart-cash: "#5025d0"

typography:
  body:
    fontFamily: '"Avenir Next", "Segoe UI", system-ui, Arial, sans-serif'
    fontSize: 16px
    lineHeight: 1.5
  retro-mono:
    fontFamily: '"Courier New", Courier, monospace'
    use: ticker, window title bars, chart labels, event dates
  newspaper:
    fontFamily: 'Georgia, "Times New Roman", serif'
    use: bulletin masthead, headlines, the notes box heading
  hero-heading:
    fontSize: 56px (40px on phones)
  step-title:
    fontSize: 32px (25px on phones)
  section-heading:
    fontSize: 34px
  eyebrow:
    fontSize: 14px
    fontWeight: bold
    letterSpacing: 0.08em
    textTransform: uppercase
  portfolio-count:
    fontSize: 44px (36px on phones)
    fontVariantNumeric: tabular-nums
  small-label:
    fontSize: 13px
---

# Atlas Finance design

## Overview

Atlas Finance should look like a real, well-made product, not a template and not a toy. History:
- **Week 1:** the owner asked for a plain look ("don't make it fancy, make it like a student would
  scratch").
- **2026-11-29, first try:** the owner said the plain look was "too plain" and picked a
  "Friendly game" look. That version used emojis and a blue-violet gradient.
- **2026-11-29, second try:** the owner said it still looked plain and that the emojis cheapened
  the project. They pointed to Taste Skill (tasteskill.dev), so this version follows its main
  rules, applied by hand without installing the skill:
  - The first screen holds the opening alone and shows the real product.
  - Use one design system: one button pair, one card style and one radius scale.
  - No violet gradients and no emoji icons.
  - Hover feedback on everything you can click, and one entrance animation on load.
  - Every animation stops when the device asks for reduced motion.
- **2026-12-07:** a dark grid look for How to play, Play and Leaderboard was tried and undone at
  the owner's request. The inner pages stay light grey with white cards.
- **2026-12-11:** the game moved to the real years 1998 to 2002. The owner asked for the
  personality of a late-1990s financial website, so the game page gained a market ticker,
  pixel-style icons and charts, a newspaper-style bulletin and boxes that look like old program
  windows. These sit on top of the same light page and white cards. Home, How to play and
  Leaderboard keep the clean base.
- **2026-12-11, later the same day:** the owner asked to make the site "more fancy" with "more
  details" and "some floating objects". Home became a full page: the first screen gained the
  ticker, a tilted clipping of the first bulletin, floating pixel tiles and coins, and dot-com
  bubbles that rise behind everything and pop when clicked. Under it came "How one year works",
  "Three ways to play", four of the achievements, a last call to play and a footer on every
  page. How to play and Leaderboard gained a few floating tiles by their headings, How to play an
  icon on each rule and a picture of a 60/40 mix, and Leaderboard silver and bronze ranks and a
  live dot. Motion that repeats stays on Home's first screen, which has a Pause motion button.

Clarity still matters more than decoration because this is a learning game: every number is
labeled, color never carries meaning on its own, and the page needs no downloads except the
leaderboard.

## Colors

### Dark areas (header, first screen, ticker, step cards)
- **Ink `#0e1a2b`** is the background of the header, the first screen, the ticker and the dark
  card at the top of each game screen. It is also the text color on lime buttons, the border of
  outline buttons, and the border and hard shadow of the late-1990s boxes.
- **Ink card `#16263d`** is the example-mix card on the first screen.
- **White** is the main text on ink. **`#c3cad6`** is the softer paragraph text (10.6:1).
  **`#a3adbd`** is the small labels (7.7:1 on ink).
- The first screen has a faint grid: 1px white lines at 5% strength, every 48px.

### Accent
- **Lime `#c6f16d`** is the only accent: main buttons (with ink text, 13.5:1), the logo square,
  the small uppercase label on dark cards, finished years in the year steps, the ticker label and
  its bottom line, "Kept" tags, and kept-story buttons. Hover is **`#b4e64c`**.

### Light areas
- **Page `#f3f5f8`** is the light grey page background.
- **Card `#ffffff`** with a **`#e1e6ee`** 1px border is every plain card.
- **Text `#1b2433`** is the main text. **Muted `#5b6678`** is for small labels (5.3:1 on the
  page). **Soft `#3b4658`** is for secondary lines such as the status line and the mix words.
- **Chosen `#f4fbe6`** is the pale lime fill of a picked goal or note card and the "You" row in
  Other paths.

### Late-1990s pieces (mostly the game page)
- Home borrows a few: the ticker with the 1997 closing numbers, a paper clipping of the first
  bulletin, the window title bar on the example card and on "Results 1998", and pixel icons.
- **Paper `#fffdf7`** is the bulletin, the notes box and the story outcome in the results, with
  **`#e6e0d2`** and **`#ddd6c6`** hairlines and a dashed **`#a89c7c`** border around a note
  next to an investment.
- **Hint `#eef4ff`** is the pale blue behind a "How could this matter?" hint. **Link blue
  `#1f4f8f`** is the hint button and the tap labels (Source, What is this?).
- **Ticker:** text `#e8edf5`, rises `#7ee081` with a "▲", falls `#ff9b8f` with a "▼".
- **Block bars:** gain blocks `#2e9e44`, loss blocks `#d64545`, empty track `#eef1f5`.
- **Window title bar:** a gradient from ink `#0e1a2b` to blue `#2a6fc4`, the only gradient on
  the site.
- **Pixel chart:** ink background, grid dots `#1f3352`, a dashed `#a3adbd` line at $100,000, a
  lime line, and year-end squares in lime at or above $100,000 and `#ff8a7a` below it.
- **Fee note (Expert):** `#fff4e5` with a `#b26a00` left line.

### Gain and loss
- **Gain:** dark green `#1b5e20` text on `#e3f6e5` ("+$32,791.00 (+32.79%)").
- **Loss:** dark red `#9b1c1c` text on `#fdecea`. The loss card has a 6px `#b3261e` left line.
- **Numbers in tables:** `#1b6e2a` for gains and `#b3261e` for losses.
- Every gain or loss also has a sign, an amount and words, so color is never the only signal.

### Podium and live dot (Leaderboard)
- First place keeps the lime circle. Second place is silver `#c3cad6` and third bronze `#e0a872`,
  both with ink numbers (10.6:1 and 8.3:1). The rank number is always there, so the color is
  never the only signal.
- While the boards load fine, the status line starts with a 9px green `#1b6e2a` dot.

### Disabled
A disabled main button turns `#d5dae2` with `#4a5568` text (5.4:1).

### Asset colors (fixed order)
| Investment | Color |
|---|---|
| S&P 500 fund | `#2a6fc4` |
| Tech stocks | `#d0522d` |
| Government bonds | `#1a9e8f` |
| Gold | `#d9a404` |
| Savings (T-bills) | `#a51d61` |
| Cash | `#5025d0` |
| Not placed yet | grey stripes, `#d5dae2` and `#f3f5f8` |

The example-mix card on the first screen uses the same colors. Every strip or swatch sits next to
the investment's name and percentage, because six colors cannot all pass a colorblind check
against each other. Two decorations borrow these colors: the blue end of the window title bar and
the gold and blue squares of the gain confetti.

## Typography

### Font family
"Avenir Next" (Mac), "Segoe UI" (Windows), then `system-ui` and Arial. The late-1990s pieces add
two fonts that are already on almost every computer, so nothing downloads:
- **"Courier New"** for the ticker, window title bars ("portfolio_1998.exe"), chart labels,
  event dates, the ticker's Pause button, Home's Pause motion button and the words on the
  bubbles.
- **Georgia** for the bulletin masthead, story headlines, "Your notes from the bulletin" and the
  clippings on Home.

### Hierarchy
| Use | Size |
|---|---|
| First-screen heading | 56px bold, 40px on phones |
| Page heading (h2) | 34px |
| Step title (the one question of each game screen) | 32px, 25px on phones |
| Bulletin masthead | 28px Georgia |
| Story headline | 21px Georgia |
| Portfolio count in the results | 44px bold, 36px on phones |
| Final-screen numbers | 24px bold |
| Ticker | 14px Courier New, 13px on phones |
| Small labels | 13px |

### Principles
- Money and percentages use `tabular-nums`, so digits line up like on a trading screen.
- Uppercase with letter spacing is only for small labels (eyebrows, the bulletin date, stat
  labels).
- Inputs use 16px or more so phones do not zoom in when they are tapped.
- No emojis anywhere. The ▲ and ▼ in the ticker are plain text arrows.

## Layout

### Pages
The site has four pages that share `style.css` and the same header:
| Page | File | What is on it |
|---|---|---|
| Home | `index.html` | The ticker, the first screen, "How one year works", "Three ways to play", four achievements and a last call to play. It loads `icons.js` and `decor.js` |
| How to play | `how-to-play.html` | Floating tiles by the heading, a note on real history, eight rules (each with an icon), "The six investments" (built from `history.js` and `icons.js`) and "What is a mix?" with a 60/40 picture. It also loads `decor.js` |
| Play | `play.html` | The game. It loads `history.js` (the data), `icons.js` (the pixel icons), `leaderboard.js` and `script.js` |
| Leaderboard | `leaderboard.html` | Floating tiles by the heading, three prize boards, one per mode, and a closed section with the earlier fictional runs. It loads `leaderboard.js`, `icons.js` and `decor.js` |

`decor.js` draws the pixel tiles (`data-icon`), moves them a little with the mouse, pops the
bubbles, runs the Pause motion button and slides Home's sections in as they scroll into view.
Every page ends with the same white footer: the logo, "A student project for the IMA Show at NYU
Shanghai. Pretend money only, not financial advice." and a "Data sources" link to `SOURCES.md`.

Inside Play, each screen asks for one decision and has one main button: name, mode, goal (1998
only), then for each year the bulletin, "Where will you put your $100,000?", "Which note guided
you?" (Learn and play only) and the results. After 2002 comes the final screen.

### Header
A dark ink bar with the logo square and "Atlas Finance" on the left and the menu (Home, How to
play, Play, Leaderboard) on the right, inside a 1040px row. The current page's link has a light
pill behind it and bold text (`aria-current="page"`).

### First screen
- Under the ticker, at least the height of the screen (minus the header), so it stands alone.
- Two columns in a 1040px row. On the left: the label, heading ("$100,000." has a thin lime line
  under it), paragraph, the "Start the game" button with a white "How to play" link beside it,
  and four facts ($100,000, 5 real years, 6 investments, 20 news stories). On the right: a paper
  clipping of the first bulletin, tilted 6 degrees, behind the "January 1998 example mix" card
  (a window title bar, the value, a stacked bar and its four slices).
- Around the card float four pixel tiles (computer, capitol, gold bars, piggy bank) and two gold
  coins. Behind everything rise six bubbles with dot-com words: .com, www, IPO, Y2K, e-mail and
  online. They stay out of the words: one in the left margin, one in the gap between the
  columns, four behind and around the picture.
- At the bottom: a "See how a year works" link under the words and the Pause motion button on
  the right.
- The columns wrap into one at about 900px. From 940px down there are only three bubbles and
  they carry no words; on phones the side tiles are hidden and the four facts form a 2-by-2 grid.

### Home sections
- **How one year works:** three cards, each with a small picture on a dotted panel and a numbered
  step: a bulletin clipping with a "Kept" tag ("Gold slumps 21% to $290 an ounce", a real 1998
  headline from the game), a Tech stocks slider at 20% = $20,000, and a "Results 1998" window
  that shows "$100,000 → ?".
- **Three ways to play:** the three modes with the same level bars and words as the mode cards
  in the game.
- **Achievements:** four of the seven, the ones that are not about profit, with their pixel
  icons and the game's own wording.
- **Last call:** a dark ink box with the grid, "Friday, January 2, 1998", "Internet shares are
  drawing crowds. Where will you put your $100,000?", the main button and a leaderboard link,
  and three pixel tiles on the right (hidden from 980px down).

### Page headings
How to play and Leaderboard start with a small uppercase label in muted grey above the 34px
heading, with three floating pixel tiles to the right of it (two smaller ones from 980px down).
Each game screen starts with a dark step card instead (see Components).

### Game area
- `main` is centered, `max-width: 1000px`, with 60px padding on top and bottom.
- From the bulletin on, the ticker runs under the header, then the five year steps and the
  status line, then the current screen.
- On the investment screen the notes box comes first, then one card per investment, then the
  money bar pinned to the bottom of the screen.

### Responsive behavior
- Media queries at 980px (smaller tiles by the page headings, none in Home's last box), 940px
  (three plain bubbles on Home) and 600px (phones).
- The page never scrolls sideways. Wide tables scroll inside their own box (`.table-wrap`); the
  five-year recap has three columns so it fits a 360px phone.
- On phones: the menu links get smaller padding, the main buttons are full width, the money bar
  stays compact at the bottom, and an investment's explanation uses the whole card width beside
  its icon.
- Checked at 1280px desktop and at 390px and 360px phone widths. The floating objects are also
  checked at 1024, 960, 920, 900 and 768px: they never cover words, and no bubble with a word
  rises through a line of text.

## Elevation and depth
- Plain cards: a 1px `#e1e6ee` border and a very light shadow,
  `0 1px 2px rgba(14, 26, 43, 0.06)`.
- Mode cards on hover: the border turns ink and the shadow grows to
  `0 10px 24px rgba(14, 26, 43, 0.12)`.
- Late-1990s boxes (the bulletin, the notes box, the result windows): a 2px ink border and a hard
  `4px 4px 0` ink shadow with no blur. A new achievement gets a smaller `3px 3px 0` one.
- Money bar: `0 -6px 20px rgba(14, 26, 43, 0.12)`, so it reads as sitting above the cards.
- Example-mix card on the first screen: `0 30px 60px rgba(0, 0, 0, 0.45)`. The clipping behind
  it: `0 18px 40px rgba(0, 0, 0, 0.4)`.
- Floating tiles on Home: `0 14px 30px rgba(0, 0, 0, 0.35)`. On the light pages they add a 1px
  `#e1e6ee` border and a lighter `0 10px 24px rgba(14, 26, 43, 0.14)`.

## Shapes
| Radius | Used on |
|---|---|
| fully round (`999px`) | buttons, menu links, Keep this story, "In 1997" chips, the gain or loss label, tags |
| 16px | step cards, Home's last call box |
| 14px | floating tiles |
| 12px | plain cards: rules, mode cards, goal and note cards, investment cards, result cards, the money bar's top corners, the example-mix card, Home's step cards, the 60/40 picture |
| 8px to 10px | notes next to investments, the fee note, number boxes, achievement badges, icon boxes |
| 6px | windows, year steps, the hint text |
| 4px | the bulletin, the notes box, the ticker's Pause button, the Pause motion button |
| 3px | the clipping on Home |
| square | block bars, mix strips and the pixel chart, on purpose |

## Components

### Buttons
- **Main (`.button`):** lime with ink text, bold, fully round. Used for Next, Lock in, Continue
  and Play again.
- **Outline (`.button-small`):** white with a 1px ink border and ink text, fully round. Used for
  Back, Start from an example mix, Keep what you have and Check my answer.
- **Keep this story (`.keep-button`):** white with a 2px ink border and a bookmark icon; lime
  when the story is kept.

### Ticker
An ink strip under the header with a 3px lime bottom line, in Courier New: "Markets at the 1997
close:" in lime, then the S&P 500, Nasdaq-100, gold, the 10-year Treasury yield, the Fed rate and
inflation, each with its change. It scrolls slowly (two copies, 50 seconds a loop) and has a
Pause button. On the results it switches to the new year-end numbers with one flash. Screen
readers get a plain text copy; the moving copy is hidden from them. With reduced motion it is one
still line that can be swiped sideways. It is hidden on the name, mode and goal screens. Home
has the same strip with the 1997 closing numbers from `history.js`; there the Pause motion button
stops it.

### Year steps and status line
Five pills, 1998 to 2002: finished years lime, the current year ink with white text, later years
grey `#e4e9f0`. Under them one line: name, portfolio value, goal and mode.

### Step card
The dark ink card at the top of every game screen, with 16px corners: a lime uppercase label with
the date ("January 2, 1998 · Your decision"), the title, which is the screen's one question
("Where will you put your $100,000?"), and a short soft-grey paragraph.

### Mode cards
Each mode is a white card button with a difficulty meter of three small rising bars (1, 2 or 3
filled, hidden from screen readers), the level in small uppercase, the mode name and a short
description.

### Goal and note cards
White cards with a 2px border, a pixel icon and a radio button. The picked card gets an ink
border and the pale lime fill (`:has(input:checked)`).

### Bulletin
A newspaper page on paper: "The Atlas Market Bulletin" in Georgia with a 3px double ink line under
it, the full date, then four stories separated by hairlines. Each story has a "when" label, a
Georgia headline, a short paragraph, Keep this story and a Source tap. A kept story gets a green
`#6a9f12` left line. Under the stories, a tap lists the sources of the market numbers.

### Notes box
On top of the investment screen, styled like the bulletin: "Your notes from the bulletin", each
kept story as a link that jumps to its investment, and Back to the news.

### Investment card
A white card: a 52px icon box, the name with its color swatch, a one-line explanation, an "In
1997: +33.1%" chip, and a "What is this?" tap (a longer explanation, what it tracks, last year's
return and the source). A kept story about this investment shows as a note with a dashed border
and an optional "How could this matter?" hint. Then a slider, a number box with %, the dollar
amount ("= $20,000") and "Put the rest here (80%)". A card above 0% gets an ink border.

### Money bar
Pinned to the bottom of the screen while choosing: the mix strip (one block per investment in its
color, the unplaced part in grey stripes), "$20,000 placed · $80,000 left to place (80%)" (green
when everything is placed, red when it is over) and the main button.

### Result windows
White boxes with a 2px ink border, 6px corners and the hard shadow, under a title bar with the
ink-to-blue gradient, a file name in Courier New ("portfolio_1998.exe", "biggest_mover.gif",
"my_portfolio.gif") and three small square buttons as decoration.
- **Score:** a mood word, the start value, the portfolio count and the gain or loss label.
- **Biggest mover:** the investment's icon and the dollars it added or lost, then a block bar for
  every investment held (square blocks, one switched on at a time).

### Handoff, loss card and goal box
- **Handoff:** three small steps, "Your note", "Your choice" and "What happened", then the
  outcome on paper with a lime "Kept" tag, and a tap for the full story of the year.
- **Loss card:** a white card with a red left line that says where the loss came from and gives
  a reason to keep playing.
- **Goal box:** the goal so far and the achievements earned that year. Achievement badges are a
  pixel icon, a name and how to earn it.

### Final screen
Four stat cards (final balance, worst year, largest drop from a high, the goal), the pixel chart
window, "Your five years" (year, mix strip with words, result and year-end value), the seven
achievements, other paths through the same years, and the leaderboard box.

### Pixel chart
A 120-by-44 canvas drawn in square pixels and scaled up with `image-rendering: pixelated`.
Year-end values are points on a line, the $100,000 start is a dashed line, and a sentence under
it says what the colors mean.

### Pixel icons
Thirteen drawings in `icons.js` on a 16-by-16 grid, one SVG rectangle per pixel with
`shape-rendering="crispEdges"`, shown at 14px to 56px. They are hidden from screen readers
because every icon sits next to its name or is only decoration. The newspaper and the gold coin
were added for the floating tiles; the other eleven are the six investments, the goals and
achievements, and the bookmark on Keep this story.

### Floating objects
- **Tile (`.float-tile`):** a 62px white square with 14px corners, tilted 4 degrees, holding a
  40px pixel icon (48px and 30px on phones). `data-depth` says how far it moves with the mouse.
- **Coin (`.float-coin`):** the gold coin icon on its own, spinning slowly.
- **Bubble (`.bubble`):** a clear soap film (a thin ring with a shine in its top left) with a
  word in Courier New, 54px to 88px. Clicking pops it into eight pixels; it comes back whole on
  its next trip up.
- All of them are hidden from screen readers and skipped by the keyboard. None gets in the way of
  a click: the tiles let clicks through, and the bubbles pass behind the words and buttons.

### Footer
A white strip with a 1px `#e1e6ee` top line and 14px muted text: the logo and name, the student
project line and the "Data sources" link. It stacks on phones.

### Leaderboard
- Three dark ink panels side by side (`minmax(290px, 1fr)`), one per mode, so the page reads well
  on a big screen at the booth. They stack on phones.
- Each row: a round rank, the name, and the final value in bold with the change from $100,000
  under it. First place has a lime circle, second silver and third bronze. The name used on this
  device has a small "You" pill. A green dot before "Updated at ..." pulses once at each refresh.
- The earlier fictional runs sit in a closed section in lighter `#3b4658` panels. An empty one
  says "No scores in this mode."
- On the final screen, a white box says where the score went ("Saved, Alex. You are number 2 of
  9 on the Just play board.") next to a "See the leaderboard" outline button.

### Motion
- On load, the first screen's text and card slide up and fade in once (0.7s). Home's four facts
  fade up one after another and the example bar fills from the left.
- Main buttons and mode cards rise 2px on hover; main buttons and Keep this story press down 1px
  when clicked (0.12s).
- Each game screen fades up (0.4s). Mode cards, stories and investment cards arrive one after
  another, 0.07s apart.
- The ticker scrolls and has a Pause button. Apart from Home's first screen, it is the only
  animation that repeats.
- Home's first screen: the bubbles rise slowly (19 to 26 seconds a trip) and sway; the tiles bob
  (6 to 9 seconds a loop) and the coins spin (4 seconds). Popping a bubble takes 0.25s and its
  pixels fly for 0.5s. Because this repeats, the Pause motion button stops all of it and the
  ticker; the choice is remembered on the device (`localStorage`, key `atlasMotion`).
- With a mouse, the floating objects shift away from the pointer by up to half their depth (at
  most 20px), so they seem to sit at different distances. Not on touch screens and not while
  paused.
- Elsewhere the floating tiles drift in (0.8s), bob once (3.6s) and stay still, so they settle in
  under 5 seconds. In Home's last box they wait until the box scrolls into view.
- Home's sections slide up and fade in as they scroll into view (0.6s, 0.1s apart), and the small
  pictures act out their meaning once: the slider glides to 20%, the Kept tag and the "?" pop.
- Keeping a story pops its bookmark (0.35s). The mix strip glides to new widths (0.2s). Jumping
  from a note to its investment makes that card glow once (1.2s).
- Results: the portfolio counts from the start value to the end value (1.1s) and the block bars
  switch on one block at a time. In a gain year the gain label pops and pixel confetti flies up
  once. New achievements pop in after the count.
- Final screen: the four stat cards arrive one after another.
- With reduced motion all of this is off: the count shows the end value at once, the ticker
  stands still and there is no confetti. Home shows no bubbles and no Pause motion button, the
  tiles and coins stand still and ignore the mouse, and every section is simply there.

### Focus
Browser-default focus outlines on every control. Only the places the game moves focus to on its
own (the step titles, which have `tabindex="-1"`) hide the outline.

## Do's and Don'ts

### Do
- Keep one system: lime main buttons, ink outline buttons, white 12px cards with a 1px border.
  The late-1990s pieces belong to the game page; Home may borrow a few, and How to play and
  Leaderboard get only floating tiles and icons.
- Use ink for dark areas and lime only as the accent.
- Date every story and put its source behind a tap. Show only what was known on the bulletin's
  date, and reveal returns only after the player locks in.
- Pair every color with words, such as a name, a percentage, a year or a sign.
- Check new screens at desktop and phone widths (360px and up), with the keyboard, and with
  reduced motion.
- Keep floating objects in empty space: next to headings or around pictures, never over words.

### Don't
- Don't use emojis.
- Don't use violet or blue-to-purple gradients.
- Don't add web fonts, photos or icon libraries. New icons are drawn in `icons.js`.
- Don't add a new color without a reason and a contrast check.
- Don't use an asset color to mean anything other than its investment.
- Don't add animations that repeat, except the ticker (with its Pause button) and Home's first
  screen (with the Pause motion button), and never ones that ignore reduced motion.
- Don't give the bubbles words where they would rise through text.
- Don't put a dark grid look on the inner pages.
- Don't copy another company's look.

## Agent prompt guide

**Quick reference:** ink `#0e1a2b`, lime `#c6f16d`, page `#f3f5f8`, card white with `#e1e6ee`
border, text `#1b2433`, muted `#5b6678`; system fonts plus Courier New and Georgia for the
late-1990s pieces; 12px cards; round buttons; hard `4px 4px 0` ink shadows on windows; tabular
numbers; no emojis.

**Example prompts**
- "Add a box under the results that explains volatility. Use a `.window` with a title bar, 14px
  muted text, no new colors."
- "Add a Reset button next to Lock in. Use `.button-small`."
- "Add an icon for real estate. Draw it in `icons.js` on the 16-by-16 grid and give it a palette
  from the existing colors."
- "Add a floating tile next to a heading. Use a `span.float-tile.float-settle` with `data-icon`
  and `data-depth` inside `.page-floaters`, and check that it never covers words."
