var assert = require("assert");
var fs = require("fs");
var path = require("path");
var root = path.join(__dirname, "..");

function read(name) {
  return fs.readFileSync(path.join(root, name), "utf8");
}

var pages = [
  ["index.html", "course", null],
  ["stage.html", "course", null],
  ["practice.html", "practice", null],
  ["quiz.html", "diagnostic", null],
  ["stage-1.html", "stage", "1"],
  ["stage-2.html", "stage", "2"],
  ["stage-3.html", "stage", "3"],
  ["stage-4.html", "stage", "4"],
  ["stage-5.html", "stage", "5"],
  ["reports.html", "reports", null],
  ["assess.html", "assess", null],
  ["library.html", "library", null],
  ["glossary.html", "glossary", null],
  ["homework.html", "homework", null],
  ["take5.html", "take5", null],
  ["themes.html", "themes", null]
];

pages.forEach(function (page) {
  var html = read(page[0]);
  assert.ok(html.indexOf('data-view="' + page[1] + '"') !== -1, page[0]);
  if (page[2]) assert.ok(html.indexOf('data-stage="' + page[2] + '"') !== -1, page[0]);
  assert.ok(html.indexOf('id="main"') !== -1, page[0]);
  assert.ok(html.indexOf("js/boot.js") !== -1, page[0]);
  assert.ok(html.indexOf("css/course.css") !== -1, page[0]);
  assert.strictEqual(html.indexOf("js/app.js"), -1, page[0]);
  assert.strictEqual(html.indexOf("location.replace"), -1, page[0]);
  assert.strictEqual(html.indexOf("http-equiv=\"refresh\""), -1, page[0]);
  var srcs = html.match(/src="([^"]+)"/g) || [];
  srcs.forEach(function (src) {
    var file = src.slice(5, -1);
    assert.ok(fs.existsSync(path.join(root, file)), page[0] + " missing " + file);
  });
});

assert.ok(read("index.html").indexOf("The dog") === -1);
assert.ok(read("js/engine.js").indexOf("score.shuffle") !== -1);
assert.ok(read("js/engine.js").indexOf("data-choice") !== -1);
assert.ok(read("js/engine.js").indexOf("localStorage") === -1);
assert.ok(read("js/boot.js").indexOf("localStorage") !== -1);
assert.strictEqual(read("js/engine.js").indexOf("app.js"), -1);

var workflow = read(".github/workflows/pages.yml");
assert.ok(workflow.indexOf("actions/deploy-pages@v4") !== -1);
assert.ok(workflow.indexOf("actions/upload-pages-artifact@v3") !== -1);
assert.ok(workflow.indexOf("stage-5.html") !== -1);
assert.ok(workflow.indexOf("test/course.test.js") !== -1);
assert.strictEqual(workflow.indexOf("peaceiris"), -1);
assert.ok(read("README.md").indexOf("https://liamamilin.github.io/standing-sentence/") !== -1);

["js/app.js", "js/rules.js", "js/path.js", "css/play.css", "css/site.css"].forEach(function (dead) {
  assert.ok(!fs.existsSync(path.join(root, dead)), dead);
});

console.log("pages ok");
