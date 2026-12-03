(function () {
  function mountSlots(root) {
  if (!root || !window.Standing) return;
  var S = window.Standing;
  var dom = S.dom;
  var rounds = S.slotRounds;
  var index = 0;
  var placement = {};
  var prediction = "";
  var seen = {};

  function round() { return rounds[index]; }
  function seenSet() {
    if (!seen[round().id]) seen[round().id] = {};
    return seen[round().id];
  }
  function chipText(id) {
    var chips = round().chips;
    for (var i = 0; i < chips.length; i++) if (chips[i].id === id) return chips[i].text;
    return "";
  }
  function filled() {
    return round().slots.every(function (slot) { return placement[slot.id]; });
  }
  function done() {
    var r = round();
    if (r.kind === "debt") return r.pays.every(function (id) { return seenSet()[id]; });
    return r.predictions.every(function (item) { return seenSet()[item.id]; });
  }

  function addChip(parent, id, onClick, label) {
    var btn = dom.el("button", { type: "button", class: "chip", text: chipText(id) });
    if (label) btn.setAttribute("aria-label", label);
    btn.addEventListener("click", onClick);
    parent.appendChild(btn);
  }

  function render(model) {
    var r = round();
    root.querySelector("[data-ask]").textContent = r.ask;
    root.querySelector("[data-progress]").textContent = "Round " + (index + 1) + " of " + rounds.length;
    var frame = root.querySelector("[data-frame]");
    dom.clear(frame);
    if (r.lead) frame.appendChild(dom.el("p", { class: "frame-lead", text: r.lead }));
    var grid = dom.el("div", { class: "slots" + (r.slots.length === 1 ? " one" : "") });
    r.slots.forEach(function (slot, slotIndex) {
      if (r.id === "bite" && slotIndex === 1) {
        grid.appendChild(dom.el("span", { class: "verb-pill", text: "bit" }));
      }
      if (r.id === "gift" && slotIndex === 1) {
        grid.appendChild(dom.el("span", { class: "verb-pill", text: "to" }));
      }
      var box = dom.el("div", { class: "slot" });
      box.appendChild(dom.el("span", { class: "slot-label", text: slot.label }));
      if (placement[slot.id]) {
        addChip(box, placement[slot.id], function () {
          delete placement[slot.id];
          prediction = "";
          render();
        }, "Remove " + chipText(placement[slot.id]));
      }
      grid.appendChild(box);
    });
    frame.appendChild(grid);

    var chips = root.querySelector("[data-chips]");
    dom.clear(chips);
    var used = {};
    r.slots.forEach(function (slot) { if (placement[slot.id]) used[placement[slot.id]] = true; });
    r.chips.forEach(function (chip) {
      if (used[chip.id]) return;
      var btn = dom.el("button", { type: "button", class: "chip", text: chip.text });
      btn.addEventListener("click", function () {
        var empty = null;
        for (var i = 0; i < r.slots.length; i++) {
          if (!placement[r.slots[i].id]) { empty = r.slots[i].id; break; }
        }
        if (!empty) return;
        placement[empty] = chip.id;
        prediction = "";
        render();
      });
      chips.appendChild(btn);
    });

    var preds = root.querySelector("[data-preds]");
    dom.clear(preds);
    preds.hidden = r.kind !== "predict";
    if (r.kind === "predict") {
      r.predictions.forEach(function (item) {
        var btn = dom.el("button", {
          type: "button",
          class: "choice",
          text: item.text,
          "aria-checked": prediction === item.id ? "true" : "false"
        });
        btn.addEventListener("click", function () {
          prediction = item.id;
          render();
        });
        preds.appendChild(btn);
      });
    }

    var finished = done();
    root.querySelector("[data-next]").hidden = !finished || index === rounds.length - 1;
    root.querySelector("[data-finished]").hidden = !(finished && index === rounds.length - 1);
    if (model) dom.receipt(root.querySelector("[data-receipt]"), model);
  }

  root.querySelector("[data-send]").addEventListener("click", function () {
    var r = round();
    var result = S.evaluateSlots(r, placement, prediction);
    var already = result.ok && result.id && !!seenSet()[result.id];
    if (result.ok && result.id) seenSet()[result.id] = true;
    var detail = result.detail;
    if (result.ok && already && !done()) {
      detail = r.same || "That one is already on the receipt. Build the other.";
    } else if (result.ok && !done() && r.kind === "predict") {
      detail += " Now swap the two places and predict the new receipt.";
    } else if (result.ok && !done() && r.kind === "debt") {
      detail += " One payment worked. Try the other chip that can pay this debt.";
    }
    var model = { status: result.status, headline: result.headline, detail: detail, line: result.line || "" };
    render(model);
    drawDiagram(result.ok ? placement : null);
  });

  function drawDiagram(current) {
    var node = root.querySelector("[data-diagram]");
    var r = round();
    dom.clear(node);
    if (!current || !filled()) { node.hidden = true; return; }
    node.hidden = false;
    var fig = dom.el("figure", { class: "diagram" });
    var row = dom.el("div", { class: "diag" });
    if (r.id === "bite") {
      row.appendChild(dom.el("span", { class: "dw", text: chipText(current.doer) }));
      row.appendChild(dom.el("span", { class: "dw", text: "bit" }));
      row.appendChild(dom.el("span", { class: "hang", text: chipText(current.target) }));
      fig.appendChild(row);
      fig.appendChild(dom.el("figcaption", { text: "A diagram (图解) is a drawing of places you just filled. Who acts is on the line. The target hangs off it. The slant is ink, not a new idea." }));
    } else if (r.id === "gift") {
      row.appendChild(dom.el("span", { class: "dw", text: "She gave" }));
      row.appendChild(dom.el("span", { class: "hang", text: chipText(current.thing) }));
      row.appendChild(dom.el("span", { class: "dw", text: "to " + chipText(current.receiver) }));
      fig.appendChild(row);
      fig.appendChild(dom.el("figcaption", { text: "What changed hands is a different place from who received it. Swap the places and the drawing swaps the news." }));
    } else {
      row.appendChild(dom.el("span", { class: "dw", text: "The soup" }));
      row.appendChild(dom.el("span", { class: "dw", text: "is" }));
      row.appendChild(dom.el("span", { class: "hang", text: chipText(current.pay) }));
      fig.appendChild(row);
      fig.appendChild(dom.el("figcaption", { text: "“Is” stays open until a name or a description pays it. The payment hangs on the claim; it is not a target." }));
    }
    node.appendChild(fig);
  }

  root.querySelector("[data-next]").addEventListener("click", function () {
    if (index >= rounds.length - 1) return;
    index += 1;
    placement = {};
    prediction = "";
    drawDiagram(null);
    render({ status: "", headline: "Next debt.", detail: "The places are empty." });
  });

  render(null);
  dom.receipt(root.querySelector("[data-receipt]"), null);
  }
  window.Standing = window.Standing || {};
  window.Standing.mountSlots = mountSlots;
  var foundSlots = document.getElementById("slots");
  if (foundSlots) mountSlots(foundSlots);
})();
