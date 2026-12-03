# Standing Sentence

「一句怎么站住」

A static workshop for a year of Grade 5 grammar. The seed is one question: how a sentence holds a meaning so it can be handed over intact. Each later bench opens only when the previous bench’s limit forces it. The path runs through sentences, complements, the eight parts of speech, mechanics, usage, and the writing that grammar is for: paragraphs, outlines, letters, a book-report process, a research-paper process, and a business letter.

English, with a Chinese gloss on formal terms, like complement (补足语).

Playable work is the surface: cases, a handoff builder, a places toy, a shareable quiz called The Receipt, and a practice bench that mixes tests you have already earned. Progress is saved in the browser.

## Open locally

From this folder:

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765/

Start at `index.html`. The path is `stage.html#stand`. Old step addresses (`stage-1.html` and the rest) forward into that path.

## GitHub Pages

Live URL:

https://liamamilin.github.io/standing-sentence/

Pages on this repository is set to **GitHub Actions** (`build_type: workflow`). The workflow in `.github/workflows/pages.yml` checks the toys and the path, then publishes the static files on each push to `main`.

Leave the Pages source on GitHub Actions. Do not switch it to “Deploy from a branch.”

## Tests

```bash
node test/rules.test.js
node test/path.test.js
node test/pages.test.js
```
