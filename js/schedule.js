(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.schedule = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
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

  function poolFrom(lessons, attempts) {
    var pool = [];
    lessons.forEach(function (lesson) {
      attempts.eachPlay(lesson, function (play) {
        if (play.type !== "choose" && play.type !== "classify") return;
        var objectives = attempts.allOnPlay(play);
        if (!objectives.length) return;
        pool.push({
          lessonId: lesson.id,
          stage: lesson.stage,
          play: play,
          objectives: objectives
        });
      });
    });
    return pool;
  }

  function pick(rng, source, count) {
    var bag = source.slice();
    var out = [];
    var guard = 0;
    while (out.length < count && bag.length && guard < 40) {
      guard += 1;
      var index = Math.floor(rng() * bag.length);
      out.push(bag.splice(index, 1)[0]);
    }
    return out;
  }

  function build(lessons, attempts) {
    var pool = poolFrom(lessons, attempts);
    var weeks = [];
    var tests = [];
    var w;
    for (w = 1; w <= 37; w++) {
      var rng = mulberry32(1000 + w);
      var stageCap = Math.max(1, Math.ceil(w / 8));
      var early = pool.filter(function (item) { return item.stage < stageCap; });
      var current = pool.filter(function (item) { return item.stage === Math.min(5, stageCap); });
      var items = pick(rng, early.length ? early : pool, 2).concat(pick(rng, current.length ? current : pool, 3));
      weeks.push({ id: "week-" + w, kind: "weekly", title: "Weekly quiz " + w, items: items });
    }
    var t;
    for (t = 1; t <= 14; t++) {
      var rng2 = mulberry32(5000 + t);
      var throughStage = Math.min(5, Math.ceil(t / 3));
      var through = pool.filter(function (item) { return item.stage <= throughStage; });
      var earlier = pool.filter(function (item) { return item.stage < throughStage; });
      var items2 = pick(rng2, through.length ? through : pool, 4).concat(pick(rng2, earlier.length ? earlier : through, 2));
      tests.push({ id: "test-" + t, kind: "biweekly", title: "Biweekly test " + t, items: items2 });
    }
    return { weeks: weeks, tests: tests, pool: pool };
  }

  var THEMES = [
    { id: "deep-waters", title: "Deep waters", frame: "Rivers, locks, and rain. The grammar is the same grammar." },
    { id: "transportation", title: "Transportation", frame: "Buses, trails, and maps. Watch the sentence, not the vehicle." },
    { id: "wonders", title: "Wonders of the World", frame: "A large place still needs a focus and news." },
    { id: "parks", title: "State parks", frame: "Cedars, trails, and gates. Use the distinction in this setting." }
  ];

  return { build: build, themes: THEMES, mulberry32: mulberry32 };
});
