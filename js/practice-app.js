(function () {
  var S = window.Standing;
  if (!S || !S.stages || !S.store || !S.dom) return;
  var dom = S.dom;
  var store = S.store;
  var app = document.getElementById("practice-app");
  if (!app) return;

  function shuffle(list, seed) {
    var arr = list.slice();
    var s = seed >>> 0;
    var i;
    for (i = arr.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      var j = s % (i + 1);
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function pool() {
    var items = [];
    S.stages.forEach(function (stage) {
      var open = stage.id === "stand" || store.isDone(stage.id);
      if (!open) return;
      function push(round) {
        if (!round || round.type === "write" || round.type === "process") return;
        items.push({ key: stage.id + "/" + round.id, stage: stage.id, round: round });
      }
      (stage.rounds || []).forEach(push);
      (stage.transfer || []).forEach(push);
      (stage.spiral || []).forEach(push);
    });
    return items;
  }

  function earned() {
    return S.stages.filter(function (stage) { return store.isDone(stage.id); });
  }

  var sitting = [];
  var index = 0;
  var answers = [];

  function renderHome() {
    dom.clear(app);
    var items = pool();
    var done = earned();
    app.appendChild(dom.el("p", { class: "kicker", text: "Spiral review" }));
    app.appendChild(dom.el("h1", { text: "The bench" }));
    app.appendChild(dom.el("p", { class: "lede", text: "New lines, old tests. A sitting is eight handoffs, or fewer if you have only opened the first bench. Cases you missed come back more often." }));
    app.appendChild(dom.el("p", { text: done.length + " benches are in your hands. " + (S.stages.length - done.length) + " are still closed. Closed benches do not list their titles here." }));
    if (done.length) {
      var list = dom.el("ul");
      done.forEach(function (stage) {
        list.appendChild(dom.el("li", { text: stage.title }));
      });
      app.appendChild(list);
    }
    var data = store.read();
    if (data.practice && data.practice.lastScore) {
      app.appendChild(dom.el("p", { text: "Last sitting: " + data.practice.lastScore.correct + "/" + data.practice.lastScore.total + ". Sittings saved: " + data.practice.sittings + "." }));
    }
    var start = dom.el("button", { type: "button", text: "Start a sitting" });
    start.addEventListener("click", function () {
      var memory = store.read().practice.memory || {};
      sitting = S.buildSession(items, memory, Math.min(8, items.length), Math.random);
      index = 0;
      answers = [];
      renderCase();
    });
    app.appendChild(start);
    var reset = dom.el("button", { type: "button", class: "ghost", text: "Clear this browser’s record" });
    reset.addEventListener("click", function () {
      store.reset();
      renderHome();
    });
    app.appendChild(reset);
  }

  function renderCase() {
    dom.clear(app);
    var item = sitting[index];
    app.appendChild(dom.el("p", { class: "kicker", text: "Sitting · " + (index + 1) + " of " + sitting.length }));
    app.appendChild(dom.el("p", { class: "ask", text: item.round.ask }));
    var choices = dom.el("div", { class: "choices" });
    var receipt = dom.el("div", { class: "receipt", "aria-live": "polite" });
    var committed = null;
    shuffle(item.round.choices, Math.floor(Math.random() * 100000)).forEach(function (choice) {
      var btn = dom.el("button", { type: "button", class: "choice", text: choice.text });
      btn.addEventListener("click", function () {
        var result = S.grade(item.round, choice.id);
        committed = result.ok;
        choices.querySelectorAll(".choice").forEach(function (node) { node.classList.remove("ok", "bad"); });
        btn.classList.add(result.ok ? "ok" : "bad");
        dom.receipt(receipt, result);
      });
      choices.appendChild(btn);
    });
    var next = dom.el("button", { type: "button", text: index === sitting.length - 1 ? "Close the sitting" : "Next case" });
    next.addEventListener("click", function () {
      if (committed === null) {
        dom.receipt(receipt, { status: "snag", headline: "Nothing was handed over.", detail: "Choose a line. The receipt will say what that line did. You can choose a different one before you move on." });
        return;
      }
      store.rememberPractice(item.key, committed);
      answers.push(committed);
      if (index === sitting.length - 1) renderEnd();
      else { index += 1; renderCase(); }
    });
    app.appendChild(choices);
    app.appendChild(receipt);
    app.appendChild(next);
    dom.receipt(receipt, null);
  }

  function renderEnd() {
    var correct = answers.filter(Boolean).length;
    store.finishSitting(correct, answers.length);
    dom.clear(app);
    app.appendChild(dom.el("p", { class: "kicker", text: "Sitting closed" }));
    app.appendChild(dom.el("p", { class: "quiz-score", text: correct + " / " + answers.length }));
    app.appendChild(dom.el("p", { text: correct === answers.length ? "Every case in this sitting arrived." : "The ones that came back will be heavier in the next sitting." }));
    var again = dom.el("button", { type: "button", text: "Another sitting" });
    again.addEventListener("click", renderHome);
    app.appendChild(again);
  }

  renderHome();
})();
