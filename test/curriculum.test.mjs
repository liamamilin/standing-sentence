import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { stages, lessons, lessonById, neighborLessons, glossary, memoryCards, diagnostic } from "../js/data/curriculum.js";
import { buildDiagramGeometry } from "../js/toys/diagram.js";
import { createStore } from "../js/store.js";

// 1. Curriculum structure & Cognitive-First invariants
assert.equal(stages.length, 5, "Expected 5 organic stages");
assert.equal(lessons.length, 18, "Expected 18 high-density lessons");

const seenIds = new Set();
let conventionCount = 0;
let produceCount = 0;
for (const lesson of lessons) {
  assert.ok(!seenIds.has(lesson.id), `Duplicate lesson id: ${lesson.id}`);
  seenIds.add(lesson.id);
  assert.ok(lesson.probe?.prompt && lesson.probe?.options?.length >= 2, `Missing opening intuition probe in ${lesson.id}`);
  assert.ok(lesson.probe.options.some((o) => o.ok), `Opening probe must have a right option in ${lesson.id}`);
  assert.ok(lesson.tension?.already && lesson.tension?.stuck && lesson.tension?.growth, `Missing Seed-Tension-Growth in ${lesson.id}`);
  assert.ok(lesson.contrasts?.length >= 2, `Need >=2 contrasts in ${lesson.id}`);
  assert.ok(lesson.toy?.type, `Missing interactive toy in ${lesson.id}`);
  assert.ok(lesson.rule && lesson.anchor, `Missing rule or memory anchor in ${lesson.id}`);
  if (lesson.convention) conventionCount += 1;
  if (lesson.produce?.items?.length) produceCount += 1;
  assert.ok(lesson.terms?.length >= 2, `Missing bilingual terms in ${lesson.id}`);
  for (const t of lesson.terms) {
    assert.ok(t.en && t.zh && t.def, `Incomplete term in ${lesson.id}`);
  }
  assert.ok(lesson.transfer?.options?.some((o) => o.ok), `Variant check must have a correct option in ${lesson.id}`);
  assert.ok(lesson.transfer?.repair, `Missing upstream repair link in ${lesson.id}`);
  assert.ok(lesson.recall?.length >= 1, `Missing recall flashcard in ${lesson.id}`);
  if (lesson.toy.type === "role") {
    for (const s of lesson.toy.scenes) {
      const targets = s.targets || (s.target ? [s.target] : []);
      for (const t of targets) {
        assert.ok(s.sentence.includes(t), `Role target "${t}" missing from "${s.sentence}" in ${lesson.id}`);
      }
    }
  }
}
assert.ok(conventionCount >= 8, `Expected explicit convention tags on non-derivable topics, got ${conventionCount}`);
assert.ok(produceCount >= 4, `Expected >=4 lessons with active micro-production, got ${produceCount}`);

// 2. Navigation helpers
assert.equal(neighborLessons(lessons[0].id).prev, null);
assert.equal(neighborLessons(lessons[0].id).next.id, lessons[1].id);
assert.equal(neighborLessons(lessons[lessons.length - 1].id).next, null);
assert.equal(lessonById("sentence-diagramming").stageId, 3);

// 3. Glossary & Memory Deck
assert.ok(glossary.length >= 35, `Expected >=35 bilingual terms, got ${glossary.length}`);
assert.ok(memoryCards.length >= 20, `Expected >=20 recall cards, got ${memoryCards.length}`);

// 4. Diagram geometry sanity (including prepositional phrase task)
const diagLesson = lessonById("sentence-diagramming");
assert.ok(diagLesson.toy.tasks.some((t) => t.layout === "prep"), "Expected a hands-on prepositional phrase diagram task");
for (const task of diagLesson.toy.tasks) {
  const geom = buildDiagramGeometry(task.layout, task.slots);
  assert.equal(geom.places.length, task.slots.length, `Diagram slot mismatch on ${task.sentence}`);
  assert.ok(geom.lines.length >= 2, `Diagram missing lines on ${task.sentence}`);
}

// 5. Diagnostic
assert.equal(diagnostic.questions.length, 8, "Expected 8 diagnostic traps");
assert.ok(diagnostic.rank(8, 8).title.includes("ARCHITECT"));

// 6. Store persistence & blindspot calibration (in-memory mock)
const mem = new Map();
const mockStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, v)
};
const store = createStore(mockStorage);
assert.equal(store.doneCount(), 0);
store.markDone("standing-thought");
assert.equal(store.isDone("standing-thought"), true);
assert.equal(store.doneCount(), 1);
store.rateMemory(memoryCards[0].id, "blindspot");
assert.equal(store.memoryStatus(memoryCards[0].id), "blindspot");
assert.equal(store.blindspotCount(memoryCards), 1);
store.rateMemory(memoryCards[0].id, "solid");
assert.equal(store.memoryStatus(memoryCards[0].id), "solid");
assert.equal(store.blindspotCount(memoryCards), 0);
assert.equal(store.dueMemoryCount(memoryCards), memoryCards.length - 1);

// 7. Required static files exist
for (const rel of ["index.html", "favicon.svg", "css/app.css", "js/app.js", "js/store.js"]) {
  assert.ok(fs.existsSync(path.resolve(rel)), `Missing required file: ${rel}`);
}

console.log(`PASS: ${stages.length} stages, ${lessons.length} lessons (${produceCount} active-production labs, ${conventionCount} convention callouts), ${glossary.length} bilingual terms, ${memoryCards.length} recall cards.`);
