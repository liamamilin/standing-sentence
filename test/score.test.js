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

console.log("score ok");
