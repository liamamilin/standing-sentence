var assert = require("assert");
var fs = require("fs");
var path = require("path");

var root = path.join(__dirname, "..");
var pages = [
  "index.html",
  "stage-1.html",
  "stage-2.html",
  "stage-3.html",
  "stage-4.html",
  "quiz.html"
];

function read(name) {
  return fs.readFileSync(path.join(root, name), "utf8");
}

var html = pages.map(read).join("\n");
var visible = html.replace(/<[^>]+>/g, "").toLowerCase();
var js = fs.readdirSync(path.join(root, "js")).map(function (name) {
  return read(path.join("js", name));
}).join("\n");
var all = html + "\n" + js + "\n" + read("README.md");

pages.forEach(function (name) {
  var text = read(name);
  assert.ok(text.indexOf("lang=\"en\"") !== -1, name + " lang");
  assert.ok(text.indexOf("「一句怎么站住」") !== -1, name + " subtitle");
  assert.ok(text.indexOf("css/site.css") !== -1, name + " css");
  assert.ok(text.indexOf('href="/') === -1, name + " should use relative links");
});

assert.ok(read("index.html").indexOf("How does a sentence hold a meaning so it can be handed over intact?") !== -1);
assert.ok(read("index.html").indexOf("One seed") !== -1);
assert.ok(read("index.html").indexOf("parts of speech") === -1);
assert.ok(read("index.html").indexOf("直接宾语") === -1);

["stage-1.html", "stage-2.html", "stage-3.html", "stage-4.html"].forEach(function (name) {
  var text = read(name);
  assert.ok(text.indexOf("Forced by") !== -1, name);
  assert.ok(text.indexOf("What this stage still cannot do") !== -1, name);
  assert.ok(text.indexOf("Already in your hands") !== -1, name);
  assert.ok(text.indexOf("The test you were using") !== -1, name);
  assert.ok(text.indexOf("The name, after the test") !== -1, name);
  assert.ok(text.indexOf("An unfamiliar case") !== -1, name);
});

[
  "sentence (句子)",
  "fragment (碎句)",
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
  "simple sentence (简单句)",
  "semicolon (分号)",
  "quotation marks (引号)",
  "proper adjective (专有形容词)"
].forEach(function (gloss) {
  assert.ok(visible.indexOf(gloss.toLowerCase()) !== -1, "missing gloss " + gloss);
});

assert.ok(html.indexOf("Toy · The Handoff") !== -1);
assert.ok(html.indexOf("Toy · The Places") !== -1);
assert.ok(html.indexOf("Toy · The Fit") !== -1);
assert.ok(html.indexOf("Toy · The Wrapper") !== -1);
assert.ok(html.indexOf("meant to be shown") !== -1);
assert.ok(html.indexOf("Two jobs are not on this card") !== -1);
assert.ok(read("stage-3.html").indexOf("Eight job-names") === -1);
assert.ok(read("stage-4.html").indexOf("Eight job-names, in the order the problems forced them") !== -1);

var readme = read("README.md");
assert.ok(readme.indexOf("https://liamamilin.github.io/standing-sentence/") !== -1);
assert.ok(readme.indexOf("python3 -m http.server") !== -1);
assert.ok(readme.indexOf("GitHub Actions") !== -1);
assert.ok(readme.indexOf("Do not switch") !== -1);
assert.ok(read(".github/workflows/pages.yml").indexOf("actions/deploy-pages@v4") !== -1);
assert.ok(read(".github/workflows/pages.yml").indexOf("actions/upload-pages-artifact@v3") !== -1);

assert.ok(all.indexOf("Abeka") === -1);
assert.ok(all.indexOf("God’s Gift of Language") === -1);

console.log("pages ok");
