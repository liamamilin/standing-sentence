(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.Standing = root.Standing || {};
    root.Standing.q = api.q;
    root.Standing.proc = api.proc;
    root.Standing.writing = api.writing;
    root.Standing.grade = api.grade;
    root.Standing.gradeWrite = api.gradeWrite;
    root.Standing.buildSession = api.buildSession;
    root.Standing.stages = api.stages;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function q(id, ask, ok, okNote, b1, b1Note, b2, b2Note) {
    return {
      id: id,
      ask: ask,
      choices: [
        { id: "ok", text: ok, ok: true },
        { id: "b1", text: b1, ok: false },
        { id: "b2", text: b2, ok: false }
      ],
      feedback: { ok: okNote, b1: b1Note, b2: b2Note }
    };
  }

  function proc(id, ask, steps, wrong, done) {
    return {
      type: "process",
      id: id,
      ask: ask,
      steps: steps,
      wrong: wrong,
      done: done
    };
  }

  function writing(id, ask, opts) {
    if (typeof opts === "number") opts = { min: opts };
    opts = opts || {};
    return {
      type: "write",
      id: id,
      ask: ask,
      min: opts.min || 80,
      check: opts.check || "sketch",
      avoid: opts.avoid || []
    };
  }

  function gradeWrite(round, text) {
    var trimmed = String(text || "").trim();
    var min = round.min || 80;
    var extra = round.check === "sketch" ? ["brave", "awesome", "heroic", "courageous"] : [];
    var avoid = (round.avoid || []).concat(extra);
    var hit = null;
    var i;
    for (i = 0; i < avoid.length; i++) {
      var re = new RegExp("\\b" + avoid[i].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      if (re.test(trimmed)) { hit = avoid[i]; break; }
    }
    if (hit) {
      return {
        ok: false,
        status: "snag",
        headline: "“" + hit + "” is a label.",
        detail: "The reader received a judgment, not a scene. Take that word out and put in what someone did. Save again. This receipt will change."
      };
    }
    if (round.check === "letter") {
      if (!/please|send|need|request|could you/i.test(trimmed)) {
        return { ok: false, status: "snag", headline: "The office cannot see a request.", detail: "Name the one thing you want them to do. Then save again." };
      }
      if (!/\d|may|june|hours|friday|monday/i.test(trimmed)) {
        return { ok: false, status: "snag", headline: "Nothing they can check.", detail: "Add a date, a month, or an hour. Save again and the receipt changes." };
      }
    }
    if (round.check === "thesis" && /this paper is about|i will discuss|very nice/i.test(trimmed)) {
      return { ok: false, status: "snag", headline: "That sentence does not promise support.", detail: "Say a claim a paper could back up or fail. Revise and save again." };
    }
    if (trimmed.length < min) {
      return {
        ok: false,
        status: "snag",
        headline: "The reader cannot picture it yet.",
        detail: "You saved " + trimmed.length + " characters. Add one concrete action or object. About " + min + " characters is enough. Save again."
      };
    }
    var snippet = trimmed.slice(0, 110);
    return {
      ok: true,
      status: "intact",
      headline: "A detail arrived.",
      detail: "The reader can hold this: “" + snippet + (trimmed.length > 110 ? "…" : "") + ".” Change the action and save again if you want a different handoff."
    };
  }

  function grade(round, choiceId) {
    var choice = null;
    var i;
    if (!round || !round.choices) {
      return { ok: false, status: "snag", headline: "This round is not a choice.", detail: "" };
    }
    for (i = 0; i < round.choices.length; i++) {
      if (round.choices[i].id === choiceId) choice = round.choices[i];
    }
    if (!choice) {
      return { ok: false, status: "snag", headline: "Choose one.", detail: "The line is still unsent." };
    }
    return {
      ok: !!choice.ok,
      status: choice.ok ? "intact" : "snag",
      headline: choice.ok ? "The test holds." : "The receipt disagrees.",
      detail: round.feedback[choiceId]
    };
  }

  function buildSession(items, memory, size, rng) {
    var picked = [];
    var guard = 0;
    while (picked.length < size && picked.length < items.length && guard < 5000) {
      guard += 1;
      var weights = items.map(function (item) {
        if (picked.indexOf(item) !== -1) return 0;
        var mem = memory[item.key];
        if (!mem) return 3;
        if (!mem.ok) return 5;
        return 1;
      });
      var total = 0;
      var i;
      for (i = 0; i < weights.length; i++) total += weights[i];
      if (total <= 0) break;
      var roll = rng() * total;
      var acc = 0;
      for (i = 0; i < items.length; i++) {
        acc += weights[i];
        if (roll < acc) {
          picked.push(items[i]);
          break;
        }
      }
    }
    return picked;
  }

  return { q: q, proc: proc, writing: writing, grade: grade, gradeWrite: gradeWrite, buildSession: buildSession, stages: [] };
});
