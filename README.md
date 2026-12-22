# Study cards

A plain study app for Math, Army and Science. Each subject holds courses, such as Calc I or Biology, and each course is split into units. A unit has flashcards, a Learn mode, a test, spaced review and reference notes.

- `index.html` is the app. There is no build step.
- `units.js` holds the built-in units: cards and notes written for this app. Unit titles follow the outlines of Khan Academy's math courses and the AP/College units its science courses are organized around. This project is not affiliated with Khan Academy or the College Board.
- `problems.js` makes the random practice problems for the built-in Math units. Each problem gets new numbers and its answer is worked out in code.

It is made to run as a Claude artifact, which supplies saving and the "Make cards with Claude" and "Explain this" buttons. Opened straight from this folder it still works, but nothing is saved when the page closes and the Claude buttons are hidden.

- **Adding built-in units or cards:** follow the note at the top of `units.js`. Progress is saved by position, so add to the end.
- **Adding random problems:** follow the note at the top of `problems.js`, then run `node tests/problems.test.js`.
- **Subjects and courses:** edit `SUBS` and `COURSES` in `index.html`. Keep the subject keys, because saved units point to them.
- **Review schedule:** `GAP` lists the days between reviews, and `grade` decides what Again, Hard, Good and Easy do.

To test, run `npm install playwright`, `npx playwright install chromium`, then `node tests/app.test.js`. `node tests/problems.test.js` checks the random problems and needs nothing installed.
