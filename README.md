# Standing Sentence

「一句怎么站住」

A static site about one question: how a sentence holds a meaning so it can be handed over intact. The pages are English. Formal grammar terms carry a Chinese gloss in parentheses, like complement (补足语).

One seed, then only what each limit forces. Four stages, four toys, and a shareable quiz called The Receipt. No build step and no backend.

## Open locally

From this folder:

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765/

You can also open `index.html` in a browser. The pages are plain HTML, CSS, and JavaScript.

## GitHub Pages

Expected URL, once `main` has this site and the Action has run:

https://liamamilin.github.io/standing-sentence/

Pages on this repository is set to **GitHub Actions** (`build_type: workflow`). The workflow in `.github/workflows/pages.yml` checks the toys and publishes the static files on each push to `main`.

Leave the Pages source on GitHub Actions. Do not switch it to “Deploy from a branch.”

A pull request does not publish the site. The deploy job runs only on `main`.

## Tests

```bash
node test/rules.test.js
node test/pages.test.js
```
