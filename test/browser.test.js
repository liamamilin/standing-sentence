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

  assert.deepStrictEqual(errors, []);
  await browser.close();
  server.close();
  console.log("browser ok");
})().catch(function (err) {
  console.error(err);
  process.exit(1);
});
