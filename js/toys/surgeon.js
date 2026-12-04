import { escapeHtml } from "./balance.js";

function toggleFirstAlphaCap(word, capOn) {
  const lower = word.toLowerCase();
  if (!capOn) return lower;
  return lower.replace(/[a-z]/, (ch) => ch.toUpperCase());
}

export function mountSurgeonLab(container, toy, onComplete) {
  let caseIdx = 0;
  let caps = {};
  let gaps = {};
  let feedback = null;

  function cur() { return toy.cases[caseIdx]; }

  function render() {
    const item = cur();
    const isCaps = item.mode === "caps";
    const palette = item.marks || ["", ",", ".", ";", ":"];

    const bodyHtml = item.words.map((word, idx) => {
      if (isCaps) {
        const isOn = !!caps[idx];
        const shown = toggleFirstAlphaCap(word, isOn);
        return `<button type="button" class="surg-word clickable ${isOn ? "cap-on" : ""}" data-cap="${idx}" aria-pressed="${isOn}">${escapeHtml(shown)}</button>`;
      }
      const hasGap = item.gapIndexes.includes(idx);
      const mark = gaps[idx] || "";
      return `
        <span class="surg-word">${escapeHtml(word)}</span>
        ${hasGap ? `<button type="button" class="surg-gap ${mark ? "filled" : ""}" data-gap="${idx}" aria-label="Punctuation after ${escapeHtml(word)}">${escapeHtml(mark || "·")}</button>` : ""}
      `;
    }).join("");

    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">${isCaps ? "Capitalization Surgeon" : "Punctuation Surgeon"}</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt"><strong>Case ${caseIdx + 1}/${toy.cases.length}:</strong> ${escapeHtml(item.prompt)}</p>
      <div class="surgeon-sentence">${bodyHtml}</div>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
        <button type="button" class="btn-primary" data-check>Check Surgery</button>
        <button type="button" data-reset>Reset</button>
        ${toy.cases.length > 1 ? `
          <div style="margin-left:auto;display:flex;gap:0.35rem;">
            ${toy.cases.map((_, i) => `<button type="button" class="${i === caseIdx ? "btn-primary" : ""}" data-case="${i}">#${i + 1}</button>`).join("")}
          </div>
        ` : ""}
      </div>
      ${feedback ? `<div class="feedback ${feedback.ok ? "ok" : "bad"}">${escapeHtml(feedback.text)}</div>` : ""}
    `;

    container.querySelectorAll("[data-cap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-cap"));
        caps[idx] = !caps[idx];
        feedback = null;
        render();
      });
    });

    container.querySelectorAll("[data-gap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-gap"));
        const curMark = gaps[idx] || "";
        const nextIdx = (palette.indexOf(curMark) + 1) % palette.length;
        gaps[idx] = palette[nextIdx];
        feedback = null;
        render();
      });
    });

    container.querySelector("[data-reset]")?.addEventListener("click", () => {
      caps = {};
      gaps = {};
      feedback = null;
      render();
    });

    container.querySelectorAll("[data-case]").forEach((btn) => {
      btn.addEventListener("click", () => {
        caseIdx = Number(btn.getAttribute("data-case"));
        caps = {};
        gaps = {};
        feedback = null;
        render();
      });
    });

    container.querySelector("[data-check]")?.addEventListener("click", () => {
      if (isCaps) {
        const expected = new Set(item.answerCaps);
        const picked = new Set(Object.keys(caps).filter((k) => caps[k]).map(Number));
        const missed = [...expected].filter((i) => !picked.has(i));
        const extra = [...picked].filter((i) => !expected.has(i));
        if (!missed.length && !extra.length) {
          feedback = { ok: true, text: item.okWhy };
          onComplete();
        } else if (missed.length) {
          feedback = { ok: false, text: `Missed a capital on "${item.words[missed[0]]}". ${item.hint || ""}` };
        } else {
          feedback = { ok: false, text: `"${item.words[extra[0]]}" should stay lowercase here. ${item.hint || ""}` };
        }
      } else {
        for (const idx of item.gapIndexes) {
          const want = item.answerGaps[idx] || "";
          const got = gaps[idx] || "";
          if (want !== got) {
            feedback = {
              ok: false,
              text: `Check the boundary after "${item.words[idx]}". ${item.hint || ""}`
            };
            render();
            return;
          }
        }
        feedback = { ok: true, text: item.okWhy };
        onComplete();
      }
      render();
    });
  }

  render();
}
