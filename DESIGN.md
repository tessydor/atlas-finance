---
version: alpha
name: Atlas Finance
description: The design language of Atlas Finance, a five-year investment learning game made as a student project. A clean fintech look - a dark ink first screen with a faint grid, one lime accent for the main buttons, a light grey page with white cards, numbers set like a trading screen, and no emojis. Every value below is taken from style.css and index.html.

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
  on-ink: "#ffffff"
  on-ink-soft: "#c3cad6"
  on-ink-label: "#a3adbd"
  disabled-fill: "#d5dae2"
  disabled-text: "#4a5568"
  gain: "#1b5e20"
  gain-fill: "#e3f6e5"
  loss: "#9b1c1c"
  loss-fill: "#fdecea"
  navy: "#1f3a5f"
  tint: "#eef2f7"
  year-1: "#2f6fdb"
  year-2: "#e8590c"
  year-3: "#0b7285"
  year-4: "#2b8a3e"
  year-5: "#c2255c"
  chart-sp500: "#2a6fc4"
  chart-bonds: "#1a9e8f"
  chart-gold: "#d9a404"
  chart-bitcoin: "#d0522d"
  chart-deposit: "#a51d61"
  chart-cash: "#5025d0"
  chart-not-allocated: "#d9d9d9"

typography:
  body:
    fontFamily: '"Avenir Next", "Segoe UI", system-ui, Arial, sans-serif'
    fontSize: 16px
    lineHeight: 1.5
  hero-heading:
    fontSize: 56px (40px on phones)
    letterSpacing: -0.035em
    lineHeight: 1.05
  section-heading:
    fontSize: 34px
    letterSpacing: -0.02em
  eyebrow:
    fontSize: 14px
    fontWeight: bold
    letterSpacing: 0.08em
    textTransform: uppercase
  big-number:
    fontSize: 40px (28px on phones)
    fontVariantNumeric: tabular-nums
  final-value:
    fontSize: 44px (34px on phones)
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

Clarity still matters more than decoration because this is a learning game: every number is
labeled, color never carries meaning on its own, and the page works offline at the IMA Show.

## Colors

### Dark areas (header, first screen, status panel)
- **Ink `#0e1a2b`** is the background of the header, the first screen and the game's status
  panel. It is also the text color on lime buttons, the border of outline buttons, and the filled
  bars of the difficulty meters.
- **Ink card `#16263d`** is the example-mix card on the first screen.
- **White** is the main text on ink. **`#c3cad6`** is the softer paragraph and next-step text
  (10.6:1). **`#a3adbd`** is the small labels (7.7:1 on ink, 6.7:1 on the ink card).
- The first screen has a faint grid: 1px white lines at 5% strength, every 48px.

### Accent
- **Lime `#c6f16d`** is the only accent. It is used for the main buttons (with ink text, 13.5:1),
  the logo square, the small uppercase label on the first screen, and the finished-year bars in
  the status panel. Hover is **`#b4e64c`**.

### Light areas (the game)
- **Page `#f3f5f8`** is the light grey page background.
- **Card `#ffffff`** with a **`#e1e6ee`** 1px border is every card: rules, mode cards, the goal
  box, news cards, the allocation box, the chart box and results.
- **Text `#1b2433`** is the main text. **Muted `#5b6678`** is for small labels such as the rule
  numbers and the difficulty level (5.3:1 on the page).

### Gain and loss
- **Gain:** dark green `#1b5e20` text on `#e3f6e5` ("Good year: +$10,400.00").
- **Loss:** dark red `#9b1c1c` text on `#fdecea` ("Tough year: -$12,132.96 ...").
- Both always include the words and the amount, so the color is never the only signal.

### Older plain-style colors still in use
`style.css` keeps the original plain rules first and restyles them at the end, so some of the old
colors still show in small places:
- **Navy `#1f3a5f`:** headings inside cards, the left bar of the fictional note and the
  lesson box, the radio buttons and sliders (`accent-color`), badges and surprise labels.
- **Tint `#eef2f7`:** a pale wash behind the fictional note, table headers, badges and the
  outline-button hover.
- **OK messages:** green `#2e7d32` on `#e6f4ea`.
- **Warning messages:** red `#b3261e` on `#fdecea`.
- **Hairlines:** `#dddddd` and `#eeeeee`.
- **Text greys:** `#222222`, `#444444`, `#555555` and `#666666`, and `#f5f5f5` behind the "No assigned effect" badge.
- **Number box border:** `#767676`.
- **Dashed fallback box:** `#999999`.
- **Overridden, still in the file:** `#2f5588`, `#b8c0c9`, `#3d4752` and `#bbbbbb` are old
  button colors that the newer rules replace.

### Year colors
Each year's news cards get a 4px top line, set by `data-year` on `#game`:
| Year | Color |
|---|---|
| 1 | blue `#2f6fdb` |
| 2 | orange `#e8590c` |
| 3 | deep teal `#0b7285` |
| 4 | green `#2b8a3e` |
| 5 | raspberry `#c2255c` |

These are decoration only. The year is always written in the heading ("Year 2 news").

### Disabled
The main button turns `#d5dae2` with `#4a5568` text (5.4:1).

### Chart colors (fixed order, never reused for anything else)
| Asset | Color |
|---|---|
| S&P 500 | `#2a6fc4` |
| Government bonds | `#1a9e8f` |
| Gold | `#d9a404` |
| Bitcoin | `#d0522d` |
| Bank deposit | `#a51d61` |
| Cash | `#5025d0` |
| Not allocated yet | `#d9d9d9` |

The example-mix card on the first screen uses the same colors for the same assets. The list beside
every bar or pie names each slice with its percentage, because six colors cannot all pass a
colorblind check against each other.

## Typography

### Font family
"Avenir Next" (Mac), "Segoe UI" (Windows), then `system-ui` and Arial. These fonts are already on
the computer, so nothing downloads and the game works offline.

### Hierarchy
| Use | Size |
|---|---|
| First-screen heading | 56px bold, -0.035em letter spacing, 40px on phones |
| Section heading (h2) | 34px, -0.02em |
| Site name in the header | 20px |
| Small uppercase label (eyebrow) | 14px bold, 0.08em spacing, lime |
| First-screen facts and example value | 26px and 34px bold |
| Counting balance in the results | 40px bold, 28px on phones |
| Final value | 44px bold, 34px on phones |
| Status panel values | 18px bold |
| Mode card title | 20px bold |
| Gain or loss label | 18px bold |
| Small labels (status, facts, rule numbers, difficulty) | 13px |

### Principles
- Money and percentages use `tabular-nums`, so digits line up like on a trading screen.
- Uppercase with letter spacing is only for small labels (eyebrow, difficulty level, rule numbers).
- Inputs use 16px so phones do not zoom in when they are tapped.
- No emojis anywhere.

## Layout

### Pages
The site has three pages that share `style.css` and the same header:
| Page | File | What is on it |
|---|---|---|
| Home | `index.html` | The first screen only |
| How to play | `how-to-play.html` | The fictional note, the seven rules and "What is portfolio allocation?" |
| Play | `play.html` | The game. It loads Chart.js, `scenario.js`, `leaderboard.js` and `script.js` |
| Leaderboard | `leaderboard.html` | Three boards, one per mode, for the IMA Show. It loads only `leaderboard.js` |

Inside Play, the game moves through screens instead of stacking everything: mode choice, then
each year's goal (Year 1 only), then **the news and the allocation together on one screen** (the
five news cards on top, the allocation builder right under them, so the news stays a short scroll
away while choosing percentages), then the results, and after Year 5 the final result. The status
panel stays on top of every screen.

### Dark pages
How to play, Play and Leaderboard use the homepage's look (`<body class="dark">`): the ink
`#0e1a2b` background with the same faint 48px grid. Headings on the background are white, the
small uppercase labels and links are lime, and other text on the background is `#c3cad6` (hints
`#a3adbd`). Everything you read or click sits in white cards with dark text and a deeper shadow
(`0 12px 30px rgba(0, 0, 0, 0.35)`). Field titles (legends) get a white label so they stay
readable where they cross a card's top edge. The fictional-scenario note becomes a see-through
card (6% white) with a lime left edge. The status panel and the leaderboard boards use the
lighter navy `#16263d` with a thin border. On the Play page, the allocation controls, total,
messages and buttons share one white card, and on wide screens the chart card stays in view
while the player scrolls through the sliders.

### Header
A dark ink bar with the logo square and "Atlas Finance" on the left and the menu (Home, How to
play, Play, Leaderboard) on the right, inside a 1040px row. The current page's link has a light pill behind it
and bold text (`aria-current="page"`).

### First screen
- At least the height of the screen (minus the header), so it stands alone.
- Two columns in a 1040px row. On the left: the label, heading, paragraph, the "Start the game"
  button (to `play.html`) with a white underlined "How to play" link beside it, and four facts ($100,000, 5 years, 6 assets, 25 news stories). On the right: the
  "Year 1 example mix" card with a stacked bar and the four slices.
- The columns wrap into one on narrow screens. On phones the four facts form a 2-by-2 grid.

### Page headings
How to play and Play start with a small uppercase label in muted grey ("Before you start", "The
game") above the 34px heading.

### Game area
- `main` is centered, `max-width: 1000px`, with 60px padding on top and bottom.
- Paragraphs and the fictional note stay at most 720px wide so lines are easy to read.
- The rules are a grid of numbered cards (`minmax(280px, 1fr)`, 12px gap), numbered 01 to 07 with a
  CSS counter.
- News cards and mode cards use a grid, `repeat(auto-fill, minmax(220px, 1fr))` with a 15px gap.
- The builder is two wrapping columns: controls and chart.

### Responsive behavior
- One media query for phones (600px and narrower) shrinks the big numbers and the heading.
- The page never scrolls sideways. Wide tables scroll inside their own box (`.table-wrap`).
- On phones the menu links get smaller padding (6px by 8px, 15px text) so all four fit on one line.
- Check new screens at 375, 768 and 1024 pixels wide or more.

## Elevation and depth
- Cards: a 1px `#e1e6ee` border and a very light shadow, `0 1px 2px rgba(14, 26, 43, 0.06)`.
- Mode cards on hover: the border turns ink and the shadow grows to
  `0 10px 24px rgba(14, 26, 43, 0.12)`.
- Results box: `0 10px 30px rgba(14, 26, 43, 0.08)`.
- Example-mix card on the first screen: `0 30px 60px rgba(0, 0, 0, 0.35)`.

## Shapes
One radius scale:
| Radius | Used on |
|---|---|
| fully round (`999px`) | buttons, outline buttons, menu links, badges, surprise labels, gain or loss label, the mix bar |
| 16px | status panel, example-mix card |
| 12px | cards: rules, mode cards, news cards, fieldsets, chart box, results, lesson, "Why" box, table box |
| 8px | fictional note, messages, "What if?" line, chart fallback box |
| 6px | the logo square |
| 3px and 2px | color swatches and difficulty bars |

## Components

### Buttons
- **Main (`.button`):** lime with ink text, bold, 14px by 28px padding, fully round. Used for
  Start the game, Confirm, Continue and Play again.
- **Outline (`.button-small`):** white with a 1px ink border and ink text, fully round, pale tint
  on hover. Used for Keep the drifted mix, Rebalance and Check my answer.

### Mode cards
Each mode is a white card button with:
- a **difficulty meter** of three small rising bars: 1 filled for Beginner, 2 for Standard, 3 for
  Hard (hidden from screen readers)
- the level in small uppercase
- the mode name at 20px
- a short description

### Status panel
An ink panel with 16px corners:
- **Top:** a five-step progress bar ("Year 1" to "Year 5"). Finished years have a lime bar, the
  current year a white bar and bold label, and years still to come a dim bar. It is hidden from
  screen readers because the text below says the same thing.
- **Below the bar:** four labeled values: Progress ("Year 2 of 5"), Portfolio value, Goal and
  Mode.
- **Step trail:** under the year bar, small pills for this year's steps: Goal (Year 1 only),
  News and allocation, Results. The current step is lime with ink text, finished steps have white
  text, later steps grey text. Hidden from screen readers, like the year bar.
- **Bottom:** the next step, under a thin line.

### Name box
Above "How do you want to play?" on the Play page: a white card (480px wide at most) with a bold
label, an 18px text box (`#767676` border, 8px corners, 20 characters at most) and a hint that the
name is shown on the public leaderboard. Choosing a mode without a name shows a warning message
and puts the cursor in the box.

### Leaderboard
- Three dark ink panels side by side (`minmax(290px, 1fr)`), one per mode, so the page reads well
  on a big screen at the booth. They stack on phones.
- Each row: a 28px round rank, the name, and the final value in bold with the change from
  $100,000 under it in small grey text. First place has a lime circle with ink text.
- The name used on this device is bold with a small white "You" pill.
- A status line under the intro says when the boards were last updated (every 15 seconds), or
  that the database is not connected or cannot be reached.
- On the final screen, a pale grey box says where the score went ("Saved, Alex. You are number 2
  of 9 on the Just play board.") next to a "See the leaderboard" outline button.

### Step buttons
Each step ends with a row (`.step-nav`): a Back outline button on the left when there is a step
to go back to, a short help line, and the main button on the right. The goal screen has "Next:
news and allocation" (grey until a goal is picked, with "Pick a goal to continue."). The news and
allocation screen has "Back to your goal" (Year 1 only) and "Confirm Year N choices", which stays
grey until every story is marked and the total is 100%; the help line above it says what is still
missing. Back keeps every answer. Nothing is applied until Confirm.

### Cards and boxes
- **News card:** white, 1px border, a 4px top line in the year's color.
- **Results box:** white card with a large shadow. It shows the balance counting from the old
  value to the new one at 40px, then the gain or loss label.
- **Final screen:** the final value on its own line at 44px.

### Motion
- On load, the first screen's text and card slide up and fade in once (0.7s; the card starts
  0.15s later).
- Buttons and mode cards rise 2px on hover, and buttons press down 1px when clicked (0.12s).
- The balance counts up or down in about one second.
- The "Good year" label pops in once (0.5s).
- All of this is skipped when the device asks for reduced motion.

### Focus
Browser-default focus outlines on every control. Only places the game moves focus to on its own
(headings and the status panel, which have `tabindex="-1"`) hide the outline.

## Do's and Don'ts

### Do
- Keep one system: lime main buttons, ink outline buttons, white 12px cards with a 1px border.
- Use ink for dark areas and lime only as the accent.
- Label every story, return and result as fictional, and every number with what it is.
- Pair every color with words, such as a name, a percentage, a year or "Good year".
- Check new screens at phone, tablet and desktop widths, with the keyboard, and with reduced motion.

### Don't
- Don't use emojis.
- Don't use violet or blue-to-purple gradients.
- Don't add web fonts, photos or icon libraries. The game must work without internet.
- Don't add a new color without a reason and a contrast check.
- Don't use a chart color for anything other than its asset.
- Don't add animations that play more than once or ignore reduced motion.
- Don't copy another company's look.

## Agent prompt guide

**Quick reference:** ink `#0e1a2b`, lime `#c6f16d`, page `#f3f5f8`, card white with `#e1e6ee`
border, text `#1b2433`, muted `#5b6678`; system fonts; 12px cards; round buttons; tabular numbers;
no emojis.

**Example prompts**
- "Add a box under the results that explains volatility. Use a white card with the `#e1e6ee`
  border and 12px corners, 14px muted text, no new colors."
- "Add a Reset button next to Continue. Use `.button-small`."
- "Show a warning when the allocation is all cash. Use `.message message-warning` with words, not
  just color."
