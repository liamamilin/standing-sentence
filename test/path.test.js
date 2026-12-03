var assert = require("assert");
var fs = require("fs");
var path = require("path");
var S = require("../js/path.js");
require("../js/path-early.js").install(S);
require("../js/path-mid.js").install(S);
require("../js/path-write.js").install(S);

assert.ok(S.stages.length >= 24, "stage count " + S.stages.length);

var ids = {};
S.stages.forEach(function (stage, index) {
  assert.ok(stage.id && !ids[stage.id], "duplicate " + stage.id);
  ids[stage.id] = true;
  assert.ok(stage.forced && stage.title && stage.limit, stage.id + " frame");
  assert.ok(stage.rounds.length >= 4, stage.id + " rounds");
  assert.ok(stage.transfer.length >= 2, stage.id + " transfer");
  assert.ok(stage.test.length && stage.names.length, stage.id + " names");
  assert.ok(stage.spiral && stage.spiral.length >= 1, stage.id + " spiral");
  if (index < S.stages.length - 1) {
    assert.strictEqual(stage.next, S.stages[index + 1].id, stage.id + " next");
  } else {
    assert.strictEqual(stage.next, null);
    assert.ok(stage.nextHref.indexOf("practice") !== -1);
  }
  stage.rounds.concat(stage.transfer, stage.spiral).forEach(function (round) {
    if (round.type === "process") {
      assert.ok(round.steps.length >= 4, round.id);
      return;
    }
    if (round.type === "write") {
      assert.ok(round.min >= 40, round.id);
      return;
    }
    var oks = round.choices.filter(function (choice) { return choice.ok; });
    assert.strictEqual(oks.length, 1, stage.id + " " + round.id);
    assert.strictEqual(S.grade(round, oks[0].id).ok, true);
    round.choices.forEach(function (choice) {
      if (!choice.ok) assert.strictEqual(S.grade(round, choice.id).ok, false);
      assert.ok(round.feedback[choice.id], stage.id + " feedback " + round.id);
    });
  });
});

var blob = ["path-early.js", "path-mid.js", "path-write.js"].map(function (name) {
  return fs.readFileSync(path.join(__dirname, "../js", name), "utf8");
}).join("\n");

[
  "sentence (句子)",
  "fragment (碎句)",
  "simple sentence (简单句)",
  "subject (主语)",
  "predicate (谓语)",
  "direct object (直接宾语)",
  "indirect object (间接宾语)",
  "complement (补足语)",
  "predicate adjective (表语形容词)",
  "predicate noun (表语名词)",
  "linking verb (连系动词)",
  "diagram (图解)",
  "parts of speech (词类)",
  "noun (名词)",
  "verb (动词)",
  "adjective (形容词)",
  "adverb (副词)",
  "pronoun (代词)",
  "preposition (介词)",
  "prepositional phrase (介词短语)",
  "agreement (一致)",
  "determiner (限定词)",
  "statement (陈述句)",
  "question (疑问句)",
  "command (祈使句)",
  "exclamation (感叹句)",
  "interjection (感叹词)",
  "capitalization (大写)",
  "conjunction (连词)",
  "compound sentence (并列句)",
  "run-on (黏连句)",
  "subordinate clause (从属子句)",
  "independent clause (独立子句)",
  "complex sentence (复合句)",
  "semicolon (分号)",
  "colon (冒号)",
  "comma (逗号)",
  "apostrophe (撇号)",
  "quotation marks (引号)",
  "proper adjective (专有形容词)",
  "correlative conjunction (关联连词)",
  "synonym (同义词)",
  "antonym (反义词)",
  "homonym (同音异义词)",
  "thesaurus (同义词词典)",
  "topic sentence (主题句)",
  "character sketch (人物速写)",
  "five-paragraph form (五段式)",
  "bibliography cards (书目卡)",
  "business letter (商务信)"
].forEach(function (needle) {
  assert.ok(blob.toLowerCase().indexOf(needle.toLowerCase()) !== -1, "missing " + needle);
});

[
  "inverted order",
  "There is a ferry",
  "principal parts",
  "lie",
  "lay",
  "sit",
  "set",
  "rise",
  "raise",
  "either",
  "fewer",
  "less",
  "amount",
  "number",
  "May I",
  "between",
  "among",
  "dictionary",
  "postcard",
  "thank-you",
  "fact",
  "opinion",
  "email",
  "Dear Harbor Office:",
  "topic outline",
  "sentence outline"
].forEach(function (needle) {
  assert.ok(blob.toLowerCase().indexOf(needle.toLowerCase()) !== -1, "missing " + needle);
});

var label = S.gradeWrite({ min: 80, check: "sketch", avoid: ["brave"] }, "She was brave and good and stood there being very courageous in the storm all night long.");
assert.strictEqual(label.ok, false);
var shown = S.gradeWrite({ min: 40, check: "sketch", avoid: [] }, "She kept one hand on the wet rope and counted three bells before she spoke to the crew.");
assert.strictEqual(shown.ok, true);
assert.ok(shown.detail.indexOf("wet rope") !== -1);
var letter = S.gradeWrite({ min: 40, check: "letter", avoid: [] }, "Please send the May hours for the ferry.");
assert.strictEqual(letter.ok, true);
var vague = S.gradeWrite({ min: 20, check: "letter", avoid: [] }, "Hello I like parks a lot and hope you are well today friend.");
assert.strictEqual(vague.ok, false);

var memory = {};
var items = [
  { key: "a" },
  { key: "b" },
  { key: "c" }
];
memory.a = { ok: false, tries: 2 };
var counts = { a: 0, b: 0, c: 0 };
var n;
for (n = 0; n < 200; n++) {
  var session = S.buildSession(items, memory, 1, Math.random);
  counts[session[0].key] += 1;
}
assert.ok(counts.a > counts.c, "misses should return more often " + JSON.stringify(counts));

assert.ok(blob.indexOf("Abeka") === -1);
assert.ok(blob.indexOf("God’s Gift") === -1);

console.log("path ok", S.stages.length, "benches");
