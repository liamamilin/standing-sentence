(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.schedule = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var QUIZ_TYPES = { choose: 1, classify: 1, mark: 1, drill: 1, edit: 1, punctuate: 1, diagram: 1 };

  function copyPlay(play, tasks, items, id) {
    var copy = {};
    Object.keys(play).forEach(function (key) { copy[key] = play[key]; });
    copy.id = id;
    if (tasks) copy.tasks = tasks;
    if (items) copy.items = items;
    return copy;
  }

  function unitsFrom(lessons) {
    var units = [];
    lessons.forEach(function (lesson) {
      var plays = (lesson.before || []).concat(lesson.transfer ? [lesson.transfer] : []).concat(lesson.reviewBank ? [lesson.reviewBank] : []);
      plays.forEach(function (play) {
        if (!QUIZ_TYPES[play.type]) return;
        if (play.type === "mark") {
          play.tasks.forEach(function (task, index) {
            if (!task.objectives || !task.objectives.length) return;
            units.push({
              lessonId: lesson.id,
              stage: lesson.stage,
              unitId: lesson.id + "/" + play.id + ":" + index,
              objectives: task.objectives.slice(),
              play: copyPlay(play, [task], null, play.id + "#" + index)
            });
          });
          return;
        }
        if (play.type === "drill") {
          play.items.forEach(function (item) {
            if (!item.objectives || !item.objectives.length) return;
            units.push({
              lessonId: lesson.id,
              stage: lesson.stage,
              unitId: lesson.id + "/" + play.id + ":" + item.id,
              objectives: item.objectives.slice(),
              play: copyPlay(play, null, [item], play.id + "#" + item.id)
            });
          });
          return;
        }
        if (!play.objectives || !play.objectives.length) return;
        units.push({
          lessonId: lesson.id,
          stage: lesson.stage,
          unitId: lesson.id + "/" + play.id,
          objectives: play.objectives.slice(),
          play: play
        });
      });
    });
    return units;
  }

  function weekSpan(stage) {
    if (stage <= 1) return [1, 7];
    if (stage === 2) return [8, 14];
    if (stage === 3) return [15, 26];
    if (stage === 4) return [27, 33];
    return [34, 37];
  }

  function build(lessons) {
    var units = unitsFrom(lessons);
    var weeks = [];
    var tests = [];
    var w;
    for (w = 1; w <= 37; w++) weeks.push({ id: "week-" + w, kind: "weekly", title: "Weekly quiz " + w, items: [] });
    var t;
    for (t = 1; t <= 14; t++) {
      tests.push({ id: "test-" + t, kind: "biweekly", title: "Biweekly test " + t, through: Math.min(5, Math.ceil(t / 3)), items: [] });
    }
    function has(list, unit) {
      return list.some(function (item) { return item.unitId === unit.unitId; });
    }
    function placeWeek(unit) {
      if (weeks.some(function (week) { return has(week.items, unit); })) return;
      var span = weekSpan(unit.stage);
      var cap;
      var look;
      for (cap = 3; cap <= 6; cap++) {
        for (look = span[0] - 1; look < span[1]; look++) {
          if (weeks[look].items.length < cap && !has(weeks[look].items, unit)) {
            weeks[look].items.push(unit);
            return;
          }
        }
      }
      for (look = span[1]; look < 37; look++) {
        if (weeks[look].items.length < 6 && !has(weeks[look].items, unit)) {
          weeks[look].items.push(unit);
          return;
        }
      }
    }
    function placeTest(unit) {
      if (tests.some(function (paper) { return has(paper.items, unit); })) return;
      var preferred = tests.filter(function (paper) { return paper.through === unit.stage; });
      var next = tests.filter(function (paper) { return paper.through === unit.stage + 1; });
      var order = preferred.length ? preferred.concat(next) : tests.filter(function (paper) { return paper.through >= unit.stage; });
      var cap;
      var i;
      for (cap = 4; cap <= 10; cap++) {
        for (i = 0; i < order.length; i++) {
          if (order[i].items.length < cap && !has(order[i].items, unit)) {
            order[i].items.push(unit);
            return;
          }
        }
      }
    }
    var byObjective = {};
    units.forEach(function (unit) {
      unit.objectives.forEach(function (id) {
        if (!byObjective[id]) byObjective[id] = unit;
      });
    });
    Object.keys(byObjective).forEach(function (id) {
      placeWeek(byObjective[id]);
      placeTest(byObjective[id]);
    });
    Object.keys(byObjective).forEach(function (id) {
      var unit = byObjective[id];
      var inWeek = weeks.some(function (week) { return week.items.some(function (item) { return item.objectives.indexOf(id) !== -1; }); });
      if (!inWeek) {
        var home = weeks[weekSpan(unit.stage)[1] - 1];
        if (!has(home.items, unit)) home.items.push(unit);
      }
      var inTest = tests.some(function (paper) { return paper.items.some(function (item) { return item.objectives.indexOf(id) !== -1; }); });
      if (!inTest) {
        var host = tests.filter(function (paper) { return paper.through >= unit.stage; }).slice(-1)[0] || tests[tests.length - 1];
        if (host && !has(host.items, unit)) host.items.push(unit);
      }
    });
    tests.forEach(function (paper, index) {
      if (paper.items.length) return;
      var donor = units.filter(function (unit) { return unit.stage <= paper.through; })[index] || units[0];
      if (donor) paper.items.push(donor);
    });
    weeks.forEach(function (week, index) {
      if (week.items.length) return;
      var donor = units[index % units.length];
      if (donor && !has(week.items, donor)) week.items.push(donor);
    });
    var weekCount = {};
    weeks.forEach(function (week) {
      week.items.forEach(function (item) { weekCount[item.unitId] = (weekCount[item.unitId] || 0) + 1; });
    });
    weeks.forEach(function (week, index) {
      var weekNo = index + 1;
      var stageNow = weekNo < 8 ? 1 : weekNo < 15 ? 2 : weekNo < 27 ? 3 : weekNo < 34 ? 4 : 5;
      if (stageNow === 1 || week.items.length >= 5) return;
      var earlier = units.filter(function (unit) { return unit.stage < stageNow && (weekCount[unit.unitId] || 0) < 2; });
      if (!earlier.length) return;
      var review = earlier[index % earlier.length];
      if (review && !has(week.items, review)) {
        week.items.push(review);
        weekCount[review.unitId] = (weekCount[review.unitId] || 0) + 1;
      }
    });
    return { weeks: weeks, tests: tests, pool: units, quizTypes: QUIZ_TYPES };
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var THEMES = [
    { id: "deep-waters", title: "Deep waters", frame: "Rivers, locks, and rain. The grammar is the same grammar." },
    { id: "transportation", title: "Transportation", frame: "Buses, trails, and maps. Watch the sentence, not the vehicle." },
    { id: "wonders", title: "Wonders of the World", frame: "A large place still needs a focus and news." },
    { id: "parks", title: "State parks", frame: "Cedars, trails, and gates. Use the distinction in this setting." }
  ];

  return { build: build, themes: THEMES, mulberry32: mulberry32, quizTypes: QUIZ_TYPES };
});
