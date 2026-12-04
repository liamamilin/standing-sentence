const STORAGE_KEY = "standing-sentence-v2";

function defaultState() {
  return {
    done: {},        // lessonId -> true
    memory: {},      // cardId -> { status: "blindspot" | "shaky" | "solid", count: number, blindspots: number }
    diagnostic: null // { score, total, rank }
  };
}

export function createStore(storage = typeof localStorage !== "undefined" ? localStorage : null) {
  let state = defaultState();
  if (storage) {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (raw) state = { ...defaultState(), ...JSON.parse(raw) };
    } catch (_) {
      state = defaultState();
    }
  }

  function save() {
    if (!storage) return;
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore quota errors
    }
  }

  return {
    isDone(id) { return !!state.done[id]; },
    markDone(id) {
      state.done[id] = true;
      save();
    },
    toggleDone(id) {
      if (state.done[id]) delete state.done[id];
      else state.done[id] = true;
      save();
    },
    doneCount() { return Object.keys(state.done).length; },
    rateMemory(cardId, outcome) {
      // outcome: "solid" | "shaky" | "blindspot" (or legacy boolean true/false)
      const prev = state.memory[cardId] || { count: 0, blindspots: 0 };
      const status = typeof outcome === "boolean" ? (outcome ? "solid" : "shaky") : outcome;
      state.memory[cardId] = {
        status,
        count: prev.count + 1,
        blindspots: (prev.blindspots || 0) + (status === "blindspot" ? 1 : 0)
      };
      save();
    },
    memoryStatus(cardId) { return state.memory[cardId]?.status || "new"; },
    blindspotCount(allCards) {
      return allCards.filter((c) => state.memory[c.id]?.status === "blindspot").length;
    },
    dueMemoryCount(allCards) {
      return allCards.filter((c) => state.memory[c.id]?.status !== "solid").length;
    },
    saveDiagnostic(report) {
      state.diagnostic = report;
      save();
    },
    getDiagnostic() { return state.diagnostic; },
    reset() {
      state = defaultState();
      save();
    }
  };
}
