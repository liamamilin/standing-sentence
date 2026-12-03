(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.Standing = root.Standing || {};
    root.Standing.createStore = api.createStore;
    if (typeof window !== "undefined" && window.localStorage) {
      root.Standing.store = api.createStore(window.localStorage);
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var KEY = "standing-sentence.v2";

  function blank() {
    return {
      v: 2,
      rounds: {},
      writes: {},
      done: {},
      resume: null,
      practice: { memory: {}, sittings: 0, lastScore: null },
      quiz: { best: null, last: null, total: null }
    };
  }

  function createStore(storage) {
    function read() {
      try {
        var raw = storage.getItem(KEY);
        if (!raw) return blank();
        var data = JSON.parse(raw);
        if (!data || data.v !== 2 || !data.rounds || !data.done) return blank();
        if (!data.practice) data.practice = blank().practice;
        if (!data.writes) data.writes = {};
        if (!data.quiz) data.quiz = blank().quiz;
        return data;
      } catch (err) {
        return blank();
      }
    }
    function write(data) { storage.setItem(KEY, JSON.stringify(data)); }

    return {
      key: KEY,
      read: read,
      reset: function () { storage.removeItem(KEY); },
      hasRound: function (stageId, roundId) {
        return !!read().rounds[stageId + "/" + roundId];
      },
      noteRound: function (stageId, roundId) {
        var data = read();
        data.rounds[stageId + "/" + roundId] = true;
        write(data);
      },
      forgetRound: function (stageId, roundId) {
        var data = read();
        delete data.rounds[stageId + "/" + roundId];
        write(data);
      },
      saveWrite: function (stageId, roundId, text) {
        var data = read();
        data.writes[stageId + "/" + roundId] = text;
        write(data);
        return text;
      },
      getWrite: function (stageId, roundId) {
        return read().writes[stageId + "/" + roundId] || "";
      },
      markDone: function (stageId) {
        var data = read();
        data.done[stageId] = true;
        write(data);
      },
      isDone: function (stageId) { return !!read().done[stageId]; },
      setResume: function (href, label) {
        var data = read();
        data.resume = { href: href, label: label };
        write(data);
      },
      resume: function () { return read().resume || null; },
      rememberPractice: function (id, ok) {
        var data = read();
        var prev = data.practice.memory[id] || { tries: 0 };
        data.practice.memory[id] = { ok: !!ok, tries: prev.tries + 1 };
        write(data);
      },
      finishSitting: function (correct, total) {
        var data = read();
        data.practice.sittings += 1;
        data.practice.lastScore = { correct: correct, total: total };
        write(data);
      },
      rememberQuiz: function (score, total) {
        var data = read();
        data.quiz.last = score;
        data.quiz.total = total;
        if (data.quiz.best === null || score > data.quiz.best) data.quiz.best = score;
        write(data);
      }
    };
  }

  return { createStore: createStore, KEY: KEY };
});
