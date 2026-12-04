import { escapeHtml } from "./balance.js";

function highlightTargets(sentence, scene) {
  const escaped = escapeHtml(sentence);
  const list = scene.targets ? scene.targets : (scene.target ? [scene.target] : []);
  if (!list.length) return escaped;
  // Sort longest first to avoid partial overlap
  const sorted = [...list].sort((a, b) => b.length - a.length);
  const pattern = sorted.map((t) => escapeHtml(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return escaped.replace(new RegExp(`(${pattern})`, "g"), `<span class="role-highlight">$1</span>`);
}

export function mountRoleStage(container, toy, onComplete) {
  let activeIdx = 0;
  const visited = new Set([0]);
  let probePick = null;

  function render() {
    const scene = toy.scenes[activeIdx];
    const highlighted = highlightTargets(scene.sentence, scene);

    const probeHtml = toy.probe ? `
      <div style="margin-top:1.1rem;padding-top:1rem;border-top:1px dashed var(--line-strong);">
        <p style="margin:0 0 0.55rem;font-weight:600;font-size:0.93rem;">Quick Check: ${escapeHtml(toy.probe.prompt)}</p>
        <div class="choice-list">
          ${toy.probe.options.map((opt, idx) => {
            let cls = "choice-btn";
            if (probePick === idx) cls += opt.ok ? " right" : " wrong";
            return `<button type="button" class="${cls}" data-probe="${idx}">${escapeHtml(opt.text)}</button>`;
          }).join("")}
        </div>
        ${probePick !== null ? `<div class="feedback ${toy.probe.options[probePick].ok ? "ok" : "bad"}">${escapeHtml(toy.probe.options[probePick].why)}</div>` : ""}
      </div>
    ` : "";

    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">${escapeHtml(toy.badge || "Live Role Stage")}</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt">${escapeHtml(toy.prompt)}</p>
      <div class="role-tabs" role="tablist">
        ${toy.scenes.map((s, idx) => `
          <button type="button" class="role-tab ${idx === activeIdx ? "active" : ""}" data-scene="${idx}" role="tab" aria-selected="${idx === activeIdx}">
            ${escapeHtml(s.tab)}
          </button>
        `).join("")}
      </div>
      <div class="role-scene">
        <p class="role-sentence">${highlighted}</p>
        <div class="role-badge-row">
          <span class="job-pill">${escapeHtml(scene.job)}</span>
          ${scene.zh ? `<span class="zh-mini">${escapeHtml(scene.zh)}</span>` : ""}
          <span class="job-explain">${escapeHtml(scene.why)}</span>
        </div>
      </div>
      ${probeHtml}
    `;

    container.querySelectorAll("[data-scene]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeIdx = Number(btn.getAttribute("data-scene"));
        visited.add(activeIdx);
        if (!toy.probe && visited.size >= Math.min(2, toy.scenes.length)) onComplete();
        render();
      });
    });

    container.querySelectorAll("[data-probe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        probePick = Number(btn.getAttribute("data-probe"));
        if (toy.probe.options[probePick].ok) onComplete();
        render();
      });
    });
  }

  render();
}
