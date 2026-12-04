var assert = require("assert");
var fs = require("fs");
var http = require("http");
var path = require("path");

function chromiumLauncher() {
  try {
    return require("playwright").chromium;
  } catch (err) {
    return require("playwright-core").chromium;
  }
}

function startServer(root) {
  var types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml" };
  return new Promise(function (resolve) {
    var server = http.createServer(function (req, res) {
      var url = decodeURIComponent((req.url || "/").split("?")[0]);
      if (url === "/") url = "/index.html";
      var file = path.join(root, url);
      fs.readFile(file, function (err, data) {
        if (err) { res.statusCode = 404; res.end("missing"); return; }
        res.setHeader("content-type", types[path.extname(file)] || "text/plain");
        res.end(data);
      });
    });
    server.listen(0, "127.0.0.1", function () { resolve(server); });
  });
}

async function launch(chromium) {
  var options = { headless: true, args: ["--no-sandbox"] };
  if (process.env.CHROME_PATH) options.executablePath = process.env.CHROME_PATH;
  try {
    return await chromium.launch(options);
  } catch (err) {
    options.executablePath = process.env.CHROME_PATH || "/usr/local/bin/google-chrome";
    return chromium.launch(options);
  }
}

(async function () {
  var root = path.join(__dirname, "..");
  var server = await startServer(root);
  var base = "http://127.0.0.1:" + server.address().port;
  var browser = await launch(chromiumLauncher());
  var errors = [];
  async function open(width) {
    var page = await browser.newPage({ viewport: { width: width || 1280, height: 900 } });
    page.on("pageerror", function (err) { errors.push(page.url() + "\n" + (err.stack || err)); });
    return page;
  }

  var home = await open();
  await home.goto(base + "/index.html");
  assert.ok((await home.locator("h1").innerText()).indexOf("another person") !== -1);
  assert.ok((await home.locator("main").innerText()).indexOf("The dog.") !== -1);
  assert.strictEqual(await home.locator("button", { hasText: "Next" }).isEnabled(), false);
  await home.locator('select[data-assign="dog"]').selectOption("focus");
  await home.locator('select[data-assign="sleep"]').selectOption("news");
  await home.locator('select[data-assign="under"]').selectOption("place");
  await home.getByRole("button", { name: "Check this" }).click();
  assert.strictEqual(await home.locator("button", { hasText: "Next" }).isEnabled(), true);
  await home.keyboard.press("Tab");
  await home.locator("button", { hasText: "Next" }).focus();
  await home.keyboard.press("Enter");
  await home.getByRole("button", { name: "The dog.", exact: true }).focus();
  await home.keyboard.press("Enter");
  assert.strictEqual(await home.locator("button", { hasText: "Next" }).isEnabled(), false);
  await home.getByRole("button", { name: "The dog is sleeping.", exact: true }).click();
  await home.locator("button", { hasText: "Next" }).click();
  assert.ok((await home.locator("main").innerText()).indexOf("What the examples force") !== -1);
  await home.locator("button", { hasText: "Next" }).click();
  await home.getByRole("button", { name: "The thunder rattled the windows.", exact: true }).click();
  await home.locator("button", { hasText: "Next" }).click();
  var second = await home.locator("h1").innerText();
  assert.ok(second.indexOf("finished") !== -1, second);
  await home.getByRole("button", { name: "Because the dog is sleeping.", exact: true }).click();
  assert.strictEqual(await home.locator("button", { hasText: "Next" }).isEnabled(), false);
  await home.goto(base + "/practice.html");
  var practiceText = await home.locator("main").innerText();
  assert.ok(practiceText.indexOf("Nothing has slipped") === -1, practiceText.slice(0, 180));
  await home.goto(base + "/index.html");
  await home.reload();
  assert.ok((await home.locator("h1").innerText()).indexOf("finished") !== -1);
  await home.getByRole("button", { name: "The dog is sleeping.", exact: true }).click();
  await home.locator("button", { hasText: "Next" }).click();
  var sentence = "Because the dog is sleeping, the house stayed quiet.";
  await home.locator("textarea, input[data-text], textarea[data-text]").first().fill(sentence);
  await home.reload();
  assert.strictEqual(await home.locator("[data-text]").first().inputValue(), sentence);

  var quiz = await open();
  await quiz.goto(base + "/quiz.html");
  var course = require("../js/course.js");
  for (var i = 0; i < course.diagnostic.items.length; i++) {
    var item = course.diagnostic.items[i];
    if (item.play.type === "choose") {
      var ok = item.play.options.filter(function (option) { return option.ok; })[0];
      await quiz.getByRole("button", { name: ok.text, exact: true }).click();
    } else if (item.play.type === "mark") {
      for (var t = 0; t < item.play.tasks.length; t++) {
        var indexes = item.play.tasks[t].indexes;
        for (var n = 0; n < indexes.length; n++) {
          await quiz.locator(".token").nth(indexes[n]).click();
        }
        await quiz.getByRole("button", { name: "Check this" }).click();
      }
    } else if (item.play.type === "edit") {
      await quiz.locator("textarea").fill(item.play.answer || item.play.answers[0]);
      await quiz.getByRole("button", { name: "Check this" }).click();
    }
    await quiz.locator("button", { hasText: "Next" }).click();
  }
  assert.ok((await quiz.locator("h1").innerText()).indexOf("other person") !== -1);

  var pages = ["index.html", "stage.html", "practice.html", "quiz.html", "stage-1.html", "stage-2.html", "stage-3.html", "stage-4.html", "stage-5.html", "reports.html", "assess.html", "library.html", "glossary.html", "homework.html", "take5.html", "themes.html"];
  for (var p = 0; p < pages.length; p++) {
    var page = await open();
    var response = await page.goto(base + "/" + pages[p]);
    assert.strictEqual(response.status(), 200, pages[p]);
    assert.ok((await page.locator("h1").innerText()).length > 0, pages[p]);
    await page.close();
  }

  var mobile = await open(390);
  await mobile.goto(base + "/index.html");
  var overflow = await mobile.evaluate(function () { return document.documentElement.scrollWidth > window.innerWidth + 1; });
  assert.strictEqual(overflow, false);
  var select = mobile.locator("select").first();
  assert.strictEqual(await select.isVisible(), true);
  await select.focus();
  await mobile.keyboard.press("ArrowDown");

  var courseMod = require("../js/course.js");
  var scheduleMod = require("../js/schedule.js");
  var desks = require("../js/desks.js");
  var built = scheduleMod.build(courseMod.lessons);
  var diagramPage = await open(390);
  await diagramPage.goto(base + "/index.html");
  var prior = courseMod.lessons.filter(function (lesson) { return lesson.index < courseMod.byId["diagram-compound"].index; }).map(function (lesson) { return lesson.id; });
  await diagramPage.evaluate(function (ids) {
    var data = JSON.parse(localStorage.getItem("standing-sentence.v3") || "{}");
    data.v = 3;
    data.lessons = data.lessons || {};
    ids.forEach(function (id) { data.lessons[id] = { done: true, at: Date.now() }; });
    localStorage.setItem("standing-sentence.v3", JSON.stringify(data));
  }, prior);
  await diagramPage.goto(base + "/index.html#/lesson/diagram-compound");
  await diagramPage.locator("svg.diagram-svg").waitFor();
  assert.ok(await diagramPage.locator('svg line[data-line="baseline"]').count() >= 2);
  assert.ok(await diagramPage.locator('svg line[data-line="compound-join"]').count() >= 1);
  await diagramPage.locator('[data-word="and"]').click();
  await diagramPage.locator('[data-hot="s1"]').click();
  await diagramPage.locator('[data-word="dog"]').click();
  await diagramPage.locator('[data-hot="v1"]').click();
  await diagramPage.locator('[data-word="barked"]').click();
  await diagramPage.locator('[data-hot="conj"]').click();
  await diagramPage.locator('[data-word="cat"]').click();
  await diagramPage.locator('[data-hot="s2"]').click();
  await diagramPage.locator('[data-word="hid"]').click();
  await diagramPage.locator('[data-hot="v2"]').click();
  await diagramPage.getByRole("button", { name: "Check this" }).click();
  var diagramFeedback = await diagramPage.locator(".feedback").innerText();
  assert.ok(/baseline|link|conjunction/i.test(diagramFeedback), diagramFeedback);
  await diagramPage.locator('[data-word="and"]').click();
  await diagramPage.locator('[data-hot="conj"]').click();
  await diagramPage.locator('[data-word="dog"]').click();
  await diagramPage.locator('[data-hot="s1"]').click();
  await diagramPage.locator('[data-word="barked"]').click();
  await diagramPage.locator('[data-hot="v1"]').click();
  await diagramPage.locator('[data-word="cat"]').click();
  await diagramPage.locator('[data-hot="s2"]').click();
  await diagramPage.locator('[data-word="hid"]').click();
  await diagramPage.locator('[data-hot="v2"]').click();
  await diagramPage.getByRole("button", { name: "Check this" }).click();
  assert.strictEqual(await diagramPage.locator("button", { hasText: "Next" }).isEnabled(), true);
  assert.strictEqual(await diagramPage.evaluate(function () { return document.documentElement.scrollWidth > window.innerWidth + 1; }), false);

  var assess = await open();
  var papers = built.weeks.concat(built.tests);
  for (var q = 0; q < papers.length; q++) {
    await assess.goto(base + "/assess.html");
    await assess.getByRole("button", { name: papers[q].title, exact: true }).click();
    assert.ok((await assess.locator(".fine").first().innerText()).indexOf(papers[q].title) !== -1, papers[q].id);
  }
  await assess.goto(base + "/assess.html");
  await assess.getByRole("button", { name: "Weekly quiz 1", exact: true }).click();
  var firstQuiz = built.weeks[0].items[0];
  if (firstQuiz.play.type === "choose") {
    var bad = firstQuiz.play.options.filter(function (option) { return !option.ok; })[0];
    await assess.getByRole("button", { name: bad.text, exact: true }).click();
  } else {
    await assess.getByRole("button", { name: "Check this" }).click();
  }
  await assess.locator("button", { hasText: "Next" }).click();
  await assess.goto(base + "/practice.html");
  var afterMiss = await assess.locator("main").innerText();
  assert.ok(afterMiss.indexOf("Nothing has slipped") === -1, afterMiss.slice(0, 160));

  var reports = await open();
  await reports.goto(base + "/reports.html");
  await reports.getByRole("button", { name: /Report 1/ }).click();
  await reports.locator('[data-desk-field="title"]').fill("River Notes");
  await reports.locator('[data-desk-field="draft1"]').fill("It was great. She is kind.");
  await reports.locator('[data-desk-field="draft2"]').fill("She returned the notebook and left before the thanks.");
  await reports.locator('[data-desk-field="finalText"]').fill("Mara returned the notebook.");
  await reports.locator('[data-desk-check="final"]').check();
  await reports.locator('[data-desk-field="finalText"]').fill("Mara returned the notebook before dinner.");
  assert.strictEqual(await reports.locator('[data-desk-check="final"]').isChecked(), false);
  await reports.getByRole("button", { name: "All five reports" }).click();
  await reports.getByRole("button", { name: /Report 2/ }).click();
  await reports.locator('[data-desk-field="title"]').fill("The Blue Gate");
  await reports.getByRole("button", { name: "All five reports" }).click();
  await reports.getByRole("button", { name: /Report 1/ }).click();
  assert.strictEqual(await reports.locator('[data-desk-field="title"]').inputValue(), "River Notes");
  await reports.reload();
  await reports.getByRole("button", { name: /Report 1/ }).click();
  assert.strictEqual(await reports.locator('[data-desk-field="draft1"]').inputValue(), "It was great. She is kind.");
  assert.strictEqual(await reports.locator('[data-desk-field="draft2"]').inputValue(), "She returned the notebook and left before the thanks.");
  assert.strictEqual(await reports.locator('[data-desk-field="finalText"]').inputValue(), "Mara returned the notebook before dinner.");
  assert.notStrictEqual(await reports.locator('[data-desk-field="draft1"]').inputValue(), await reports.locator('[data-desk-field="finalText"]').inputValue());

  var library = await open();
  await library.goto(base + "/library.html");
  await library.locator('[data-desk-field="question"]').fill("How do school gardens keep water?");
  for (var s = 0; s < 3; s++) {
    await library.locator('[data-desk-field="author-' + s + '"]').fill("Author " + s + " Lane");
    await library.locator('[data-desk-field="title-' + s + '"]').fill("Source " + s);
    await library.locator('[data-desk-field="year-' + s + '"]').fill("2020");
    await library.locator('[data-desk-field="note-' + s + '"]').fill("Note " + s + " says the soil stays damp.");
  }
  var outline = "I. Shade\n- Chips cover the soil.";
  await library.locator('[data-desk-field="prelim"]').fill(outline);
  await library.locator('[data-desk-field="finalOutline"]').fill("1. Water stays\nA. Students still water.");
  await library.locator('[data-desk-field="draft1"]').fill("First draft about Lane.");
  await library.locator('[data-desk-field="draft2"]').fill("Second draft about Lane with a change.");
  await library.locator('[data-desk-field="draft3"]').fill("Author 0 Lane says shade keeps water.\n\nAuthor 1 Lane says students still water.\n\nAuthor 2 Lane says the next rain sinks in.\n\nThe question is how the garden keeps water.\n\nThat is the close.");
  await library.getByRole("button", { name: "Check the structure I can see" }).click();
  var libraryNote = await library.locator("[data-desk-note]").innerText();
  assert.ok(libraryNote.indexOf("not a score of the writing") !== -1, libraryNote);
  await library.reload();
  assert.strictEqual(await library.locator('[data-desk-field="note-1"]').inputValue(), "Note 1 says the soil stays damp.");
  assert.strictEqual(await library.locator('[data-desk-field="draft2"]').inputValue(), "Second draft about Lane with a change.");
  var emptyCheck = desks.checkLibrary({ question: "Q", sources: [{ author: "A", title: "T", year: "1" }], notes: {}, prelim: "no hierarchy", finalOutline: "", draft1: "a", draft2: "a", draft3: "a" });
  assert.strictEqual(emptyCheck.ok, false);
  assert.ok(emptyCheck.errors.some(function (line) { return line.indexOf("Notes") !== -1; }));
  var sameFinal = desks.checkLibrary({
    question: "Q",
    sources: [
      { author: "Ann Lane", title: "T", year: "1" },
      { author: "Bo Lane", title: "U", year: "2" },
      { author: "Cy Lane", title: "V", year: "3" }
    ],
    notes: { 0: "n", 1: "n", 2: "n" },
    prelim: "I. Shade\n- chips",
    finalOutline: "1. Water\nA. still water",
    draft1: "first",
    draft2: "second",
    draft3: "second"
  });
  assert.strictEqual(sameFinal.ok, false);
  assert.ok(sameFinal.errors.some(function (line) { return line.indexOf("identical to the second") !== -1; }));
  var thinFinal = desks.checkLibrary({
    question: "Q",
    sources: [
      { author: "Ann Lane", title: "T", year: "1" },
      { author: "Bo Lane", title: "U", year: "2" },
      { author: "Cy Lane", title: "V", year: "3" }
    ],
    notes: { 0: "n", 1: "n", 2: "n" },
    prelim: "I. Shade\n- chips",
    finalOutline: "1. Water\nA. still water",
    draft1: "first",
    draft2: "second",
    draft3: "Final names Lane."
  });
  assert.strictEqual(thinFinal.ok, false);
  assert.ok(thinFinal.errors.some(function (line) { return line.indexOf("five paragraphs") !== -1; }));
  assert.ok(thinFinal.errors.some(function (line) { return line.indexOf("does not judge") !== -1; }));
  var laneOnce = desks.checkLibrary({
    question: "Q",
    sources: [
      { author: "Ann Lane", title: "T", year: "1" },
      { author: "Bo Lane", title: "U", year: "2" },
      { author: "Cy Lane", title: "V", year: "3" }
    ],
    notes: { 0: "n", 1: "n", 2: "n" },
    prelim: "I. Shade\n- chips",
    finalOutline: "1. Water\nA. still water",
    draft1: "first",
    draft2: "second",
    draft3: "One names Lane.\n\nTwo.\n\nThree.\n\nFour.\n\nFive."
  });
  assert.strictEqual(laneOnce.ok, false);
  assert.ok(laneOnce.errors.filter(function (line) { return line.indexOf("full name") !== -1; }).length === 3);
  var held = desks.checkLibrary({
    question: "Q",
    sources: [
      { author: "Ann Lane", title: "T", year: "1" },
      { author: "Bo Lane", title: "U", year: "2" },
      { author: "Cy Lane", title: "V", year: "3" }
    ],
    notes: { 0: "n", 1: "n", 2: "n" },
    prelim: "I. Shade\n- chips",
    finalOutline: "1. Water\nA. still water",
    draft1: "first",
    draft2: "second",
    draft3: "Ann Lane wrote this.\n\nBo Lane measured it.\n\nCy Lane checked the stems.\n\nThe garden kept water.\n\nThat is the close."
  });
  assert.strictEqual(held.ok, true, held.errors && held.errors.join(" | "));
  assert.ok(held.note.indexOf("second draft different in wording from the first") !== -1);
  assert.ok(held.note.indexOf("final copy different in wording from the second") !== -1);
  assert.ok(held.note.indexOf("five blank-line paragraphs") !== -1);
  assert.ok(held.note.indexOf("faithful paraphrase") !== -1);
  assert.ok(held.note.indexOf("trustworthy") !== -1);
  assert.strictEqual(held.note.indexOf("three different drafts"), -1);

  assert.deepStrictEqual(errors, []);
  await browser.close();
  server.close();
  console.log("browser ok");
})().catch(function (err) {
  console.error(err);
  process.exit(1);
});
