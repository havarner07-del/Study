# Study cards

A plain, Anki-style study app for Math, Army and Science. Each subject holds courses, such as Calc I or Biology, and each course is split into units. A unit has cards to study, a quiz and reference notes. The whole app is `index.html`, with no build step.

It is made to run as a Claude artifact, which supplies saving and the "Make cards with Claude" and "Explain this" buttons. Opened straight from this folder it still works, but nothing is saved when the page closes and the Claude buttons are hidden.

- **Subjects:** edit `SUBS`. Keep the keys, because saved units point to them.
- **Built-in courses:** edit `COURSES`. Courses added in the app are saved with your cards, not here.
- **Ready-made units:** edit `START`, which is keyed by course name.
- **Study schedule:** `GAP` lists the days between reviews, and `grade` decides what Again, Hard, Good and Easy do.

To test, run `npm install playwright`, `npx playwright install chromium`, then `node tests/app.test.js`.
