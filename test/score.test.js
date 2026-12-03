var assert = require("assert");
var score = require("../js/score.js");

assert.strictEqual(score.thirdPerson("carry"), "carries");
assert.strictEqual(score.thirdPerson("play"), "plays");
assert.strictEqual(score.thirdPerson("pass"), "passes");
assert.strictEqual(score.thirdPerson("go"), "goes");
assert.strictEqual(score.thirdPerson("have"), "has");
assert.strictEqual(score.thirdPerson("be"), "is");
assert.strictEqual(score.regularPast("hope"), "hoped");
assert.strictEqual(score.regularPast("stop"), "stopped");
assert.strictEqual(score.regularPast("carry"), "carried");
assert.strictEqual(score.regularPast("play"), "played");
assert.strictEqual(score.regularPast("visit"), "visited");

var shuffled = score.shuffle([1, 2, 3], function () { return 0; });
assert.notDeepStrictEqual(shuffled, [1, 2, 3]);
assert.notStrictEqual(shuffled[0], 1);

var options = [
  { id: "a", text: "first", ok: true, why: "right" },
  { id: "b", text: "second", ok: false, why: "wrong" }
];
assert.strictEqual(score.gradeChoice(options, "b").ok, false);
assert.strictEqual(score.gradeChoice(options, "a").ok, true);
assert.strictEqual(score.gradeChoice(options, "a").why, "right");

var long = "word ".repeat(80);
var fake = score.gradeWrite(long, { minSentences: 2 });
assert.strictEqual(fake.ok, false);
assert.ok(fake.errors.join(" ").indexOf("sentence") !== -1);
assert.ok(fake.errors.join(" ").toLowerCase().indexOf("character") === -1);

var short = score.gradeWrite("The dog carried the bowl. The cat waited.", { minSentences: 2, requireAction: true });
assert.strictEqual(short.ok, true, short.why);

var brave = score.gradeWrite("Mara is brave. She carried the notebook home. She waited.", { minSentences: 2, requireAction: true });
assert.strictEqual(brave.ok, true, brave.why);

var labelOnly = score.gradeWrite("Mara is brave and kind. She is nice.", { minSentences: 2, requireAction: true });
assert.strictEqual(labelOnly.ok, false);

var close = score.fiveGramTooClose(
  "A layer of mulch shades the soil today.",
  "A layer of mulch shades the soil. Shaded soil loses water."
);
assert.strictEqual(close, true);
assert.strictEqual(score.fiveGramTooClose("Chips kept the bed damp after noon.", "A layer of mulch shades the soil."), false);

var shortNote = score.gradeNotes({
  sources: [{ id: "cole", title: "Soil", text: "Shaded soil loses water to the air more slowly than bare soil." }]
}, { cole: "Too short." });
assert.strictEqual(shortNote.ok, false);
assert.ok(shortNote.errors[0].indexOf("counted words") !== -1);
assert.strictEqual(shortNote.errors[0].indexOf("own words"), -1);

var copied = score.gradeNotes({
  sources: [{ id: "cole", title: "Soil", text: "Shaded soil loses water to the air more slowly than bare soil." }]
}, { cole: "Shaded soil loses water to the air." });
assert.strictEqual(copied.ok, false);
assert.ok(copied.errors[0].indexOf("mechanical match") !== -1);
assert.ok(copied.note.indexOf("not proof of a paraphrase") !== -1);

var desks = require("../js/desks.js");
var sources = [
  { author: "Ann Lane", title: "T", year: "1" },
  { author: "Bo Lane", title: "U", year: "2" },
  { author: "Cy Lane", title: "V", year: "3" }
];
var baseLib = {
  question: "Q",
  sources: sources,
  notes: { 0: "n", 1: "n", 2: "n" },
  prelim: "I. Shade\n- chips",
  finalOutline: "1. Water\nA. still water",
  draft1: "first",
  draft2: "second"
};
var sameFinal = desks.checkLibrary(Object.assign({}, baseLib, { draft3: "second" }));
assert.strictEqual(sameFinal.ok, false);
assert.ok(sameFinal.errors.join(" ").indexOf("identical to the second") !== -1);
var thinFinal = desks.checkLibrary(Object.assign({}, baseLib, { draft3: "Final names Lane." }));
assert.strictEqual(thinFinal.ok, false);
assert.ok(thinFinal.errors.join(" ").indexOf("five paragraphs") !== -1);
assert.ok(thinFinal.errors.join(" ").indexOf("does not judge") !== -1);
var held = desks.checkLibrary(Object.assign({}, baseLib, { draft3: "One names Lane.\n\nTwo.\n\nThree.\n\nFour.\n\nFive." }));
assert.strictEqual(held.ok, true, held.errors.join(" | "));
assert.ok(held.note.indexOf("second draft different from the first") !== -1);
assert.ok(held.note.indexOf("final copy different from the second") !== -1);
assert.ok(held.note.indexOf("five blank-line paragraphs") !== -1);
assert.ok(held.note.indexOf("faithful paraphrase") !== -1);
assert.strictEqual(held.note.indexOf("three different drafts"), -1);

console.log("score ok");
