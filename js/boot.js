document.addEventListener("DOMContentLoaded", function () {
  var store = SS.createStore(window.localStorage);
  SS.engine.start(document, store);
});
