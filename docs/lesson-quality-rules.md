# Lesson quality rules

These are the rules the course data and the engine are built to enforce. A keyword in a file is not a lesson.

## How a node is allowed to grow

A new distinction is added only when three things are true:

1. The student can already do something concrete.
2. That way of seeing fails on a new example.
3. The new distinction is the smallest idea that repairs the failure.

The first node has no previous method. It asks what three lines about a dog actually tell another person. Later nodes state the previous ability, the point where it fails, and why the failure forces the new idea. The page does not use a repeated heading such as “Why this had to grow.”

## What every node contains

1. A real language phenomenon, shown in sentences.
2. A question that asks the student to look, not to recall a definition.
3. At least two contrastive examples.
4. A counterexample: a case that looks similar and is not the same relation.
5. An operation: sort, mark, choose, punctuate, diagram, drill, edit, outline, or write.
6. Feedback that names the relation for the action just taken, whether it held or failed. A wrong try stays available.
7. A rule stated from those examples, shown only after the operation holds.
8. Formal English terms, and a Chinese gloss on the harder ones, only on that rule screen.
9. A transfer operation in a different setting (school, home, weather, science, a kitchen, a park).
10. A later review. Each node’s review bank is used by the next node, and the diagnostic reviews the last one.

Next stays disabled until the current operation holds. On a writing node, “holds” means the structural checks passed and the student has marked the self-check. The self-check is not a quality score.

## What the engine will not do

- Open with a list of definitions.
- Treat a written subject as a requirement of every complete sentence. The subject of a command is usually the omitted you.
- Grade a choice by its position on the page. Options are shuffled; the checker uses the option’s id.
- Score writing by a character minimum or by banning a few adjectives.
- Call a register difference (can/may, snuck/sneaked, between for pairwise groups) a law of English.
- Add a ninth part of speech. Articles are adjectives in this course. Other descriptions may call them determiners; the lesson says so.
- Pretend a supplied source card is a trip to a library.

## One runtime

`js/score.js` grades. `js/progress.js` stores. `js/data/` is the course. `js/engine.js` draws. Pages do not redirect to a different course, and they do not keep a second engine.
