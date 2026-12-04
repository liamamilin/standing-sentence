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

var short = score.gradeWrite("The dog carried the bowl. The cat waited.", { minSentences: 2 });
assert.strictEqual(short.ok, true, short.errors.join(" | "));
assert.ok(short.note.indexOf("did not judge") !== -1);

var scurried = score.gradeWrite("She scurried across the yard. She paused.", { minSentences: 2 });
assert.strictEqual(scurried.ok, true, scurried.errors.join(" | "));

var labelOnly = score.gradeWrite("Mara is brave and kind. She is nice.", { minSentences: 2 });
assert.strictEqual(labelOnly.ok, true, labelOnly.errors.join(" | "));
assert.ok(labelOnly.note.indexOf("action") !== -1);

var tree = score.gradeWrite("The old green tree.", { minSentences: 1 });
assert.strictEqual(tree.ok, true, tree.errors.join(" | "));
assert.ok(tree.note.indexOf("complete sentence") !== -1);

function letterBody(kind, body) {
  return score.gradeLetter({
    heading: "May 3, 2026",
    greeting: kind === "business" ? "Dear Ms. Cole:" : "Dear Priya,",
    inside: "12 Oak Street, Tucson, AZ",
    to: kind === "postcard" ? "Ada" : "ada@cedarlibrary.example",
    subject: "River Notes on the shelf",
    body: body,
    closing: kind === "business" ? "Sincerely," : "Your friend,",
    signature: "Mara"
  }, kind === "thankyou" ? { kind: kind, gift: "sketchbook", useAny: ["drew"] } : { kind: kind });
}
["friendly", "business", "email", "thankyou"].forEach(function (kind) {
  var body = kind === "thankyou" ? "Thank you for the sketchbook. I drew the oak." : "The dog slept. The cat waited.";
  var passed = letterBody(kind, body);
  assert.strictEqual(passed.ok, true, kind + " " + passed.errors.join(" | "));
  var open = letterBody(kind, "The dog slept. the cat waited");
  assert.strictEqual(open.ok, false, kind);
  assert.ok(open.errors.join(" ").indexOf("no . ? or !") !== -1, kind + " " + open.errors.join(" | "));
});
var card = letterBody("postcard", "The cedars were tall.");
assert.strictEqual(card.ok, true, card.errors.join(" | "));
var cardOpen = letterBody("postcard", "The cedars were tall");
assert.strictEqual(cardOpen.ok, false);
assert.ok(cardOpen.errors.join(" ").indexOf("no . ? or !") !== -1);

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
var laneOnce = desks.checkLibrary(Object.assign({}, baseLib, { draft3: "One names Lane.\n\nTwo.\n\nThree.\n\nFour.\n\nFive." }));
assert.strictEqual(laneOnce.ok, false);
assert.strictEqual(laneOnce.errors.filter(function (line) { return line.indexOf("full name") !== -1; }).length, 3);
var laneEach = "Ann Lane wrote this.\n\nBo Lane measured it.\n\nCy Lane checked the stems.\n\nThe garden kept water.\n\nThat is the close.";
var held = desks.checkLibrary(Object.assign({}, baseLib, { draft3: laneEach }));
assert.strictEqual(held.ok, true, held.errors.join(" | "));
assert.ok(held.note.indexOf("second draft different in wording from the first") !== -1);
assert.ok(held.note.indexOf("final copy different in wording from the second") !== -1);
assert.ok(held.note.indexOf("five blank-line paragraphs") !== -1);
assert.ok(held.note.indexOf("faithful paraphrase") !== -1);
assert.strictEqual(held.note.indexOf("three different drafts"), -1);
var laneCase = desks.checkLibrary(Object.assign({}, baseLib, {
  draft3: "ANN LANE wrote this.\n\nbo lane measured it.\n\nCy LaNe checked the stems.\n\nThe garden kept water.\n\nThat is the close."
}));
assert.strictEqual(laneCase.ok, true, laneCase.errors.join(" | "));
var distinct = desks.checkLibrary(Object.assign({}, baseLib, {
  sources: [
    { author: "Amina Cole", title: "T", year: "1" },
    { author: "Luis Ortega", title: "U", year: "2" },
    { author: "Priya Shah", title: "V", year: "3" }
  ],
  draft3: "Cole reported the shade.\n\nOrtega said water was already there.\n\nShah watched the next rain.\n\nThe garden kept water.\n\nThat is the close."
}));
assert.strictEqual(distinct.ok, true, distinct.errors.join(" | "));
var buried = desks.checkLibrary(Object.assign({}, baseLib, {
  sources: [
    { author: "Amina Cole", title: "T", year: "1" },
    { author: "Luis Ortega", title: "U", year: "2" },
    { author: "Priya Shah", title: "V", year: "3" }
  ],
  draft3: "Colette reported the shade.\n\nOrtega said water was already there.\n\nShah watched the next rain.\n\nThe garden kept water.\n\nThat is the close."
}));
assert.strictEqual(buried.ok, false);
assert.ok(buried.errors.join(" ").indexOf("Cole") !== -1);
var spaced = desks.checkLibrary(Object.assign({}, baseLib, {
  draft1: "The dog slept.",
  draft2: "  The   dog\tslept.  ",
  draft3: laneEach
}));
assert.ok(spaced.errors.join(" ").indexOf("identical to the first") !== -1);
var crlf = desks.checkLibrary(Object.assign({}, baseLib, {
  draft1: "The dog slept.\nThe cat waited.",
  draft2: "The dog slept.\r\nThe cat waited.",
  draft3: laneEach
}));
assert.ok(crlf.errors.join(" ").indexOf("identical to the first") !== -1);
var reworded = desks.checkLibrary(Object.assign({}, baseLib, {
  draft1: "The dog slept.",
  draft2: "The cat slept.",
  draft3: laneEach
}));
assert.strictEqual(reworded.errors.join(" ").indexOf("identical to the first"), -1);
assert.strictEqual(reworded.ok, true, reworded.errors.join(" | "));

var map = require("../js/data/item-objectives.js").map;
assert.deepStrictEqual(map["pr-rest"], ["pron.compound"]);
assert.deepStrictEqual(map["pr-reflex"], ["pron.compound"]);
var coverage = require("fs").readFileSync(require("path").join(__dirname, "../docs/objective-coverage.md"), "utf8");
var compoundRow = coverage.split("\n").filter(function (line) { return line.indexOf("`pron.compound`") !== -1; })[0];
assert.ok(compoundRow.indexOf("pronouns/pr-rest") !== -1, compoundRow);
assert.ok(compoundRow.indexOf("pronouns/pr-reflex") !== -1, compoundRow);

var diction = require("../js/data/stage4.js").filter(function (lesson) { return lesson.id === "diction"; })[0];
var guide = diction.before.filter(function (play) { return play.id === "dic-guide"; })[0];
function guideBin(id) { return guide.cards.filter(function (card) { return card.id === id; })[0].bin; }
assert.strictEqual(guideBin("seal"), "on");
assert.strictEqual(guideBin("seed"), "on");
assert.strictEqual(guideBin("seam"), "on");
assert.strictEqual(guideBin("seat"), "on");
assert.strictEqual(guideBin("bark"), "early");
assert.strictEqual(guideBin("sell"), "late");
assert.strictEqual(diction.transfer.type, "write");
assert.strictEqual(diction.transfer.answers, undefined);
assert.strictEqual(diction.transfer.spec.minSentences, 1);

console.log("score ok");
