# Standing Sentence

How does a thought become clear to someone else?

A browser course for Grade 5 language. It starts from a concrete fact: if you have a focus and you know something about that focus, you can form a complete thought.

```
The dog.
The dog is sleeping.
The dog is sleeping under the table.
```

The home page is that first problem. Later work appears when the previous way of seeing runs out. Grammar names, including a short Chinese gloss on the harder ones, come after the distinction, not before it.

The scope follows the Language section of the Grade 5 sequence (sentence structure, the eight parts of speech, complements, mechanics, word study, and the composition work that belongs to Language). The examples, explanations, and exercises are original. This is not a copy of a published textbook, and it does not claim to reproduce a workbook’s lesson numbers. Reading, spelling, vocabulary, penmanship, and Creative Writing as a separate course are out of scope.

## What a student does

- Sort, mark, repair, diagram, and write. Multiple choice is one tool.
- Hear why a specific action held or failed, then retry. Next stays shut until the current distinction holds.
- Write sentences, paragraphs, a letter, a postcard, a thank-you note, a book report, a business letter, an email, and a short research piece from sources printed on the page.
- Keep a record in this browser: place, attempts, the exact objective missed, writing, practice, five book reports, a library-research desk, 37 weekly quizzes, 14 biweekly tests, and a ten-problem diagnostic. Export or erase it locally. There is no account and no server.

Writing checks look for structure that can be seen (finished sentences, required parts, a real change between drafts). A self-check list is not a score of how good the writing is.

## Open locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765/

## Tests

```bash
node test/score.test.js && node test/progress.test.js && node test/course.test.js && node test/pages.test.js
```

## GitHub Pages

https://liamamilin.github.io/standing-sentence/

Pages is set to GitHub Actions. `.github/workflows/pages.yml` publishes this static site on each push to `main`.

Leave the Pages source on GitHub Actions. Do not switch it to “Deploy from a branch.”

## 说明

首页只放眼前这一题，不铺全年目录。正式术语在学生自己看出区别之后才出现。学习记录只留在浏览器里。
