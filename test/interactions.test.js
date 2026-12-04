var assert = require("assert");
var score = require("../js/score.js");

function wrong(type, play, payload) {
  var result = score.assess(play, payload);
  assert.strictEqual(result.ok, false, type + " " + (result.why || ""));
}

var choose = { type: "choose", options: [
  { id: "a", ok: false, why: "That names only the focus." },
  { id: "b", ok: true, why: "Focus plus news." }
] };
assert.strictEqual(score.assess(choose, { choice: "b" }).ok, true);
wrong("choose-wrong", choose, { choice: "a" });
wrong("choose-empty", choose, {});

var cards = [{ id: "c", bin: "news", why: "It tells news." }];
var bins = [{ id: "news" }, { id: "focus" }];
assert.strictEqual(score.assess({ type: "classify", cards: cards, bins: bins }, { assignments: { c: "news" } }).ok, true);
wrong("classify-wrong", { type: "classify", cards: cards, bins: bins }, { assignments: { c: "focus" } });
wrong("classify-empty", { type: "classify", cards: cards, bins: bins }, { assignments: {} });

var mark = { type: "mark", tasks: [{ indexes: [0, 1], okWhy: "yes", missWhy: "missing", extraWhy: "extra" }] };
assert.strictEqual(score.assess(mark, { task: 0, selected: [0, 1] }).ok, true);
wrong("mark-miss", mark, { task: 0, selected: [0] });
wrong("mark-extra", mark, { task: 0, selected: [0, 1, 2] });
wrong("mark-empty", mark, { task: 0, selected: [] });

assert.strictEqual(score.assess({ type: "order", answer: ["a", "b"], why: "order" }, { order: ["a", "b"] }).ok, true);
wrong("order", { type: "order", answer: ["a", "b"] }, { order: ["b", "a"] });
wrong("order-short", { type: "order", answer: ["a", "b"] }, { order: ["a"] });

var diagram = { type: "diagram", why: "dog did it", slots: [{ id: "s", accept: ["dog"], label: "focus" }, { id: "v", accept: ["slept"], label: "action" }] };
assert.strictEqual(score.assess(diagram, { filled: { s: "dog", v: "slept" } }).ok, true);
wrong("diagram-swap", diagram, { filled: { s: "slept", v: "dog" } });
wrong("diagram-empty", diagram, { filled: {} });

var punct = { type: "punctuate", why: "yes", tokens: [{ text: "yes", cap: true }], gaps: ["."] };
assert.strictEqual(score.assess(punct, { caps: { 0: true }, gaps: { 0: "." } }).ok, true);
wrong("punct-cap", punct, { caps: { 0: false }, gaps: { 0: "." } });
wrong("punct-gap", punct, { caps: { 0: true }, gaps: { 0: "" } });

assert.strictEqual(score.assess({ type: "drill", items: [{ answer: "carries", why: "yes", miss: "no" }] }, { index: 0, text: "carries" }).ok, true);
wrong("drill", { type: "drill", items: [{ answer: "carries", why: "yes", miss: "no" }] }, { index: 0, text: "carry" });
wrong("drill-blank", { type: "drill", items: [{ answer: "carries", why: "yes", miss: "no" }] }, { index: 0, text: "  " });

assert.strictEqual(score.assess({ type: "edit", answer: "The dog slept.", why: "yes" }, { text: "The dog slept." }).ok, true);
wrong("edit", { type: "edit", answer: "The dog slept.", why: "yes", miss: "no" }, { text: "the dog slept" });

var compose = { type: "compose", spec: { minWords: 3, includeAny: ["dog"], includeVerb: ["slept"] } };
assert.strictEqual(score.assess(compose, { text: "The dog slept." }).ok, true);
wrong("compose-fragment", compose, { text: "The dog." });
wrong("compose-empty", compose, { text: "" });

var write = { type: "write", spec: { minSentences: 2, includeAny: ["garden"] } };
assert.strictEqual(score.assess(write, { text: "The garden dried. The class waited." }).ok, true);
wrong("write-one", write, { text: "The garden dried." });
wrong("write-empty", write, { text: "   " });

var letter = { type: "letter", spec: { kind: "friendly" }, kind: "friendly" };
assert.strictEqual(score.assess(letter, { values: {
  heading: "May 3, 2026", greeting: "Dear Priya,", body: "The garden dried. I watered the beans.", closing: "Your friend,", signature: "Mara"
} }).ok, true);
wrong("letter-greeting", letter, { values: { heading: "May 3, 2026", greeting: "Dear Priya", body: "The garden dried. I watered.", closing: "Your friend,", signature: "Mara" } });

var card = { type: "card", fields: [{ id: "year", label: "Year", expect: "2019", miss: "2019" }] };
assert.strictEqual(score.assess(card, { values: { year: "2019" } }).ok, true);
wrong("card", card, { values: { year: "" } });

var outline = { type: "outline", mainOrder: ["m1"], mains: [{ id: "m1" }], details: [{ id: "d1", text: "shade", parent: "m1" }] };
assert.strictEqual(score.assess(outline, { outline: { order: ["m1"], assign: { d1: "m1" } } }).ok, true);
wrong("outline", outline, { outline: { order: ["m1"], assign: {} } });
wrong("outline-empty", outline, { outline: { order: [], assign: {} } });

var notes = { type: "notes", sources: [{ id: "s", title: "Soil", text: "A layer of mulch shades the soil and keeps water." }] };
assert.strictEqual(score.assess(notes, { notes: { s: "Chips kept the bed damp after noon." } }).ok, true);
wrong("notes-copy", notes, { notes: { s: "A layer of mulch shades the soil today." } });
wrong("notes-empty", notes, { notes: {} });

var heard = { text: "Fun photos fill the phone.", sound: "/f/", readAloud: true, subject: "photos", predicate: "fill" };
assert.strictEqual(score.assess({ type: "alliteration" }, heard).ok, true);
var tree = score.assess({ type: "alliteration" }, { text: "The old green tree.", sound: "/g/", readAloud: true, subject: "tree", predicate: "green" });
assert.strictEqual(tree.ok, true);
assert.ok(tree.why.indexOf("did not verify") !== -1, tree.why);
var flew = score.assess({ type: "alliteration" }, { text: "The bird flew.", sound: "/f/", readAloud: true, subject: "bird", predicate: "flew" });
assert.strictEqual(flew.ok, true, flew.why);

console.log("interactions ok");
