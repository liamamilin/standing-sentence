var assert = require("assert");
var progress = require("../js/progress.js");

function memory() {
  var data = {};
  return {
    getItem: function (key) { return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null; },
    setItem: function (key, value) { data[key] = String(value); },
    removeItem: function (key) { delete data[key]; }
  };
}

var store = progress.createStore(memory());
assert.strictEqual(store.stats().attempts, 0);
store.recordAttempt({ lessonId: "three-lines", playId: "three-sort", ok: false, objectives: ["sent.thought"] });
store.recordAttempt({ lessonId: "three-lines", playId: "three-sort", ok: true, objectives: ["sent.thought"] });
var stats = store.stats();
assert.strictEqual(stats.attempts, 2);
assert.strictEqual(stats.incorrect, 1);
assert.strictEqual(stats.correct, 1);
assert.deepStrictEqual(stats.openMisses, ["sent.thought"]);
store.setPlace({ lessonId: "three-lines", phaseIndex: 1 });
assert.strictEqual(store.place().phaseIndex, 1);
store.saveWriting("capstone-message", "The bowl is full.");
assert.strictEqual(store.writing("capstone-message"), "The bowl is full.");
store.saveReport(0, { draft1: "It was great.", draft2: "She returned the notebook.", finalText: "Final pages.", checklist: { final: true } });
store.saveReport(1, { draft1: "Other book.", title: "Second" });
assert.strictEqual(store.reports()[0].draft1, "It was great.");
assert.strictEqual(store.reports()[0].draft2, "She returned the notebook.");
assert.strictEqual(store.reports()[0].finalText, "Final pages.");
assert.strictEqual(store.reports()[1].draft1, "Other book.");
assert.strictEqual(store.reports()[1].finalText || "", "");
store.saveReport(0, { finalText: "Final pages revised.", checklist: {} });
assert.strictEqual(store.reports()[0].draft1, "It was great.");
assert.strictEqual(store.reports()[0].draft2, "She returned the notebook.");
assert.deepStrictEqual(store.reports()[0].checklist, {});
store.markDone("three-lines");
assert.strictEqual(store.isDone("three-lines"), true);
store.saveDiagnostic({ correct: 7, total: 10, title: "partial", misses: [], text: "card" });
assert.strictEqual(store.stats().diagnostic.best, 7);
store.finishPractice(3, 5);
assert.strictEqual(store.stats().practice.sittings, 1);

var dumped = store.exportJson();
store.reset();
assert.strictEqual(store.stats().attempts, 0);
store.importJson(dumped);
assert.strictEqual(store.isDone("three-lines"), true);
assert.strictEqual(store.stats().openMisses.length, 1);
store.clearMisses(["sent.thought"]);
assert.deepStrictEqual(store.stats().openMisses, []);
assert.throws(function () { store.importJson("{\"v\":1}"); });

console.log("progress ok");
