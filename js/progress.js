(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.createStore = api.createStore;
    root.SS.PROGRESS_KEY = api.KEY;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var KEY = "standing-sentence.v3";
  var LOG_CAP = 500;

  function blank() {
    return {
      v: 3,
      place: null,
      lessons: {},
      attempts: [],
      openMisses: {},
      missCounts: {},
      hitCounts: {},
      writings: {},
      practice: { sittings: 0, last: null },
      diagnostic: { last: null, best: null, runs: 0 },
      reports: [{}, {}, {}, {}, {}],
      assessments: {},
      library: { question: "", sources: [], notes: {}, prelim: "", finalOutline: "", draft1: "", draft2: "", draft3: "" },
      take5: { runs: 0, last: null },
      homework: { sittings: 0, last: null },
      themes: {},
      startedAt: null
    };
  }

  function fiveReports(value) {
    var reports = Array.isArray(value) ? value.slice(0, 5) : [];
    while (reports.length < 5) reports.push({});
    return reports;
  }

  function createStore(storage) {
    function read() {
      try {
        var raw = storage.getItem(KEY);
        if (!raw) return blank();
        var data = JSON.parse(raw);
        if (!data || data.v !== 3) return blank();
        data.lessons = data.lessons || {};
        data.attempts = data.attempts || [];
        data.openMisses = data.openMisses || {};
        data.missCounts = data.missCounts || {};
        data.hitCounts = data.hitCounts || {};
        data.writings = data.writings || {};
        data.practice = data.practice || { sittings: 0, last: null };
        data.diagnostic = data.diagnostic || { last: null, best: null, runs: 0 };
        data.reports = fiveReports(data.reports);
        data.assessments = data.assessments || {};
        data.library = data.library || blank().library;
        data.take5 = data.take5 || { runs: 0, last: null };
        data.homework = data.homework || { sittings: 0, last: null };
        data.themes = data.themes || {};
        return data;
      } catch (err) {
        return blank();
      }
    }

    function write(data) {
      storage.setItem(KEY, JSON.stringify(data));
    }

    return {
      key: KEY,
      read: read,
      reset: function () { storage.removeItem(KEY); },
      exportJson: function () { return JSON.stringify(read(), null, 2); },
      importJson: function (text) {
        var data = JSON.parse(text);
        if (!data || data.v !== 3 || !data.lessons || !data.attempts) {
          throw new Error("This file is not a Standing Sentence learning record.");
        }
        write(data);
        return data;
      },
      setPlace: function (place) {
        var data = read();
        if (!data.startedAt) data.startedAt = Date.now();
        data.place = place;
        write(data);
      },
      place: function () { return read().place; },
      isDone: function (lessonId) { return !!(read().lessons[lessonId] && read().lessons[lessonId].done); },
      markDone: function (lessonId) {
        var data = read();
        data.lessons[lessonId] = data.lessons[lessonId] || {};
        data.lessons[lessonId].done = true;
        data.lessons[lessonId].at = Date.now();
        write(data);
      },
      recordAttempt: function (entry) {
        var data = read();
        data.attempts.push({
          t: Date.now(),
          lessonId: entry.lessonId,
          playId: entry.playId,
          ok: !!entry.ok,
          objectives: entry.objectives || []
        });
        if (data.attempts.length > LOG_CAP) data.attempts = data.attempts.slice(-LOG_CAP);
        (entry.objectives || []).forEach(function (id) {
          if (entry.ok) data.hitCounts[id] = (data.hitCounts[id] || 0) + 1;
          else {
            data.missCounts[id] = (data.missCounts[id] || 0) + 1;
            data.openMisses[id] = { lessonId: entry.lessonId, at: Date.now(), count: data.missCounts[id] };
          }
        });
        write(data);
      },
      clearMisses: function (objectiveIds) {
        var data = read();
        (objectiveIds || []).forEach(function (id) { delete data.openMisses[id]; });
        write(data);
      },
      saveWriting: function (id, text) {
        var data = read();
        data.writings[id] = text;
        write(data);
      },
      writing: function (id) { return read().writings[id] || ""; },
      reports: function () { return fiveReports(read().reports); },
      saveReport: function (index, patch) {
        var data = read();
        var reports = fiveReports(data.reports);
        reports[index] = Object.assign({}, reports[index], patch, { updated: Date.now() });
        data.reports = reports;
        write(data);
        return reports[index];
      },
      saveAssessment: function (id, result) {
        var data = read();
        data.assessments[id] = Object.assign({ at: Date.now() }, result);
        write(data);
      },
      assessment: function (id) { return read().assessments[id] || null; },
      saveLibrary: function (patch) {
        var data = read();
        data.library = Object.assign({}, data.library, patch);
        write(data);
        return data.library;
      },
      library: function () { return read().library; },
      saveTake5: function (result) {
        var data = read();
        data.take5.runs += 1;
        data.take5.last = result;
        write(data);
      },
      saveHomework: function (result) {
        var data = read();
        data.homework.sittings += 1;
        data.homework.last = result;
        write(data);
      },
      saveTheme: function (id, result) {
        var data = read();
        data.themes[id] = result;
        write(data);
      },
      finishPractice: function (correct, total) {
        var data = read();
        data.practice.sittings += 1;
        data.practice.last = { correct: correct, total: total, at: Date.now() };
        write(data);
      },
      saveDiagnostic: function (report) {
        var data = read();
        data.diagnostic.runs += 1;
        data.diagnostic.last = {
          correct: report.correct,
          total: report.total,
          title: report.title,
          misses: report.misses,
          text: report.text,
          at: Date.now()
        };
        if (data.diagnostic.best === null || report.correct > data.diagnostic.best) {
          data.diagnostic.best = report.correct;
        }
        write(data);
      },
      stats: function () {
        var data = read();
        var correct = 0;
        var incorrect = 0;
        data.attempts.forEach(function (item) {
          if (item.ok) correct += 1;
          else incorrect += 1;
        });
        var done = Object.keys(data.lessons).filter(function (id) { return data.lessons[id].done; });
        return {
          done: done.length,
          doneIds: done,
          attempts: data.attempts.length,
          correct: correct,
          incorrect: incorrect,
          openMisses: Object.keys(data.openMisses),
          writings: Object.keys(data.writings).length,
          diagnostic: data.diagnostic,
          practice: data.practice
        };
      }
    };
  }

  return { createStore: createStore, KEY: KEY, blank: blank };
});
