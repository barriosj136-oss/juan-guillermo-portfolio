# Reserve Dashboard — fictional demo

Public copy of a reserve dashboard built in Google Apps Script. The real version replaces a manual Excel
workbook that tracks the 360+ bad-debt reserve by month and by collector. This copy runs entirely in the
browser with **generated data**: no real accounts, people, amounts or workbook content.

`index.html` is the dashboard page with the reserve logic (`Logic.html` in the original project) inlined and
`window.DEMO_DATA` already computed from two generated monthly files (September and October) by the real
`buildRolling()`, `relabelSnapshot()` and `mergeHistory()` functions.

What it shows:

- **General Reserve**: per-account running total floored at zero, read from the block the workbook itself totals.
- **Snapshots and history**: each file's own month is the actual value and later months are projections.
  Files merge into one history in any upload order; an actual beats a projection, and the newer file wins
  between equals.
- **Rolling Risk**: each file subtracts its own month from the months after it, per collector too. A month is
  fixed once the next month's file is loaded.
- **By collector** table and a click-to-select chart. Add `#admin` to the URL to see the Load data view.
