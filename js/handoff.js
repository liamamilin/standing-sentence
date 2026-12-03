(function () {
  function mountHandoff(root) {
  if (!root || !window.Standing) return;
  var S = window.Standing;
  var dom = S.dom;
  var rounds = S.handoffRounds;
  var index = 0;
  var placed = [];
  var seen = {};

  function round() { return rounds[index]; }
  function seenSet() {
    if (!seen[round().id]) seen[round().id] = {};
    return seen[round().id];
  }
  function tileById(id) {
    var tiles = round().tiles;
    for (var i = 0; i < tiles.length; i++) if (tiles[i].id === id) return tiles[i];
    return { id: id, text: id };
  }
  function done() {
    return round().needs.every(function (id) { return seenSet()[id]; });
  }

  function render(model) {
    var r = round();
    root.querySelector("[data-ask]").textContent = r.ask;
    root.querySelector("[data-progress]").textContent = "Round " + (index + 1) + " of " + rounds.length;
    var line = root.querySelector("[data-line]");
    dom.clear(line);
    line.classList.toggle("is-empty", placed.length === 0);
    placed.forEach(function (id, index) {
      var tile = tileById(id);
      var shown = tile.text;
      if (index === 0 && shown) shown = shown.charAt(0).toUpperCase() + shown.slice(1);
      var btn = dom.el("button", { type: "button", class: "chip", text: shown, "aria-label": "Take " + tile.text + " back" });
      btn.addEventListener("click", function () {
        placed = placed.filter(function (item) { return item !== id; });
        render();
      });
      line.appendChild(btn);
    });
    var used = {};
    placed.forEach(function (id) { used[id] = true; });
    var tray = root.querySelector("[data-tray]");
    dom.clear(tray);
    r.tiles.forEach(function (tile) {
      if (used[tile.id]) return;
      var btn = dom.el("button", { type: "button", class: "chip", text: tile.text });
      btn.addEventListener("click", function () {
        placed.push(tile.id);
        render();
      });
      tray.appendChild(btn);
    });
    root.querySelector("[data-cannot]").hidden = !r.cannot;
    var finished = done();
    root.querySelector("[data-next]").hidden = !finished || index === rounds.length - 1;
    root.querySelector("[data-finished]").hidden = !(finished && index === rounds.length - 1);
    if (model) dom.receipt(root.querySelector("[data-receipt]"), model);
  }

  root.querySelector("[data-send]").addEventListener("click", function () {
    var result = S.evaluateHandoff(round(), placed.slice());
    var already = result.ok && !!seenSet()[result.id];
    if (result.ok) seenSet()[result.id] = true;
    var detail = result.detail;
    if (result.ok && already && !done()) {
      detail = round().id === "bite"
        ? "That is the same news. Swap the two naming words and hand it over again."
        : "That package is already on the receipt. Build the other standing order.";
    } else if (result.ok && !done()) {
      detail += " One standing package is in. Build the other one from the same pieces.";
    }
    render({ status: result.status, headline: result.headline, detail: detail });
  });

  root.querySelector("[data-cannot]").addEventListener("click", function () {
    var result = S.refuseHandoff(round());
    if (result.ok && result.id) seenSet()[result.id] = true;
    render({ status: result.status, headline: result.headline, detail: result.detail });
  });

  root.querySelector("[data-clear]").addEventListener("click", function () {
    placed = [];
    render();
  });

  root.querySelector("[data-next]").addEventListener("click", function () {
    if (index >= rounds.length - 1) return;
    index += 1;
    placed = [];
    render({ status: "", headline: "Next package.", detail: "The line is clear. Build again." });
  });

  render(null);
  dom.receipt(root.querySelector("[data-receipt]"), null);
  }
  window.Standing = window.Standing || {};
  window.Standing.mountHandoff = mountHandoff;
  var found = document.getElementById("handoff");
  if (found) mountHandoff(found);
})();
