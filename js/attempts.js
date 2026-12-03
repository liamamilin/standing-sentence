(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.attempts = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function list(value) {
    return (value && value.length) ? value.slice() : [];
  }

  function objectivesOf(play, taskIndex) {
    if (!play) return [];
    var index = taskIndex || 0;
    if (play.type === "mark" && play.tasks && play.tasks[index]) return list(play.tasks[index].objectives);
    if (play.type === "drill" && play.items && play.items[index]) return list(play.items[index].objectives);
    return list(play.objectives);
  }

  function allOnPlay(play) {
    if (!play) return [];
    if (play.type === "mark" && play.tasks) {
      var out = [];
      play.tasks.forEach(function (task) {
        list(task.objectives).forEach(function (id) { if (out.indexOf(id) === -1) out.push(id); });
      });
      return out;
    }
    if (play.type === "drill" && play.items) {
      var drills = [];
      play.items.forEach(function (item) {
        list(item.objectives).forEach(function (id) { if (drills.indexOf(id) === -1) drills.push(id); });
      });
      return drills;
    }
    return list(play.objectives);
  }

  function recordScoped(store, spec) {
    var objectives = objectivesOf(spec.play, spec.taskIndex || 0);
    store.recordAttempt({
      lessonId: spec.lessonId,
      playId: spec.play.id,
      ok: !!spec.ok,
      objectives: objectives
    });
    if (spec.ok && spec.clears) store.clearMisses(objectives);
    return objectives;
  }

  function sliceToTask(play, taskIndex) {
    var copy = {};
    Object.keys(play).forEach(function (key) { copy[key] = play[key]; });
    copy.id = play.id + "#t" + taskIndex;
    if (play.type === "mark") {
      copy.tasks = [play.tasks[taskIndex]];
      copy.objectives = list(play.tasks[taskIndex].objectives);
    } else if (play.type === "drill") {
      copy.items = [play.items[taskIndex]];
      copy.objectives = list(play.items[taskIndex].objectives);
    }
    return copy;
  }

  function eachPlay(lesson, visit) {
    (lesson.before || []).forEach(function (play) { visit(play, false); });
    if (lesson.transfer) visit(lesson.transfer, false);
    if (lesson.reviewBank) visit(lesson.reviewBank, true);
  }

  function findForObjective(lessons, objectiveId) {
    var teaching = null;
    var review = null;
    lessons.forEach(function (lesson) {
      eachPlay(lesson, function (play, isReview) {
        if (play.type === "mark") {
          play.tasks.forEach(function (task, index) {
            if (list(task.objectives).indexOf(objectiveId) === -1) return;
            var item = { lesson: lesson, play: sliceToTask(play, index), objectives: list(task.objectives) };
            if (isReview) review = review || item;
            else teaching = teaching || item;
          });
          return;
        }
        if (play.type === "drill") {
          play.items.forEach(function (task, index) {
            if (list(task.objectives).indexOf(objectiveId) === -1) return;
            var item = { lesson: lesson, play: sliceToTask(play, index), objectives: list(task.objectives) };
            if (isReview) review = review || item;
            else teaching = teaching || item;
          });
          return;
        }
        if (list(play.objectives).indexOf(objectiveId) === -1) return;
        var whole = { lesson: lesson, play: play, objectives: list(play.objectives) };
        if (isReview) review = review || whole;
        else teaching = teaching || whole;
      });
    });
    return review || teaching;
  }

  function practiceQueue(lessons, openIds) {
    var items = [];
    var seen = {};
    (openIds || []).forEach(function (id) {
      var found = findForObjective(lessons, id);
      if (!found) return;
      var key = found.play.id + ":" + found.objectives.join(",");
      if (seen[key]) return;
      seen[key] = 1;
      items.push(found);
    });
    return items;
  }

  function draftKey(lessonId, playId, field) {
    return "draft:" + lessonId + "/" + playId + "/" + (field || "body");
  }

  function afterEdit(rubric) {
    return {};
  }

  function bindScopes(lesson) {
    var slots = [];
    function add(owner) { slots.push(owner); }
    eachPlay(lesson, function (play) {
      if (play.type === "mark") play.tasks.forEach(add);
      else if (play.type === "drill") play.items.forEach(add);
      else add(play);
    });
    var pool = (lesson.objectives || []).slice();
    if (!pool.length || !slots.length) return;
    slots.forEach(function (slot, index) {
      if (!slot.objectives || !slot.objectives.length) slot.objectives = [pool[index % pool.length]];
    });
    pool.forEach(function (id) {
      var present = slots.some(function (slot) { return slot.objectives.indexOf(id) !== -1; });
      if (!present) slots[0].objectives.push(id);
    });
  }

  return {
    objectivesOf: objectivesOf,
    allOnPlay: allOnPlay,
    recordScoped: recordScoped,
    practiceQueue: practiceQueue,
    findForObjective: findForObjective,
    draftKey: draftKey,
    afterEdit: afterEdit,
    bindScopes: bindScopes,
    eachPlay: eachPlay
  };
});
