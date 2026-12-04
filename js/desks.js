(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.desks = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var MODES = { reports: 1, assess: 1, library: 1, glossary: 1, homework: 1, take5: 1, themes: 1 };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function owns(mode) { return !!MODES[mode]; }

  function field(label, name, value, area) {
    var control = area
      ? '<textarea data-desk-field="' + name + '" rows="5">' + esc(value || "") + "</textarea>"
      : '<input data-desk-field="' + name + '" value="' + esc(value || "") + '">';
    return '<label class="stack">' + esc(label) + control + "</label>";
  }

  function reportsDraw(session, store) {
    var reports = store.reports();
    if (session.reportN == null) {
      var list = reports.map(function (report, index) {
        var name = report.title ? report.title : "Not started";
        return '<li><button type="button" data-act="desk-report" data-n="' + index + '">Report ' + (index + 1) + ": " + esc(name) + "</button></li>";
      }).join("");
      return '<article class="work"><h1>Five book reports</h1><p>Each report is a book you read. It keeps a first draft, a revised draft, and a final report in separate boxes. The short story in the lesson shows what a revision changes. It does not fill any of these five. This page cannot tell whether you read the book, and the checklist is yours to mark. It is not a score of the writing.</p><ol class="desk-list">' + list + "</ol></article>";
    }
    var report = reports[session.reportN] || {};
    var checks = [
      ["title", "The title and author match a book I actually read."],
      ["summary", "The summary tells what happened, not only whether I liked it."],
      ["sketch", "The character is shown by actions."],
      ["process", "I can say what I changed between drafts."],
      ["final", "The final pages are the ones I would hand to a reader."]
    ];
    var boxes = checks.map(function (item) {
      var on = report.checklist && report.checklist[item[0]] ? " checked" : "";
      return '<label class="rubric"><input type="checkbox" data-desk-check="' + item[0] + '"' + on + "><span>" + esc(item[1]) + "</span></label>";
    }).join("");
    return '<article class="work"><p><button type="button" data-act="desk-reports-home">All five reports</button></p><h1>Book report ' + (session.reportN + 1) + "</h1>" +
      '<p class="fine">Typing saves in this browser immediately. The three drafts stay separate. Changing the final report clears the checklist, because that list was about the pages you just replaced. Nothing here scores the writing.</p>' +
      '<p class="fine">A first draft that says only “It was great” and “She is kind” still needs a revision: replace the feeling and the label with what happened and what the person did. Fixing a spelling is not that change.</p>' +
      field("Title", "title", report.title) +
      field("Author", "author", report.author) +
      field("What I changed from the first draft to the revised draft, and from that draft to the final report", "process", report.process, true) +
      field("Summary", "summary", report.summary, true) +
      field("Character sketch", "sketch", report.sketch, true) +
      field("First draft", "draft1", report.draft1, true) +
      '<aside class="source"><h3>First draft, kept while you revise</h3><p>' + esc(report.draft1 || "Nothing in the first draft yet.") + "</p></aside>" +
      field("Revised draft", "draft2", report.draft2, true) +
      '<aside class="source"><h3>Revised draft, kept while you write the final report</h3><p>' + esc(report.draft2 || "Nothing in the revised draft yet.") + "</p></aside>" +
      field("Final report", "finalText", report.finalText, true) +
      '<div class="rubric-box"><p>Checklist for this report only. These boxes are yours. They are not a score.</p>' + boxes + "</div></article>";
  }

  function libraryDraw(store) {
    var lib = store.library();
    var sources = lib.sources || [];
    var cards = [0, 1, 2].map(function (index) {
      var source = sources[index] || {};
      return '<fieldset class="source"><legend>Source ' + (index + 1) + "</legend>" +
        field("Author", "author-" + index, source.author) +
        field("Title", "title-" + index, source.title) +
        field("City", "city-" + index, source.city) +
        field("Publisher", "publisher-" + index, source.publisher) +
        field("Year", "year-" + index, source.year) +
        field("Pages you used", "pages-" + index, source.pages) +
        field("Your notes, in your own words", "note-" + index, (lib.notes || {})[index], true) +
        "</fieldset>";
    }).join("");
    return '<article class="work"><h1>Your library research</h1><p>This desk is for sources you found. The lesson with three printed cards is practice. It does not count as this search.</p>' +
      field("Your question", "question", lib.question) +
      cards +
      field("Preliminary outline", "prelim", lib.prelim, true) +
      field("Final outline", "finalOutline", lib.finalOutline, true) +
      field("First draft", "draft1", lib.draft1, true) +
      field("Second draft", "draft2", lib.draft2, true) +
      '<aside class="source"><h3>First draft, kept while you revise</h3><p>' + esc(lib.draft1 || "Nothing saved in the first draft yet.") + "</p></aside>" +
      field("Final draft", "draft3", lib.draft3, true) +
      '<p class="fine">A paraphrase keeps the source’s information and says it in your own words. Attribution says which source that information came from. A quotation keeps the source’s exact words and puts them in quotation marks. Five identical words in a row is only a mechanical check. It is not what a paraphrase is. Passing it does not prove the paraphrase is right. Failing it is not a full plagiarism judgment. The check below can see a question, three sources with author, title, and year, a non-empty note for each, two outlines with a main point and a detail, a second draft different in wording from the first, a final copy different in wording from the second, five blank-line paragraphs in the final copy, and each author’s name as a whole word. A last name is enough when no other source shares it. When several authors share a last name, each full name has to appear. Spaces and line breaks alone are not a revision. It cannot see whether a paragraph’s point holds, whether the argument holds, whether a note is a faithful paraphrase, whether a source is trustworthy, or whether that author supports the nearby claim.</p>' +
      '<button type="button" class="primary" data-act="desk-library-check">Check the structure I can see</button>' +
      '<div class="feedback quiet" data-desk-note></div></article>';
  }

  function assessDraw(session, store, schedule) {
    if (session.paper) return paperDraw(session);
    function row(paper) {
      var saved = store.assessment(paper.id);
      var mark = saved ? "Saved " + saved.correct + "/" + saved.total : "Not taken";
      return '<li><button type="button" data-act="desk-paper" data-id="' + esc(paper.id) + '">' + esc(paper.title) + "</button> <span class=\"fine\">" + mark + "</span></li>";
    }
    return '<article class="work"><h1>Quizzes and tests</h1><p>Thirty-seven weekly quizzes and fourteen biweekly tests. Later tests include earlier objectives. A miss here is a miss on that objective, and it shows up in practice.</p><h2>Weekly quizzes</h2><ol class="desk-list">' +
      schedule.weeks.map(row).join("") + '</ol><h2>Biweekly tests</h2><ol class="desk-list">' + schedule.tests.map(row).join("") + "</ol></article>";
  }

  function paperDraw(session) {
    if (session.report) {
      return '<article class="work"><h1>' + esc(session.paper.title) + "</h1><p>" + session.report.correct + " of " + session.report.total + " held. Missed objectives go to practice.</p><button type=\"button\" data-act=\"desk-papers\">Back to the schedule</button></article>";
    }
    var item = session.paper.items[session.index];
    var play = item.play;
    var choices = "";
    if (play.type === "choose") {
      choices = play.options.map(function (option) {
        return '<button type="button" class="choice" data-act="desk-choice" data-choice="' + esc(option.id) + '">' + esc(option.text) + "</button>";
      }).join("");
    } else {
      choices = "<p>Sort each line, then check.</p>" + play.cards.map(function (card) {
        var options = '<option value="">Place it</option>' + play.bins.map(function (bin) {
          return '<option value="' + esc(bin.id) + '">' + esc(bin.label) + "</option>";
        }).join("");
        return '<label class="row"><span>' + esc(card.text) + '</span><select data-desk-assign="' + esc(card.id) + '">' + options + "</select></label>";
      }).join("") + '<button type="button" data-act="desk-check">Check this</button>';
    }
    return '<article class="work"><p class="fine">' + esc(session.paper.title) + " · " + (session.index + 1) + " of " + session.paper.items.length + "</p><h1>" + esc(play.prompt) + '</h1><div class="choices">' + choices + '</div><div class="feedback quiet" data-desk-note></div><p class="next"><button type="button" data-act="desk-next" disabled>Next</button></p></article>';
  }

  function glossaryDraw(store, course) {
    var terms = [];
    course.lessons.forEach(function (lesson) {
      if (!store.isDone(lesson.id) || !lesson.terms) return;
      lesson.terms.forEach(function (term) { terms.push(term); });
    });
    if (!terms.length) {
      return '<article class="work"><h1>Glossary</h1><p>Terms appear here after you have earned them in a lesson. The list is not a place to start.</p></article>';
    }
    var items = terms.map(function (term) {
      return "<li><strong>" + esc(term.en) + "</strong> <span lang=\"zh\">" + esc(term.zh || "") + "</span></li>";
    }).join("");
    return '<article class="work"><h1>Glossary</h1><p>Only terms from lessons you have finished.</p><ul>' + items + "</ul></article>";
  }

  function homeworkDraw(session) {
    if (!session.items || !session.items.length) {
      return '<article class="work"><h1>Homework</h1><p>Nothing is waiting. Finish the problem in front of you, or come back when a quiz marks a miss.</p></article>';
    }
    if (session.report) {
      return '<article class="work"><h1>Homework saved</h1><p>' + session.report.correct + " of " + session.report.total + " held this sitting.</p></article>";
    }
    var item = session.items[session.index];
    var play = item.play;
    var buttons = (play.options || []).map(function (option) {
      return '<button type="button" class="choice" data-act="desk-choice" data-choice="' + esc(option.id) + '">' + esc(option.text) + "</button>";
    }).join("");
    return '<article class="work"><p class="fine">Homework ' + (session.index + 1) + " of " + session.items.length + ". These are objectives already in the course, not a new list of terms.</p><h1>" + esc(play.prompt || item.lesson.question) + '</h1><div class="choices">' + buttons + '</div><div class="feedback quiet" data-desk-note></div></article>';
  }

  function themesDraw(schedule) {
    var blocks = schedule.themes.map(function (theme) {
      return '<section class="source"><h2>' + esc(theme.title) + "</h2><p>" + esc(theme.frame) + '</p><button type="button" data-act="desk-theme" data-id="' + esc(theme.id) + '">Practice inside this theme</button></section>';
    }).join("");
    return '<article class="work"><h1>Four themes</h1><p>Deep waters, transportation, wonders of the world, and state parks are settings for the same grammar. They are not four new grammars.</p>' + blocks + "</article>";
  }

  function draw(session, store, course, schedule) {
    if (session.mode === "reports") return reportsDraw(session, store);
    if (session.mode === "library") return libraryDraw(store);
    if (session.mode === "assess") return assessDraw(session, store, schedule);
    if (session.mode === "glossary") return glossaryDraw(store, course);
    if (session.mode === "homework" || session.mode === "take5") return homeworkDraw(session);
    if (session.mode === "themes") {
      if (session.paper) return paperDraw(session);
      return themesDraw(schedule);
    }
    return "";
  }

  function note(main, text, bad) {
    var box = main.querySelector("[data-desk-note]");
    if (!box) return;
    box.className = "feedback " + (bad ? "bad" : "ok");
    box.textContent = text;
  }

  function onAct(ctx) {
    var session = ctx.session;
    var store = ctx.store;
    var act = ctx.act;
    var target = ctx.target;
    var main = ctx.main;
    var schedule = ctx.schedule;
    var score = ctx.score;
    var attempts = ctx.attempts;
    if (act === "desk-report") {
      session.reportN = Number(target.getAttribute("data-n"));
      ctx.render();
      return;
    }
    if (act === "desk-reports-home") {
      session.reportN = null;
      ctx.render();
      return;
    }
    if (act === "desk-papers") {
      session.paper = null;
      session.report = null;
      ctx.render();
      return;
    }
    if (act === "desk-paper" || act === "desk-theme") {
      var id = target.getAttribute("data-id");
      var paper = null;
      if (act === "desk-theme") {
        var theme = schedule.themes.filter(function (item) { return item.id === id; })[0];
        var rng = schedule.mulberry32(id.length * 17);
        var bag = schedule.pool.filter(function (item) { return item.play.type === "choose"; });
        var items = [];
        var guard = 0;
        while (items.length < 4 && guard < 20) {
          guard += 1;
          items.push(bag[Math.floor(rng() * bag.length)]);
        }
        paper = { id: id, title: theme.title, items: items };
      } else {
        paper = schedule.weeks.concat(schedule.tests).filter(function (item) { return item.id === id; })[0];
      }
      session.paper = paper;
      session.index = 0;
      session.results = [];
      session.report = null;
      session.assignments = {};
      ctx.render();
      return;
    }
    if (act === "desk-choice") {
      var item = currentItem(session);
      if (!item) return;
      var result = score.gradeChoice(item.play.options, target.getAttribute("data-choice"));
      finishItem(ctx, item, result);
      return;
    }
    if (act === "desk-check") {
      var sorted = currentItem(session);
      var result2 = score.gradeSort(sorted.play.cards, session.assignments || {});
      var wrapped = { ok: result2.ok && result2.complete, why: result2.ok ? "Each line is in the group it belongs to." : "At least one line is in the wrong group." };
      finishItem(ctx, sorted, wrapped);
      return;
    }
    if (act === "desk-next") {
      if (session.index < session.paper.items.length - 1) {
        session.index += 1;
        session.assignments = {};
        ctx.render();
        return;
      }
      var correct = session.results.filter(function (row) { return row.ok; }).length;
      session.report = { correct: correct, total: session.paper.items.length };
      store.saveAssessment(session.paper.id, session.report);
      if (session.mode === "take5") store.saveTake5(session.report);
      if (session.mode === "homework") store.saveHomework(session.report);
      if (session.mode === "themes") store.saveTheme(session.paper.id, session.report);
      ctx.render();
      return;
    }
    if (act === "desk-library-check") {
      var report = checkLibrary(store.library());
      note(main, report.ok ? report.note : report.errors.join(" "), !report.ok);
    }
  }

  function currentItem(session) {
    if (session.paper) return session.paper.items[session.index];
    if (session.items) return session.items[session.index];
    return null;
  }

  function finishItem(ctx, item, result) {
    var session = ctx.session;
    var objectives = ctx.attempts.objectivesOf(item.play, 0);
    if (!objectives.length) objectives = item.objectives || [];
    ctx.attempts.recordScoped(ctx.store, {
      lessonId: item.lessonId || (item.lesson && item.lesson.id) || session.mode,
      play: item.play,
      taskIndex: 0,
      ok: !!result.ok,
      clears: false
    });
    note(ctx.main, result.why || (result.ok ? "That holds." : "Look again."), !result.ok);
    var next = ctx.main.querySelector('[data-act="desk-next"]');
    if (session.paper) {
      session.results[session.index] = { ok: !!result.ok, objectives: objectives };
      if (next) next.disabled = false;
      return;
    }
    if (result.ok && session.items) {
      ctx.store.clearMisses(objectives);
      if (session.index < session.items.length - 1) {
        session.index += 1;
        ctx.render();
      } else {
        session.report = { correct: session.items.length, total: session.items.length };
        if (session.mode === "homework") ctx.store.saveHomework(session.report);
        if (session.mode === "take5") ctx.store.saveTake5(session.report);
        ctx.render();
      }
    }
  }

  function onInput(ctx) {
    var t = ctx.target;
    var store = ctx.store;
    var session = ctx.session;
    if (session.mode === "reports" && session.reportN != null && t.hasAttribute("data-desk-field")) {
      var patch = {};
      patch[t.getAttribute("data-desk-field")] = t.value;
      if (t.getAttribute("data-desk-field") === "finalText") patch.checklist = {};
      store.saveReport(session.reportN, patch);
      if (t.getAttribute("data-desk-field") === "finalText") {
        ctx.main.querySelectorAll("[data-desk-check]").forEach(function (box) { box.checked = false; });
      }
    }
    if (session.mode === "library" && t.hasAttribute("data-desk-field")) {
      var name = t.getAttribute("data-desk-field");
      var lib = store.library();
      var sources = (lib.sources || []).slice();
      while (sources.length < 3) sources.push({});
      var notes = Object.assign({}, lib.notes);
      var match = name.match(/^(author|title|city|publisher|year|pages|note)-(\d)$/);
      if (match) {
        var index = Number(match[2]);
        if (match[1] === "note") notes[index] = t.value;
        else sources[index] = Object.assign({}, sources[index], pair(match[1], t.value));
        store.saveLibrary({ sources: sources, notes: notes });
      } else {
        var patch = {};
        patch[name] = t.value;
        if (name === "draft3") patch.checklist = {};
        store.saveLibrary(patch);
      }
    }
  }

  function pair(key, value) {
    var obj = {};
    obj[key] = value;
    return obj;
  }

  function onChange(ctx) {
    var t = ctx.target;
    if (ctx.session.mode === "reports" && t.hasAttribute("data-desk-check")) {
      var report = ctx.store.reports()[ctx.session.reportN] || {};
      var checklist = Object.assign({}, report.checklist);
      checklist[t.getAttribute("data-desk-check")] = t.checked;
      ctx.store.saveReport(ctx.session.reportN, { checklist: checklist });
    }
    if (t.hasAttribute("data-desk-assign")) {
      ctx.session.assignments = ctx.session.assignments || {};
      ctx.session.assignments[t.getAttribute("data-desk-assign")] = t.value;
    }
  }

  function checkLibrary(lib) {
    lib = lib || {};
    var errors = [];
    if (!String(lib.question || "").trim()) errors.push("Write your own research question.");
    var sources = lib.sources || [];
    var ready = 0;
    var i;
    for (i = 0; i < 3; i++) {
      var source = sources[i] || {};
      if (source.author && source.title && source.year) ready += 1;
      else errors.push("Source " + (i + 1) + " needs an author, a title, and a year.");
      var noteText = (lib.notes && (lib.notes[i] || lib.notes[String(i)])) || "";
      if (!String(noteText).trim()) errors.push("Notes for source " + (i + 1) + " are empty.");
    }
    function hierarchy(text, name) {
      var lines = String(text || "").split(/\n/).map(function (line) { return line.trim(); }).filter(Boolean);
      var main = lines.some(function (line) { return /^(I\.|1\.)/.test(line); });
      var detail = lines.some(function (line) { return /^(A\.|a\.|- )/.test(line); });
      if (!main || !detail) errors.push(name + " needs a main point (I. or 1.) and a detail under it (A. or - ). That is structure, not a quality score.");
    }
    hierarchy(lib.prelim, "The preliminary outline");
    hierarchy(lib.finalOutline, "The final outline");
    var draft1 = String(lib.draft1 || "");
    var draft2 = String(lib.draft2 || "");
    var finalCopy = String(lib.draft3 || "");
    if (!draft1.trim() || !draft2.trim() || !finalCopy.trim()) {
      errors.push("The first draft, second draft, and final copy are saved separately. One of them is empty.");
    }
    if (draft1.trim() && draft2.trim() && comparableDraft(draft1) === comparableDraft(draft2)) {
      errors.push("The second draft is still identical to the first. Change something from the first draft. Spaces and line breaks alone are not a change.");
    }
    if (draft2.trim() && finalCopy.trim() && comparableDraft(draft2) === comparableDraft(finalCopy)) {
      errors.push("The final copy is still identical to the second draft. Change something from the second draft. Spaces and line breaks alone are not a change.");
    }
    var blocks = finalCopy.trim().split(/\n\s*\n/).map(function (part) { return part.trim(); }).filter(Boolean);
    if (finalCopy.trim() && blocks.length < 5) {
      errors.push("The final copy needs five paragraphs, with a blank line between them. This counts blank-line blocks. It does not judge whether each block has its own point.");
    }
    var credited = [];
    (sources || []).forEach(function (source) {
      if (!source || !source.author) return;
      var parts = String(source.author).trim().split(/\s+/).filter(Boolean);
      if (!parts.length) return;
      credited.push({ full: parts.join(" "), last: parts[parts.length - 1] });
    });
    var lastCounts = {};
    credited.forEach(function (person) {
      var key = person.last.toLowerCase();
      lastCounts[key] = (lastCounts[key] || 0) + 1;
    });
    credited.forEach(function (person) {
      var shared = lastCounts[person.last.toLowerCase()] > 1;
      var needle = shared ? person.full : person.last;
      if (!hasWholeName(finalCopy, needle)) {
        errors.push(shared
          ? "The final copy does not contain the full name " + person.full + ". A shared last name alone does not credit each author. Seeing a name is not a judgment that this author supports a claim."
          : "The final copy does not contain the name " + person.last + ". Seeing a name is not a judgment that this author supports a claim.");
      }
    });
    return {
      ok: errors.length === 0 && ready >= 3,
      errors: errors,
      note: "Checked only this: a question; three sources each with an author, a title, and a year; a non-empty note for each source; two outlines that each have a main point and a detail; a second draft different in wording from the first; a final copy different in wording from the second draft; five blank-line paragraphs in the final copy; and each author’s name as a whole word (the last name when it is unique, the full name when several authors share a last name). Spaces and line breaks alone are not a revision. Not checked: whether a paragraph’s point holds, whether the argument holds, whether a note is a faithful paraphrase, whether a source is trustworthy, or whether the author supports the nearby claim. This is not a score of the writing."
    };
  }

  function comparableDraft(text) {
    return String(text || "")
      .replace(/\r\n/g, "\n")
      .replace(/\r/g, "\n")
      .replace(/[\u000B\u000C\u0085\u2028\u2029]/g, "\n")
      .replace(/\s+/g, " ")
      .trim();
  }

  function hasWholeName(text, name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean).map(function (part) {
      return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    });
    if (!parts.length) return false;
    return new RegExp("\\b" + parts.join("\\s+") + "\\b", "i").test(String(text || ""));
  }

  return { owns: owns, draw: draw, onAct: onAct, onInput: onInput, onChange: onChange, checkLibrary: checkLibrary };
});
