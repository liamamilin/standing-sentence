(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.score = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function shuffle(list, random) {
    var arr = list.slice();
    var rng = random || Math.random;
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function gradeChoice(options, chosenId) {
    var found = byId(options, chosenId);
    if (!found) return { ok: false, why: "Choose one of the lines. The check is about the line you pick." };
    return { ok: !!found.ok, why: found.why, id: found.id };
  }

  function gradeMark(expected, selected) {
    var exp = expected.slice().sort(function (a, b) { return a - b; });
    var got = selected.slice().sort(function (a, b) { return a - b; });
    var missing = exp.filter(function (i) { return got.indexOf(i) === -1; });
    var extra = got.filter(function (i) { return exp.indexOf(i) === -1; });
    return { ok: missing.length === 0 && extra.length === 0 && got.length > 0, missing: missing, extra: extra };
  }

  function gradeSort(cards, assignments) {
    var wrong = [];
    cards.forEach(function (card) {
      if (assignments[card.id] !== card.bin) wrong.push(card);
    });
    var complete = cards.every(function (card) { return !!assignments[card.id]; });
    return {
      ok: complete && wrong.length === 0,
      complete: complete,
      wrong: wrong
    };
  }

  function gradeOrder(expectedIds, builtIds) {
    if (builtIds.length !== expectedIds.length) {
      return { ok: false, why: "Use every piece, once." };
    }
    for (var i = 0; i < expectedIds.length; i++) {
      if (builtIds[i] !== expectedIds[i]) {
        return { ok: false, why: "The piece in position " + (i + 1) + " does not keep the relation the others are waiting for." };
      }
    }
    return { ok: true, why: "" };
  }

  function gradeSlots(slots, filled) {
    var wrong = [];
    var empty = [];
    slots.forEach(function (slot) {
      var value = filled[slot.id] || "";
      if (!value) empty.push(slot);
      else if (slot.accept.indexOf(value) === -1) wrong.push(slot);
    });
    return { ok: empty.length === 0 && wrong.length === 0, empty: empty, wrong: wrong };
  }

  function gradePunctuate(spec, caps, gaps) {
    var capWrong = [];
    var gapWrong = [];
    spec.tokens.forEach(function (token, i) {
      var wantCap = !!token.cap;
      var gotCap = !!caps[i];
      if (wantCap !== gotCap) capWrong.push(i);
      if ((gaps[i] || "") !== (spec.gaps[i] || "")) gapWrong.push(i);
    });
    return { ok: capWrong.length === 0 && gapWrong.length === 0, capWrong: capWrong, gapWrong: gapWrong };
  }

  function words(text) {
    return String(text || "").trim().split(/\s+/).filter(Boolean);
  }

  function splitSentences(text) {
    return String(text || "").trim().split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function paragraphCount(text) {
    return String(text || "").trim().split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean).length;
  }

  function normalizeAnswer(text) {
    return String(text || "").trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ");
  }

  function normalizeEdit(text) {
    return String(text || "")
      .trim()
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, "\"")
      .replace(/\s+/g, " ");
  }

  var ACTION_VERBS = {
    said: 1, asked: 1, brought: 1, walked: 1, held: 1, opened: 1, returned: 1, waited: 1,
    whispered: 1, left: 1, found: 1, wrote: 1, carried: 1, turned: 1, looked: 1, put: 1,
    took: 1, gave: 1, ran: 1, sat: 1, stood: 1, closed: 1, handed: 1, counted: 1, washed: 1,
    called: 1, watched: 1, pulled: 1, pushed: 1, lifted: 1, dropped: 1, smiled: 1, nodded: 1,
    answered: 1, hurried: 1, stayed: 1, pointed: 1, picked: 1, placed: 1, read: 1, told: 1,
    saw: 1, heard: 1, made: 1, kept: 1, let: 1, led: 1, met: 1, paid: 1, sent: 1, set: 1,
    shut: 1, spoke: 1, taught: 1, thought: 1, understood: 1, went: 1, came: 1, ate: 1,
    drank: 1, slept: 1, woke: 1, drew: 1, drew: 1, tried: 1, used: 1, helped: 1, finished: 1,
    started: 1, stopped: 1, moved: 1, crossed: 1, waved: 1, knocked: 1, signed: 1, packed: 1,
    measured: 1, planted: 1, watered: 1, covered: 1, checked: 1, copied: 1, listed: 1,
    barked: 1, crawled: 1, trotted: 1, hissed: 1, rolled: 1, rattled: 1, splashed: 1,
    froze: 1, melted: 1, rose: 1, fell: 1, grew: 1, shone: 1, blew: 1, crept: 1, slipped: 1
  };

  function hasActionVerb(text) {
    var list = String(text || "").toLowerCase().replace(/[^a-z'\s-]/g, " ").split(/\s+/);
    return list.some(function (word) { return ACTION_VERBS[word]; });
  }

  function sentenceShapeProblems(sentence) {
    var problems = [];
    if (!/^[A-Z"“]/.test(sentence)) problems.push("Each group needs a capital at the start. A capital does not make the group a complete sentence.");
    if (!/[.!?]$/.test(sentence)) problems.push("Each group needs an end mark. An end mark does not make the group a complete sentence.");
    return problems;
  }

  function gradeCompose(text, spec) {
    var raw = String(text || "").trim();
    var errors = [];
    if (!raw) return { ok: false, errors: ["Write the sentence before you check."] };
    var w = words(raw);
    if (spec.minWords && w.length < spec.minWords) {
      errors.push("Name the focus and say something about it. This one is still too thin to carry that news.");
    }
    if (spec.kind !== "fragment-note") {
      if (!/^[A-Z"“]/.test(raw)) errors.push("Start with a capital letter. A capital is a mark. It does not prove the group has a subject and a predicate.");
      if (!/[.!?]$/.test(raw)) errors.push("Put an end mark at the end. An end mark is a mark. “The old green tree.” has one and is still not a complete sentence.");
    }
    if (spec.forbidStart) {
      var first = (w[0] || "").replace(/[^A-Za-z]/g, "").toLowerCase();
      if (spec.forbidStart.indexOf(first) !== -1 && !/,/.test(raw)) {
        errors.push("That opening word leans on a result you have not given. Add the result after a comma, or start with the focus instead.");
      }
    }
    if (spec.includeAny) {
      var low = raw.toLowerCase();
      var hit = spec.includeAny.some(function (word) { return low.indexOf(String(word).toLowerCase()) !== -1; });
      if (!hit) errors.push("Use the focus from the prompt so the other person knows what you are talking about (" + spec.includeAny.join(" or ") + ").");
    }
    if (spec.includeAll) {
      spec.includeAll.forEach(function (word) {
        if (raw.toLowerCase().indexOf(String(word).toLowerCase()) === -1) {
          errors.push("The sentence still needs “" + word + "” for the relation you were asked to show.");
        }
      });
    }
    if (spec.includeVerb) {
      var low2 = raw.toLowerCase();
      var verbHit = spec.includeVerb.some(function (word) {
        return new RegExp("\\b" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(low2);
      });
      if (!verbHit) errors.push("Use one of these verbs so the news is visible: " + spec.includeVerb.join(", ") + ".");
    }
    if (spec.end === "?" && !/\?$/.test(raw)) errors.push("A question this direct ends with a question mark.");
    if (spec.end === "!" && !/!$/.test(raw)) errors.push("This burst of feeling ends with an exclamation point.");
    if (spec.end === "." && !/\.$/.test(raw)) errors.push("This finished statement ends with a period.");
    if (spec.mustHaveComma && !/,/.test(raw)) errors.push("This structure needs a comma. Look at the join you were asked to make.");
    if (spec.pattern === "compound") {
      if (!/\b(and|but|or|nor|for|yet)\b/i.test(raw) || !/,/.test(raw)) {
        errors.push("A compound sentence here joins two finished thoughts with a comma and a coordinating conjunction (and, but, or, nor, for, yet).");
      }
    }
    if (spec.pattern === "complex") {
      if (!/\b(because|although|when|after|before|if|since|while|unless)\b/i.test(raw)) {
        errors.push("A complex sentence here needs a dependent word such as because, although, when, or if, plus a thought that can stand.");
      }
    }
    if (spec.pattern === "compound-subject") {
      if (!/\b(and|or)\b/i.test(raw)) errors.push("Join two focuses with and or or.");
    }
    if (spec.pattern === "compound-predicate") {
      if (!/\b(and|or)\b/i.test(raw)) errors.push("Join two things the focus does with and or or.");
    }
    return {
      ok: errors.length === 0,
      errors: errors,
      note: "This check looked for capitals, end marks, required words, or a pattern word such as because. It did not judge subject–predicate completeness, meaning, or writing quality. “The old green tree.” can pass the marks and still not be a complete sentence."
    };
  }

  function gradeDrill(item, answer) {
    var got = normalizeAnswer(answer);
    var want = normalizeAnswer(item.answer);
    var accepts = [want].concat((item.accept || []).map(normalizeAnswer));
    var ok = accepts.indexOf(got) !== -1;
    return { ok: ok, why: ok ? item.why : (item.miss || item.why) };
  }

  function gradeEdit(spec, text) {
    var got = normalizeEdit(text);
    var answers = (spec.answers || [spec.answer]).map(normalizeEdit);
    var ok = answers.indexOf(got) !== -1;
    return { ok: ok, why: ok ? spec.why : (spec.miss || "The other person would still stumble. Compare capitals, end marks, and the joins, then try again.") };
  }

  function fiveGramTooClose(note, source) {
    function grams(text) {
      var parts = String(text || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
      var out = {};
      for (var i = 0; i + 4 < parts.length; i++) out[parts.slice(i, i + 5).join(" ")] = 1;
      return out;
    }
    var a = grams(note);
    var b = grams(source);
    var hit = Object.keys(a).some(function (key) { return b[key]; });
    return hit;
  }

  function gradeNotes(spec, notes) {
    var errors = [];
    spec.sources.forEach(function (source) {
      var note = String((notes && notes[source.id]) || "").trim();
      if (words(note).length < 4) {
        errors.push("The note for “" + source.title + "” has fewer than four words. This check counted words. It did not judge whether the note keeps the source’s meaning.");
      } else if (splitSentences(note).length < 1) {
        errors.push("The note for “" + source.title + "” did not come through as a sentence. This check did not judge its meaning.");
      } else if (!/[.!?]$/.test(note)) {
        errors.push("Finish the note for “" + source.title + "” with an end mark. This check looked for a period, question mark, or exclamation point. It did not judge the meaning.");
      } else if (fiveGramTooClose(note, source.text)) {
        errors.push("The note for “" + source.title + "” repeats five words in a row from the source. That is a mechanical match. It is not a judgment that the note is or is not a paraphrase. Say the fact in a sentence that does not copy that run.");
      }
    });
    return {
      ok: errors.length === 0,
      errors: errors,
      note: "This check counted words, looked for an end mark, and caught one kind of copying: five words in a row from the source. It did not judge subject–predicate completeness, whether the paraphrase keeps the meaning, or writing quality. A note can pass and still be the source’s sentence with the nouns swapped. Passing is not proof of a paraphrase. Failing is not a full plagiarism judgment."
    };
  }

  function gradeWrite(text, spec) {
    var raw = String(text || "").trim();
    var errors = [];
    if (!raw) return { ok: false, errors: ["Write before you check."], note: "Structural checks only. Not a quality score." };
    var sentences = splitSentences(raw);
    var minS = spec.minSentences || 1;
    if (sentences.length < minS) {
      errors.push("This piece needs at least " + minS + " group" + (minS > 1 ? "s" : "") + " ending in . ? or !. That count is punctuation. “The old green tree.” would count, and it is still not a complete sentence.");
    }
    sentences.forEach(function (sentence) {
      sentenceShapeProblems(sentence).forEach(function (problem) {
        if (errors.indexOf(problem) === -1) errors.push(problem);
      });
    });
    if (spec.minParagraphs) {
      var n = paragraphCount(raw);
      if (n < spec.minParagraphs) {
        errors.push("Break the piece into " + spec.minParagraphs + " paragraphs with a blank line between them. This counts paragraph breaks. It does not judge the sentences.");
      }
    }
    if (spec.includeAny) {
      var low = raw.toLowerCase();
      if (!spec.includeAny.some(function (word) { return low.indexOf(String(word).toLowerCase()) !== -1; })) {
        errors.push("Name the focus so a reader who was not in the room can tell what you mean (" + spec.includeAny.join(" or ") + ").");
      }
    }
    if (spec.includeAll) {
      spec.includeAll.forEach(function (word) {
        if (raw.toLowerCase().indexOf(String(word).toLowerCase()) === -1) {
          errors.push("The piece still needs “" + word + "” so the reader can see the focus you were given.");
        }
      });
    }
    if (spec.differentFrom) {
      if (normalizeEdit(raw) === normalizeEdit(spec.differentFrom)) {
        errors.push("This draft matches the earlier one exactly. Change at least one part that a reader could notice: a fact, an order, a vague word, or a broken sentence.");
      }
    }
    if (spec.sourcesMention) {
      spec.sourcesMention.forEach(function (name) {
        if (raw.toLowerCase().indexOf(name.toLowerCase()) === -1) {
          errors.push("Name the source “" + name + "” so the reader can see where a fact came from.");
        }
      });
    }
    return {
      ok: errors.length === 0,
      errors: errors,
      note: "These checks counted groups that end with . ? or !, capitals, end marks, named words, paragraph breaks, or a wording change from an earlier draft. They did not judge subject–predicate completeness, whether a character was shown by an action, meaning, or writing quality. “The old green tree.” can pass the marks and still not be a complete sentence."
    };
  }

  function gradeLetter(values, spec) {
    var v = values || {};
    var errors = [];
    function need(cond, msg) { if (!cond) errors.push(msg); }
    var body = String(v.body || "").trim();
    if (spec.kind === "friendly") {
      need(/[A-Z][a-z]+ \d{1,2}, \d{4}/.test(v.heading || ""), "The heading needs a date written like May 3, 2026.");
      need(/,\s*$/.test(String(v.greeting || "").trim()), "The greeting of a friendly letter ends with a comma.");
      need(splitSentences(body).length >= 2, "The body needs at least two groups ending in . ? or !. This counts punctuation. It does not judge subject and predicate.");
      need(/,\s*$/.test(String(v.closing || "").trim()), "The closing ends with a comma.");
      need(String(v.signature || "").trim().length > 1, "Sign a name.");
    } else if (spec.kind === "business") {
      need(/[A-Z][a-z]+ \d{1,2}, \d{4}/.test(v.heading || ""), "The heading needs a date written like May 3, 2026.");
      need(/,\s*[A-Z]{2}\b/.test(v.inside || "") || /,\s*[A-Z][a-z]+/.test(v.inside || ""), "The inside address needs a city and a state, separated by a comma.");
      need(/:\s*$/.test(String(v.greeting || "").trim()), "A business greeting ends with a colon.");
      need(splitSentences(body).length >= 2, "The body needs at least two groups ending in . ? or !. This counts punctuation. It does not judge subject and predicate.");
      need(/,\s*$/.test(String(v.closing || "").trim()), "The closing ends with a comma.");
      need(String(v.signature || "").trim().length > 1, "Sign a name.");
    } else if (spec.kind === "email") {
      need(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v.to || "").trim()), "The To line needs an email address with an @ and a dot.");
      need(String(v.subject || "").trim().length > 2 && !/^(hi|hello|hey)$/i.test(String(v.subject || "").trim()), "The subject line should name the matter, not only say hello.");
      need(String(v.greeting || "").trim().length > 1, "Include a greeting.");
      need(splitSentences(body).length >= 2, "The body needs at least two groups ending in . ? or !. This counts punctuation. It does not judge subject and predicate.");
      need(String(v.closing || "").trim().length > 1, "Include a closing.");
      need(String(v.signature || "").trim().length > 1, "Type your name at the end.");
    } else if (spec.kind === "postcard") {
      need(String(v.to || "").trim().length > 1, "Name the person who will receive the card.");
      need(splitSentences(body).length >= 1, "The message needs a group ending in . ? or !. This counts punctuation. It does not judge subject and predicate.");
      if (spec.includeAny) {
        var low = body.toLowerCase();
        need(spec.includeAny.some(function (word) { return low.indexOf(word.toLowerCase()) !== -1; }), "Mention the place or event so the card is not a blank greeting.");
      }
    } else if (spec.kind === "thankyou") {
      need(/,\s*$/.test(String(v.greeting || "").trim()), "The greeting ends with a comma.");
      need(splitSentences(body).length >= 2, "A thank-you note needs at least two groups ending in . ? or !. This counts punctuation. It does not judge whether you named the gift or a real use.");
      var lowT = body.toLowerCase();
      if (spec.gift) need(lowT.indexOf(spec.gift.toLowerCase()) !== -1, "Name the gift (“" + spec.gift + "”). A general “thanks for the present” does not tell the giver you remember it.");
      if (spec.useAny) {
        need(spec.useAny.some(function (word) { return new RegExp("\\b" + word + "\\b", "i").test(body); }), "Say what you did with the gift or how you used it. Use a concrete verb such as " + spec.useAny.slice(0, 4).join(", ") + ".");
      }
      need(/,\s*$/.test(String(v.closing || "").trim()), "The closing ends with a comma.");
      need(String(v.signature || "").trim().length > 1, "Sign a name.");
    } else {
      errors.push("Unknown letter kind.");
    }
    return { ok: errors.length === 0, errors: errors, note: "These checks looked for the parts and marks of this kind of message, and counted groups that end with . ? or !. They did not judge subject–predicate completeness, meaning, or writing quality." };
  }

  function gradeCard(fields, values) {
    var errors = [];
    fields.forEach(function (field) {
      var got = normalizeAnswer(values[field.id]);
      var accepts = [field.expect].concat(field.accept || []).map(normalizeAnswer);
      if (accepts.indexOf(got) === -1) errors.push(field.miss || ("Check the " + field.label + "."));
    });
    return { ok: errors.length === 0, errors: errors };
  }

  function gradeOutline(spec, state) {
    var order = (state && state.order) || [];
    var assign = (state && state.assign) || {};
    var errors = [];
    if (order.length !== spec.mainOrder.length) errors.push("Put every main point into the outline, once.");
    else {
      for (var i = 0; i < spec.mainOrder.length; i++) {
        if (order[i] !== spec.mainOrder[i]) {
          errors.push("The main points are in an order the details cannot follow. Look at which point has to come first.");
          break;
        }
      }
    }
    (spec.details || []).forEach(function (detail) {
      if (assign[detail.id] !== detail.parent) {
        errors.push("“" + detail.text + "” is under the wrong main point, or not under one yet.");
      }
    });
    return { ok: errors.length === 0, errors: errors };
  }

  function gradeSoundCheck(payload) {
    var raw = String((payload && payload.text) || "").trim();
    var errors = [];
    var low = raw.toLowerCase();
    if (!raw) errors.push("Write the sentence before you check.");
    else {
      if (!/^[A-Z"“]/.test(raw)) errors.push("Start with a capital letter.");
      if (!/[.!?]$/.test(raw)) errors.push("Finish the sentence with an end mark.");
      if (!hasVerbLike(low)) errors.push("A capital, a period, and several words are not a sentence. “The old green tree.” names a thing and stops. Say what that focus does, or this check cannot treat it as finished.");
    }
    var subject = String((payload && payload.subject) || "").trim();
    var predicate = String((payload && payload.predicate) || "").trim();
    if (!subject || !predicate) errors.push("Name the subject and the predicate yourself. This check does not parse the sentence for you.");
    else if (raw && (low.indexOf(subject.toLowerCase()) === -1 || low.indexOf(predicate.toLowerCase()) === -1)) {
      errors.push("The subject and the predicate you named have to be words in the sentence.");
    } else if (subject.toLowerCase() === predicate.toLowerCase()) {
      errors.push("The subject and the predicate are not the same words.");
    }
    if (!payload || !payload.sound) errors.push("Name the beginning sound you hear.");
    if (!payload || !payload.readAloud) errors.push("Read the sentence aloud, then mark that you listened.");
    return {
      ok: errors.length === 0,
      errors: errors,
      note: "You named a subject, a predicate, and a beginning sound, and you marked that you read the sentence aloud. This check did not hear you, and it did not verify that the sounds match. phone, photo, and fun can share /f/ with different letters. cat and city share c and not a sound."
    };
  }

  function hasVerbLike(low) {
    var verbs = { is: 1, are: 1, was: 1, were: 1, be: 1, been: 1, being: 1, has: 1, have: 1, had: 1, do: 1, does: 1, did: 1, fill: 1, fills: 1, filled: 1, rattled: 1, stood: 1, fell: 1, blew: 1, struck: 1, worried: 1, worried: 1 };
    return words(low.replace(/[^a-z'\s-]/g, " ")).some(function (word) {
      return verbs[word] || /ed$/.test(word) || /ing$/.test(word);
    });
  }

  function thirdPerson(base) {
    var irregular = { be: "is", have: "has", do: "does" };
    if (irregular[base]) return irregular[base];
    if (/(s|x|z|ch|sh|o)$/.test(base)) return base + "es";
    if (/[^aeiou]y$/.test(base)) return base.slice(0, -1) + "ies";
    return base + "s";
  }

  function regularPast(base) {
    if (/[^aeiou]y$/.test(base)) return base.slice(0, -1) + "ied";
    if (/e$/.test(base)) return base + "d";
    if (/^[^aeiou]*[aeiou][^aeiouywx]$/.test(base)) return base + base[base.length - 1] + "ed";
    return base + "ed";
  }

  function playObjectives(play) {
    return (play && play.objectives && play.objectives.length) ? play.objectives.slice() : [];
  }

  function diagnosticReport(items, results) {
    var correct = 0;
    var misses = [];
    items.forEach(function (item, i) {
      if (results[i] && results[i].ok) correct += 1;
      else misses.push({ id: item.id, question: item.question, objectives: item.objectives || [] });
    });
    var total = items.length;
    var title;
    if (correct >= total - 1) title = "The other person can act on your message.";
    else if (correct >= Math.ceil(total * 0.6)) title = "The other person got the main idea and missed a piece.";
    else title = "The other person is still waiting for the thought.";
    var lines = [
      title,
      correct + " of " + total + " distinctions held.",
      misses.length ? "Still shaky:" : "Nothing in this set fell over."
    ];
    misses.forEach(function (miss) {
      lines.push("- " + miss.question);
    });
    lines.push("Standing Sentence diagnostic. Saved only in this browser.");
    return { correct: correct, total: total, title: title, misses: misses, text: lines.join("\n") };
  }

  function explainSort(result, cards) {
    if (!result.complete) return { ok: false, why: "Every item still needs a place." };
    if (!result.ok) {
      var first = result.wrong[0];
      return { ok: false, why: first.why, detail: result };
    }
    var why = (cards || []).map(function (card) { return card.why; }).join(" ");
    return { ok: true, why: why || "Each item is in the relation it actually has.", detail: result };
  }

  function diagramRelation(id) {
    if (id === "do") return "A direct object stays on the baseline after the divider that stops at the line.";
    if (id === "io") return "An indirect object hangs under the verb on a slant. It is not the direct object.";
    if (id === "conj") return "The conjunction sits on the link between the two baselines, not inside a predicate.";
    if (id === "prep" || id === "p") return "The preposition sits on the slant leaving the word it modifies.";
    if (id === "op" || id === "o") return "The object of the preposition sits on the short horizontal line at the end of that slant.";
    if (id === "adj") return "An adjective hangs on a slant under the noun. It is not a complement.";
    if (id === "adv") return "An adverb hangs on a slant under the word it modifies.";
    if (id === "ij") return "An interjection stays off the baseline.";
    if (/^s/.test(id)) return "The subject sits left of the vertical divider on its baseline.";
    if (/^v/.test(id)) return "The verb sits on the baseline to the right of the subject divider.";
    return "Match the word to the relation drawn by the line, not to a label.";
  }

  function withWhy(result) {
    if (!result) return { ok: false, why: "No result." };
    if (!result.why && result.errors && result.errors.length) result.why = result.errors.join(" ");
    if (result.ok && !result.why && result.note) result.why = result.note;
    if (result.ok && !result.why) result.why = "That holds.";
    return result;
  }

  function assess(play, payload) {
    payload = payload || {};
    if (play.type === "choose") return gradeChoice(play.options, payload.choice);
    if (play.type === "classify") return explainSort(gradeSort(play.cards, payload.assignments || {}), play.cards);
    if (play.type === "mark") {
      var task = play.tasks[payload.task || 0];
      var marked = gradeMark(task.indexes, payload.selected || []);
      var why = marked.ok ? task.okWhy : (marked.extra.length ? task.extraWhy : task.missWhy);
      return { ok: marked.ok, why: why, detail: marked };
    }
    if (play.type === "order") {
      var ordered = gradeOrder(play.answer, payload.order || []);
      return { ok: ordered.ok, why: ordered.ok ? (play.why || "The order holds.") : ordered.why };
    }
    if (play.type === "diagram") {
      var slots = gradeSlots(play.slots, payload.filled || {});
      if (!slots.ok && slots.wrong.length) {
        var missed = slots.wrong[0];
        var placedWord = payload.filled[missed.id] || "";
        return { ok: false, why: "“" + placedWord + "” is on the wrong part of the diagram. " + diagramRelation(missed.id), detail: slots };
      }
      if (!slots.ok && slots.empty.length) return { ok: false, why: "Every relation still needs its word.", detail: slots };
      return { ok: true, why: play.why, detail: slots };
    }
    if (play.type === "punctuate") {
      var punct = gradePunctuate(play, payload.caps || {}, payload.gaps || {});
      if (!punct.ok) return { ok: false, why: "A capital or a mark is still on the wrong job. The capital starts a name or a sentence. A mark shows a boundary.", detail: punct };
      return { ok: true, why: play.why, detail: punct };
    }
    if (play.type === "compose") return withWhy(gradeCompose(payload.text, play.spec || {}));
    if (play.type === "drill") return gradeDrill(play.items[payload.index || 0], payload.text);
    if (play.type === "edit") return gradeEdit(play, payload.text);
    if (play.type === "notes") return withWhy(gradeNotes(play, payload.notes || {}));
    if (play.type === "write") {
      var spec = Object.assign({}, play.spec || {});
      if (payload.previous) spec.differentFrom = payload.previous;
      return withWhy(gradeWrite(payload.text, spec));
    }
    if (play.type === "letter") return withWhy(gradeLetter(payload.values, play.spec || { kind: play.kind }));
    if (play.type === "card") return withWhy(gradeCard(play.fields, payload.values || {}));
    if (play.type === "outline") return withWhy(gradeOutline(play, payload.outline || {}));
    if (play.type === "alliteration") return withWhy(gradeSoundCheck(payload));
    return { ok: false, why: "This play has no checker." };
  }

  return {
    assess: assess,
    shuffle: shuffle,
    mulberry32: mulberry32,
    gradeChoice: gradeChoice,
    gradeMark: gradeMark,
    gradeSort: gradeSort,
    gradeOrder: gradeOrder,
    gradeSlots: gradeSlots,
    gradePunctuate: gradePunctuate,
    gradeCompose: gradeCompose,
    gradeDrill: gradeDrill,
    gradeEdit: gradeEdit,
    gradeNotes: gradeNotes,
    gradeWrite: gradeWrite,
    gradeLetter: gradeLetter,
    gradeCard: gradeCard,
    gradeOutline: gradeOutline,
    gradeSoundCheck: gradeSoundCheck,
    fiveGramTooClose: fiveGramTooClose,
    thirdPerson: thirdPerson,
    regularPast: regularPast,
    splitSentences: splitSentences,
    paragraphCount: paragraphCount,
    hasActionVerb: hasActionVerb,
    playObjectives: playObjectives,
    diagnosticReport: diagnosticReport,
    normalizeAnswer: normalizeAnswer,
    words: words
  };
});
