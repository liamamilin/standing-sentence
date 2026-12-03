(function () {
  var root = document.getElementById("quiz");
  if (!root || !window.Standing) return;
  var S = window.Standing;
  var dom = S.dom;
  var items = S.quizItems;
  var index = 0;
  var picked = {};
  var locked = false;

  function item() { return items[index]; }

  function renderQuestion() {
    var current = item();
    root.querySelector("[data-progress]").textContent = (index + 1) + " of " + items.length;
    root.querySelector("[data-ask]").textContent = current.ask;
    var choices = root.querySelector("[data-choices]");
    dom.clear(choices);
    locked = false;
    current.choices.forEach(function (choice) {
      var btn = dom.el("button", { type: "button", class: "choice", text: choice.text, "aria-checked": "false" });
      btn.addEventListener("click", function () {
        if (locked) return;
        picked[current.id] = choice.id;
        choices.querySelectorAll(".choice").forEach(function (node) { node.setAttribute("aria-checked", "false"); });
        btn.setAttribute("aria-checked", "true");
      });
      choices.appendChild(btn);
    });
    root.querySelector("[data-note]").textContent = "";
    root.querySelector("[data-play]").hidden = false;
    root.querySelector("[data-result]").hidden = true;
  }

  root.querySelector("[data-send]").addEventListener("click", function () {
    var current = item();
    if (!picked[current.id]) {
      root.querySelector("[data-note]").textContent = "Choose what the listener actually received.";
      return;
    }
    locked = true;
    var ok = picked[current.id] === current.answer;
    var choices = root.querySelector("[data-choices]").querySelectorAll(".choice");
    current.choices.forEach(function (choice, i) {
      choices[i].classList.remove("ok", "bad");
      if (choice.id === current.answer) choices[i].classList.add("ok");
      else if (choice.id === picked[current.id]) choices[i].classList.add("bad");
    });
    root.querySelector("[data-note]").textContent = current.notes[picked[current.id]];
    var next = root.querySelector("[data-next]");
    if (index === items.length - 1) {
      next.textContent = "Print the receipt";
      next.hidden = false;
    } else {
      next.textContent = "Next handoff";
      next.hidden = false;
    }
  });

  root.querySelector("[data-next]").addEventListener("click", function () {
    if (index >= items.length - 1) {
      showResult();
      return;
    }
    index += 1;
    root.querySelector("[data-next]").hidden = true;
    renderQuestion();
  });

  function showResult() {
    var result = S.evaluateQuiz(picked);
    root.querySelector("[data-play]").hidden = true;
    var panel = root.querySelector("[data-result]");
    panel.hidden = false;
    dom.clear(panel);
    panel.appendChild(dom.el("h3", { text: "Listener's receipt" }));
    panel.appendChild(dom.el("p", { class: "quiz-score", text: result.score + " / " + result.total }));
    panel.appendChild(dom.el("p", { class: "share-line", text: S.roast(result.score, result.total) }));
    var list = dom.el("ol", { class: "quiz-list" });
    result.rows.forEach(function (row, i) {
      var li = dom.el("li");
      li.appendChild(dom.el("span", { text: (i + 1) + ". " + (row.ok ? "Arrived intact" : "Came back") }));
      li.appendChild(dom.el("span", { text: row.ok ? "INTACT" : "RETURNED" }));
      list.appendChild(li);
    });
    panel.appendChild(list);
    if (result.firstMiss) {
      panel.appendChild(dom.el("p", { text: "First return: " + result.firstMiss.cameBack + "." }));
    }
    panel.appendChild(dom.el("p", { class: "share-line", text: S.shareText(result) }));
    var copy = dom.el("button", { type: "button", text: "Copy the receipt" });
    var status = dom.el("p", { class: "muted", text: "" });
    copy.addEventListener("click", function () {
      var text = S.shareText(result);
      function fallback() {
        var area = dom.el("textarea", { text: text });
        area.setAttribute("readonly", "readonly");
        panel.appendChild(area);
        area.select();
        var copied = false;
        try { copied = document.execCommand("copy"); } catch (err) { copied = false; }
        panel.removeChild(area);
        status.textContent = copied ? "Copied." : text;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          status.textContent = "Copied. Paste it where someone will see the score.";
        }, fallback);
      } else fallback();
    });
    panel.appendChild(copy);
    panel.appendChild(status);
    var again = dom.el("button", { type: "button", class: "ghost", text: "Take the eight again" });
    again.addEventListener("click", function () {
      index = 0;
      picked = {};
      root.querySelector("[data-next]").hidden = true;
      renderQuestion();
    });
    panel.appendChild(again);
  }

  root.querySelector("[data-next]").hidden = true;
  renderQuestion();
})();
