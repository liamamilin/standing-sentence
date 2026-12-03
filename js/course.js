(function (root, factory) {
  var api = factory(typeof require === "function" ? require : null, root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.course = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (req, root) {
  function load(key, file) {
    if (root.SS && root.SS[key]) return root.SS[key];
    return req("./data/" + file);
  }

  var attempts = (root.SS && root.SS.attempts) ? root.SS.attempts : req("./attempts.js");
  var itemObjectives = (root.SS && root.SS.itemObjectives) ? root.SS.itemObjectives : req("./data/item-objectives.js");
  var objectives = load("objectives", "objectives.js");
  var lessons = []
    .concat(load("stage1", "stage1.js"))
    .concat(load("stage2", "stage2.js"))
    .concat(load("stage3", "stage3.js"))
    .concat(load("stage3b", "stage3b.js"))
    .concat(load("stage4", "stage4.js"))
    .concat(load("stage5", "stage5.js"));
  var diagnostic = load("diagnostic", "diagnostic.js");

  var byId = {};
  diagnostic.items.forEach(function (item) {
    if (!item.play || !item.objectives) return;
    item.play.objectives = item.objectives.slice();
    (item.play.tasks || []).forEach(function (task) {
      if (!task.objectives || !task.objectives.length) task.objectives = item.objectives.slice();
    });
    (item.play.items || []).forEach(function (task) {
      if (!task.objectives || !task.objectives.length) task.objectives = item.objectives.slice();
    });
  });
  lessons.forEach(function (lesson, index) {
    lesson.mappingGaps = attempts.applyExplicit(lesson, itemObjectives.map);
    lesson.index = index;
    byId[lesson.id] = lesson;
    var reviews = [];
    if (index > 0) reviews.push(lessons[index - 1].id);
    (lesson.extraReviews || []).forEach(function (id) {
      if (reviews.indexOf(id) === -1) reviews.push(id);
    });
    lesson.reviews = reviews;
  });

  function lessonById(id) { return byId[id] || null; }

  function stageList(stage) {
    return lessons.filter(function (lesson) { return lesson.stage === stage; });
  }

  function playsOf(lesson) {
    return (lesson.before || []).concat(lesson.transfer ? [lesson.transfer] : []).concat(lesson.reviewBank ? [lesson.reviewBank] : []);
  }

  function allPlays() {
    var list = [];
    lessons.forEach(function (lesson) {
      playsOf(lesson).forEach(function (play) { list.push({ lesson: lesson, play: play }); });
    });
    diagnostic.items.forEach(function (item) { list.push({ lesson: null, play: item.play, diagnostic: item }); });
    return list;
  }

  return {
    objectives: objectives,
    lessons: lessons,
    byId: byId,
    diagnostic: diagnostic,
    lessonById: lessonById,
    stageList: stageList,
    playsOf: playsOf,
    allPlays: allPlays,
    stages: [1, 2, 3, 4, 5]
  };
});
