var assert = require("assert");
var fs = require("fs");
var path = require("path");
var attempts = require("../js/attempts.js");
var progress = require("../js/progress.js");

function memory() {
  var data = {};
  return {
    getItem: function (key) { return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null; },
    setItem: function (key, value) { data[key] = String(value); },
    removeItem: function (key) { delete data[key]; }
  };
}

var seven = ["o1", "o2", "o3", "o4", "o5", "o6", "o7"];
var missed = {
  id: "only-o3",
  type: "choose",
  objectives: ["o3"],
  options: [{ id: "a", ok: false, why: "no" }, { id: "b", ok: true, why: "yes" }]
};
var review = {
  id: "review-o3",
  type: "choose",
  objectives: ["o3"],
  options: [{ id: "a", ok: true, why: "yes" }]
};
var other = {
  id: "only-o7",
  type: "choose",
  objectives: ["o7"],
  options: [{ id: "a", ok: true, why: "yes" }]
};

var storage = memory();
var store = progress.createStore(storage);
var recorded = attempts.recordScoped(store, { lessonId: "wide", play: missed, taskIndex: 0, ok: false, clears: false });
assert.deepStrictEqual(recorded, ["o3"]);
assert.deepStrictEqual(store.stats().openMisses, ["o3"]);
seven.forEach(function (id) {
  if (id === "o3") return;
  attempts.recordScoped(store, {
    lessonId: "wide",
    play: { id: "other-" + id, type: "choose", objectives: [id] },
    ok: false
  });
});
assert.strictEqual(store.stats().openMisses.length, 7);
attempts.recordScoped(store, { lessonId: "wide", play: review, taskIndex: 0, ok: true, clears: true });
var open = store.stats().openMisses.slice().sort();
assert.deepStrictEqual(open, ["o1", "o2", "o4", "o5", "o6", "o7"]);
assert.ok(open.indexOf("o3") === -1);

var lessons = [{
  id: "wide",
  objectives: seven,
  before: [missed],
  transfer: other,
  reviewBank: review
}];
var queue = attempts.practiceQueue(lessons, ["o3", "o7"]);
assert.strictEqual(queue.length, 2);
queue.forEach(function (item) {
  assert.ok(item.objectives.indexOf("o3") !== -1 || item.objectives.indexOf("o7") !== -1);
  assert.ok(item.objectives.length < 7);
});
var only = attempts.practiceQueue(lessons, ["o3"]);
assert.strictEqual(only.length, 1);
assert.deepStrictEqual(attempts.objectivesOf(only[0].play, 0), ["o3"]);

var engine = fs.readFileSync(path.join(__dirname, "../js/engine.js"), "utf8");
assert.ok(engine.indexOf("recordScoped") !== -1);
assert.ok(engine.indexOf("practiceQueue") !== -1);
assert.strictEqual(engine.indexOf("lesson ? lesson.objectives"), -1);
assert.strictEqual(engine.indexOf("clearMisses(phase.source.objectives)"), -1);
assert.strictEqual(engine.indexOf("clearMisses(clearLesson.objectives === item.lesson.objectives)"), -1);

var key = attempts.draftKey("research", "rs-d1", "body");
store.saveWriting(key, "The mulch slowed the drying.");
var again = progress.createStore(storage);
assert.strictEqual(again.writing(key), "The mulch slowed the drying.");
assert.strictEqual(again.place(), null);
store.setPlace({ lessonId: "research", phaseIndex: 6 });
var refreshed = progress.createStore(storage);
assert.strictEqual(refreshed.place().lessonId, "research");
assert.strictEqual(refreshed.writing(key), "The mulch slowed the drying.");
assert.deepStrictEqual(attempts.afterEdit({ unity: true }), {});

console.log("attempts ok");
