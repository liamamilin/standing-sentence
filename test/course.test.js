var assert = require("assert");
var course = require("../js/course.js");
var score = require("../js/score.js");

assert.ok(course.lessons.length >= 40);
assert.strictEqual(course.lessons[0].id, "three-lines");
assert.ok(course.lessons[0].lines.indexOf("The dog.") !== -1);
assert.ok(!course.lessons[0].need);

var seen = {};
course.lessons.forEach(function (lesson, index) {
  assert.ok(!seen[lesson.id], "duplicate " + lesson.id);
  seen[lesson.id] = 1;
  assert.ok(lesson.question && lesson.phenomenon && lesson.counter && lesson.rule);
  assert.ok(lesson.contrasts && lesson.contrasts.length >= 2, lesson.id);
  assert.ok(lesson.before && lesson.before.length >= 1, lesson.id);
  assert.ok(lesson.transfer && lesson.transfer.type, lesson.id);
  assert.ok(lesson.reviewBank && lesson.reviewBank.type, lesson.id);
  assert.ok(lesson.objectives && lesson.objectives.length, lesson.id);
  if (index > 0) {
    assert.ok(lesson.need && lesson.need.already && lesson.need.stuck && lesson.need.forces, lesson.id);
    assert.ok(lesson.reviews.indexOf(course.lessons[index - 1].id) !== -1, lesson.id);
  }
  assert.ok(lesson.rule.toLowerCase().indexOf("why this had to grow") === -1);
});

var reviewed = {};
course.lessons.forEach(function (lesson) {
  lesson.reviews.forEach(function (id) { reviewed[id] = 1; });
});
course.diagnostic.reviewsLessons.forEach(function (id) { reviewed[id] = 1; });
course.lessons.forEach(function (lesson) {
  assert.ok(reviewed[lesson.id], "never reviewed " + lesson.id);
});

var attempts = require("../js/attempts.js");
var fs = require("fs");
var agreement = JSON.stringify(course.byId.agreement);
assert.ok(agreement.indexOf("I don’t") !== -1 || agreement.indexOf("I don't") !== -1);
assert.ok(agreement.indexOf("Plural subject, plural contraction") === -1);
assert.ok(agreement.indexOf("not the plural contraction") !== -1 || agreement.indexOf("not simply a plural") !== -1);
assert.ok(agreement.indexOf("You don’t") !== -1 || agreement.indexOf("You don't") !== -1);
var sounds = JSON.stringify(course.byId.alliteration);
assert.ok(sounds.indexOf("phone") !== -1 && sounds.indexOf("city") !== -1);
assert.ok(sounds.indexOf("three content words that start with the same letter") === -1);
assert.ok(fs.readFileSync(require("path").join(__dirname, "../js/engine.js"), "utf8").indexOf("lesson.objectives :") === -1);

var registry = {};
course.objectives.forEach(function (objective) { registry[objective.id] = objective; });
var attemptsFile = fs.readFileSync(require("path").join(__dirname, "../js/attempts.js"), "utf8");
assert.strictEqual(attemptsFile.indexOf("index % pool.length"), -1);
assert.strictEqual(attemptsFile.indexOf("bindScopes"), -1);
var covered = {};
course.lessons.forEach(function (lesson) {
  assert.deepStrictEqual(lesson.mappingGaps, [], lesson.id + " " + (lesson.mappingGaps || []).join(","));
  attempts.eachPlay(lesson, function (play) {
    var units = [];
    if (play.type === "mark") play.tasks.forEach(function (task, index) { units.push([play.id + ":" + index, task.objectives]); });
    else if (play.type === "drill") play.items.forEach(function (item) { units.push([item.id, item.objectives]); });
    else units.push([play.id, play.objectives]);
    units.forEach(function (pair) {
      assert.ok(pair[1] && pair[1].length, lesson.id + " " + pair[0] + " has no explicit objectives");
      pair[1].forEach(function (id) {
        assert.ok(registry[id], id + " is not in the registry");
        var owner = course.byId[registry[id].lesson];
        assert.ok(owner, id);
        assert.ok(owner.index <= lesson.index, id + " is used in " + lesson.id + " before it is taught");
        covered[id] = (covered[id] ? covered[id] + ", " : "") + lesson.id + "/" + pair[0];
      });
    });
  });
});
var walked = course.byId["verb-forms"].before[0].items.filter(function (item) { return item.id === "walked"; })[0];
assert.deepStrictEqual(walked.objectives.slice().sort(), ["verb.principal", "verb.spelling"]);
var gone = course.byId["verb-forms"].before[0].items.filter(function (item) { return item.id === "gone"; })[0];
assert.ok(gone.objectives.indexOf("verb.irregular") !== -1);
assert.ok(gone.objectives.indexOf("verb.spelling") === -1);
var hasItem = course.byId["verb-forms"].before[0].items.filter(function (item) { return item.id === "has"; })[0];
assert.deepStrictEqual(hasItem.objectives, ["verb.spelling"]);
course.objectives.forEach(function (objective) {
  if (objective.id.indexOf("meta.") === 0) {
    assert.ok(require("../js/data/item-objectives.js").evidence[objective.id], objective.id);
    return;
  }
  assert.ok(covered[objective.id], "no assessed task for " + objective.id);
});

course.objectives.forEach(function (objective) {
  var lesson = course.byId[objective.lesson];
  assert.ok(lesson, objective.id);
  assert.ok(lesson.objectives.indexOf(objective.id) !== -1, objective.id + " not on " + objective.lesson);
  if (objective.status === "partial") assert.ok(objective.note, objective.id);
  else assert.strictEqual(objective.status, "full", objective.id);
});

function addSentence(text, word) {
  var sentence = String(word).charAt(0).toUpperCase() + String(word).slice(1) + " stayed in the account.";
  if (text.toLowerCase().indexOf(String(word).toLowerCase()) === -1) return text + " " + sentence;
  return text;
}

function sampleWrite(spec) {
  spec = spec || {};
  var text = "The garden needed water because the sun was hot.";
  [].concat(spec.includeAll || [], spec.includeAny || [], spec.sourcesMention || []).forEach(function (word) {
    text = addSentence(text, word);
  });
  var count = score.finishedGroups(text).length;
  while (count < (spec.minSentences || 1)) {
    text += " The class waited.";
    count += 1;
  }
  if (spec.minParagraphs && spec.minParagraphs > 1) {
    var paras = [text];
    while (paras.length < spec.minParagraphs) paras.push("The class waited quietly by the gate.");
    text = paras.join("\n\n");
  }
  return text;
}

function sampleLetter(play) {
  var spec = play.spec || { kind: play.kind };
  var body = "The garden dried by noon. I watered the beans beside the cedars.";
  if (spec.kind === "thankyou") body = "Thank you for the " + spec.gift + ". I " + spec.useAny[0] + " the oak behind the garden.";
  if (spec.kind === "postcard") body = "The cedars on the trail were tall. We walked the park path.";
  return {
    values: {
      heading: "May 3, 2026",
      greeting: spec.kind === "business" ? "Dear Ms. Cole:" : "Dear Priya,",
      inside: "12 Oak Street, Tucson, AZ",
      to: "ada@cedarlibrary.example",
      subject: "River Notes on the shelf",
      body: body,
      closing: spec.kind === "business" ? "Sincerely," : "Your friend,",
      signature: "Mara"
    }
  };
}

course.allPlays().forEach(function (row) {
  var play = row.play;
  var label = (row.lesson ? row.lesson.id : row.diagnostic.id) + "/" + play.id;
  function check(payload) {
    var result = score.assess(play, payload);
    assert.ok(result.ok, label + " " + (result.why || ""));
  }
  if (play.type === "choose") {
    var oks = play.options.filter(function (option) { return option.ok; });
    assert.strictEqual(oks.length, 1, label);
    var order = score.shuffle(play.options.map(function (option) { return option.id; }), function () { return 0; });
    assert.notStrictEqual(order[0], play.options[0].id);
    check({ choice: oks[0].id });
  } else if (play.type === "classify") {
    var assignments = {};
    play.cards.forEach(function (card) {
      assert.ok(play.bins.some(function (bin) { return bin.id === card.bin; }), label + " " + card.id);
      assignments[card.id] = card.bin;
    });
    check({ assignments: assignments });
  } else if (play.type === "mark") {
    play.tasks.forEach(function (task, index) {
      check({ task: index, selected: task.indexes.slice() });
    });
  } else if (play.type === "diagram") {
    var filled = {};
    play.slots.forEach(function (slot) { filled[slot.id] = slot.accept[0]; });
    check({ filled: filled });
  } else if (play.type === "punctuate") {
    var caps = {};
    var gaps = {};
    play.tokens.forEach(function (token, index) { caps[index] = !!token.cap; });
    play.gaps.forEach(function (gap, index) { gaps[index] = gap; });
    check({ caps: caps, gaps: gaps });
  } else if (play.type === "drill") {
    play.items.forEach(function (item, index) { check({ index: index, text: item.answer }); });
  } else if (play.type === "edit") {
    check({ text: (play.answers || [play.answer])[0] });
  } else if (play.type === "compose") {
    var composed = (play.spec.includeAll || []).indexOf("path") !== -1
      ? "Because the path was icy, the bus waited."
      : "Because the dog is sleeping, the house stayed quiet.";
    check({ text: composed });
  } else if (play.type === "write") {
    check({ text: sampleWrite(play.spec), previous: "not the draft" });
  } else if (play.type === "alliteration") {
    var heard = score.assess(play, { text: "Fun photos fill the phone.", sound: "/f/", readAloud: true, subject: "photos", predicate: "fill" });
    assert.ok(heard.ok, label + " " + (heard.why || ""));
    var flew = score.assess(play, { text: "The bird flew.", sound: "/f/", readAloud: true, subject: "bird", predicate: "flew" });
    assert.strictEqual(flew.ok, true, label + " " + (flew.why || ""));
    var fragment = score.assess(play, { text: "The old green tree.", sound: "/g/", readAloud: true, subject: "tree", predicate: "green" });
    assert.strictEqual(fragment.ok, true, label);
    assert.ok(fragment.why.indexOf("did not verify") !== -1, fragment.why);
  } else if (play.type === "letter") {
    check(sampleLetter(play));
  } else if (play.type === "card") {
    var values = {};
    play.fields.forEach(function (field) { values[field.id] = field.expect; });
    check({ values: values });
  } else if (play.type === "notes") {
    var notes = {};
    play.sources.forEach(function (source, index) {
      notes[source.id] = "Point " + (index + 1) + " on this card is about water in a garden bed.";
    });
    check({ notes: notes });
  } else if (play.type === "outline") {
    var assign = {};
    play.details.forEach(function (detail) { assign[detail.id] = detail.parent; });
    check({ outline: { order: play.mainOrder.slice(), assign: assign } });
  } else {
    assert.fail(label + " unknown " + play.type);
  }
});

var report = score.diagnosticReport(course.diagnostic.items, course.diagnostic.items.map(function () { return { ok: false }; }));
assert.strictEqual(report.correct, 0);
assert.ok(report.text.indexOf("still waiting") !== -1);

console.log("course ok");
