# Study cards

A flashcard and quiz app with four subjects: Math, Army, Science and Engineering. The whole app is `index.html`, with no build step.

It is made to run as a Claude artifact, which supplies saved decks and the "Make cards with Claude" and "Explain this" buttons. Opened straight from this folder it still works, but cards are lost when the page closes and the Claude buttons are hidden.

- **Subjects:** edit `SUBS` in `index.html`. Keep the keys (`math`, `army`, ...), because saved decks point to them.
- **Sounds:** edit `FX`. They are synthesised in the browser, so there are no audio files.
- **Colours:** edit the variables at the top of the `<style>` block.

To test, run `npm install playwright`, `npx playwright install chromium`, then `node tests/app.test.js`.
