var assert = require("assert");
var course = require("../js/course.js");
var schedule = require("../js/schedule.js");
var built = schedule.build(course.lessons);

assert.strictEqual(built.weeks.length, 37);
assert.strictEqual(built.tests.length, 14);
built.weeks.forEach(function (week) {
  assert.ok(week.items.length > 0, week.id);
  week.items.forEach(function (item) {
    assert.ok(item.objectives && item.objectives.length, item.unitId);
    assert.ok(item.play && item.play.type, item.unitId);
    assert.ok(schedule.quizTypes[item.play.type], item.play.type);
  });
});
built.tests.forEach(function (paper) {
  assert.ok(paper.items.length > 0, paper.id);
});

var weekly = {};
var biweekly = {};
built.weeks.forEach(function (week, index) {
  week.items.forEach(function (item) {
    item.objectives.forEach(function (id) { weekly[id] = (weekly[id] || 0) + 1; });
    if (index >= 8) {
      var early = item.stage < (index + 1 < 15 ? 2 : index + 1 < 27 ? 3 : index + 1 < 34 ? 4 : 5);
      if (early) weekly.reviewedEarly = (weekly.reviewedEarly || 0) + 1;
    }
  });
});
assert.ok(weekly.reviewedEarly > 0, "later weeks should reuse earlier objectives");
built.tests.forEach(function (paper) {
  paper.items.forEach(function (item) {
    item.objectives.forEach(function (id) { biweekly[id] = 1; });
    assert.ok(item.stage <= paper.through, paper.id + " includes stage " + item.stage);
  });
});

var needed = {};
course.lessons.forEach(function (lesson) {
  (lesson.before || []).concat([lesson.transfer, lesson.reviewBank]).forEach(function (play) {
    if (!play || !schedule.quizTypes[play.type]) return;
    var lists = play.type === "mark" ? play.tasks.map(function (task) { return task.objectives; }) : play.type === "drill" ? play.items.map(function (item) { return item.objectives; }) : [play.objectives];
    lists.forEach(function (list) { (list || []).forEach(function (id) { if (id.indexOf("meta.") !== 0) needed[id] = 1; }); });
  });
});
Object.keys(needed).forEach(function (id) {
  assert.ok(weekly[id], "weekly missing " + id);
  assert.ok(biweekly[id], "biweekly missing " + id);
});

var seen = {};
var dupes = 0;
built.weeks.forEach(function (week) {
  var local = {};
  week.items.forEach(function (item) {
    assert.ok(!local[item.unitId], week.id + " repeats " + item.unitId);
    local[item.unitId] = 1;
    seen[item.unitId] = (seen[item.unitId] || 0) + 1;
    if (seen[item.unitId] > 4) dupes += 1;
  });
});
assert.strictEqual(dupes, 0);

console.log("schedule ok");
