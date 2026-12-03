(function () {
  var S = window.Standing;
  if (!S || !S.stages || !S.store || !S.dom) return;
  var dom = S.dom;
  var store = S.store;
  var app = document.getElementById("app");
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

  function seedOf(str) {
    var n = 2166136261;
    var i;
    for (i = 0; i < str.length; i++) n = Math.imul(n ^ str.charCodeAt(i), 16777619);
    return n >>> 0;
  }

  function find(id) {
    var i;
    for (i = 0; i < S.stages.length; i++) if (S.stages[i].id === id) return S.stages[i];
    return null;
  }

  function indexOf(stage) {
    return S.stages.indexOf(stage);
  }

  function isChoice(round) { return round && round.type !== "process" && round.type !== "write"; }

  function roundDone(stage, round) {
    if (round.type === "write") return store.getWrite(stage.id, round.id).trim().length >= (round.min || 80);
    return store.hasRound(stage.id, round.id);
  }

  function gateOpen(stage) {
    var i;
    var writes = 0;
    var saved = 0;
    for (i = 0; i < stage.rounds.length; i++) {
      var round = stage.rounds[i];
      if (round.type === "write") {
        writes += 1;
        if (roundDone(stage, round)) saved += 1;
      } else if (!roundDone(stage, round)) return false;
    }
    if (writes > 0 && saved < 1) return false;
    return true;
  }

  function transferOpen(stage) {
    var i;
    for (i = 0; i < stage.transfer.length; i++) {
      if (!roundDone(stage, stage.transfer[i])) return false;
    }
    return gateOpen(stage);
  }

  function sync(stage) {
    if (transferOpen(stage)) store.markDone(stage.id);
    var next = nextTarget(stage);
    if (!gateOpen(stage)) {
      store.setResume("stage.html#" + stage.id, "You were in the middle of a bench. Continue.");
    } else if (!store.isDone(stage.id)) {
      store.setResume("stage.html#" + stage.id, "The names are open. Finish the unfamiliar cases.");
    } else if (next) {
      store.setResume(next.href, "The last bench opened a new limit. Continue.");
    }
  }

  function nextTarget(stage) {
    if (stage.next) return { href: "stage.html#" + stage.next, label: "Next bench" };
    if (stage.nextHref) return { href: stage.nextHref, label: stage.nextLabel || "Continue" };
    return null;
  }

  function mountRound(parent, stage, round, onOk) {
    var block = dom.el("article", { class: "round" });
    block.appendChild(dom.el("p", { class: "ask", text: round.ask }));
    var receipt = dom.el("div", { class: "receipt", "aria-live": "polite" });
    if (round.type === "process") {
      var left = round.steps.slice();
      var step = 0;
      var pile = dom.el("div", { class: "choices" });
      var doneList = dom.el("ol", { class: "step-done" });
      function paint() {
        dom.clear(pile);
        left.forEach(function (item) {
          var btn = dom.el("button", { type: "button", class: "choice", text: item.text });
          btn.addEventListener("click", function () {
            if (item.id === round.steps[step].id) {
              step += 1;
              left = left.filter(function (x) { return x !== item; });
              doneList.appendChild(dom.el("li", { text: item.text }));
              if (step === round.steps.length) {
                store.noteRound(stage.id, round.id);
                dom.receipt(receipt, { status: "intact", headline: "The order holds.", detail: round.done });
                onOk();
              } else {
                dom.receipt(receipt, { status: "intact", headline: "That step can happen now.", detail: "“" + item.text + "” is possible with what you have. Later steps use it." });
              }
              paint();
            } else {
              dom.receipt(receipt, {
                status: "snag",
                headline: "Not the next piece of work.",
                detail: "“" + item.text + "” needs something you have not made. Next you can do “" + round.steps[step].text + ".”"
              });
            }
          });
          pile.appendChild(btn);
        });
      }
      block.appendChild(doneList);
      block.appendChild(pile);
      paint();
    } else if (round.type === "write") {
      var area = dom.el("textarea", { class: "write-box" });
      area.value = store.getWrite(stage.id, round.id);
      var save = dom.el("button", { type: "button", text: "Save this sitting" });
      save.addEventListener("click", function () {
        store.saveWrite(stage.id, round.id, area.value);
        var result = S.gradeWrite(round, area.value);
        if (result.ok) store.noteRound(stage.id, round.id);
        else store.forgetRound(stage.id, round.id);
        dom.receipt(receipt, result);
        onOk();
      });
      block.appendChild(area);
      block.appendChild(save);
    } else {
      var live = dom.el("div", { class: "choices" });
      shuffle(round.choices, seedOf(stage.id + round.id)).forEach(function (choice) {
        var btn = dom.el("button", { type: "button", class: "choice", text: choice.text });
        btn.addEventListener("click", function () {
          var result = S.grade(round, choice.id);
          live.querySelectorAll(".choice").forEach(function (node) { node.classList.remove("ok", "bad"); });
          btn.classList.add(result.ok ? "ok" : "bad");
          dom.receipt(receipt, result);
          if (result.ok) {
            store.noteRound(stage.id, round.id);
            onOk();
          }
        });
        live.appendChild(btn);
      });
      block.appendChild(live);
    }
    block.appendChild(receipt);
    dom.receipt(receipt, null);
    parent.appendChild(block);
  }

  function render() {
    var id = (location.hash || "#stand").replace("#", "");
    var stage = find(id) || S.stages[0];
    if (!stage) {
      app.textContent = "The path did not load.";
      return;
    }
    if ((location.hash || "#stand").replace("#", "") !== stage.id) {
      history.replaceState(null, "", "#"+ stage.id);
    }
    dom.clear(app);
    var n = indexOf(stage) + 1;
    app.appendChild(dom.el("p", { class: "kicker", text: "Bench " + n }));
    app.appendChild(dom.el("p", { class: "forced" }));
    var forced = app.querySelector(".forced");
    forced.appendChild(dom.el("span", { class: "kicker", text: "Forced by" }));
    forced.appendChild(document.createTextNode(stage.forced));
    app.appendChild(dom.el("h1", { text: stage.title }));
    stage.already.forEach(function (paragraph) {
      app.appendChild(dom.el("p", { text: paragraph }));
    });

    if (stage.toy === "handoff") app.appendChild(handoffShell());
    if (stage.toy === "slots") app.appendChild(slotsShell());

    var bench = dom.el("section", { class: "toy", id: "bench" });
    bench.appendChild(dom.el("h2", { text: "Cases" }));
    var saved = dom.el("p", { class: "toy-help" });
    bench.appendChild(saved);
    var caseRoot = dom.el("div");
    bench.appendChild(caseRoot);
    app.appendChild(bench);

    var after = dom.el("div", { "data-after": stage.id });
    after.hidden = !gateOpen(stage);
    after.appendChild(dom.el("h2", { text: "The test you were using" }));
    stage.test.forEach(function (paragraph) { after.appendChild(dom.el("p", { text: paragraph })); });
    after.appendChild(dom.el("h2", { text: "The name, after the test" }));
    var names = dom.el("ul", { class: "names" });
    stage.names.forEach(function (line) { names.appendChild(dom.el("li", { text: line })); });
    after.appendChild(names);
    after.appendChild(dom.el("h2", { text: "An unfamiliar case" }));
    var transferRoot = dom.el("div");
    after.appendChild(transferRoot);
    var limit = dom.el("aside", { class: "limit" });
    limit.appendChild(dom.el("p", { class: "kicker", text: "What this stage still cannot do" }));
    limit.appendChild(dom.el("p", { text: stage.limit }));
    var next = nextTarget(stage);
    if (next && transferOpen(stage)) {
      var link = dom.el("a", { href: next.href, text: next.label });
      var p = dom.el("p", { class: "next" });
      p.appendChild(link);
      limit.appendChild(p);
    } else if (next) {
      limit.appendChild(dom.el("p", { class: "toy-help", text: "Clear the cases above and the next bench opens." }));
    }
    after.appendChild(limit);
    app.appendChild(after);

    function paint() {
      sync(stage);
      var cleared = stage.rounds.filter(function (round) { return roundDone(stage, round); }).length;
      saved.textContent = cleared + " of " + stage.rounds.length + " cases saved in this browser.";
      after.hidden = !gateOpen(stage);
      var existing = limit.querySelector(".next");
      if (transferOpen(stage) && next && !existing) {
        var p = dom.el("p", { class: "next" });
        p.appendChild(dom.el("a", { href: next.href, text: next.label }));
        limit.appendChild(p);
        var hint = limit.querySelector(".toy-help");
        if (hint) hint.remove();
      }
    }

    function showRounds(root, rounds) {
      dom.clear(root);
      rounds.forEach(function (round) {
        mountRound(root, stage, round, paint);
      });
    }
    showRounds(caseRoot, stage.rounds);
    showRounds(transferRoot, stage.transfer);
    paint();

    if (stage.toy === "handoff" && S.mountHandoff) S.mountHandoff(document.getElementById("handoff"));
    if (stage.toy === "slots" && S.mountSlots) S.mountSlots(document.getElementById("slots"));
    document.title = "Standing Sentence · bench " + n;
  }

  function handoffShell() {
    var section = dom.el("section", { class: "toy", id: "handoff" });
    section.appendChild(dom.el("div", { class: "toy-head" }));
    section.querySelector(".toy-head").appendChild(dom.el("h2", { text: "Toy · The Handoff" }));
    section.querySelector(".toy-head").appendChild(dom.el("p", { class: "toy-progress", "data-progress": "1" }));
    section.appendChild(dom.el("p", { class: "ask", "data-ask": "1" }));
    section.appendChild(dom.el("div", { class: "line is-empty", "data-line": "1" }));
    section.appendChild(dom.el("div", { class: "tray", "data-tray": "1" }));
    section.appendChild(dom.el("p", { class: "toy-help", text: "Click a word to set it on the line. Click it on the line to take it back." }));
    var actions = dom.el("div", { class: "toy-actions" });
    actions.appendChild(dom.el("button", { type: "button", "data-send": "1", text: "Hand it over" }));
    actions.appendChild(dom.el("button", { type: "button", class: "ghost", "data-cannot": "1", text: "These words cannot stand" }));
    actions.appendChild(dom.el("button", { type: "button", class: "ghost", "data-clear": "1", text: "Return all" }));
    actions.appendChild(dom.el("button", { type: "button", class: "ghost", "data-next": "1", text: "Next round" }));
    section.appendChild(actions);
    section.appendChild(dom.el("p", { "data-finished": "1", text: "When both bite-events have stood, the crack is visible. The cases under the toy keep going." }));
    section.appendChild(dom.el("div", { class: "receipt", "data-receipt": "1", "aria-live": "polite" }));
    section.querySelector("[data-cannot]").hidden = true;
    section.querySelector("[data-next]").hidden = true;
    section.querySelector("[data-finished]").hidden = true;
    return section;
  }

  function slotsShell() {
    var section = dom.el("section", { class: "toy", id: "slots" });
    var head = dom.el("div", { class: "toy-head" });
    head.appendChild(dom.el("h2", { text: "Toy · The Places" }));
    head.appendChild(dom.el("p", { class: "toy-progress", "data-progress": "1" }));
    section.appendChild(head);
    section.appendChild(dom.el("p", { class: "ask", "data-ask": "1" }));
    section.appendChild(dom.el("div", { "data-frame": "1" }));
    section.appendChild(dom.el("div", { class: "chips", "data-chips": "1" }));
    section.appendChild(dom.el("div", { class: "choices", "data-preds": "1" }));
    section.appendChild(dom.el("p", { class: "toy-help", text: "Fill the places, predict the receipt, then swap." }));
    var actions = dom.el("div", { class: "toy-actions" });
    actions.appendChild(dom.el("button", { type: "button", "data-send": "1", text: "Hand it over" }));
    actions.appendChild(dom.el("button", { type: "button", class: "ghost", "data-next": "1", text: "Next round" }));
    section.appendChild(actions);
    section.appendChild(dom.el("p", { "data-finished": "1", text: "Three debts. The cases below use the same test on new lines." }));
    section.appendChild(dom.el("div", { "data-diagram": "1" }));
    section.appendChild(dom.el("div", { class: "receipt", "data-receipt": "1", "aria-live": "polite" }));
    section.querySelector("[data-next]").hidden = true;
    section.querySelector("[data-finished]").hidden = true;
    return section;
  }

  window.addEventListener("hashchange", render);
  render();
})();
