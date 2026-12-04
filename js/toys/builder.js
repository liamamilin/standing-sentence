import { escapeHtml } from "./balance.js";

export function mountBuilderLab(container, toy, onComplete) {
  if (toy.mode === "intruder") {
    let picked = null;
    function renderIntruder() {
      container.innerHTML = `
        <div class="toy-head">
          <span class="toy-badge">Paragraph Unity Lab</span>
          <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
        </div>
        <p class="toy-prompt">${escapeHtml(toy.prompt)}</p>
        <div class="builder-list">
          ${toy.sentences.map((s, i) => {
            let cls = "builder-item";
            if (picked === i) cls += s.intruder ? " good" : " flagged";
            return `
              <div class="${cls}">
                <span>${escapeHtml(s.text)}</span>
                <button type="button" data-pick="${i}">${picked === i && s.intruder ? "Ejected ✓" : "Eject"}</button>
              </div>
            `;
          }).join("")}
        </div>
        ${picked !== null ? `<div class="feedback ${toy.sentences[picked].intruder ? "ok" : "bad"}">${escapeHtml(toy.sentences[picked].why)}</div>` : ""}
      `;
      container.querySelectorAll("[data-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          picked = Number(btn.getAttribute("data-pick"));
          if (toy.sentences[picked].intruder) onComplete();
          renderIntruder();
        });
      });
    }
    renderIntruder();
    return;
  }

  // mode === "sequence"
  let order = toy.items.map((item) => ({ ...item }));
  let feedback = null;

  function renderSeq() {
    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">${escapeHtml(toy.badge || "Blueprint Assembler")}</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt">${escapeHtml(toy.prompt)}</p>
      <div class="builder-list">
        ${order.map((item, i) => `
          <div class="builder-item">
            <div>
              <strong>${i + 1}. ${escapeHtml(item.label)}</strong>
              ${item.sample ? `<div style="font-size:0.86rem;color:var(--ink-soft);font-family:var(--font-serif);">${escapeHtml(item.sample)}</div>` : ""}
            </div>
            <div class="builder-controls">
              <button type="button" data-up="${i}" ${i === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
              <button type="button" data-down="${i}" ${i === order.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
            </div>
          </div>
        `).join("")}
      </div>
      <button type="button" class="btn-primary" data-check>Check Order</button>
      ${feedback ? `<div class="feedback ${feedback.ok ? "ok" : "bad"}">${escapeHtml(feedback.text)}</div>` : ""}
    `;

    container.querySelectorAll("[data-up]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-up"));
        [order[i - 1], order[i]] = [order[i], order[i - 1]];
        feedback = null;
        renderSeq();
      });
    });

    container.querySelectorAll("[data-down]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-down"));
        [order[i + 1], order[i]] = [order[i], order[i + 1]];
        feedback = null;
        renderSeq();
      });
    });

    container.querySelector("[data-check]")?.addEventListener("click", () => {
      const got = order.map((x) => x.id);
      const ok = got.every((id, i) => id === toy.correctOrder[i]);
      if (ok) {
        feedback = { ok: true, text: toy.okWhy };
        onComplete();
      } else {
        feedback = { ok: false, text: toy.missWhy };
      }
      renderSeq();
    });
  }

  renderSeq();
}
