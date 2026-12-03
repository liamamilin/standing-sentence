(function () {
  var S = window.Standing || {};

  function el(tag, attrs) {
    var node = document.createElement(tag);
    var i;
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === "class") node.className = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      });
    }
    for (i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child == null || child === false) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function receipt(node, model) {
    clear(node);
    node.appendChild(el("h3", { text: "Listener's receipt" }));
    if (!model || !model.headline) {
      node.appendChild(el("p", { class: "muted", text: "Nothing handed over yet." }));
      return;
    }
    if (model.status === "intact" || model.status === "snag") {
      var row = el("p");
      row.appendChild(el("span", {
        class: "stamp " + model.status,
        text: model.status === "intact" ? "Intact" : "Snagged"
      }));
      node.appendChild(row);
    }
    node.appendChild(el("p", { text: model.headline }));
    if (model.detail) node.appendChild(el("p", { text: model.detail }));
    if (model.line) node.appendChild(el("p", { text: "Line: " + model.line }));
  }

  S.dom = { el: el, clear: clear, receipt: receipt };
  window.Standing = S;

  document.querySelectorAll("[data-reveal]").forEach(function (button) {
    var showLabel = button.textContent;
    button.addEventListener("click", function () {
      var panel = document.getElementById(button.getAttribute("data-reveal"));
      if (!panel) return;
      panel.hidden = !panel.hidden;
      button.textContent = panel.hidden ? showLabel : "Hide the receipt";
    });
  });
})();
