import { escapeHtml } from "./balance.js";

export function mountSorterLab(container, toy, onComplete) {
  let idx = 0;
  let score = 0;
  let feedback = null;
  let locked = false;

  function render() {
    if (idx >= toy.cards.length) {
      onComplete();
      container.innerHTML = `
        <div class="toy-head">
          <span class="toy-badge">Counterexample Radar</span>
          <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
        </div>
        <div class="feedback ok">
          <strong>Done — ${score} / ${toy.cards.length} nailed on the first try.</strong>
          Every trap in this set is now mapped.
        </div>
        <div style="margin-top:0.85rem;">
          <button type="button" data-restart>Run Again</button>
        </div>
      `;
      container.querySelector("[data-restart]")?.addEventListener("click", () => {
        idx = 0; score = 0; feedback = null; locked = false;
        render();
      });
      return;
    }

    const card = toy.cards[idx];
    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">Counterexample Radar</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt">${escapeHtml(toy.prompt)}</p>
      <div class="sorter-progress">Card ${idx + 1} of ${toy.cards.length}</div>
      <div class="sorter-deck">
        <p class="sorter-item-text">${escapeHtml(card.text)}</p>
      </div>
      <div class="sorter-bins">
        ${toy.bins.map((b) => `
          <button type="button" class="bin-btn" data-bin="${escapeHtml(b.id)}">
            <strong>${escapeHtml(b.label)}</strong>
            ${b.sub ? `<small>${escapeHtml(b.sub)}</small>` : ""}
          </button>
        `).join("")}
      </div>
      ${feedback ? `
        <div class="feedback ${feedback.ok ? "ok" : "bad"}">${escapeHtml(feedback.text)}</div>
        ${feedback.ok ? `<div style="margin-top:0.75rem;"><button type="button" class="btn-primary" data-next>Next Card →</button></div>` : ""}
      ` : ""}
    `;

    container.querySelectorAll("[data-bin]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (locked) return;
        const binId = btn.getAttribute("data-bin");
        const ok = binId === card.bin;
        if (ok) {
          if (!feedback) score += 1;
          locked = true;
          feedback = { ok: true, text: card.why };
        } else {
          feedback = { ok: false, text: card.miss || "Not that bin — look at the relation in this sentence and try again." };
        }
        render();
      });
    });

    container.querySelector("[data-next]")?.addEventListener("click", () => {
      idx += 1;
      feedback = null;
      locked = false;
      render();
    });
  }

  render();
}
