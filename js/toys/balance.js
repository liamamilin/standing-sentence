export function escapeHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function smartJoin(chunks) {
  let out = "";
  for (const c of chunks) {
    const t = c.text;
    if (!out) {
      out = t;
    } else if (/^[,;.!?]/.test(t)) {
      out += t;
    } else {
      out += " " + t;
    }
  }
  return out;
}

function evaluate(toy, activeIds) {
  const on = toy.chunks.filter((c) => activeIds.has(c.id));
  if (!on.length) {
    return { status: "tip", kind: "empty", beam: "tip-left", badge: "EMPTY", why: "Pick chunks below to build a thought." };
  }
  const has = (role) => on.some((c) => c.role === role);
  const subord = has("subordinator");
  const subj = has("subject");
  const pred = has("predicate");
  const imp = has("imperative");
  const clause2 = has("clause2");
  const join = has("join");
  const commaOnly = has("comma-only");
  const mod = has("modifier");

  if (imp && !subord && !clause2) {
    return {
      status: "stand",
      kind: "imperative",
      beam: "stand",
      badge: "STANDING · IMPERATIVE",
      why: "Complete command! The subject (you) is understood, not written."
    };
  }
  if (subord && subj && pred && !clause2) {
    return {
      status: "tip",
      kind: "dep-fragment",
      beam: "tip-right",
      badge: "TIPPING · DEPENDENT FRAGMENT",
      why: "A subordinator like 'Because' or 'Although' turns a standing thought into a promise. The listener is still waiting for the result."
    };
  }
  if (subord && subj && pred && clause2) {
    if (join) {
      return {
        status: "crash",
        kind: "double-join",
        beam: "crash",
        badge: "CRASHING · DOUBLE JOIN",
        why: "Don't stack 'Although' AND 'but/;' together! Choose either a dependent opener ('Although...,') OR a compound bridge (', but' / ';')."
      };
    }
    const hasLeadingComma = commaOnly || on.some((c) => c.role === "clause2" && c.text.startsWith(","));
    if (!hasLeadingComma) {
      return {
        status: "tip",
        kind: "missing-comma",
        beam: "tip-right",
        badge: "ALMOST · NEEDS COMMA AFTER INTRO CLAUSE",
        why: "Good complex structure — now turn on the comma (,) after the introductory dependent clause so the reader sees where the main clause starts!"
      };
    }
    return {
      status: "stand",
      kind: "complex",
      beam: "stand",
      badge: "STANDING · COMPLEX SENTENCE",
      why: "Notice that! The exact same comma that CRASHED two independent clauses is REQUIRED after an introductory dependent clause."
    };
  }
  if (subj && pred && clause2 && !join) {
    return {
      status: "crash",
      kind: commaOnly ? "comma-splice" : "run-on",
      beam: "crash",
      badge: commaOnly ? "CRASHING · COMMA SPLICE" : "CRASHING · RUN-ON",
      why: commaOnly
        ? "A comma alone cannot hold two standing thoughts together. Upgrade to ', but' / ';', OR add 'Although' at the front to make the first clause dependent."
        : "Two full thoughts smashed together with no boundary. Add a legal join or make one clause dependent."
    };
  }
  if (subj && pred && clause2 && join) {
    return {
      status: "stand",
      kind: "compound",
      beam: "stand",
      badge: "STANDING · COMPOUND SENTENCE",
      why: "Two independent thoughts joined legally. Each side could stand on its own."
    };
  }
  if (subj && pred) {
    const extra = mod ? " The extra detail adds color, but the thought was already standing without it." : "";
    return {
      status: "stand",
      kind: mod ? "simple-grown" : "simple",
      beam: "stand",
      badge: "STANDING · COMPLETE SENTENCE",
      why: "Focus + news about that focus. The listener holds a finished thought." + extra
    };
  }
  if (subj && !pred) {
    return {
      status: "tip",
      kind: "no-pred",
      beam: "tip-left",
      badge: "TIPPING · FRAGMENT (NO NEWS)",
      why: "You named a focus, then stopped. What happened to it?"
    };
  }
  if (!subj && pred) {
    return {
      status: "tip",
      kind: "no-subj",
      beam: "tip-right",
      badge: "TIPPING · FRAGMENT (NO FOCUS)",
      why: "Action or news is floating in midair. Who or what is it about?"
    };
  }
  return {
    status: "tip",
    kind: "detail-only",
    beam: "tip-left",
    badge: "TIPPING · ONLY DETAIL",
    why: "Modifiers and places can be long, yet still carry no subject or verb. Length never finishes a thought."
  };
}

export function mountBalanceLab(container, toy, onComplete) {
  const active = new Set(toy.chunks.filter((c) => c.defaultOn).map((c) => c.id));
  const hitMissions = new Set();

  function render() {
    const res = evaluate(toy, active);
    if (toy.missions && toy.missions.length) {
      for (const m of toy.missions) {
        if (m.kinds.includes(res.kind)) hitMissions.add(m.id);
      }
      if (hitMissions.size === toy.missions.length) onComplete();
    } else if (res.status === "stand") {
      onComplete();
    }

    const onChunks = toy.chunks.filter((c) => active.has(c.id));
    const assembled = smartJoin(onChunks);

    const missionsHtml = toy.missions && toy.missions.length ? `
      <div class="mission-row">
        ${toy.missions.map((m) => `
          <span class="mission-pill ${hitMissions.has(m.id) ? "done" : ""}">
            ${hitMissions.has(m.id) ? "✓" : "○"} ${escapeHtml(m.label)}
          </span>
        `).join("")}
      </div>
    ` : "";

    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">Sentence Balance Lab</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt">${escapeHtml(toy.prompt)}</p>
      ${missionsHtml}
      <div class="balance-stage">
        <div class="balance-status ${res.status}">${escapeHtml(res.badge)}</div>
        <div class="balance-beam ${res.beam}">${assembled ? escapeHtml(assembled) : '<span style="color:var(--ink-faint)">(empty)</span>'}</div>
        <div class="balance-fulcrum" aria-hidden="true"></div>
        <p class="balance-why">${escapeHtml(res.why)}</p>
      </div>
      <div class="chip-grid">
        ${toy.chunks.map((c) => `
          <button type="button" class="toggle-chip ${active.has(c.id) ? "on" : ""}" data-chunk="${escapeHtml(c.id)}" aria-pressed="${active.has(c.id)}">
            <span>${escapeHtml(c.text)}</span>
            <span class="chip-role">${escapeHtml(c.label || c.role)}</span>
          </button>
        `).join("")}
      </div>
      ${toy.tip ? `<p class="feedback info">${escapeHtml(toy.tip)}</p>` : ""}
    `;

    container.querySelectorAll("[data-chunk]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-chunk");
        const clicked = toy.chunks.find((c) => c.id === id);
        if (active.has(id)) {
          active.delete(id);
        } else {
          if (clicked && clicked.group) {
            toy.chunks.filter((c) => c.group === clicked.group).forEach((c) => active.delete(c.id));
          }
          active.add(id);
        }
        render();
      });
    });
  }

  render();
}
