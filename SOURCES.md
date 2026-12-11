# Sources

Where every number in Atlas Finance comes from, and how it was checked. The game keeps the same
links in `history.js` (the `sources` list), and players can open them during play with the
"Source" and "What is this?" taps.

## What each investment earned

| Year | S&P 500 fund | Tech stocks | Government bonds | Gold | Savings (T-bills) | Cash | Inflation |
|---|---|---|---|---|---|---|---|
| 1998 | +28.34% | +85.31% | +14.92% | -0.83% | +4.91% | 0% | 1.61% |
| 1999 | +20.89% | +101.95% | -8.25% | +0.85% | +4.78% | 0% | 2.68% |
| 2000 | -9.03% | -36.84% | +16.66% | -5.44% | +6.00% | 0% | 3.39% |
| 2001 | -11.85% | -32.65% | +5.57% | +0.75% | +3.48% | 0% | 1.55% |
| 2002 | -21.97% | -37.58% | +15.12% | +25.57% | +1.64% | 0% | 2.38% |

Returns are in dollars, before inflation. Inflation is shown beside each year's results instead
of being taken out of the returns.

| Investment | What it tracks | Source |
|---|---|---|
| S&P 500 fund | The S&P 500 index with dividends reinvested | Aswath Damodaran (NYU Stern), Historical Returns on Stocks, Bonds, Bills and Gold, January 2026 update |
| Tech stocks | The Nasdaq-100 index, price change only (its small dividends are not included) | The yearly table in Wikipedia's Nasdaq-100 article, checked against Yahoo Finance month-end closes |
| Government bonds | A 10-year US Treasury bond: interest plus price change | Damodaran |
| Gold | The price of one ounce of gold at year end | Damodaran (his file says it uses LBMA gold prices from 1970 on) |
| Savings (T-bills) | 3-month US Treasury bills, at the average rate during the year | Damodaran |
| Cash | 0% every year | none needed |
| Inflation | Consumer prices (CPI-U), December to December | US Bureau of Labor Statistics, series CUUR0000SA0 |

Tech stocks replace Bitcoin from the earlier fictional game, because Bitcoin did not exist until
2009.

## Market numbers in the bulletin and the ticker

- **S&P 500 and Nasdaq-100 levels** at each year's last close: Damodaran (S&P 500) and Wikipedia
  (Nasdaq-100), both checked against Yahoo Finance. These are price levels, so their yearly
  change is smaller than the S&P 500 fund's return, which also counts dividends (for 1997, +31.0%
  for the index and +33.1% for the fund).
- **Gold price:** Damodaran.
- **10-year Treasury yield:** US Treasury, Daily Treasury Par Yield Curve Rates, on the last
  trading day of each year.
- **Fed rate:** Federal Reserve, Open Market Operations archive (the federal funds target in
  force on the bulletin date and at year end).
- **Inflation in a January bulletin:** the latest figure published by that morning, which is
  November's 12-month change. December's figure only came out in the middle of January.
- **Dates:** each bulletin is dated the first trading day of January and each year ends on the
  last trading day of December, both taken from the Treasury's daily files.

## News stories

The 20 stories (four per year) are short summaries written for the game. Each one links to its
sources: mostly Wikipedia articles about the events, plus the Federal Reserve (including its
statement of December 19, 2000) and Damodaran for numbers. A January story only uses facts known
by that date. What happened next appears only on the results screen, after the player has locked
in. Where the results use knowledge that came later, they say so: the 2001 results note that
economists later dated that recession from March to November 2001.

## How the numbers were checked (2026-12-11)

A script compared every number in `history.js` with downloaded copies of the sources: Damodaran's
spreadsheet, the Wikipedia Nasdaq-100 table, Yahoo Finance month-end closes for the S&P 500 and
the Nasdaq-100, the BLS CPI series, the Treasury's daily yield files for 1997 to 2002, and the
Federal Reserve's archive. It checked the returns, index levels, yearly changes, gold prices,
yields, Fed rates, inflation, the weekday of every date, that each year's end matches the next
bulletin, and the older returns quoted in the "What is this?" taps (such as 1974 and 1994).
Result: 263 checks, 0 mismatches.

Three mistakes were found this way and fixed:
- The 10-year yields first came from Damodaran's file, which differs slightly from the
  Treasury's closing yields (5.81% against 5.75% at the end of 1997). The game now uses the
  Treasury's closing yields.
- The S&P 500 close at the end of 2001 is 1,148.08 (it said 1,148.09).
- Gold's 1974 return in "What is this?" is 66.1% (it said 66.2%).

The game's math was checked separately: a script played four full games in a browser, and every
year-end value, change, worst year, largest drop, recap row and "other path" matched a separate
calculation in Python (95 values, 0 mismatches). The best possible game (the best investment
every year) ends at $578,750.13, under the leaderboard's $580,000 limit.

## What could not be confirmed

- **Nasdaq-100:** no file from Nasdaq itself was downloaded. Wikipedia and Yahoo Finance agree
  to within about 0.03 index points on the levels and 0.015 percentage points on the yearly
  changes.
- **Gold:** Damodaran's year-end prices were not checked against the LBMA's own records.
- **Government bonds:** Damodaran's bond return is calculated for a 10-year Treasury bond from
  its yields. It is not the return of a real fund.
- **Savings (T-bills):** an average rate for the year stands in for what rolling 3-month bills
  actually paid.
