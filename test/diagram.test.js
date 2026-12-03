var assert = require("assert");
var diagram = require("../js/diagram.js");
var score = require("../js/score.js");

function kinds(ids) {
  return diagram.geometry(ids.map(function (id) { return { id: id }; })).lines.map(function (line) { return line.kind; });
}

var objectLines = kinds(["s", "v", "do"]);
assert.ok(objectLines.indexOf("baseline") !== -1);
assert.ok(objectLines.indexOf("subject-divider") !== -1);
assert.ok(objectLines.indexOf("object-divider") !== -1);

var indirect = kinds(["s", "v", "io", "do"]);
assert.ok(indirect.indexOf("indirect-slant") !== -1);
assert.ok(indirect.indexOf("indirect-base") !== -1);
assert.ok(indirect.indexOf("object-divider") !== -1);

var prep = kinds(["v", "p", "o"]);
assert.ok(prep.indexOf("prep-slant") !== -1);
assert.ok(prep.indexOf("prep-base") !== -1);
assert.ok(prep.indexOf("subject-divider") === -1);

var compound = kinds(["s1", "v1", "conj", "s2", "v2"]);
assert.strictEqual(compound.filter(function (kind) { return kind === "baseline"; }).length, 2);
assert.ok(compound.indexOf("compound-join") !== -1);
assert.ok(compound.indexOf("object-divider") === -1);

var drawn = diagram.svg([{ id: "s1" }, { id: "v1" }, { id: "conj" }, { id: "s2" }, { id: "v2" }], { s1: "dog", conj: "and" });
assert.ok(drawn.markup.indexOf("<svg") === 0);
assert.ok(drawn.markup.indexOf('data-line="compound-join"') !== -1);
assert.ok(drawn.markup.indexOf('data-hot="conj"') !== -1);
assert.ok(drawn.markup.indexOf(">and<") !== -1);

var wrong = score.assess({
  type: "diagram",
  why: "two baselines",
  slots: [
    { id: "s1", accept: ["dog"], label: "first focus" },
    { id: "conj", accept: ["and"], label: "join" }
  ]
}, { filled: { s1: "and", conj: "dog" } });
assert.strictEqual(wrong.ok, false);
assert.ok(wrong.why.indexOf("baseline") !== -1 || wrong.why.indexOf("link") !== -1);

console.log("diagram ok");
