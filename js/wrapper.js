(function () {
  var root = document.getElementById("wrapper");
  if (!root || !window.Standing) return;
  var S = window.Standing;
  var dom = S.dom;
  var rounds = S.wrapperRounds;
  var index = 0;
  var capital = false;
  var mark = "";

  function round() { return rounds[index]; }

  function render(model) {
    var r = round();
    root.querySelector("[data-ask]").textContent = r.ask;
    root.querySelector("[data-progress]").textContent = "Round " + (index + 1) + " of " + rounds.length;
    var note = root.querySelector("[data-convention]");
    note.hidden = !r.convention;
    var body = root.querySelector("[data-body]");
    dom.clear(body);
    if (r.type === "package") {
      var line = dom.el("p", { class: "package-line", text: S.packageLine(r, capital, mark) || " " });
      body.appendChild(line);
      var toggles = dom.el("div", { class: "toggles" });
      var label = dom.el("label");
      var box = dom.el("input", { type: "checkbox" });
      box.checked = capital;
      box.addEventListener("change", function () {
        capital = box.checked;
        render();
      });
      label.appendChild(box);
      label.appendChild(document.createTextNode(" Capitalize the first word"));
      toggles.appendChild(label);
      body.appendChild(toggles);
      var marks = dom.el("div", { class: "marks" });
      ["", ".", "?", "!"].forEach(function (item) {
        var btn = dom.el("button", {
          type: "button",
          class: item === mark ? "" : "ghost",
          text: item === "" ? "No end mark" : item,
          "aria-pressed": item === mark ? "true" : "false"
        });
        btn.addEventListener("click", function () {
          mark = item;
          render();
        });
        marks.appendChild(btn);
      });
      body.appendChild(marks);
      var send = dom.el("button", { type: "button", text: "Hand it over" });
      send.addEventListener("click", function () {
        var result = S.evaluatePackage(r, capital, mark);
        finishIf(result.ok);
        dom.receipt(root.querySelector("[data-receipt]"), result);
      });
      body.appendChild(send);
    } else {
      var choices = dom.el("div", { class: "choices" });
      r.choices.forEach(function (choice) {
        var btn = dom.el("button", { type: "button", class: "choice", text: choice.text });
        btn.addEventListener("click", function () {
          var result = S.evaluateWrapper(r, choice.id);
          choices.querySelectorAll(".choice").forEach(function (node) { node.classList.remove("ok", "bad"); });
          btn.classList.add(result.ok ? "ok" : "bad");
          finishIf(result.ok);
          dom.receipt(root.querySelector("[data-receipt]"), result);
        });
        choices.appendChild(btn);
      });
      body.appendChild(choices);
    }
    if (model) dom.receipt(root.querySelector("[data-receipt]"), model);
  }

  function finishIf(ok) {
    root.querySelector("[data-next]").hidden = !ok || index === rounds.length - 1;
    root.querySelector("[data-finished]").hidden = !(ok && index === rounds.length - 1);
  }

  root.querySelector("[data-next]").addEventListener("click", function () {
    if (index >= rounds.length - 1) return;
    index += 1;
    capital = false;
    mark = "";
    root.querySelector("[data-next]").hidden = true;
    render({ status: "", headline: "Next package.", detail: "The last edge does not carry over. Mark this one yourself." });
  });

  render(null);
  dom.receipt(root.querySelector("[data-receipt]"), null);
  root.querySelector("[data-next]").hidden = true;
  root.querySelector("[data-finished]").hidden = true;
})();
