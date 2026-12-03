var assert = require("assert");
var S = require("../js/rules.js");

function round(list, id) {
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  throw new Error("missing round " + id);
}

var bite = round(S.handoffRounds, "bite");
var dog = S.evaluateHandoff(bite, ["t1", "dog", "bit", "t2", "man"]);
assert.strictEqual(dog.ok, true);
assert.strictEqual(dog.id, "dogActs");
var man = S.evaluateHandoff(bite, ["t1", "man", "bit", "t2", "dog"]);
assert.strictEqual(man.ok, true);
assert.strictEqual(man.id, "manActs");
var scramble = S.evaluateHandoff(bite, ["dog", "t1", "bit", "man", "t2"]);
assert.strictEqual(scramble.ok, false);

var bridge = round(S.handoffRounds, "bridge");
assert.strictEqual(S.evaluateHandoff(bridge, ["the", "old", "bridge"]).ok, false);
assert.strictEqual(S.refuseHandoff(bridge).ok, true);
assert.strictEqual(S.refuseHandoff(bite).ok, false);

var bus = round(S.handoffRounds, "bus");
assert.strictEqual(S.evaluateHandoff(bus, ["the", "bus", "left", "before", "noon"]).ok, true);
assert.strictEqual(S.evaluateHandoff(bus, ["before", "noon", "the", "bus", "left"]).ok, true);
assert.strictEqual(S.evaluateHandoff(bus, ["before", "the", "bus", "left", "noon"]).ok, false);

var windowRound = round(S.handoffRounds, "window");
assert.strictEqual(S.evaluateHandoff(windowRound, ["she", "closed", "the", "window"]).ok, true);
assert.strictEqual(S.evaluateHandoff(windowRound, ["the", "window", "closed"]).ok, false);

var lights = round(S.handoffRounds, "lights");
assert.strictEqual(S.evaluateHandoff(lights, ["the", "lights", "came", "back"]).ok, true);

var biteSlots = round(S.slotRounds, "bite");
var predicted = S.evaluateSlots(biteSlots, { doer: "dog", target: "man" }, "dog-man");
assert.strictEqual(predicted.ok, true);
assert.strictEqual(predicted.line, "The dog bit the man.");
var flipped = S.evaluateSlots(biteSlots, { doer: "man", target: "dog" }, "dog-man");
assert.strictEqual(flipped.ok, false);
assert.strictEqual(flipped.line, "The man bit the dog.");

var gift = round(S.slotRounds, "gift");
assert.strictEqual(S.evaluateSlots(gift, { thing: "bone", receiver: "dog" }, "bone-dog").ok, true);
assert.strictEqual(S.renderSlots(gift, { thing: "dog", receiver: "bone" }), "She gave the dog to a bone.");
assert.strictEqual(S.evaluateSlots(gift, { thing: "dog", receiver: "bone" }, "dog-bone").ok, true);

var soup = round(S.slotRounds, "soup");
assert.strictEqual(S.evaluateSlots(soup, { pay: "hot" }).ok, true);
assert.strictEqual(S.evaluateSlots(soup, { pay: "meal" }).ok, true);
assert.strictEqual(S.evaluateSlots(soup, { pay: "loudly" }).ok, false);
assert.strictEqual(S.evaluateSlots(soup, { pay: "" }).ok, false);

S.jobRounds.forEach(function (item) {
  if (item.type !== "choice") return;
  var oks = item.choices.filter(function (choice) { return choice.ok; });
  assert.strictEqual(oks.length, 1, item.id + " should have one fit");
  assert.strictEqual(S.evaluateJob(item, oks[0].id).ok, true);
  item.choices.forEach(function (choice) {
    if (!choice.ok) assert.strictEqual(S.evaluateJob(item, choice.id).ok, false);
  });
});

var removal = round(S.jobRounds, "removal");
assert.strictEqual(S.evaluateJob(removal, "mat").ok, true);
assert.strictEqual(S.evaluateJob(removal, "mat").grant.term, "preposition");
assert.strictEqual(S.evaluateJob(removal, "park").ok, false);

var cookie = round(S.wrapperRounds, "cookie");
assert.strictEqual(S.evaluatePackage(cookie, true, "?").ok, true);
assert.strictEqual(S.evaluatePackage(cookie, true, ".").ok, false);
assert.strictEqual(S.evaluatePackage(cookie, true, "!").ok, false);
assert.strictEqual(S.evaluatePackage(cookie, false, "?").ok, false);
assert.strictEqual(S.evaluatePackage(cookie, true, "").ok, false);
assert.strictEqual(S.packageLine(cookie, true, "?"), "You ate the last cookie?");

var door = round(S.wrapperRounds, "door");
assert.strictEqual(S.evaluatePackage(door, true, ".").ok, true);
assert.strictEqual(S.evaluatePackage(door, true, "!").ok, true);
assert.strictEqual(S.evaluatePackage(door, true, "?").ok, false);

S.wrapperRounds.forEach(function (item) {
  if (item.type !== "choice") return;
  var oks = item.choices.filter(function (choice) { return choice.ok; });
  assert.ok(oks.length >= 1, item.id);
  oks.forEach(function (choice) {
    assert.strictEqual(S.evaluateWrapper(item, choice.id).ok, true);
  });
  item.choices.forEach(function (choice) {
    if (!choice.ok) assert.strictEqual(S.evaluateWrapper(item, choice.id).ok, false);
  });
});

S.quizItems.forEach(function (item) {
  var n = 0;
  item.choices.forEach(function (choice) { if (choice.id === item.answer) n++; });
  assert.strictEqual(n, 1, item.id);
  assert.ok(item.notes[item.answer], item.id + " note");
  assert.ok(item.cameBack, item.id + " cameBack");
});

var perfect = {};
var wrong = {};
S.quizItems.forEach(function (item) {
  perfect[item.id] = item.answer;
  wrong[item.id] = item.choices[0].id === item.answer ? item.choices[1].id : item.choices[0].id;
});
var full = S.evaluateQuiz(perfect);
assert.strictEqual(full.score, 8);
assert.strictEqual(full.firstMiss, null);
assert.ok(S.shareText(full).indexOf("8/8") !== -1);
var none = S.evaluateQuiz(wrong);
assert.strictEqual(none.score, 0);
assert.ok(none.firstMiss);
assert.ok(S.roast(8, 8).length > 10);
assert.ok(S.roast(0, 8).length > 10);
assert.ok(S.shareText(none).indexOf("liamamilin.github.io/standing-sentence/quiz.html") !== -1);

var granted = [];
S.jobRounds.forEach(function (item) {
  if (item.grant) granted.push(item.grant.term);
});
["verb", "adjective", "adverb", "noun", "pronoun", "preposition"].forEach(function (term) {
  assert.ok(granted.indexOf(term) !== -1, term);
});

console.log("rules ok");
