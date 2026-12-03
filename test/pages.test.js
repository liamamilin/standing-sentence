var assert = require("assert");
var fs = require("fs");
var path = require("path");
var root = path.join(__dirname, "..");

function read(name) {
  return fs.readFileSync(path.join(root, name), "utf8");
}

["index.html", "stage.html", "practice.html", "quiz.html"].forEach(function (name) {
  var text = read(name);
  assert.ok(text.indexOf("lang=\"en\"") !== -1, name);
  assert.ok(text.indexOf("「一句怎么站住」") !== -1, name);
  assert.ok(text.indexOf("css/site.css") !== -1, name);
  assert.ok(text.indexOf('href="/') === -1, name);
});

var index = read("index.html");
assert.ok(index.indexOf("How does a sentence hold a meaning so it can be handed over intact?") !== -1);
assert.ok(index.indexOf("Hand it over") !== -1);
assert.ok(index.indexOf("Hand over the standing line") === -1);
assert.ok(index.indexOf("直接宾语") === -1);
assert.ok(index.indexOf("parts of speech") === -1);
assert.ok(index.indexOf("id=\"continue\"") !== -1);
assert.ok(index.indexOf("stage.html#stand") !== -1);

assert.ok(read("stage.html").indexOf("js/stage-app.js") !== -1);
assert.ok(read("stage.html").indexOf("js/path-write.js") !== -1);
assert.ok(read("practice.html").indexOf("js/practice-app.js") !== -1);
assert.ok(read("js/stage-app.js").indexOf("gradeWrite") !== -1);
assert.ok(read("js/quiz.js").indexOf("Click another line") !== -1);
assert.ok(read("js/seed.js").indexOf("other event") !== -1);

var workflow = read(".github/workflows/pages.yml");
assert.ok(workflow.indexOf("actions/deploy-pages@v4") !== -1);
assert.ok(workflow.indexOf("actions/upload-pages-artifact@v3") !== -1);
assert.ok(workflow.indexOf("test/path.test.js") !== -1);
assert.ok(workflow.indexOf("stage.html") !== -1);
assert.ok(workflow.indexOf("practice.html") !== -1);

var readme = read("README.md");
assert.ok(readme.indexOf("https://liamamilin.github.io/standing-sentence/") !== -1);
assert.ok(readme.indexOf("python3 -m http.server") !== -1);
assert.ok(readme.indexOf("GitHub Actions") !== -1);
assert.ok(readme.indexOf("Do not switch") !== -1);

var all = read("js/path-early.js") + read("js/path-mid.js") + read("js/path-write.js") + read("README.md");
assert.ok(all.indexOf("Abeka") === -1);
assert.ok(all.indexOf("God’s Gift of Language") === -1);

console.log("pages ok");
