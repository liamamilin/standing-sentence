(function () {
  var line = document.getElementById("seed-line");
  var tray = document.getElementById("seed-tray");
  var receipt = document.getElementById("seed-receipt");
  if (!line || !tray || !receipt || !window.Standing) return;
  var dom = window.Standing.dom;
  var tiles = [
    { id: "t1", text: "The" },
    { id: "dog", text: "dog" },
    { id: "bit", text: "bit" },
    { id: "t2", text: "the" },
    { id: "man", text: "man" }
  ];
  var placed = [];

  function key(ids) { return ids.join(">"); }

  function judge(ids) {
    var k = key(ids);
    if (!ids.length) {
      return { status: "snag", headline: "Nothing was handed over.", detail: "The line is empty. Put at least the act and who it concerns on the line, then hand it over again." };
    }
    if (k === "t1>dog>bit>t2>man") {
      return { status: "intact", headline: "Intact.", detail: "The listener can repeat this: a dog bit a man. Take the two naming words back and swap them. The receipt will name the other event." };
    }
    if (k === "t1>man>bit>t2>dog") {
      return { status: "intact", headline: "Intact. The other event.", detail: "The listener can repeat this: a man bit a dog. Same pieces as the other order. The places changed the news." };
    }
    if (ids.length < 5) {
      return { status: "snag", headline: "The listener is still waiting.", detail: "A piece is still in the tray. Either the claim has not landed, or you have not said who it happened to. Add what is missing, or return a word and try a different place." };
    }
    return { status: "snag", headline: "Not news yet.", detail: "The listener cannot say what happened. Move the act so someone does it to someone. Then hand the new line over." };
  }

  function render() {
    dom.clear(line);
    line.classList.toggle("is-empty", placed.length === 0);
    placed.forEach(function (id) {
      var tile = null;
      var i;
      for (i = 0; i < tiles.length; i++) if (tiles[i].id === id) tile = tiles[i];
      var btn = dom.el("button", { type: "button", class: "chip", text: tile.text });
      btn.addEventListener("click", function () {
        placed = placed.filter(function (item) { return item !== id; });
        render();
      });
      line.appendChild(btn);
    });
    var used = {};
    placed.forEach(function (id) { used[id] = true; });
    dom.clear(tray);
    tiles.forEach(function (tile) {
      if (used[tile.id]) return;
      var btn = dom.el("button", { type: "button", class: "chip", text: tile.text });
      btn.addEventListener("click", function () {
        placed.push(tile.id);
        render();
      });
      tray.appendChild(btn);
    });
  }

  document.getElementById("seed-send").addEventListener("click", function () {
    dom.receipt(receipt, judge(placed));
  });
  document.getElementById("seed-clear").addEventListener("click", function () {
    placed = [];
    render();
    dom.receipt(receipt, { status: "snag", headline: "Cleared.", detail: "The previous handoff is gone. Build another line and hand that one over." });
  });
  render();
  dom.receipt(receipt, null);
})();
