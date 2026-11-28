---
version: alpha
name: Atlas Finance
description: The design language of Atlas Finance, a five-year investment learning game made as a student project. Deliberately plain, as if a student built it from scratch - one navy color, Arial, a white page, thin grey lines and square corners. Every value below is taken from style.css and script.js.

colors:
  navy: "#1f3a5f"
  navy-hover: "#2f5588"
  on-navy: "#ffffff"
  canvas: "#ffffff"
  tint: "#eef2f7"
  neutral-tint: "#f5f5f5"
  ink: "#222222"
  text-secondary: "#444444"
  text-muted: "#666666"
  text-badge-noise: "#555555"
  hairline: "#dddddd"
  hairline-soft: "#eeeeee"
  input-border: "#767676"
  dashed-border: "#999999"
  disabled-fill: "#b8c0c9"
  disabled-text: "#3d4752"
  disabled-border: "#bbbbbb"
  ok: "#2e7d32"
  ok-fill: "#e6f4ea"
  warning: "#b3261e"
  warning-fill: "#fdecea"
  chart-sp500: "#2a6fc4"
  chart-bonds: "#1a9e8f"
  chart-gold: "#d9a404"
  chart-bitcoin: "#d0522d"
  chart-deposit: "#a51d61"
  chart-cash: "#5025d0"
  chart-not-allocated: "#d9d9d9"

typography:
  body:
    fontFamily: Arial, Helvetica, sans-serif
    fontSize: 16px
    lineHeight: 1.5
  site-title:
    element: h1 (browser default, about 32px, bold)
  section-heading:
    element: h2 (browser default, about 24px, bold)
  sub-heading:
    element: h3 (browser default, about 19px, bold)
  card-heading:
    element: h4 (browser default, 16px, bold)
  big-number:
    fontSize: 24px
  total-and-final-value:
    fontSize: 20px
  mode-card-title:
    fontSize: 18px
    fontWeight: bold
  small-text:
    fontSize: 14px
  label-chip:
    fontSize: 13px
    fontWeight: bold
---

# Atlas Finance design

## Overview

Atlas Finance should look like a careful student made it by hand, not like a company landing page.
That was the owner's rule from Week 1 ("don't make it fancy, make it like a student would scratch"),
and it still applies. The page is a white column with one navy color for structure, Arial for
everything, thin grey lines to separate things, and no shadows, gradients, photos or icons.

Clarity matters more than decoration because this is a learning game: every number is labeled,
color never carries meaning on its own, and the page works offline at the IMA Show.

## Colors

### Brand
- **Navy `#1f3a5f`** is the only brand color. It is used for the header bar, the game status bar,
  primary buttons, the accent bars on cards and results, the slider and radio buttons
  (`accent-color`), and headings inside cards.
- **Navy hover `#2f5588`** is the primary button's hover color.
- **White `#ffffff`** is the text color on navy.

### Surfaces
- **Canvas `#ffffff`** is the page background.
- **Tint `#eef2f7`** is a pale navy wash. It is used for the "fictional scenario" note, table
  headers, the "Mattered" badge, surprise labels, and the hover state of outline buttons and mode cards.
- **Neutral tint `#f5f5f5`** is the background of the "No assigned effect" badge.

### Text
- **Ink `#222222`** is the main text color.
- **Secondary `#444444`** is the body text of news cards.
- **Muted `#666666`** is for hints, asset descriptions and the chart's fallback box.
- **`#555555`** is the text of the "No assigned effect" badge.

### Lines
- **Hairline `#dddddd`** is the border of cards, fieldsets, the reveal boxes and table rows.
- **Soft hairline `#eeeeee`** separates rows inside a box (asset rows, result lines, reveal items).
- **Input border `#767676`** is the number box border. It is dark enough to meet the 3:1 contrast
  rule for form controls; `#999999` was too faint.
- **Dashed `#999999`** is only used for the "chart could not load" box.

### Semantic
- **OK:** a green `#2e7d32` left bar on `#e6f4ea` (for example "adds up to exactly 100%").
- **Warning:** a red `#b3261e` left bar on `#fdecea` (for example a year that ended below $90,000).
- **Disabled:** grey fill `#b8c0c9` with text `#3d4752` for the main button. Outline buttons use
  `#767676` text with a `#bbbbbb` border.
- Green and red mean OK and warning only. Never use them as decoration or as a chart color.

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

Each color belongs to its asset, so it stays the same when other slices are 0%. The set passed a
colorblind check for the slices most likely to sit next to each other. With six colors not every
pair can pass, so the list beside the pie always names each slice with its percentage.
Gold (`#d9a404`) is pale on white (2.27:1), which is another reason the list is required.

## Typography

### Font family
Arial, Helvetica, sans-serif for everything, including buttons (`font-family: inherit`). No web
fonts: the game must work without internet.

### Hierarchy
| Use | Size |
|---|---|
| Site title (h1, in the header) | browser default, about 32px |
| Section heading (h2) | browser default, about 24px |
| Sub-heading (h3) | browser default, about 19px |
| Card heading (h4) | 16px bold |
| Body text | 16px, line height 1.5 |
| Counting balance in the results | 24px |
| Total allocation and final value | 20px |
| Mode card title | 18px bold, navy |
| Hints, descriptions, tables, card text, small buttons | 14px |
| Badges and surprise labels | 13px bold |

### Principles
- Bold is for headings, labels, totals and the key number in a sentence. No italics, no uppercase
  styling, no letter-spacing tricks.
- Inputs use 16px so phones do not zoom in when they are tapped.

## Layout

### Spacing
The spacing values used are 4, 5, 6, 8, 10, 12, 15, 20, 25, 30 and 40px. The common ones are:
- 10px and 15px for padding inside boxes
- 15px for gaps between cards
- 20px for page padding
- 30px between the two builder columns
- 40px between sections

### Container
- `main` is one centered column, `max-width: 800px` with 20px padding.
- The builder is two columns with `flex-wrap`: controls (`flex: 1 1 340px`) and chart
  (`flex: 1 1 240px`). It wraps into one column when there is not enough room.
- News cards and mode cards use a grid, `repeat(auto-fill, minmax(220px, 1fr))` with a 15px gap.

### Responsive behavior
- There are no media queries. Wrapping flex and grid layouts handle every width.
- The page never scrolls sideways. Wide tables scroll inside their own box (`.table-wrap`), and
  their column headings wrap.
- Touch targets are at least 24px: checkboxes are 24px, radio buttons 18px inside larger labels,
  and the slider is 32px tall.
- It should work from 320px phones up to desktops. Check new screens at 375, 768 and 1024 pixels
  wide or more.

## Elevation and depth
Flat. There are no shadows anywhere. Boxes are separated by hairlines, the pale tint, and navy
accent bars:
- a **4px navy top bar** on news cards and results
- a **4px left bar** on the fictional note, messages and the "What if?" line
- a **2px navy border** for things you can choose or must answer (mode cards, the lesson box)

## Shapes
Square corners everywhere. The one exception is the 14px color swatch next to each asset name and
chart label, which has a 3px radius.

## Components

### Buttons
- **Primary (`.button`):** navy fill, white 16px text, 12px by 20px padding, no border, square.
  Hover `#2f5588`. Disabled is grey (see Colors). Used for Start the game, Confirm, Continue and
  Play again.
- **Outline (`.button-small`):** white with a 1px navy border, navy 14px text, 8px by 12px padding,
  tint on hover. Used for Keep the drifted mix, Rebalance and Check my answer.
- **Mode card (`.mode-card`):** a whole card is a button, with a 2px navy border, 15px padding,
  an 18px navy title and a 14px description, and a tint on hover.

### Cards and boxes
- **News card:** 1px hairline border with a 4px navy top bar, 10px by 15px padding, an h4
  headline, 14px secondary text, the expected and actual line in ink, and the two choices.
- **Results and final box:** a 4px navy top bar and no other border.
- **Reveal and "How was this calculated?" boxes:** native `details` and `summary`, a 1px hairline
  border, and a bold navy summary.
- **Lesson box (Learn and play):** a 2px navy border around the idea of the year and the check
  question.

### Status and messages
- **Game status bar:** a navy bar with white text showing year, portfolio value, goal and mode,
  with the next step on the second line.
- **Messages:** a 4px left bar on a pale fill (OK or warning), 10px by 15px padding.
- **Badges:** 13px bold with a 1px border and square corners: navy on tint for "Mattered in this
  scenario", grey on neutral tint for "No assigned effect in this scenario".
- **Surprise label (Learn and play):** 13px bold navy text on tint, no border.

### Inputs
- Each asset row has a 24px checkbox, its name in bold, a 14px muted description, a slider
  (`accent-color` navy, 32px tall) and a 70px number box (16px text, `#767676` border).
- Radio choices use 18px buttons with `accent-color` navy.
- Unticked rows fade to 50% opacity. A locked allocation uses a disabled fieldset.

### Chart
- A Chart.js pie, at most 240px wide, with a 2px white line between slices and no line when one
  slice fills the circle. There are no animations and no legend inside the chart.
- The list under it shows a 14px swatch, the name and the bold percentage for every slice.

### Data tables
- 14px text, collapsed borders, 1px hairline row lines, numbers right-aligned, first column
  left-aligned, and a header row on tint.

### Motion
- The only animation is the balance counting up or down after a year, which takes about one
  second. It is skipped when the device asks for reduced motion.
- No other transitions, hover movement or effects.

### Focus
- Browser-default focus outlines on every control. Only places the game moves focus to on its own
  (headings and the status bar, which have `tabindex="-1"`) hide the outline.

## Do's and Don'ts

### Do
- Keep it plain: navy, Arial, white, hairlines, square corners.
- Label every story, return and result as fictional, and every number with what it is.
- Pair every color with text, such as a name, a percentage or a word like "Correct".
- Reuse the existing classes (`.button`, `.button-small`, `.message`, `.sample-note`, `.hint`,
  `.results`) before adding new ones.
- Run new chart colors through a colorblind check before using them.
- Check new screens at phone, tablet and desktop widths, and with the keyboard.

### Don't
- Don't add web fonts, photos, icon libraries, shadows, gradients, rounded cards or new animations.
- Don't add a second brand color. Green and red are only for OK and warning.
- Don't use a chart color for anything other than its asset.
- Don't copy another company's look. The design should read as the student's own.
- Don't add anything that needs the internet. Chart.js is a local file.

## Agent prompt guide

**Quick reference:** navy `#1f3a5f`, hover `#2f5588`, tint `#eef2f7`, ink `#222222`, muted
`#666666`, hairline `#dddddd`; Arial; 800px column; square corners; no shadows.

**Example prompts**
- "Add a box under the results that explains volatility. Use `.results` styling: a navy top bar,
  14px hint text, no new colors."
- "Add a Reset button next to Continue. Use `.button-small`."
- "Show a new warning when the allocation is all cash. Use `.message message-warning` with words,
  not just color."
