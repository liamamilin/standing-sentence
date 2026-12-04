import { stages, lessons, lessonById, neighborLessons, glossary, memoryCards, diagnostic } from "./data/curriculum.js";
import { createStore } from "./store.js";
import { mountToy } from "./toys/index.js";
import { escapeHtml } from "./toys/balance.js";

const store = createStore();
const main = document.getElementById("main");
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("backdrop");
const sidebarNav = document.getElementById("sidebar-nav");
const sidebarProgress = document.getElementById("sidebar-progress");
const memoryBadge = document.getElementById("memory-due-badge");
const crumb = document.getElementById("topbar-crumb");

function closeDrawer() {
  sidebar.classList.remove("open");
  backdrop.classList.remove("open");
}

document.getElementById("open-sidebar")?.addEventListener("click", () => {
  sidebar.classList.add("open");
  backdrop.classList.add("open");
});
document.getElementById("close-sidebar")?.addEventListener("click", closeDrawer);
backdrop?.addEventListener("click", closeDrawer);

function currentRoute() {
  const hash = location.hash || "#/home";
  if (hash.startsWith("#/lesson/")) return { view: "lesson", id: hash.slice("#/lesson/".length) };
  if (hash === "#/memory") return { view: "memory" };
  if (hash === "#/diagnostic") return { view: "diagnostic" };
  if (hash === "#/glossary") return { view: "glossary" };
  return { view: "home" };
}

function renderSidebar(route) {
  const done = store.doneCount();
  const total = lessons.length;
  const pct = Math.round((done / total) * 100);
  sidebarProgress.innerHTML = `
    <div style="display:flex;justify-content:space-between;">
      <span><strong>${done} / ${total}</strong> concepts mastered</span>
      <span>${pct}%</span>
    </div>
    <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>
  `;

  const blind = store.blindspotCount(memoryCards);
  const due = store.dueMemoryCount(memoryCards);
  memoryBadge.textContent = blind > 0 ? `⚠ ${blind}` : (due > 0 ? String(due) : "");

  sidebarNav.innerHTML = stages.map((stage) => `
    <div class="stage-group">
      <div class="stage-label">
        <span>Stage ${stage.id} · ${escapeHtml(stage.title)}</span>
      </div>
      ${stage.lessons.map((l) => {
        const isDone = store.isDone(l.id);
        const isActive = route.view === "lesson" && route.id === l.id;
        return `
          <a href="#/lesson/${escapeHtml(l.id)}" class="nav-item${isDone ? " done" : ""}${isActive ? " active" : ""}" data-nav>
            <span class="nav-dot">${isDone ? "✓" : l.num}</span>
            <span>${escapeHtml(l.title)}</span>
          </a>
        `;
      }).join("")}
    </div>
  `).join("");

  document.querySelectorAll(".sidebar-tools .tool-link").forEach((a) => {
    const href = a.getAttribute("href");
    a.classList.toggle("active", href === `#/${route.view}`);
  });

  sidebarNav.querySelectorAll("[data-nav]").forEach((a) => a.addEventListener("click", closeDrawer));
}

function renderHome() {
  crumb.textContent = "Standing Sentence · Home";
  const nextLesson = lessons.find((l) => !store.isDone(l.id)) || lessons[0];
  const done = store.doneCount();

  const bottlenecks = [
    { q: "Sentences tip or crash?", sub: "Fragments, run-ons, comma splices, hidden subjects", href: "#/lesson/standing-thought" },
    { q: "Same word, different job?", sub: "Eight parts of speech, pronoun case, linking verbs", href: "#/lesson/eight-word-jobs" },
    { q: "DO / IO / PN / PA blurry?", sub: "Complements vs. modifiers & live SVG diagramming", href: "#/lesson/objects-and-complements" },
    { q: "Capitals & commas feel random?", sub: "Reader signals, semicolons, possessives, fewer/less", href: "#/lesson/capitalization-signals" },
    { q: "Paragraphs & research messy?", sub: "Unity, transitions, letters, outlines & 5-paragraph flow", href: "#/lesson/paragraph-architecture" }
  ];

  main.innerHTML = `
    <section class="hero">
      <span class="eyebrow">Cognitive-First · Grade 5 Language Lab</span>
      <h1>Build the model first. Earn the grammar terms second.</h1>
      <p class="hero-lead">
        Every lesson starts with a zero-jargon intuition probe and an interactive lab.
        See what breaks, separate derivable mechanisms from arbitrary conventions, and verify with unfamiliar counterexamples.
      </p>
      <div class="seed-trio">
        <div class="seed-line"><span>The dog.</span><span class="seed-tag tip">Tips · Focus only</span></div>
        <div class="seed-line"><span>The dog is sleeping.</span><span class="seed-tag stand">Stands · Focus + News</span></div>
        <div class="seed-line"><span>The dog is sleeping under the table.</span><span class="seed-tag grow">Grows · Extra Detail</span></div>
      </div>
      <div class="hero-cta">
        <a href="#/lesson/${escapeHtml(nextLesson.id)}" class="btn-primary" style="display:inline-block;padding:0.65rem 1.2rem;border-radius:8px;text-decoration:none;">
          ${done > 0 ? `Continue: ${escapeHtml(nextLesson.title)} →` : "Start Stage 1 →"}
        </a>
        <a href="#/diagnostic" class="pill-btn" style="padding:0.6rem 1rem;">🩺 2-Min Bottleneck Checkup</a>
        <a href="#/memory" class="pill-btn" style="padding:0.6rem 1rem;">⚡ Memory Deck (${memoryCards.length})</a>
      </div>
    </section>

    <section class="bottleneck-box">
      <h2>Jump Straight to Your Current Bottleneck · 按卡点直达</h2>
      <div class="bottleneck-grid">
        ${bottlenecks.map((b) => `
          <a href="${b.href}" class="bottleneck-btn">
            <strong>${escapeHtml(b.q)}</strong>
            <span>${escapeHtml(b.sub)}</span>
          </a>
        `).join("")}
      </div>
    </section>

    <section class="stage-cards">
      ${stages.map((stage) => `
        <article class="stage-card">
          <div class="stage-card-head">
            <h2>Stage ${stage.id}: ${escapeHtml(stage.title)} <span class="zh-mini">${escapeHtml(stage.zh)}</span></h2>
            <span style="font-size:0.78rem;color:var(--ink-faint);">${stage.lessons.filter((l) => store.isDone(l.id)).length}/${stage.lessons.length}</span>
          </div>
          <p>${escapeHtml(stage.summary)}</p>
          <div class="lesson-pills">
            ${stage.lessons.map((l) => `
              <a href="#/lesson/${escapeHtml(l.id)}" class="lesson-pill${store.isDone(l.id) ? " done" : ""}">
                <span>${store.isDone(l.id) ? "✓" : l.num + "."}</span>
                <span>${escapeHtml(l.title)}</span>
              </a>
            `).join("")}
          </div>
        </article>
      `).join("")}
    </section>
  `;
}

function normalizeAnswer(str, caseSensitive = false) {
  const cleaned = String(str || "").trim().replace(/\s+/g, " ");
  return caseSensitive ? cleaned : cleaned.toLowerCase();
}

function renderLesson(id) {
  const lesson = lessonById(id);
  if (!lesson) {
    renderHome();
    return;
  }
  const { prev, next } = neighborLessons(lesson.id);
  crumb.textContent = `Stage ${lesson.stageId} · ${lesson.num}. ${lesson.title}`;

  const alreadyMastered = store.isDone(lesson.id);
  let probePick = null;
  let modelUnlocked = alreadyMastered;
  let toyDone = alreadyMastered;
  let formalRevealed = alreadyMastered;
  let transferPick = null;
  let transferDone = alreadyMastered;
  const produceValues = {};
  const produceResults = {};

  function tryAutoMaster() {
    if (toyDone && transferDone && !store.isDone(lesson.id)) {
      store.markDone(lesson.id);
      renderSidebar(currentRoute());
      const doneBtn = document.getElementById("toggle-done-btn");
      if (doneBtn) {
        doneBtn.textContent = "✓ Mastered (Undo)";
        doneBtn.classList.remove("btn-primary");
      }
    }
  }

  main.innerHTML = `
    <article>
      <header class="lesson-header">
        <div class="lesson-meta">
          <span>Stage ${lesson.stageId} · ${escapeHtml(lesson.stageTitle)}</span>
          <span>·</span>
          <span>Lesson ${lesson.num} of ${lessons.length}</span>
        </div>
        <h1>${escapeHtml(lesson.title)}</h1>
        <p class="lesson-question">${escapeHtml(lesson.question)}</p>
      </header>

      <section class="probe-card" id="probe-mount"></section>

      <div id="model-wrap"></div>

      <section id="formal-mount"></section>

      <section id="produce-mount"></section>

      <section class="transfer-card" id="transfer-mount"></section>

      <footer class="lesson-footer">
        <div>
          ${prev ? `<a href="#/lesson/${escapeHtml(prev.id)}" class="pill-btn">← ${prev.num}. ${escapeHtml(prev.title)}</a>` : `<a href="#/home" class="pill-btn">← Home</a>`}
        </div>
        <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;">
          <button type="button" id="toggle-done-btn" class="${store.isDone(lesson.id) ? "" : "btn-primary"}">
            ${store.isDone(lesson.id) ? "✓ Mastered (Undo)" : "Mark Mastered ✓"}
          </button>
          ${next ? `<a href="#/lesson/${escapeHtml(next.id)}" class="btn-primary" style="display:inline-block;padding:0.5rem 0.95rem;border-radius:8px;text-decoration:none;">Next: ${escapeHtml(next.title)} →</a>` : `<a href="#/diagnostic" class="btn-primary" style="display:inline-block;padding:0.5rem 0.95rem;border-radius:8px;text-decoration:none;">Take Sentence Checkup →</a>`}
        </div>
      </footer>
    </article>
  `;

  function renderModelSection() {
    const wrap = document.getElementById("model-wrap");
    if (!modelUnlocked) {
      wrap.innerHTML = `
        <div class="formal-gate">
          <p><strong>Step 2 · Build the Model:</strong> Answer the 10-second intuition probe above first so the examples below don't spoil your guess.</p>
          <button type="button" id="skip-probe-btn">Skip Probe →</button>
        </div>
      `;
      document.getElementById("skip-probe-btn")?.addEventListener("click", () => {
        modelUnlocked = true;
        renderModelSection();
      });
      return;
    }

    wrap.innerHTML = `
      <section class="tension-box" aria-label="Original problem and constraint">
        <p class="tension-row"><span class="tension-label">Starting Point</span>${escapeHtml(lesson.tension.already)}</p>
        <p class="tension-row"><span class="tension-label">Constraint</span>${escapeHtml(lesson.tension.stuck)}</p>
        <p class="tension-row"><span class="tension-label">Model</span><strong>${escapeHtml(lesson.tension.growth)}</strong></p>
      </section>

      <section class="contrast-grid" aria-label="Boundary contrasts">
        ${lesson.contrasts.map((c) => `
          <div class="contrast-card ${escapeHtml(c.kind || "")}">
            <div class="contrast-tag">${escapeHtml(c.tag)}</div>
            <p class="contrast-sentence">${escapeHtml(c.sentence)}</p>
            <p class="contrast-note">${escapeHtml(c.note)}</p>
          </div>
        `).join("")}
      </section>

      <section class="toy-card" id="toy-mount"></section>
    `;

    const toyMount = document.getElementById("toy-mount");
    mountToy(toyMount, lesson.toy, () => {
      toyDone = true;
      if (!formalRevealed) {
        formalRevealed = true;
        renderFormal();
      }
      tryAutoMaster();
    });
  }

  function renderProbe() {
    const mount = document.getElementById("probe-mount");
    const pr = lesson.probe;
    if (!pr) {
      mount.style.display = "none";
      modelUnlocked = true;
      return;
    }
    mount.innerHTML = `
      <span class="beat-kicker">Step 1 · Intuition Probe (Look Before We Name)</span>
      <p class="probe-prompt">${escapeHtml(pr.prompt)}</p>
      <div class="choice-list">
        ${pr.options.map((opt, idx) => {
          let cls = "choice-btn";
          if (probePick === idx) cls += opt.ok ? " right" : " wrong";
          return `<button type="button" class="${cls}" data-pr="${idx}">${escapeHtml(opt.text)}</button>`;
        }).join("")}
      </div>
      ${probePick !== null ? `<div class="feedback ${pr.options[probePick].ok ? "ok" : "info"}">${escapeHtml(pr.options[probePick].why)}</div>` : ""}
    `;
    mount.querySelectorAll("[data-pr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        probePick = Number(btn.getAttribute("data-pr"));
        const wasLocked = !modelUnlocked;
        modelUnlocked = true;
        renderProbe();
        if (wasLocked) renderModelSection();
      });
    });
  }

  function renderFormal() {
    const mount = document.getElementById("formal-mount");
    if (!formalRevealed) {
      mount.innerHTML = `
        <div class="formal-gate">
          <p><strong>Step 3 · Model Before Formalism:</strong> Complete the interactive lab above first, then reveal the compressed rule & formal terms.</p>
          <button type="button" class="btn-primary" id="reveal-formal-btn">Reveal Formal Compression →</button>
        </div>
      `;
      document.getElementById("reveal-formal-btn")?.addEventListener("click", () => {
        formalRevealed = true;
        renderFormal();
      });
      return;
    }

    mount.innerHTML = `
      <section class="rule-card">
        <h2>Step 3 · Formal Compression (Derivable Mechanism)</h2>
        <p class="rule-main">${escapeHtml(lesson.rule)}</p>
        ${lesson.convention ? `
          <div class="convention-box">
            <strong>Convention · Memorize Directly</strong>
            ${escapeHtml(lesson.convention)}
          </div>
        ` : ""}
        <div class="memory-anchor"><strong>⚡ Memory Anchor:</strong>${escapeHtml(lesson.anchor)}</div>
        <div class="term-pills">
          ${(lesson.terms || []).map((t) => `
            <span class="term-pill" title="${escapeHtml(t.def)}">
              <span class="en">${escapeHtml(t.en)}</span>
              <span class="zh">${escapeHtml(t.zh)}</span>
            </span>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderProduce() {
    const mount = document.getElementById("produce-mount");
    const prod = lesson.produce;
    if (!prod) { mount.innerHTML = ""; return; }
    mount.innerHTML = `
      <section class="produce-card">
        <h2>Active Generation · ${escapeHtml(prod.title)}</h2>
        <p style="margin:0;font-size:0.92rem;color:var(--ink-soft);">${escapeHtml(prod.prompt)}</p>
        <div class="produce-list">
          ${prod.items.map((item, i) => {
            const val = produceValues[i] || "";
            const res = produceResults[i];
            const cls = res ? (res.ok ? "produce-input ok" : "produce-input bad") : "produce-input";
            return `
              <div class="produce-row">
                <label for="prod-${i}">${escapeHtml(item.label)}</label>
                <input id="prod-${i}" class="${cls}" type="text" data-prod="${i}" value="${escapeHtml(val)}" placeholder="${escapeHtml(item.placeholder || "")}" autocomplete="off" spellcheck="false">
                ${res ? `<span class="produce-note ${res.ok ? "ok" : "bad"}">${escapeHtml(res.text)}</span>` : ""}
              </div>
            `;
          }).join("")}
        </div>
        <button type="button" class="btn-primary" id="check-produce-btn">Check My Output</button>
      </section>
    `;

    mount.querySelectorAll("[data-prod]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const i = Number(e.target.getAttribute("data-prod"));
        produceValues[i] = e.target.value;
        delete produceResults[i];
      });
    });

    document.getElementById("check-produce-btn")?.addEventListener("click", () => {
      prod.items.forEach((item, i) => {
        const caseSensitive = item.mode === "runon-fix";
        const got = normalizeAnswer(produceValues[i], caseSensitive);
        const ok = item.accepts.some((acc) => normalizeAnswer(acc, caseSensitive) === got);
        produceResults[i] = { ok, text: ok ? item.okWhy : item.missWhy };
      });
      renderProduce();
    });
  }

  function renderTransfer() {
    const mount = document.getElementById("transfer-mount");
    const tr = lesson.transfer;
    const pickedOpt = transferPick !== null ? tr.options[transferPick] : null;
    mount.innerHTML = `
      <h2>Step 4 · Variant & Counterexample Check (No Spoilers)</h2>
      <p style="margin:0;font-weight:600;">${escapeHtml(tr.prompt)}</p>
      <div class="choice-list">
        ${tr.options.map((opt, idx) => {
          let cls = "choice-btn";
          if (transferPick === idx) cls += opt.ok ? " right" : " wrong";
          return `<button type="button" class="${cls}" data-tr="${idx}">${escapeHtml(opt.text)}</button>`;
        }).join("")}
      </div>
      ${pickedOpt ? `<div class="feedback ${pickedOpt.ok ? "ok" : "bad"}">${escapeHtml(pickedOpt.why)}${pickedOpt.ok && !toyDone ? " (Finish the interactive lab above to auto-complete mastery!)" : ""}</div>` : ""}
      ${pickedOpt && !pickedOpt.ok && tr.repair ? `
        <div class="repair-box">
          <strong>↺ Repair Upstream — Missing Causal Link</strong>
          <div>${escapeHtml(tr.repair)}</div>
          <div style="margin-top:0.55rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button type="button" id="jump-lab-btn">↑ Re-test in Lab</button>
            <button type="button" id="retry-tr-btn">Try Another Choice</button>
          </div>
        </div>
      ` : ""}
    `;
    mount.querySelectorAll("[data-tr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        transferPick = Number(btn.getAttribute("data-tr"));
        if (tr.options[transferPick].ok) {
          transferDone = true;
          formalRevealed = true;
          renderFormal();
          tryAutoMaster();
        }
        renderTransfer();
      });
    });
    document.getElementById("jump-lab-btn")?.addEventListener("click", () => {
      if (!modelUnlocked) {
        modelUnlocked = true;
        renderModelSection();
      }
      document.getElementById("toy-mount")?.scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("retry-tr-btn")?.addEventListener("click", () => {
      transferPick = null;
      renderTransfer();
    });
  }

  renderProbe();
  renderModelSection();
  renderFormal();
  renderProduce();
  renderTransfer();

  document.getElementById("toggle-done-btn")?.addEventListener("click", () => {
    store.toggleDone(lesson.id);
    renderSidebar(currentRoute());
    const btn = document.getElementById("toggle-done-btn");
    const isDone = store.isDone(lesson.id);
    btn.textContent = isDone ? "✓ Mastered (Undo)" : "Mark Mastered ✓";
    btn.classList.toggle("btn-primary", !isDone);
  });
}

function renderMemoryDeck() {
  crumb.textContent = "Rapid Memory Deck · Confidence Calibration";
  const priority = { blindspot: 0, shaky: 1, new: 2, solid: 3 };
  const queue = [...memoryCards].sort((a, b) => priority[store.memoryStatus(a.id)] - priority[store.memoryStatus(b.id)]);
  let idx = 0;
  let confidence = null; // "sure" | "guess"

  function draw() {
    const blind = store.blindspotCount(memoryCards);
    const due = store.dueMemoryCount(memoryCards);
    const solidCount = memoryCards.length - due;
    if (!queue.length) return;
    const card = queue[idx % queue.length];
    const status = store.memoryStatus(card.id);

    main.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-meta">
          <span>⚡ Metacognitive Recall</span>
          <span>·</span>
          <span>${blind > 0 ? `⚠ ${blind} blind spot${blind > 1 ? "s" : ""} · ` : ""}${due - blind} shaky/new · ${solidCount} solid</span>
        </div>
        <h1>Rapid Memory Deck</h1>
        <p class="lesson-question">Rate your confidence BEFORE revealing. High-confidence misses are flagged as Blind Spots and brought back first.</p>
      </header>

      <section class="flashcard">
        <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap;justify-content:center;">
          <span class="toy-badge">Stage ${card.stageId} · ${escapeHtml(card.lessonTitle)}</span>
          ${status === "blindspot" ? `<span class="blindspot-badge">⚠ Blind Spot</span>` : ""}
          ${status === "solid" ? `<span class="mission-pill done">✓ Solid</span>` : ""}
        </div>
        <p class="flash-front">${escapeHtml(card.front)}</p>
        <p class="flash-q">${escapeHtml(card.q)}</p>
        ${confidence ? `
          <div class="flash-answer">
            <p style="margin:0 0 0.9rem;font-weight:600;color:var(--teal-ink);">${escapeHtml(card.back)}</p>
            <p class="conf-prompt">You felt <strong>${confidence === "sure" ? "Sure" : "Guessing"}</strong>. Did your mental answer match?</p>
            <div class="flash-actions">
              <button type="button" data-outcome="miss">${confidence === "sure" ? "Missed It → Flag Blind Spot ⚠" : "Missed It (Keep Shaky)"}</button>
              <button type="button" class="btn-primary" data-outcome="hit">${confidence === "sure" ? "Got It Right → Solid ✓" : "Got It Right (Lucky → Keep Shaky)"}</button>
            </div>
          </div>
        ` : `
          <p class="conf-prompt">Answer in your head first, then pick your confidence to reveal:</p>
          <div class="flash-actions">
            <button type="button" data-conf="guess">Just Guessing · Reveal</button>
            <button type="button" class="btn-primary" data-conf="sure">I'm Sure · Reveal</button>
          </div>
        `}
      </section>

      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.86rem;color:var(--ink-soft);">
        <span>Card ${(idx % queue.length) + 1} of ${queue.length}</span>
        <a href="#/lesson/${escapeHtml(card.lessonId)}">Open full lesson →</a>
      </div>
    `;

    main.querySelectorAll("[data-conf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        confidence = btn.getAttribute("data-conf");
        draw();
      });
    });

    main.querySelectorAll("[data-outcome]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hit = btn.getAttribute("data-outcome") === "hit";
        let nextStatus = "shaky";
        if (confidence === "sure" && hit) nextStatus = "solid";
        else if (confidence === "sure" && !hit) nextStatus = "blindspot";
        else nextStatus = "shaky";
        store.rateMemory(card.id, nextStatus);
        renderSidebar(currentRoute());
        idx += 1;
        confidence = null;
        draw();
      });
    });
  }

  draw();
}

function renderDiagnostic() {
  crumb.textContent = "Sentence Checkup";
  let idx = 0;
  let score = 0;
  let picked = null;
  const results = [];

  function draw() {
    if (idx >= diagnostic.questions.length) {
      const rank = diagnostic.rank(score, diagnostic.questions.length);
      store.saveDiagnostic({ score, total: diagnostic.questions.length, rank: rank.title });
      const bar = results.map((ok) => (ok ? "■" : "□")).join(" ");
      const cardText = [
        "┌──────────────────────────────────────────┐",
        "│      STANDING SENTENCE · CHECKUP         │",
        "└──────────────────────────────────────────┘",
        `Score : ${score} / ${diagnostic.questions.length}   [${bar}]`,
        `Rank  : ${rank.title}`,
        `Note  : ${rank.tagline}`
      ].join("\n");

      main.innerHTML = `
        <header class="lesson-header">
          <div class="lesson-meta"><span>🩺 Result Card</span></div>
          <h1>${escapeHtml(rank.title)}</h1>
          <p class="lesson-question">${escapeHtml(rank.tagline)}</p>
        </header>
        <pre class="license-card" id="license-text">${escapeHtml(cardText)}</pre>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn-primary" id="retry-diag">Take Again</button>
          <a href="#/home" class="pill-btn">Back to Map</a>
        </div>
      `;

      document.getElementById("retry-diag")?.addEventListener("click", () => {
        idx = 0; score = 0; picked = null; results.length = 0;
        draw();
      });
      return;
    }

    const q = diagnostic.questions[idx];
    main.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-meta"><span>🩺 Sentence Checkup</span><span>·</span><span>Trap ${idx + 1} of ${diagnostic.questions.length}</span></div>
        <h1>${escapeHtml(diagnostic.title)}</h1>
        <p class="lesson-question">${escapeHtml(diagnostic.subtitle)}</p>
      </header>

      <section class="toy-card">
        <p style="font-family:var(--font-serif);font-size:1.25rem;margin:0 0 1rem;">${escapeHtml(q.prompt)}</p>
        <div class="choice-list">
          ${q.options.map((opt, i) => {
            let cls = "choice-btn";
            if (picked === i) cls += opt.ok ? " right" : " wrong";
            return `<button type="button" class="${cls}" data-opt="${i}">${escapeHtml(opt.text)}</button>`;
          }).join("")}
        </div>
        ${picked !== null ? `
          <div class="feedback ${q.options[picked].ok ? "ok" : "bad"}">${escapeHtml(q.options[picked].why)}</div>
          <div style="margin-top:0.85rem;">
            <button type="button" class="btn-primary" data-next>${idx + 1 === diagnostic.questions.length ? "See My License →" : "Next Trap →"}</button>
          </div>
        ` : ""}
      </section>
    `;

    main.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (picked !== null) return;
        picked = Number(btn.getAttribute("data-opt"));
        const ok = !!q.options[picked].ok;
        if (ok) score += 1;
        results.push(ok);
        draw();
      });
    });

    main.querySelector("[data-next]")?.addEventListener("click", () => {
      idx += 1;
      picked = null;
      draw();
    });
  }

  draw();
}

function renderGlossary() {
  crumb.textContent = "Bilingual Term Index · 术语表";
  let query = "";

  function draw() {
    const q = query.trim().toLowerCase();
    const filtered = glossary.filter((g) =>
      !q ||
      g.en.toLowerCase().includes(q) ||
      g.zh.toLowerCase().includes(q) ||
      g.def.toLowerCase().includes(q)
    );

    main.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-meta"><span>📖 Bilingual Reference</span><span>·</span><span>${glossary.length} Terms</span></div>
        <h1>Term Index <span class="zh-mini" style="font-size:1.1rem;">双语语法术语表</span></h1>
        <p class="lesson-question">Every formal English grammar term with its concise Chinese gloss and direct link back to its lab.</p>
      </header>
      <input type="search" class="search-input" id="gloss-search" placeholder="Search English or Chinese term (e.g. predicate, 补语, comma splice)..." value="${escapeHtml(query)}">
      <div class="glossary-grid">
        ${filtered.map((g) => `
          <div class="glossary-row">
            <div>
              <strong>${escapeHtml(g.en)}</strong>
              <span class="zh">${escapeHtml(g.zh)}</span>
            </div>
            <a href="#/lesson/${escapeHtml(g.lessonId)}" style="font-size:0.82rem;">Stage ${g.stageId}: ${escapeHtml(g.lessonTitle)} →</a>
            <p>${escapeHtml(g.def)}</p>
          </div>
        `).join("") || `<p style="color:var(--ink-soft);">No matching terms.</p>`}
      </div>
    `;

    const input = document.getElementById("gloss-search");
    input?.addEventListener("input", (e) => {
      query = e.target.value;
      const pos = e.target.selectionStart;
      draw();
      const again = document.getElementById("gloss-search");
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
  }

  draw();
}

function route() {
  const r = currentRoute();
  renderSidebar(r);
  if (r.view === "lesson") renderLesson(r.id);
  else if (r.view === "memory") renderMemoryDeck();
  else if (r.view === "diagnostic") renderDiagnostic();
  else if (r.view === "glossary") renderGlossary();
  else renderHome();
  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("hashchange", route);
route();
