var assert = require("assert");
var fs = require("fs");
var path = require("path");
var root = path.join(__dirname, "..");

function read(name) {
  return fs.readFileSync(path.join(root, name), "utf8");
}

var index = read("index.html");
var app = read("js/app.js");
var css = read("css/play.css");

assert.ok(index.indexOf('id="app"') !== -1);
assert.ok(index.indexOf("js/app.js") !== -1);
assert.ok(index.indexOf("css/play.css") !== -1);
assert.ok(index.indexOf("「一句怎么站住」") !== -1);
assert.ok(index.indexOf("lang=\"en\"") !== -1);
assert.ok(css.indexOf(".play-card") !== -1);
assert.ok(css.indexOf(":disabled") !== -1);

assert.ok(app.indexOf("data-action=\"next\"") !== -1);
assert.ok(app.indexOf("disabled") !== -1);
assert.ok(app.indexOf("Name for what you just saw") !== -1);
assert.ok(app.indexOf("Why this had to grow") !== -1);
assert.ok(app.indexOf("Next seed") !== -1);

[
  "Sentence (句子)",
  "fragment (碎句)",
  "Subject (主语)",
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
  "business letter (商务信)",
  "email (电子邮件)"
].forEach(function (needle) {
  assert.ok(app.toLowerCase().indexOf(needle.toLowerCase()) !== -1, "missing " + needle);
});

assert.ok(app.indexOf("Abeka") === -1);
assert.ok(app.indexOf("God’s Gift") === -1);
assert.ok(read("README.md").indexOf("https://liamamilin.github.io/standing-sentence/") !== -1);
assert.ok(read(".github/workflows/pages.yml").indexOf("actions/deploy-pages@v4") !== -1);

console.log("pages ok");
