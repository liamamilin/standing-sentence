import { escapeHtml } from "./balance.js";

const ROLE_EXPLAIN = {
  s: "Subject sits left of the vertical divider on the baseline.",
  s1: "First clause subject sits left of the top vertical divider.",
  s2: "Second clause subject sits left of the bottom vertical divider.",
  v: "Verb sits right of the vertical divider on the baseline.",
  v1: "First clause verb sits right of the top vertical divider.",
  v2: "Second clause verb sits right of the bottom vertical divider.",
  do: "Direct object sits on the baseline after a vertical bar that stops at the line.",
  io: "Indirect object hangs on a slant directly under the verb.",
  pn: "Predicate nominative follows a slanted bar pointing back toward the subject.",
  pa: "Predicate adjective follows a slanted bar pointing back toward the subject.",
  prep: "Preposition sits on the diagonal slant under the word its phrase modifies.",
  op: "Object of the preposition sits on the horizontal tail after the preposition.",
  adj: "Adjective hangs on a diagonal slant under the noun it modifies.",
  adv: "Adverb hangs on a diagonal slant under the verb/adjective it modifies.",
  conj: "Coordinating conjunction sits on the dashed bridge connecting the two baselines.",
  ij: "Interjection floats on its own line above the baseline — outside the clause."
};

export function buildDiagramGeometry(layout, slots) {
  const ids = new Set(slots.map((s) => s.id));
  const lines = [];
  const places = [];
  const addLine = (x1, y1, x2, y2, cls = "") => lines.push({ x1, y1, x2, y2, cls });
  const addPlace = (id, x, y, mod = false) => {
    const slot = slots.find((s) => s.id === id);
    if (slot) places.push({ id, x, y, mod, hint: slot.hint || id.toUpperCase() });
  };

  if (layout === "compound") {
    addLine(40, 82, 290, 82);
    addLine(145, 62, 145, 102);
    addLine(40, 178, 290, 178);
    addLine(145, 158, 145, 198);
    addLine(290, 82, 340, 82);
    addLine(340, 82, 340, 178, "mod-line");
    addLine(290, 178, 340, 178);
    addPlace("s1", 52, 50);
    addPlace("v1", 160, 50);
    addPlace("s2", 52, 146);
    addPlace("v2", 160, 146);
    addPlace("conj", 352, 114);
    if (ids.has("ij")) {
      addLine(40, 32, 122, 32, "mod-line");
      addPlace("ij", 44, 4, true);
    }
    return { width: 450, height: 220, lines, places };
  }

  const y = 92;
  const endX = (ids.has("do") || ids.has("pn") || ids.has("pa")) ? 430 : 310;
  addLine(35, y, endX, y);
  addLine(155, y - 22, 155, y + 22);
  addPlace("s", 48, y - 34);
  addPlace("v", 172, y - 34);

  if (ids.has("do")) {
    addLine(290, y - 22, 290, y);
    addPlace("do", 306, y - 34);
  }
  if (ids.has("pn") || ids.has("pa")) {
    const cid = ids.has("pn") ? "pn" : "pa";
    addLine(285, y, 305, y - 26);
    addPlace(cid, 312, y - 34);
  }
  if (ids.has("io")) {
    addLine(205, y, 225, y + 48);
    addLine(225, y + 48, 320, y + 48);
    addPlace("io", 230, y + 18);
  }
  if (ids.has("prep")) {
    const anchorX = layout === "prep-adj" ? 95 : 225;
    addLine(anchorX, y, anchorX + 36, y + 54, "mod-line");
    addLine(anchorX + 36, y + 54, anchorX + 145, y + 54, "mod-line");
    addPlace("prep", anchorX - 6, y + 18, true);
    addPlace("op", anchorX + 46, y + 22, true);
  }
  if (ids.has("adj")) {
    addLine(88, y, 118, y + 48, "mod-line");
    addPlace("adj", 60, y + 50, true);
  }
  if (ids.has("adv")) {
    addLine(218, y, 248, y + 48, "mod-line");
    addPlace("adv", 200, y + 50, true);
  }
  if (ids.has("ij")) {
    addLine(35, 30, 120, 30, "mod-line");
    addPlace("ij", 38, 2, true);
  }

  return { width: 470, height: 196, lines, places };
}

export function mountDiagramLab(container, toy, onComplete) {
  let taskIdx = 0;
  let pickedWord = null;
  let filled = {};
  let skeletonOnly = false;
  let feedback = null;

  function currentTask() {
    return toy.tasks[taskIdx];
  }

  function render() {
    const task = currentTask();
    const geom = buildDiagramGeometry(task.layout, task.slots);
    const usedWords = new Set(Object.values(filled));
    const hasMods = geom.places.some((p) => p.mod);

    const svgLines = geom.lines.map((l) => {
      const dash = l.cls === "mod-line" && task.layout === "compound" ? ' stroke-dasharray="5 4"' : "";
      const modCls = l.cls === "mod-line" ? ' class="mod-line mod-group"' : "";
      return `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}"${modCls}${dash} />`;
    }).join("");

    const svgSlots = geom.places.map((p) => {
      const val = filled[p.id] || "";
      const modCls = p.mod ? " mod-group" : "";
      const rectCls = `diag-slot${val ? " filled" : ""}${pickedWord && !val ? " selected-target" : ""}`;
      return `
        <g class="${modCls}" transform="translate(${p.x} ${p.y})">
          <rect class="${rectCls}" width="92" height="28" rx="6" data-slot="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="${escapeHtml(p.hint)}" />
          <text class="diag-word" x="46" y="19" text-anchor="middle">${escapeHtml(val)}</text>
          ${!val ? `<text class="diag-hint" x="46" y="18" text-anchor="middle">${escapeHtml(p.hint)}</text>` : ""}
        </g>
      `;
    }).join("");

    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">Live Sentence Diagrammer</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt"><strong>Sentence ${taskIdx + 1}/${toy.tasks.length}:</strong> "${escapeHtml(task.sentence)}" — Pick a word, then click its structural spot.</p>
      <div class="diagram-wrap">
        <svg class="diagram-svg${skeletonOnly ? " skeleton-only" : ""}" viewBox="0 0 ${geom.width} ${geom.height}">
          ${svgLines}
          ${svgSlots}
        </svg>
      </div>
      <div class="word-bank">
        ${task.bank.map((w) => `
          <button type="button" class="bank-chip${pickedWord === w ? " picked" : ""}${usedWords.has(w) ? " used" : ""}" data-word="${escapeHtml(w)}">${escapeHtml(w)}</button>
        `).join("")}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
        <button type="button" class="btn-primary" data-check>Check Diagram</button>
        <button type="button" data-clear>Clear</button>
        ${hasMods ? `<button type="button" data-skeleton>${skeletonOnly ? "Show Modifiers" : "Skeleton Test (Hide Modifiers)"}</button>` : ""}
        ${toy.tasks.length > 1 ? `
          <div style="margin-left:auto;display:flex;gap:0.35rem;">
            ${toy.tasks.map((_, i) => `<button type="button" class="${i === taskIdx ? "btn-primary" : ""}" data-task="${i}">#${i + 1}</button>`).join("")}
          </div>
        ` : ""}
      </div>
      ${feedback ? `<div class="feedback ${feedback.ok ? "ok" : "bad"}">${escapeHtml(feedback.text)}</div>` : ""}
    `;

    container.querySelectorAll("[data-word]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const w = btn.getAttribute("data-word");
        pickedWord = pickedWord === w ? null : w;
        render();
      });
    });

    container.querySelectorAll("[data-slot]").forEach((el) => {
      const handle = () => {
        const sid = el.getAttribute("data-slot");
        if (pickedWord) {
          Object.keys(filled).forEach((k) => { if (filled[k] === pickedWord) delete filled[k]; });
          filled[sid] = pickedWord;
          pickedWord = null;
          feedback = null;
        } else if (filled[sid]) {
          delete filled[sid];
          feedback = null;
        }
        render();
      };
      el.addEventListener("click", handle);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handle(); } });
    });

    container.querySelector("[data-clear]")?.addEventListener("click", () => {
      filled = {};
      pickedWord = null;
      feedback = null;
      render();
    });

    container.querySelector("[data-skeleton]")?.addEventListener("click", () => {
      skeletonOnly = !skeletonOnly;
      render();
    });

    container.querySelectorAll("[data-task]").forEach((btn) => {
      btn.addEventListener("click", () => {
        taskIdx = Number(btn.getAttribute("data-task"));
        filled = {};
        pickedWord = null;
        feedback = null;
        render();
      });
    });

    container.querySelector("[data-check]")?.addEventListener("click", () => {
      for (const slot of task.slots) {
        const val = (filled[slot.id] || "").toLowerCase();
        const accepts = slot.accept.map((a) => a.toLowerCase());
        if (!val) {
          feedback = { ok: false, text: `Spot "${slot.hint || slot.id}" is still empty. ${ROLE_EXPLAIN[slot.id] || ""}` };
          render();
          return;
        }
        if (!accepts.includes(val)) {
          feedback = { ok: false, text: `"${filled[slot.id]}" doesn't hold that relation. ${ROLE_EXPLAIN[slot.id] || ""}` };
          render();
          return;
        }
      }
      feedback = { ok: true, text: task.okWhy || "Every word sits on its exact structural relation." };
      onComplete();
      render();
    });
  }

  render();
}
