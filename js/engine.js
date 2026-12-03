(function (root, factory) {
  var api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.engine = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function start(doc, store) {
    var course = root.SS.course;
    var score = root.SS.score;
    var main = doc.getElementById("main");
    var view = doc.body.getAttribute("data-view") || "course";
    var stageAttr = doc.body.getAttribute("data-stage");
    var session = null;

    function lessonById(id) { return course.lessonById(id); }

    function firstIncomplete() {
      for (var i = 0; i < course.lessons.length; i++) {
        if (!store.isDone(course.lessons[i].id)) return course.lessons[i];
      }
      return null;
    }

    function phasesFor(lesson) {
      var phases = [];
      (lesson.before || []).forEach(function (play, i) {
        phases.push({ kind: "play", play: play, key: "before-" + i });
      });
      phases.push({ kind: "rule", key: "rule" });
      if (lesson.transfer) phases.push({ kind: "play", play: lesson.transfer, key: "transfer", transfer: true });
      (lesson.reviews || []).forEach(function (id) {
        var source = lessonById(id);
        if (source && source.reviewBank) {
          phases.push({ kind: "review", play: source.reviewBank, source: source, key: "review-" + id });
        }
      });
      return phases;
    }

    function blankPlay() {
      return {
        choice: null,
        selected: [],
        assignments: {},
        filled: {},
        caps: {},
        gaps: {},
        text: "",
        values: {},
        notes: {},
        positions: {},
        assign: {},
        orderIds: null,
        task: 0,
        solved: false,
        mechanical: false,
        feedback: "",
        bad: false,
        rubric: {}
      };
    }

    function shuffleOptions(play) {
      if (!play || !play.options) return;
      var seed = 0;
      var id = play.id || "play";
      for (var i = 0; i < id.length; i++) seed = (seed + id.charCodeAt(i) * (i + 3)) >>> 0;
      seed = (seed + (store.stats().attempts || 0) * 17) >>> 0;
      session.orderIds = score.shuffle(play.options.map(function (o) { return o.id; }), score.mulberry32(seed || 1));
    }

    function currentPhase() {
      return session.phases[session.phaseIndex];
    }

    function persistPlace() {
      if (!session || session.mode !== "lesson") return;
      store.setPlace({ lessonId: session.lesson.id, phaseIndex: session.phaseIndex, task: session.play.task });
    }

    function render() {
      var focus = doc.activeElement && doc.activeElement.getAttribute("data-focus");
      main.innerHTML = draw() + nav();
      var live = main.querySelector("[data-live]");
      if (live) live.focus();
      else if (focus) {
        var again = main.querySelector('[data-focus="' + focus + '"]');
        if (again) again.focus();
      }
    }

    function nav() {
      return '<nav class="nav" aria-label="Course tools">' +
        '<a href="index.html">The problem in front of you</a>' +
        '<a href="practice.html">Practice what slipped</a>' +
        '<a href="quiz.html">Diagnostic</a>' +
        '<a href="index.html#/record">Learning record</a>' +
        '<a href="index.html#/done">What you have already settled</a>' +
        "</nav>" +
        '<p class="fine">Original examples for study. Not a copy of a published textbook. English first. A Chinese gloss appears only after a hard term has been earned. Tab and Enter reach every control. The record stays in this browser.</p>';
    }

    function draw() {
      if (!session) return "";
      if (session.mode === "lesson") return drawLesson();
      if (session.mode === "gate") return drawGate();
      if (session.mode === "practice") return drawPractice();
      if (session.mode === "diagnostic") return drawDiagnostic();
      if (session.mode === "record") return drawRecord();
      if (session.mode === "done") return drawDone();
      if (session.mode === "finished") return drawFinished();
      return "";
    }

    function drawLesson() {
      var lesson = session.lesson;
      var phase = currentPhase();
      var html = '<article class="work">';
      html += "<h1>" + esc(lesson.question) + "</h1>";
      if (session.phaseIndex === 0 && lesson.need) {
        html += '<div class="need"><p>' + esc(lesson.need.already) + "</p><p>" + esc(lesson.need.stuck) + "</p><p>" + esc(lesson.need.forces) + "</p></div>";
      }
      if (session.phaseIndex === 0) {
        html += "<p>" + esc(lesson.phenomenon) + "</p>";
        if (lesson.lines) {
          html += '<div class="lines">' + lesson.lines.map(function (line) { return "<p>" + esc(line) + "</p>"; }).join("") + "</div>";
        }
        if (lesson.passage) html += '<blockquote class="passage">' + esc(lesson.passage) + "</blockquote>";
        html += '<div class="contrasts">' + lesson.contrasts.map(function (item) {
          return '<figure><blockquote>' + esc(item.text) + "</blockquote><figcaption>" + esc(item.note) + "</figcaption></figure>";
        }).join("") + "</div>";
      }
      if (phase.kind === "rule") html += drawRule(lesson);
      else {
        if (phase.transfer) html += '<p class="lead">Same distinction, different room.</p>';
        if (phase.kind === "review") {
          html += '<p class="lead">The new work still depends on an earlier distinction: ' + esc(phase.source.question) + "</p>";
        }
        html += drawPlay(phase.play);
      }
      html += feedbackBox();
      html += nextRow(phase.kind === "rule" || session.play.solved);
      html += "</article>";
      return html;
    }

    function drawRule(lesson) {
      var html = '<section class="rule"><h2>What the examples force</h2>';
      html += "<p>" + esc(lesson.counter) + "</p>";
      html += "<p><strong>" + esc(lesson.rule) + "</strong></p>";
      if (lesson.terms && lesson.terms.length) {
        html += "<ul class=\"terms\">" + lesson.terms.map(function (term) {
          var gloss = term.zh ? " <span lang=\"zh\">" + esc(term.zh) + "</span>" : "";
          return "<li>" + esc(term.en) + gloss + "</li>";
        }).join("") + "</ul>";
      }
      html += "</section>";
      return html;
    }

    function drawPlay(play) {
      var html = '<section class="play"><h2>' + esc(play.prompt || "Do this") + "</h2>";
      if (play.sentence) html += '<p class="lines"><span>' + esc(play.sentence) + "</span></p>";
      if (play.start) html += '<p class="start">Start from: <span>' + esc(play.start) + "</span></p>";
      if (play.type === "choose") html += drawChoose(play);
      else if (play.type === "classify") html += drawClassify(play);
      else if (play.type === "mark") html += drawMark(play);
      else if (play.type === "diagram") html += drawDiagram(play);
      else if (play.type === "punctuate") html += drawPunctuate(play);
      else if (play.type === "drill") html += drawDrill(play);
      else if (play.type === "compose" || play.type === "edit" || play.type === "write" || play.type === "alliteration") html += drawText(play);
      else if (play.type === "letter") html += drawLetter(play);
      else if (play.type === "card") html += drawCard(play);
      else if (play.type === "notes") html += drawNotes(play);
      else if (play.type === "outline") html += drawOutline(play);
      if (needsCheck(play)) html += '<button type="button" class="primary" data-act="check">Check this</button>';
      if ((play.type === "write" || play.type === "letter") && session.play.mechanical) html += drawRubric(play);
      html += "</section>";
      return html;
    }

    function needsCheck(play) {
      return play.type !== "choose";
    }

    function drawChoose(play) {
      var ids = session.orderIds || play.options.map(function (o) { return o.id; });
      return '<div class="choices">' + ids.map(function (id) {
        var option = null;
        play.options.forEach(function (item) { if (item.id === id) option = item; });
        var pressed = session.play.choice === id ? "true" : "false";
        return '<button type="button" class="choice" data-act="choice" data-choice="' + esc(id) + '" data-focus="choice-' + esc(id) + '" aria-pressed="' + pressed + '">' + esc(option.text) + "</button>";
      }).join("") + "</div>";
    }

    function drawClassify(play) {
      return play.cards.map(function (card) {
        var options = '<option value="">Place it</option>' + play.bins.map(function (bin) {
          var selected = session.play.assignments[card.id] === bin.id ? " selected" : "";
          return '<option value="' + esc(bin.id) + '"' + selected + ">" + esc(bin.label) + "</option>";
        }).join("");
        return '<label class="row"><span>' + esc(card.text) + '</span><select data-assign="' + esc(card.id) + '">' + options + "</select></label>";
      }).join("");
    }

    function drawMark(play) {
      var task = play.tasks[session.play.task] || play.tasks[0];
      var tokens = play.tokens.map(function (token, i) {
        var on = session.play.selected.indexOf(i) !== -1;
        return '<button type="button" class="token" data-act="token" data-index="' + i + '" data-focus="token-' + i + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(token) + "</button>";
      }).join(" ");
      return "<p>" + esc(task.prompt) + '</p><div class="tokens">' + tokens + "</div>";
    }

    function drawDiagram(play) {
      var bank = play.bank.map(function (word) {
        return '<option value="' + esc(word) + '">' + esc(word) + "</option>";
      }).join("");
      return '<p class="fine">The slot records a relation you can already explain. It is not a new name for that relation.</p>' +
        play.slots.map(function (slot) {
          var current = session.play.filled[slot.id] || "";
          var options = '<option value="">Choose</option>' + play.bank.map(function (word) {
            return '<option value="' + esc(word) + '"' + (current === word ? " selected" : "") + ">" + esc(word) + "</option>";
          }).join("");
          return '<label class="row"><span>' + esc(slot.label) + '</span><select data-slot="' + esc(slot.id) + '">' + options + "</select></label>";
        }).join("") + '<p class="fine">Words in the bank: ' + esc(play.bank.join(", ")) + ".</p>";
    }

    function marks() {
      return ["", ",", ".", "?", "!", ":", ";", "\"", "'"];
    }

    function drawPunctuate(play) {
      var html = '<div class="tokens">';
      play.tokens.forEach(function (token, i) {
        var cap = !!session.play.caps[i];
        var shown = cap ? token.text.charAt(0).toUpperCase() + token.text.slice(1) : token.text;
        html += '<button type="button" class="token" data-act="cap" data-index="' + i + '" data-focus="cap-' + i + '" aria-pressed="' + (cap ? "true" : "false") + '">' + esc(shown) + "</button>";
        var gap = session.play.gaps[i] || "";
        html += '<select data-gap="' + i + '" aria-label="Mark after ' + esc(token.text) + '">' + marks().map(function (mark) {
          var label = mark === "" ? "no mark" : mark;
          return '<option value="' + esc(mark) + '"' + (gap === mark ? " selected" : "") + ">" + esc(label) + "</option>";
        }).join("") + "</select>";
      });
      return html + "</div>";
    }

    function drawDrill(play) {
      var item = play.items[session.play.task];
      return "<p>" + esc(item.prompt) + '</p><label class="stack">Your form<input data-text="1" value="' + esc(session.play.text) + '" autocomplete="off"></label>';
    }

    function drawText(play) {
      var tag = play.type === "alliteration" || play.type === "compose" ? "input" : "textarea";
      if (tag === "input") {
        return '<label class="stack">Your sentence<input data-text="1" value="' + esc(session.play.text) + '" placeholder="' + esc(play.placeholder || "") + '"></label>';
      }
      return '<label class="stack">Your draft<textarea data-text="1" rows="8" placeholder="' + esc(play.placeholder || "") + '">' + esc(session.play.text) + "</textarea></label>";
    }

    function letterFields(play) {
      var kind = (play.spec && play.spec.kind) || play.kind;
      if (kind === "friendly") return [["heading", "Heading, with a date"], ["greeting", "Greeting"], ["body", "Body"], ["closing", "Closing"], ["signature", "Signature"]];
      if (kind === "business") return [["heading", "Heading, with a date"], ["inside", "Inside address"], ["greeting", "Greeting"], ["body", "Body"], ["closing", "Closing"], ["signature", "Signature"]];
      if (kind === "email") return [["to", "To"], ["subject", "Subject"], ["greeting", "Greeting"], ["body", "Body"], ["closing", "Closing"], ["signature", "Name"]];
      if (kind === "postcard") return [["to", "To"], ["body", "Message"]];
      return [["greeting", "Greeting"], ["body", "Body"], ["closing", "Closing"], ["signature", "Signature"]];
    }

    function drawLetter(play) {
      return letterFields(play).map(function (field) {
        var value = session.play.values[field[0]] || "";
        if (field[0] === "body") {
          return '<label class="stack">' + esc(field[1]) + '<textarea data-field="' + field[0] + '" rows="6">' + esc(value) + "</textarea></label>";
        }
        return '<label class="stack">' + esc(field[1]) + '<input data-field="' + field[0] + '" value="' + esc(value) + '"></label>';
      }).join("");
    }

    function drawCard(play) {
      return play.fields.map(function (field) {
        return '<label class="stack">' + esc(field.label) + '<input data-field="' + esc(field.id) + '" value="' + esc(session.play.values[field.id] || "") + '"></label>';
      }).join("");
    }

    function drawNotes(play) {
      return play.sources.map(function (source) {
        return '<article class="source"><h3>' + esc(source.author) + " — " + esc(source.title) + "</h3><p>" + esc(source.text) + '</p><label class="stack">Your note<textarea data-note="' + esc(source.id) + '" rows="3">' + esc(session.play.notes[source.id] || "") + "</textarea></label></article>";
      }).join("");
    }

    function drawOutline(play) {
      var n = play.mains.length;
      var positionOptions = '<option value="">Order</option>';
      for (var i = 1; i <= n; i++) positionOptions += '<option value="' + i + '">' + i + "</option>";
      var mains = play.mains.map(function (mainItem) {
        var current = session.play.positions[mainItem.id] || "";
        var options = positionOptions.replace('value="' + current + '"', 'value="' + current + '" selected');
        return '<label class="row"><span>' + esc(mainItem.text) + '</span><select data-position="' + esc(mainItem.id) + '">' + options + "</select></label>";
      }).join("");
      var details = (play.details || []).map(function (detail) {
        var current = session.play.assign[detail.id] || "";
        var options = '<option value="">Under which point?</option>' + play.mains.map(function (mainItem) {
          return '<option value="' + esc(mainItem.id) + '"' + (current === mainItem.id ? " selected" : "") + ">" + esc(mainItem.text) + "</option>";
        }).join("");
        return '<label class="row"><span>' + esc(detail.text) + '</span><select data-detail="' + esc(detail.id) + '">' + options + "</select></label>";
      }).join("");
      return "<h3>Main points</h3>" + mains + "<h3>Details</h3>" + details;
    }

    function drawRubric(play) {
      var boxes = (play.rubric || []).map(function (item) {
        var on = session.play.rubric[item.id] ? " checked" : "";
        return '<label class="rubric"><input type="checkbox" data-rubric="' + esc(item.id) + '"' + on + "><span><strong>" + esc(item.label) + "</strong> " + esc(item.help) + "</span></label>";
      }).join("");
      return '<div class="rubric-box"><p>These boxes are a self-check. They do not give you a writing score. The check above only looked at structure that can be seen.</p>' + boxes + "</div>";
    }

    function feedbackBox() {
      if (!session.play || !session.play.feedback) return '<div class="feedback quiet" aria-live="polite"></div>';
      var cls = session.play.bad ? "bad" : "ok";
      return '<div class="feedback ' + cls + '" tabindex="-1" data-live="1" aria-live="polite">' + esc(session.play.feedback) + "</div>";
    }

    function nextRow(enabled) {
      return '<p class="next"><button type="button" class="primary" data-act="next"' + (enabled ? "" : " disabled") + ">Next</button></p>";
    }

    function payloadFor(play) {
      var p = session.play;
      if (play.type === "choose") return { choice: p.choice };
      if (play.type === "classify") return { assignments: p.assignments };
      if (play.type === "mark") return { task: p.task, selected: p.selected };
      if (play.type === "diagram") return { filled: p.filled };
      if (play.type === "punctuate") return { caps: p.caps, gaps: p.gaps };
      if (play.type === "drill") return { index: p.task, text: p.text };
      if (play.type === "compose" || play.type === "edit" || play.type === "alliteration") return { text: p.text };
      if (play.type === "write") {
        var previous = "";
        if (play.spec && play.spec.differFromWriting) previous = store.writing(play.spec.differFromWriting);
        return { text: p.text, previous: previous };
      }
      if (play.type === "letter" || play.type === "card") return { values: p.values };
      if (play.type === "notes") return { notes: p.notes };
      if (play.type === "outline") return { outline: outlineState(play) };
      return {};
    }

    function outlineState(play) {
      var order = play.mains.map(function (item) { return item.id; }).sort(function (a, b) {
        return Number(session.play.positions[a] || 99) - Number(session.play.positions[b] || 99);
      });
      var seen = {};
      var bad = false;
      play.mains.forEach(function (item) {
        var pos = String(session.play.positions[item.id] || "");
        if (!pos || seen[pos]) bad = true;
        seen[pos] = true;
      });
      if (bad) return { order: [], assign: session.play.assign };
      return { order: order, assign: session.play.assign };
    }

    function objectivesFor(play, lesson) {
      return (play.objectives && play.objectives.length) ? play.objectives : (lesson ? lesson.objectives : []);
    }

    function checkCurrent() {
      var phase = currentPhase();
      if (!phase || !phase.play) return;
      var play = phase.play;
      var result = score.assess(play, payloadFor(play));
      var objectives = objectivesFor(play, session.lesson);
      store.recordAttempt({ lessonId: session.lesson.id, playId: play.id, ok: !!result.ok, objectives: objectives });
      session.play.feedback = result.why || "";
      session.play.bad = !result.ok;
      if (!result.ok) {
        session.play.solved = false;
        session.play.mechanical = false;
        render();
        return;
      }
      if (play.type === "mark" && session.play.task < play.tasks.length - 1) {
        session.play.task += 1;
        session.play.selected = [];
        session.play.solved = false;
        render();
        return;
      }
      if (play.type === "drill" && session.play.task < play.items.length - 1) {
        session.play.task += 1;
        session.play.text = "";
        session.play.solved = false;
        render();
        return;
      }
      if ((play.type === "write" || play.type === "letter") && play.rubric && play.rubric.length) {
        session.play.mechanical = true;
        if (play.saveAs) store.saveWriting(play.saveAs, play.type === "letter" ? JSON.stringify(session.play.values) : session.play.text);
        var all = play.rubric.every(function (item) { return session.play.rubric[item.id]; });
        session.play.solved = all;
        if (!all) session.play.feedback = (result.why ? result.why + " " : "") + "The structure that can be checked is in place. It is not a grade of the writing. Use the self-check, then Next.";
        render();
        return;
      }
      if (play.saveAs) store.saveWriting(play.saveAs, session.play.text || "");
      if (phase.kind === "review" && phase.source) store.clearMisses(phase.source.objectives);
      session.play.solved = true;
      render();
    }

    function advance() {
      if (session.mode === "practice") return advancePractice();
      if (session.mode === "diagnostic") return advanceDiagnostic();
      var phase = currentPhase();
      if (phase.kind !== "rule" && !session.play.solved) return;
      if (session.phaseIndex < session.phases.length - 1) {
        session.phaseIndex += 1;
        session.play = blankPlay();
        var next = currentPhase();
        if (next.play) shuffleOptions(next.play);
        persistPlace();
        render();
        main.scrollIntoView();
        return;
      }
      store.markDone(session.lesson.id);
      var upcoming = firstIncomplete();
      if (!upcoming) {
        session = { mode: "finished", play: blankPlay() };
        render();
        return;
      }
      openLesson(upcoming.id, false);
    }

    function openLesson(id, replay) {
      var lesson = lessonById(id);
      var blocker = firstIncomplete();
      if (!lesson) {
        session = { mode: "gate", title: "That page has no problem on it.", body: "Go back to the problem in front of you.", href: "index.html", hrefLabel: "The current problem" };
        render();
        return;
      }
      if (blocker && lesson.index > blocker.index && !replay) {
        session = {
          mode: "gate",
          title: lesson.question,
          body: "This is not the problem in front of you yet. It opens when the earlier one is real. The one waiting is: " + blocker.question,
          href: "index.html",
          hrefLabel: "Work on that problem"
        };
        render();
        return;
      }
      var place = store.place();
      var phaseIndex = 0;
      if (place && place.lessonId === lesson.id && !replay) phaseIndex = place.phaseIndex || 0;
      var phases = phasesFor(lesson);
      if (phaseIndex >= phases.length) phaseIndex = 0;
      session = { mode: "lesson", lesson: lesson, phases: phases, phaseIndex: phaseIndex, play: blankPlay() };
      var phase = currentPhase();
      if (phase && phase.play) shuffleOptions(phase.play);
      if (place && place.lessonId === lesson.id && place.task) session.play.task = place.task;
      persistPlace();
      render();
    }

    function showStage(n) {
      var earlier = course.lessons.filter(function (lesson) { return lesson.stage < n; });
      var locked = earlier.some(function (lesson) { return !store.isDone(lesson.id); });
      if (locked) {
        var blocker = firstIncomplete();
        session = {
          mode: "gate",
          title: "This part is not open as a list.",
          body: "It opens from a limit in the work you already have. The problem still waiting is: " + (blocker ? blocker.question : "the first one."),
          href: "index.html",
          hrefLabel: "Go to that problem"
        };
        render();
        return;
      }
      var inStage = course.stageList(n);
      var next = null;
      inStage.forEach(function (lesson) { if (!next && !store.isDone(lesson.id)) next = lesson; });
      openLesson((next || inStage[0]).id, !next);
    }

    function drawGate() {
      return '<article class="work"><h1>' + esc(session.title) + "</h1><p>" + esc(session.body) + '</p><p><a class="primary link" href="' + esc(session.href) + '">' + esc(session.hrefLabel) + "</a></p></article>";
    }

    function showPractice() {
      var open = store.stats().openMisses;
      var pool = [];
      course.lessons.forEach(function (lesson) {
        if (lesson.objectives.some(function (id) { return open.indexOf(id) !== -1; })) pool.push(lesson);
      });
      course.lessons.forEach(function (lesson) {
        if (pool.length >= 5) return;
        if (store.isDone(lesson.id) && pool.indexOf(lesson) === -1) pool.push(lesson);
      });
      if (!pool.length) {
        session = {
          mode: "gate",
          title: "Nothing has slipped yet.",
          body: "Practice collects distinctions you missed, then distinctions you have already settled. The first problem is still the one to start.",
          href: "index.html",
          hrefLabel: "Start with the three lines"
        };
        render();
        return;
      }
      session = {
        mode: "practice",
        items: pool.slice(0, 5).map(function (lesson) {
          return { lesson: lesson, play: lesson.reviewBank };
        }),
        index: 0,
        correct: 0,
        play: blankPlay(),
        report: null
      };
      shuffleOptions(session.items[0].play);
      render();
    }

    function drawPractice() {
      if (session.report) {
        return '<article class="work"><h1>Practice sitting</h1><p>' + session.report.correct + " of " + session.report.total + ' held this time.</p><p><button type="button" class="primary" data-act="practice-again">Another sitting</button></p></article>';
      }
      var item = session.items[session.index];
      return '<article class="work"><p class="fine">Practice ' + (session.index + 1) + " of " + session.items.length + ". Missed points come first.</p><h1>" + esc(item.lesson.question) + "</h1>" + drawPlay(item.play) + feedbackBox() + nextRow(session.play.solved) + "</article>";
    }

    function advancePractice() {
      if (!session.play.solved) return;
      session.correct += 1;
      store.clearMisses(session.items[session.index].lesson.objectives);
      if (session.index < session.items.length - 1) {
        session.index += 1;
        session.play = blankPlay();
        shuffleOptions(session.items[session.index].play);
        render();
        return;
      }
      store.finishPractice(session.correct, session.items.length);
      session.report = { correct: session.correct, total: session.items.length };
      render();
    }

    function showDiagnostic() {
      session = { mode: "diagnostic", index: 0, first: [], play: blankPlay(), report: null };
      shuffleOptions(course.diagnostic.items[0].play);
      render();
    }

    function drawDiagnostic() {
      var diag = course.diagnostic;
      if (session.report) {
        return '<article class="work"><h1>' + esc(session.report.title) + "</h1><pre class=\"share\">" + esc(session.report.text) + '</pre><p><button type="button" class="primary" data-act="copy">Copy the result card</button> <button type="button" data-act="diagnostic-again">Try again</button></p><p id="copy-note" class="fine" aria-live="polite"></p></article>';
      }
      var item = diag.items[session.index];
      return '<article class="work"><p class="fine">' + esc(diag.intro) + "</p><p class=\"fine\">" + (session.index + 1) + " of " + diag.items.length + "</p><h1>" + esc(item.question) + "</h1>" + drawPlay(item.play) + feedbackBox() + nextRow(session.play.solved) + "</article>";
    }

    function advanceDiagnostic() {
      if (!session.play.solved) return;
      if (session.index < course.diagnostic.items.length - 1) {
        session.index += 1;
        session.play = blankPlay();
        shuffleOptions(course.diagnostic.items[session.index].play);
        render();
        return;
      }
      var answers = course.diagnostic.items.map(function (entry, i) {
        return session.first[i] || { ok: false };
      });
      session.report = score.diagnosticReport(course.diagnostic.items, answers);
      store.saveDiagnostic(session.report);
      render();
    }

    function checkSpecial() {
      var play;
      var lessonId;
      var objectives;
      var clearLesson = null;
      if (session.mode === "practice") {
        var item = session.items[session.index];
        play = item.play;
        lessonId = item.lesson.id;
        objectives = item.lesson.objectives;
        clearLesson = item.lesson;
      } else {
        var diagItem = course.diagnostic.items[session.index];
        play = diagItem.play;
        lessonId = "diagnostic";
        objectives = diagItem.objectives;
      }
      var result = score.assess(play, payloadFor(play));
      if (session.mode === "diagnostic" && !session.first[session.index]) {
        session.first[session.index] = { ok: !!result.ok };
      }
      store.recordAttempt({ lessonId: lessonId, playId: play.id, ok: !!result.ok, objectives: objectives });
      session.play.feedback = result.why || "";
      session.play.bad = !result.ok;
      if (session.mode === "diagnostic") {
        session.play.solved = true;
        render();
        return;
      }
      if (!result.ok) {
        session.play.solved = false;
        render();
        return;
      }
      if (play.type === "mark" && session.play.task < play.tasks.length - 1) {
        session.play.task += 1;
        session.play.selected = [];
        session.play.feedback = result.why;
        session.play.bad = false;
        session.play.solved = false;
        render();
        return;
      }
      if (play.type === "drill" && session.play.task < play.items.length - 1) {
        session.play.task += 1;
        session.play.text = "";
        session.play.feedback = result.why;
        session.play.bad = false;
        session.play.solved = false;
        render();
        return;
      }
      session.play.solved = true;
      if (clearLesson) store.clearMisses(clearLesson.objectives);
      render();
    }

    function drawRecord() {
      var stats = store.stats();
      var misses = stats.openMisses.map(function (id) {
        var owner = course.objectives.filter(function (item) { return item.id === id; })[0];
        return "<li>" + esc(owner ? owner.text : id) + "</li>";
      }).join("");
      return '<article class="work"><h1>Learning record</h1>' +
        "<ul class=\"stats\"><li>Distinctions settled: " + stats.done + " of " + course.lessons.length + "</li>" +
        "<li>Attempts: " + stats.attempts + " (" + stats.correct + " held, " + stats.incorrect + " missed)</li>" +
        "<li>Open misses: " + stats.openMisses.length + "</li>" +
        "<li>Writing saved in this browser: " + stats.writings + "</li>" +
        "<li>Diagnostic best: " + (stats.diagnostic.best == null ? "not taken" : stats.diagnostic.best) + "</li></ul>" +
        (misses ? "<h2>Still open</h2><ul>" + misses + "</ul>" : "<p>No open misses.</p>") +
        '<p><button type="button" data-act="export">Export this record</button> <button type="button" data-act="reset">Erase this record</button></p>' +
        '<p id="reset-slot"></p><p class="fine">Export downloads a JSON file. Nothing is uploaded.</p></article>';
    }

    function drawDone() {
      var done = course.lessons.filter(function (lesson) { return store.isDone(lesson.id); });
      if (!done.length) {
        return '<article class="work"><h1>Nothing is settled yet.</h1><p>The three lines about the dog are still the first problem.</p><p><a href="index.html">Go to them</a></p></article>';
      }
      var list = done.map(function (lesson) {
        return '<li><a href="index.html#/lesson/' + esc(lesson.id) + '">' + esc(lesson.question) + "</a></li>";
      }).join("");
      return '<article class="work"><h1>What you have already settled</h1><p>Only problems you have finished are listed. Later problems stay off this page until the work leads there.</p><ul>' + list + "</ul></article>";
    }

    function drawFinished() {
      return '<article class="work"><h1>The other person can be given a message you can account for.</h1><p>You started from a dog, a focus, and some news. You ended by deciding what a sentence may claim. The diagnostic is still there if you want the ten-problem check. Practice will bring back anything that slipped.</p><p><a class="primary link" href="quiz.html">Take the diagnostic</a></p></article>';
    }

    function onClick(event) {
      var target = event.target.closest("button");
      if (!target || target.disabled) return;
      var act = target.getAttribute("data-act");
      if (act === "choice") {
        session.play.choice = target.getAttribute("data-choice");
        if (session.mode === "lesson") checkCurrent();
        else checkSpecial();
        return;
      }
      if (act === "token") {
        var index = Number(target.getAttribute("data-index"));
        var found = session.play.selected.indexOf(index);
        if (found === -1) session.play.selected.push(index);
        else session.play.selected.splice(found, 1);
        session.play.solved = false;
        render();
        return;
      }
      if (act === "cap") {
        var capIndex = Number(target.getAttribute("data-index"));
        session.play.caps[capIndex] = !session.play.caps[capIndex];
        session.play.solved = false;
        render();
        return;
      }
      if (act === "check") {
        if (session.mode === "lesson") checkCurrent();
        else checkSpecial();
        return;
      }
      if (act === "next") {
        advance();
        return;
      }
      if (act === "practice-again") { showPractice(); return; }
      if (act === "diagnostic-again") { showDiagnostic(); return; }
      if (act === "export") {
        var blob = new Blob([store.exportJson()], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var link = doc.createElement("a");
        link.href = url;
        link.download = "standing-sentence-record.json";
        link.click();
        URL.revokeObjectURL(url);
        return;
      }
      if (act === "reset") {
        var slot = doc.getElementById("reset-slot");
        if (slot) slot.innerHTML = '<button type="button" data-act="reset-yes">Yes, erase the record in this browser</button>';
        return;
      }
      if (act === "reset-yes") {
        store.reset();
        location.href = "index.html";
        return;
      }
      if (act === "copy") {
        var text = session.report ? session.report.text : "";
        var note = doc.getElementById("copy-note");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (note) note.textContent = "Copied.";
          }, function () {
            if (note) note.textContent = text;
          });
        } else if (note) note.textContent = text;
      }
    }

    function onChange(event) {
      var t = event.target;
      if (!session || !session.play) return;
      if (t.hasAttribute("data-assign")) session.play.assignments[t.getAttribute("data-assign")] = t.value;
      if (t.hasAttribute("data-slot")) session.play.filled[t.getAttribute("data-slot")] = t.value;
      if (t.hasAttribute("data-gap")) session.play.gaps[Number(t.getAttribute("data-gap"))] = t.value;
      if (t.hasAttribute("data-position")) session.play.positions[t.getAttribute("data-position")] = t.value;
      if (t.hasAttribute("data-detail")) session.play.assign[t.getAttribute("data-detail")] = t.value;
      if (t.hasAttribute("data-rubric")) {
        session.play.rubric[t.getAttribute("data-rubric")] = t.checked;
        if (session.play.mechanical && session.mode === "lesson") {
          var phase = currentPhase();
          var rubric = phase.play.rubric || [];
          session.play.solved = rubric.every(function (item) { return session.play.rubric[item.id]; });
          var next = main.querySelector('[data-act="next"]');
          if (next) next.disabled = !session.play.solved;
        }
        return;
      }
      session.play.solved = false;
    }

    function onInput(event) {
      var t = event.target;
      if (!session || !session.play || !t) return;
      if (t.hasAttribute("data-rubric")) return;
      if (!t.hasAttribute("data-text") && !t.hasAttribute("data-field") && !t.hasAttribute("data-note")) return;
      if (t.hasAttribute("data-text")) session.play.text = t.value;
      if (t.hasAttribute("data-field")) session.play.values[t.getAttribute("data-field")] = t.value;
      if (t.hasAttribute("data-note")) session.play.notes[t.getAttribute("data-note")] = t.value;
      session.play.solved = false;
      session.play.mechanical = false;
      var next = main.querySelector('[data-act="next"]');
      if (next && session.mode === "lesson") {
        var phase = currentPhase();
        if (phase && phase.kind !== "rule") next.disabled = true;
      }
    }

    main.addEventListener("click", onClick);
    main.addEventListener("change", onChange);
    main.addEventListener("input", onInput);

    function route() {
      if (view === "practice") return showPractice();
      if (view === "diagnostic") return showDiagnostic();
      if (view === "stage") return showStage(Number(stageAttr));
      var hash = location.hash || "";
      if (hash === "#/record") {
        session = { mode: "record", play: blankPlay() };
        render();
        return;
      }
      if (hash === "#/done") {
        session = { mode: "done", play: blankPlay() };
        render();
        return;
      }
      if (hash.indexOf("#/lesson/") === 0) {
        var id = hash.slice("#/lesson/".length);
        var lesson = lessonById(id);
        var replay = lesson && store.isDone(lesson.id);
        openLesson(id, replay);
        return;
      }
      var current = firstIncomplete() || course.lessons[course.lessons.length - 1];
      openLesson(current.id, !firstIncomplete());
    }

    doc.defaultView.addEventListener("hashchange", function () {
      if (view === "course") route();
    });
    route();
  }

  return { start: start };
});
