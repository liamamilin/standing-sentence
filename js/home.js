(function () {
  var store = window.Standing && window.Standing.store;
  if (!store) return;
  var cont = document.getElementById("continue");
  var resume = store.resume();
  if (cont && resume) {
    cont.hidden = false;
    cont.appendChild(document.createTextNode(resume.label + " "));
    var link = document.createElement("a");
    link.href = resume.href;
    link.textContent = "Open it";
    cont.appendChild(link);
  }
  var quizNote = document.getElementById("quiz-memory");
  if (quizNote) {
    var quiz = store.read().quiz;
    if (quiz && quiz.last !== null && quiz.last !== undefined) {
      quizNote.hidden = false;
      quizNote.textContent = "Saved in this browser. Last receipt: " + quiz.last + "/" + quiz.total + ". Best: " + quiz.best + "/" + quiz.total + ".";
    }
  }
})();
