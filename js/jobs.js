(function () {
  var root = document.getElementById("jobs");
  if (!root || !window.Standing) return;
  var S = window.Standing;
  var dom = S.dom;
  var rounds = S.jobRounds;
  var index = 0;
  var earned = [];
  var stripped = {};

  function round() { return rounds[index]; }

  function renderCard() {
    var list = root.querySelector("[data-card]");
    dom.clear(list);
    if (!earned.length) {
      list.appendChild(dom.el("li", { class: "muted", text: "No name yet. A name appears when a round’s test is already in your hands." }));
      return;
    }
    earned.forEach(function (item) {
      list.appendChild(dom.el("li", { text: item.term + " (" + item.gloss + ") — " + item.test }));
    });
  }

  function grant(item) {
    if (!item) return;
    for (var i = 0; i < earned.length; i++) if (earned[i].term === item.term) return;
    earned.push(item);
  }

  function finishIf(ok) {
    root.querySelector("[data-next]").hidden = !ok || index === rounds.length - 1;
    root.querySelector("[data-finished]").hidden = !(ok && index === rounds.length - 1);
  }

  function renderChoice() {
    var r = round();
    var box = root.querySelector("[data-body]");
    dom.clear(box);
    var choices = dom.el("div", { class: "choices" });
    r.choices.forEach(function (choice) {
      var btn = dom.el("button", { type: "button", class: "choice", text: choice.text });
      btn.addEventListener("click", function () {
        var result = S.evaluateJob(r, choice.id);
        if (result.ok) grant(result.grant);
        choices.querySelectorAll(".choice").forEach(function (node) {
          node.classList.remove("ok", "bad");
        });
        btn.classList.add(result.ok ? "ok" : "bad");
        renderCard();
        finishIf(result.ok);
        dom.receipt(root.querySelector("[data-receipt]"), result);
      });
      choices.appendChild(btn);
    });
    box.appendChild(choices);
  }

  function renderRemoval() {
    var r = round();
    var box = root.querySelector("[data-body]");
    dom.clear(box);
    var grid = dom.el("div", { class: "pair" });
    r.pairs.forEach(function (pair) {
      var card = dom.el("article");
      card.appendChild(dom.el("h3", { text: pair.full }));
      var btn = dom.el("button", { type: "button", class: "ghost", text: "Take off “" + pair.off + "”" });
      var note = dom.el("p", { class: "muted", text: stripped[pair.id] ? pair.stripped + " — " + pair.detail : "Still attached." });
      btn.addEventListener("click", function () {
        stripped[pair.id] = true;
        renderRemoval();
      });
      card.appendChild(btn);
      card.appendChild(note);
      grid.appendChild(card);
    });
    box.appendChild(grid);
    var both = r.pairs.every(function (pair) { return stripped[pair.id]; });
    if (both) {
      box.appendChild(dom.el("p", { class: "ask", text: r.follow.ask }));
      var choices = dom.el("div", { class: "choices" });
      r.follow.choices.forEach(function (choice) {
        var btn = dom.el("button", { type: "button", class: "choice", text: choice.text });
        btn.addEventListener("click", function () {
          var result = S.evaluateJob(r, choice.id);
          if (result.ok) grant(result.grant);
          renderCard();
          finishIf(result.ok);
          dom.receipt(root.querySelector("[data-receipt]"), result);
        });
        choices.appendChild(btn);
      });
      box.appendChild(choices);
    }
  }

  function render(model) {
    var r = round();
    root.querySelector("[data-ask]").textContent = r.ask;
    root.querySelector("[data-progress]").textContent = "Round " + (index + 1) + " of " + rounds.length;
    root.querySelector("[data-next]").hidden = true;
    if (index !== rounds.length - 1) root.querySelector("[data-finished]").hidden = true;
    if (r.type === "removal") renderRemoval();
    else renderChoice();
    renderCard();
    if (model) dom.receipt(root.querySelector("[data-receipt]"), model);
  }

  root.querySelector("[data-next]").addEventListener("click", function () {
    if (index >= rounds.length - 1) return;
    index += 1;
    stripped = {};
    render({ status: "", headline: "Next slot.", detail: "A new demand. The last name stays on the card." });
  });

  render(null);
  dom.receipt(root.querySelector("[data-receipt]"), null);
})();
