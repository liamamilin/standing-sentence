(function () {
  var pile = document.getElementById("seed-pile");
  var receipt = document.getElementById("seed-receipt");
  if (!pile || !receipt || !window.Standing) return;
  var dom = window.Standing.dom;
  ["the", "dog", "bit", "man", "the"].forEach(function (word) {
    pile.appendChild(dom.el("span", { class: "chip", text: word }));
  });
  function show(model) { dom.receipt(receipt, model); }
  show(null);
  document.getElementById("seed-bag").addEventListener("click", function () {
    show({
      status: "snag",
      headline: "Spare parts.",
      detail: "Received: the, dog, bit, man, the. I cannot tell you what happened, so I cannot pass it on."
    });
  });
  document.getElementById("seed-line").addEventListener("click", function () {
    show({
      status: "intact",
      headline: "Intact.",
      detail: "I can repeat this: a dog bit a man. One claim arrived whole."
    });
  });
})();
