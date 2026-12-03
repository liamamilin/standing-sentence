(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Standing = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function keyOf(ids) {
    return ids.join(">");
  }

  function findOutcome(round, ids) {
    var key = keyOf(ids);
    for (var i = 0; i < round.outcomes.length; i++) {
      if (keyOf(round.outcomes[i].ids) === key) return round.outcomes[i];
    }
    return null;
  }

  var handoffRounds = [
    {
      id: "bite",
      ask: "Hand over news about a bite. The same pieces can stand in more than one package. Read the receipt, then build the other event.",
      needs: ["dogActs", "manActs"],
      tiles: [
        { id: "t1", text: "The" },
        { id: "dog", text: "dog" },
        { id: "bit", text: "bit" },
        { id: "t2", text: "the" },
        { id: "man", text: "man" }
      ],
      outcomes: [
        {
          id: "dogActs",
          ids: ["t1", "dog", "bit", "t2", "man"],
          status: "intact",
          headline: "Intact.",
          detail: "The listener can repeat this: a dog bit a man."
        },
        {
          id: "manActs",
          ids: ["t1", "man", "bit", "t2", "dog"],
          status: "intact",
          headline: "Intact. The other event.",
          detail: "The listener can repeat this: a man bit a dog. Same pieces. The places changed the news."
        }
      ],
      fallback: {
        status: "snag",
        headline: "Not news yet.",
        detail: "The listener still cannot say what happened. A piece is missing, or the places never became an event."
      }
    },
    {
      id: "window",
      ask: "Hand over one finished claim: somebody closed a window.",
      needs: ["closed"],
      tiles: [
        { id: "she", text: "She" },
        { id: "closed", text: "closed" },
        { id: "the", text: "the" },
        { id: "window", text: "window" }
      ],
      outcomes: [
        {
          id: "closed",
          ids: ["she", "closed", "the", "window"],
          status: "intact",
          headline: "Intact.",
          detail: "The listener can repeat this: she closed the window. There is a person the claim is about, and a claim that landed."
        }
      ],
      fallback: {
        status: "snag",
        headline: "The listener is still waiting.",
        detail: "Either nobody has been given as the one who closed it, or the words never settled into one claim."
      }
    },
    {
      id: "bridge",
      ask: "These three words name something. Can they stand as news? If not, refuse them.",
      cannot: true,
      needs: ["refused"],
      tiles: [
        { id: "the", text: "the" },
        { id: "old", text: "old" },
        { id: "bridge", text: "bridge" }
      ],
      outcomes: [],
      fallback: {
        status: "snag",
        headline: "You named a thing. Nothing was claimed about it.",
        detail: "The listener can point at a bridge and still cannot repeat any news. This package does not stand."
      },
      refuse: {
        id: "refused",
        status: "intact",
        headline: "Right to refuse.",
        detail: "A thing was named. No claim landed. The listener has nothing to pass on as news."
      }
    },
    {
      id: "lights",
      ask: "Make a package the listener can stop on.",
      needs: ["lights"],
      tiles: [
        { id: "the", text: "The" },
        { id: "lights", text: "lights" },
        { id: "came", text: "came" },
        { id: "back", text: "back" }
      ],
      outcomes: [
        {
          id: "lights",
          ids: ["the", "lights", "came", "back"],
          status: "intact",
          headline: "Intact.",
          detail: "The lights are what this is about. “Came back” is the claim that landed. The listener can stop."
        }
      ],
      fallback: {
        status: "snag",
        headline: "Not a place to stop.",
        detail: "The listener still has to ask what this is about, or what is being claimed."
      }
    },
    {
      id: "bus",
      ask: "Noon matters. Hand the news over. Two standing packages can carry the same news.",
      needs: ["busEnd", "busFront"],
      tiles: [
        { id: "before", text: "Before" },
        { id: "noon", text: "noon" },
        { id: "the", text: "the" },
        { id: "bus", text: "bus" },
        { id: "left", text: "left" }
      ],
      outcomes: [
        {
          id: "busEnd",
          ids: ["the", "bus", "left", "before", "noon"],
          status: "intact",
          headline: "Intact.",
          detail: "Same news either way: the bus left, and noon was the deadline."
        },
        {
          id: "busFront",
          ids: ["before", "noon", "the", "bus", "left"],
          status: "intact",
          headline: "Intact. Same news, other package.",
          detail: "The bus left, and noon was the deadline. Standing was never “only one secret order.”"
        }
      ],
      fallback: {
        status: "snag",
        headline: "The deadline and the leaving never formed one claim.",
        detail: "Ask what this is about, and whether a claim about it has landed. “Before” needs both a time and a claim that stands."
      }
    }
  ];

  function evaluateHandoff(round, ids) {
    var found = findOutcome(round, ids);
    if (!found) {
      return {
        ok: false,
        status: round.fallback.status,
        headline: round.fallback.headline,
        detail: round.fallback.detail
      };
    }
    return {
      ok: true,
      id: found.id,
      status: found.status,
      headline: found.headline,
      detail: found.detail
    };
  }

  function refuseHandoff(round) {
    if (!round.cannot) {
      return {
        ok: false,
        status: "snag",
        headline: "These can stand.",
        detail: "A claim is available. Hand that over before you refuse the pieces."
      };
    }
    return {
      ok: true,
      id: round.refuse.id,
      status: round.refuse.status,
      headline: round.refuse.headline,
      detail: round.refuse.detail
    };
  }

  var slotRounds = [
    {
      id: "bite",
      kind: "predict",
      ask: "Place the two pieces around “bit.” Before you send, say which news the listener will be able to repeat. Then swap the places and predict again.",
      lead: "",
      verb: "bit",
      joiner: "",
      slots: [
        { id: "doer", label: "the one who acts" },
        { id: "target", label: "the one it happens to" }
      ],
      chips: [
        { id: "dog", text: "the dog" },
        { id: "man", text: "the man" }
      ],
      predictions: [
        { id: "dog-man", text: "A dog bit a man.", pair: ["dog", "man"] },
        { id: "man-dog", text: "A man bit a dog.", pair: ["man", "dog"] }
      ],
      needsBoth: true,
      wrong: "That is the event you expected, not the event these places build. Read the line you actually made.",
      same: "That is the same news as last time. Swap the two places."
    },
    {
      id: "gift",
      kind: "predict",
      ask: "“Gave” owes two different things: what changed hands, and who received it. Place them. Predict. Then swap.",
      lead: "She gave",
      verb: "to",
      joiner: "to",
      slots: [
        { id: "thing", label: "what changed hands" },
        { id: "receiver", label: "who received it" }
      ],
      chips: [
        { id: "bone", text: "a bone" },
        { id: "dog", text: "the dog" }
      ],
      predictions: [
        { id: "bone-dog", text: "A bone was handed to the dog.", pair: ["bone", "dog"] },
        { id: "dog-bone", text: "The dog was handed to a bone.", pair: ["dog", "bone"] }
      ],
      needsBoth: true,
      wrong: "Follow the places, not the more sensible gift. What sits in “what changed hands” is the thing that was given.",
      same: "Same gift as last time. Swap what changed hands with who received it."
    },
    {
      id: "soup",
      kind: "debt",
      ask: "“The soup is” does not stand. Pay what it owes. One chip describes, one renames, one never pays.",
      lead: "The soup is",
      slots: [{ id: "pay", label: "what the soup is, or is like" }],
      chips: [
        { id: "hot", text: "hot" },
        { id: "meal", text: "a meal" },
        { id: "loudly", text: "loudly" }
      ],
      pays: ["hot", "meal"],
      receipts: {
        hot: {
          ok: true,
          status: "intact",
          headline: "The debt is paid by a description.",
          detail: "The listener can repeat this: the soup is hot. “Hot” describes the soup. It is not something the soup did, and not something done to the soup."
        },
        meal: {
          ok: true,
          status: "intact",
          headline: "The debt is paid by a new name.",
          detail: "The listener can repeat this: the soup is a meal. “A meal” renames the soup. Different payment, same debt."
        },
        loudly: {
          ok: false,
          status: "snag",
          headline: "That word does not pay this debt.",
          detail: "“Loudly” is built to say how an act was done. “Is” left the question “what is the soup?” unanswered. The listener is still waiting."
        }
      }
    }
  ];

  function slotPair(round, placement) {
    return round.slots.map(function (slot) {
      return placement[slot.id] || "";
    });
  }

  function renderSlots(round, placement) {
    var parts = slotPair(round, placement);
    if (parts.some(function (id) { return !id; })) return "";
    var text = {};
    round.chips.forEach(function (chip) { text[chip.id] = chip.text; });
    if (round.id === "bite") {
      var line = text[parts[0]] + " bit " + text[parts[1]];
      return line.charAt(0).toUpperCase() + line.slice(1) + ".";
    }
    if (round.id === "gift") {
      return "She gave " + text[parts[0]] + " to " + text[parts[1]] + ".";
    }
    if (round.id === "soup") {
      return "The soup is " + text[parts[0]] + ".";
    }
    return "";
  }

  function evaluateSlots(round, placement, predictionId) {
    var pair = slotPair(round, placement);
    if (pair.some(function (id) { return !id; })) {
      return { ok: false, status: "snag", headline: "A place is empty.", detail: "The act still has an open slot. Fill it, then predict." };
    }
    if (round.kind === "debt") {
      var chip = pair[0];
      var receipt = round.receipts[chip];
      return {
        ok: receipt.ok,
        id: chip,
        status: receipt.status,
        headline: receipt.headline,
        detail: receipt.detail,
        line: renderSlots(round, placement)
      };
    }
    var match = null;
    for (var i = 0; i < round.predictions.length; i++) {
      var pred = round.predictions[i];
      if (pred.pair[0] === pair[0] && pred.pair[1] === pair[1]) match = pred;
    }
    var line = renderSlots(round, placement);
    if (!predictionId) {
      return { ok: false, status: "snag", headline: "Predict first.", detail: "Say what the listener will walk away with, then hand the line over.", line: line };
    }
    if (!match || match.id !== predictionId) {
      return { ok: false, status: "snag", headline: "The receipt disagrees.", detail: round.wrong, line: line, actual: match ? match.id : null };
    }
    return {
      ok: true,
      id: match.id,
      status: "intact",
      headline: "The places and the prediction match.",
      detail: "News received: " + match.text.replace(/\.$/, "") + ".",
      line: line
    };
  }

  var jobRounds = [
    {
      id: "act",
      type: "choice",
      ask: "The dog ___ across the yard.",
      choices: [
        { id: "ran", text: "ran", ok: true },
        { id: "brown", text: "brown", ok: false },
        { id: "quickly", text: "quickly", ok: false }
      ],
      grant: { term: "verb", gloss: "动词", test: "The slot is the claim itself. Swap in another act-word and the slot still works." },
      feedback: {
        ran: "“Ran” is the claim. The listener can stop: the dog ran across the yard.",
        brown: "“Brown” answers “which kind of dog?” It can sit against the naming word — a brown dog — and it cannot be the claim.",
        quickly: "“Quickly” answers “how?” It needs an act to lean on. There is no act in the slot yet."
      }
    },
    {
      id: "kind",
      type: "choice",
      ask: "A ___ dog waited at the gate.",
      choices: [
        { id: "brown", text: "brown", ok: true },
        { id: "ran", text: "ran", ok: false },
        { id: "quietly", text: "quietly", ok: false }
      ],
      grant: { term: "adjective", gloss: "形容词", test: "It answers “which kind?” about a naming word." },
      feedback: {
        brown: "“Brown” narrows which dog. Take it out and “A dog waited” still stands. It was doing extra describing, and the slot accepted that job.",
        ran: "“Ran” wants to be the claim. This claim already has “waited.” The empty slot is asking which kind of dog.",
        quietly: "“Quietly” answers how an act was done. The empty slot is attached to “dog,” not to “waited.”"
      }
    },
    {
      id: "how",
      type: "choice",
      ask: "The dog waited ___.",
      choices: [
        { id: "quietly", text: "quietly", ok: true },
        { id: "brown", text: "brown", ok: false },
        { id: "dog", text: "dog", ok: false }
      ],
      grant: { term: "adverb", gloss: "副词", test: "It answers “how,” “when,” or “where” about the act." },
      feedback: {
        quietly: "“Quietly” says how the waiting happened. Swap it for “patiently” and the same slot still works.",
        brown: "“Brown” can describe the dog. It does not say how the waiting happened.",
        dog: "“Dog” names a thing. The claim already has its thing. This slot is asking how."
      }
    },
    {
      id: "name",
      type: "choice",
      ask: "The ___ waited at the gate.",
      choices: [
        { id: "dog", text: "dog", ok: true },
        { id: "quickly", text: "quickly", ok: false },
        { id: "waited", text: "waited", ok: false }
      ],
      grant: { term: "noun", gloss: "名词", test: "It fills a place that names. You have been using these since the bite; the slot is what proves the job." },
      feedback: {
        dog: "“Dog” is what the claim is about. Swap in “horse” or “Sam” and the slot still names.",
        quickly: "“Quickly” cannot be the thing that waited.",
        waited: "That word is an act. The act slot is already filled by the other “waited.”"
      }
    },
    {
      id: "match",
      type: "choice",
      ask: "The dogs ___ at dawn.",
      choices: [
        { id: "run", text: "run", ok: true },
        { id: "runs", text: "runs", ok: false },
        { id: "running", text: "running", ok: false }
      ],
      grant: null,
      feedback: {
        run: "The kind is right, and the form matches. “Dogs” is more than one, so the act does not take the mark that means one doer.",
        runs: "Right kind of word, wrong form. The -s on a present-tense act marks one doer: the dog runs, she runs. “Dogs” is more than one. Meaning may leak through. The fit still snags.",
        running: "“Running” leaves the claim open. “The dogs running at dawn” still makes the listener wait for what they did, or for a helper such as “are.”"
      }
    },
    {
      id: "point",
      type: "choice",
      ask: "The dogs wagged ___ tails.",
      choices: [
        { id: "their", text: "their", ok: true },
        { id: "his", text: "his", ok: false },
        { id: "its", text: "its", ok: false }
      ],
      grant: { term: "pronoun", gloss: "代词", test: "It points at a name already in play, and it has to match that name in number." },
      feedback: {
        their: "“Their” points back at the dogs, more than one. Same match-test as run / runs, on a pointing word.",
        his: "“His” points at one. Nothing in this line is one male name. The word it has to match is “dogs.”",
        its: "“Its” points at one thing. “Dogs” is more than one. (In other sentences “their” can point at one person. Here the match is “dogs.”)"
      }
    },
    {
      id: "removal",
      type: "removal",
      ask: "Same kind of welded phrase. Two different debts. Take each one off.",
      pairs: [
        {
          id: "park",
          full: "The dog bit the man in the park.",
          stripped: "The dog bit the man.",
          off: "in the park",
          stands: true,
          detail: "The bite is still news. The phrase was extra: where."
        },
        {
          id: "mat",
          full: "The key is under the mat.",
          stripped: "The key is.",
          off: "under the mat",
          stands: false,
          detail: "“The key is” does not stand. That phrase was paying a debt, not decorating a finished claim."
        }
      ],
      follow: {
        ask: "Which phrase was paying a debt?",
        choices: [
          { id: "park", text: "in the park", ok: false },
          { id: "mat", text: "under the mat", ok: true }
        ],
        feedback: {
          park: "Take “in the park” off and the bite still stands. That one was extra cloth.",
          mat: "Take it off and the claim falls. “Under the mat” was the payment, welded on by a small word."
        }
      },
      grant: { term: "preposition", gloss: "介词", test: "A small welder (in, under, to) ties a naming word to the package. Removal tells you whether the tie was spare or essential." }
    }
  ];

  function evaluateJob(round, choiceId) {
    if (round.type === "removal") {
      var follow = round.follow;
      var chosen = null;
      for (var i = 0; i < follow.choices.length; i++) {
        if (follow.choices[i].id === choiceId) chosen = follow.choices[i];
      }
      if (!chosen) return { ok: false, status: "snag", headline: "Choose one.", detail: "Which phrase, once removed, makes the claim fall?" };
      return {
        ok: chosen.ok,
        status: chosen.ok ? "intact" : "snag",
        headline: chosen.ok ? "Removal is the test." : "Run the removal again.",
        detail: follow.feedback[choiceId],
        grant: chosen.ok ? round.grant : null
      };
    }
    var choice = null;
    for (var j = 0; j < round.choices.length; j++) {
      if (round.choices[j].id === choiceId) choice = round.choices[j];
    }
    if (!choice) return { ok: false, status: "snag", headline: "Pick a word.", detail: "The slot is still empty." };
    return {
      ok: choice.ok,
      status: choice.ok ? "intact" : "snag",
      headline: choice.ok ? "The slot accepts that job." : "The slot refuses that job.",
      detail: round.feedback[choiceId],
      grant: choice.ok ? round.grant : null
    };
  }

  var wrapperRounds = [
    {
      id: "cookie",
      type: "package",
      ask: "You want an answer, not a nod at settled news. Package the words.",
      words: ["you", "ate", "the", "last", "cookie"],
      acceptMarks: ["?"],
      receipts: {
        "?": { ok: true, headline: "They answer, or they confess.", detail: "The mark asked for something back. A period would have delivered news and stopped." },
        ".": { ok: false, headline: "They treat it as news and stay quiet.", detail: "You told them. You did not ask. The edge mark is the difference writing has to show, because your voice is not on the page." },
        "!": { ok: false, headline: "Force arrived. The question did not.", detail: "They apologize and also wonder why you are shouting. A shout is not a request for an answer." }
      },
      bare: { ok: false, headline: "No edge yet.", detail: "Choose how the package stops. The reader cannot hear your voice drop." },
      nocap: { ok: false, headline: "The move may be right. The start is unmarked.", detail: "On a page, the reader needs a capital to see where this package starts." }
    },
    {
      id: "door",
      type: "package",
      ask: "Tell them to do it. The words already aim at the listener. A question mark aims the wrong way.",
      words: ["leave", "the", "door", "open"],
      acceptMarks: [".", "!"],
      receipts: {
        ".": { ok: true, headline: "A command arrived.", detail: "The listener is the one who should leave the door open, even though the line never names them. The period marks a finished move, not a question." },
        "!": { ok: true, headline: "A command, shouted.", detail: "The force went up. It is still a command aimed at the listener, not a question and not a burst with no act." },
        "?": { ok: false, headline: "You asked them instead.", detail: "“Leave the door open?” asks for a yes or a no. The act is no longer aimed as an instruction." }
      },
      bare: { ok: false, headline: "No edge yet.", detail: "A command still needs a stop the reader can see." },
      nocap: { ok: false, headline: "The start is unmarked.", detail: "Capitalize the first word so the command has an edge." }
    },
    {
      id: "joint",
      type: "choice",
      ask: "Two events: the gate was open, and the dog left. How do you hand them over?",
      choices: [
        { id: "two", text: "The gate was open. The dog left.", ok: true },
        { id: "and", text: "The gate was open, and the dog left.", ok: true },
        { id: "jam", text: "The gate was open the dog left.", ok: false },
        { id: "because", text: "Because the gate was open.", ok: false }
      ],
      feedback: {
        two: "Two packages. Each stands. The reader can see both edges.",
        and: "One package, two equal claims, joined by “and.” Take the joiner off and each half still stands.",
        jam: "Both claims are in there, and the edge between them is missing. The reader has to invent the joint.",
        because: "The dog’s leaving disappeared, and the half that remains leans. “Because” makes it unable to stand alone."
      }
    },
    {
      id: "lean",
      type: "choice",
      ask: "You have a leaning piece: “because the gate was open.” What makes a package stand?",
      choices: [
        { id: "costume", text: "Because the gate was open.", ok: false },
        { id: "full", text: "Because the gate was open, the dog left.", ok: true },
        { id: "comma", text: "Because, the gate was open.", ok: false }
      ],
      feedback: {
        costume: "Capital, period, and it still leans. The listener asks: and therefore what?",
        full: "The leaning half now borrows a stand from “the dog left,” which can stand alone. Take “because” off and “The gate was open” stands too.",
        comma: "A comma is not a claim. The joiner was split from the words it governs, and the half still cannot stand."
      }
    },
    {
      id: "its",
      type: "choice",
      convention: true,
      ask: "The dog wagged ___ tail. Custom, not a riddle. Unfold the spelling.",
      choices: [
        { id: "its", text: "its", ok: true },
        { id: "it's", text: "it's", ok: false }
      ],
      feedback: {
        its: "Belonging. No apostrophe. it's always unfolds to it is or it has. There is no picture that makes the apostrophe logically necessary. Memorize the unfold.",
        "it's": "You wrote “the dog wagged it is tail.” Unfold it's every time: it is, or it has. Then read the line again."
      }
    },
    {
      id: "wow",
      type: "choice",
      ask: "Someone writes “Wow!” What arrived?",
      choices: [
        { id: "burst", text: "A burst. Attention, and no news to repeat.", ok: true },
        { id: "claim", text: "News that something is wow.", ok: false },
        { id: "command", text: "A command to be impressed.", ok: false }
      ],
      feedback: {
        burst: "The mark is doing force, not a claim. Compare “The soup is hot!” — that one forces a claim that already stood.",
        claim: "There is no something, and no claim about it. You cannot repeat the news, because there isn't any.",
        command: "Nobody was told to do an act. It is a noise with a mark."
      }
    }
  ];

  function packageLine(round, capital, mark) {
    var words = round.words.slice();
    if (capital && words.length) {
      words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
    }
    return words.join(" ") + (mark || "");
  }

  function evaluatePackage(round, capital, mark) {
    var line = packageLine(round, capital, mark);
    if (!mark) {
      return { ok: false, status: "snag", headline: round.bare.headline, detail: round.bare.detail, line: line };
    }
    var markOk = round.acceptMarks.indexOf(mark) !== -1;
    if (!capital) {
      return { ok: false, status: "snag", headline: round.nocap.headline, detail: round.nocap.detail, line: line };
    }
    var receipt = round.receipts[mark];
    if (!receipt) {
      return { ok: false, status: "snag", headline: "That mark isn't available.", detail: "Choose a stop the reader can see.", line: line };
    }
    return {
      ok: markOk && receipt.ok,
      status: markOk && receipt.ok ? "intact" : "snag",
      headline: receipt.headline,
      detail: receipt.detail,
      line: line
    };
  }

  function evaluateWrapper(round, choiceId) {
    var choice = null;
    for (var i = 0; i < round.choices.length; i++) {
      if (round.choices[i].id === choiceId) choice = round.choices[i];
    }
    if (!choice) return { ok: false, status: "snag", headline: "Choose a package.", detail: "The reader is still looking at a blank." };
    return {
      ok: choice.ok,
      status: choice.ok ? "intact" : "snag",
      headline: choice.ok ? "The reader can see the edge." : "The reader cannot take this as it stands.",
      detail: round.feedback[choiceId]
    };
  }

  var quizItems = [
    {
      id: "pile",
      ask: "You hand over the words “midnight, owl, the, clock, ate,” in a pocket, no places assigned. What did they receive?",
      choices: [
        { id: "owl", text: "An owl ate a clock at midnight." },
        { id: "parts", text: "A pocket of parts. Nothing to repeat as news." },
        { id: "diet", text: "A command to eat lightly after midnight." }
      ],
      answer: "parts",
      cameBack: "a pocket of spare parts you tried to believe into a sentence",
      notes: {
        owl: "You supplied the sentence the words only suggested. The listener did not get to watch you do that.",
        parts: "Ingredients are not a dish. The listener has nothing whole to pass on.",
        diet: "A command needs an act aimed at the listener. This was a pocket."
      }
    },
    {
      id: "mailman",
      ask: "The line is “The mailman chased the dog.” What arrived?",
      choices: [
        { id: "usual", text: "A dog chased the mailman. That is how the world usually goes." },
        { id: "places", text: "The mailman chased the dog." },
        { id: "mail", text: "Mail was delivered to a dog." }
      ],
      answer: "places",
      cameBack: "a mailman rewritten by what dogs usually do",
      notes: {
        usual: "Habit edited the package. The places say the mailman did the chasing.",
        places: "The one who acts is the mailman. The one it happens to is the dog. Unusual, and intact.",
        mail: "Nothing in the line is a delivery of mail. “Chased” is the act that arrived."
      }
    },
    {
      id: "made",
      ask: "The line stops at “The announcement made everyone.” What arrived?",
      choices: [
        { id: "done", text: "A finished claim: everyone was made." },
        { id: "debt", text: "A making that never finished. Made everyone what?" },
        { id: "ask", text: "A question about how announcements are produced." }
      ],
      answer: "debt",
      cameBack: "a making that left the listener holding the pen",
      notes: {
        done: "“Made everyone” still owes what everyone was made to be. The listener cannot stop.",
        debt: "The act opened a debt and nobody paid it. Compare “made everyone quiet,” which pays.",
        ask: "No question mark, and no question. The failure is an unpaid debt."
      }
    },
    {
      id: "mat",
      ask: "Start from “The keys are under the mat.” Take off “under the mat.” What is left?",
      choices: [
        { id: "exist", text: "A standing sentence: the keys exist." },
        { id: "falls", text: "A claim that falls. That phrase was paying a debt." },
        { id: "question", text: "A question about mats." }
      ],
      answer: "falls",
      cameBack: "keys that exist, and no news of where",
      notes: {
        exist: "“The keys are” does not stand. Existing was your addition. The package only said where they are, and you removed the where.",
        falls: "Same shape as “in the park” after a bite, opposite relation. Removal is the test, not the little word’s reputation.",
        question: "Nothing asked. The claim lost the payment it owed."
      }
    },
    {
      id: "dogs",
      ask: "The line is “The dogs runs at dawn.” What is wrong with the handoff, if anything?",
      choices: [
        { id: "fine", text: "Nothing. We know what you mean, so it arrived clean." },
        { id: "snag", text: "The act-word is the right job and the wrong number. Meaning may leak; the fit still snags." },
        { id: "fragment", text: "It is a fragment, because dawn is only a time." }
      ],
      answer: "snag",
      cameBack: "dogs who runs",
      notes: {
        fine: "Understanding a friend with a mouthful of food is real. It is not a clean fit. The -s marks one doer; “dogs” is more than one.",
        snag: "Right job, wrong form. “The dogs run at dawn” matches. Leakage and fit are different scores.",
        fragment: "There is a thing and a claim. Dawn is extra. The snag is the match, not a missing claim."
      }
    },
    {
      id: "because",
      ask: "You write “Because the gate was open.” Capital B, period at the end. What did the reader receive?",
      choices: [
        { id: "fixed", text: "A sentence. The costume made it stand." },
        { id: "leans", text: "A piece dressed as a sentence, still leaning. They ask, “and so what happened?”" },
        { id: "command", text: "A command to open the gate." }
      ],
      answer: "leans",
      cameBack: "a because, dressed in a capital and still waiting",
      notes: {
        fixed: "The capital shows a start and the period shows a stop. Neither supplies the missing claim. Take “because” off and the remaining words stand; with it on, they lean.",
        leans: "A leaning half borrows its stand from a claim that can stand alone. This package never brought one.",
        command: "Nobody was told to do anything. The gate’s state was offered as a reason with no result."
      }
    },
    {
      id: "its",
      ask: "The line is “The dog wagged it's tail.” A careful listener unfolds the spelling. What did they just hear?",
      choices: [
        { id: "tail", text: "The dog wagged its tail." },
        { id: "itis", text: "The dog wagged it is tail." },
        { id: "poem", text: "The dog wagged a tail belonging to a small poem." }
      ],
      answer: "itis",
      cameBack: "a dog wagging the words “it is”",
      notes: {
        tail: "That is the news you intended. It is not the news the spelling hands over. Intention is not the package.",
        itis: "it's unfolds to it is or it has. Custom, not a puzzle. its is the belonging word, with no apostrophe.",
        poem: "Charming, and unsupported. Unfold the spelling before you invent a genre."
      }
    },
    {
      id: "cookie",
      ask: "The line on the page is “You ate the last cookie?” What should the listener do?",
      choices: [
        { id: "answer", text: "Answer, or confess." },
        { id: "quiet", text: "Treat it as settled news and stay quiet." },
        { id: "comma", text: "Search the line for the comma, which is surely the real problem." }
      ],
      answer: "answer",
      cameBack: "settled news about the cookie, when you had asked",
      notes: {
        answer: "The mark asked for something back. The same words with a period would have been news.",
        quiet: "That is the receipt for a period. This mark is a question mark. Writing has to show the difference a voice would have made.",
        comma: "There is no comma in the line, and a comma would not decide this. The edge mark is doing the work."
      }
    }
  ];

  function evaluateQuiz(choicesById) {
    var rows = quizItems.map(function (item) {
      var picked = choicesById[item.id] || null;
      var ok = picked === item.answer;
      return {
        id: item.id,
        ok: ok,
        picked: picked,
        cameBack: item.cameBack,
        note: picked ? item.notes[picked] : "No choice was handed over."
      };
    });
    var score = rows.filter(function (row) { return row.ok; }).length;
    var firstMiss = null;
    for (var i = 0; i < rows.length; i++) {
      if (!rows[i].ok) { firstMiss = rows[i]; break; }
    }
    return { score: score, total: rows.length, rows: rows, firstMiss: firstMiss };
  }

  function roast(score, total) {
    if (score === total) return "Every package arrived. The listener would lend you a key.";
    if (score >= 6) return "Almost intact. One handoff came back wearing the wrong shoes.";
    if (score >= 4) return "Half the mail was opened by someone else’s theory.";
    return "The listener is holding spare parts and a polite smile.";
  }

  function shareText(result) {
    var line = "Standing Sentence receipt: " + result.score + "/" + result.total + " handoffs arrived intact.";
    if (result.firstMiss) line += " One came back as " + result.firstMiss.cameBack + ".";
    else line += " The listener would lend you a key.";
    line += " https://liamamilin.github.io/standing-sentence/quiz.html";
    return line;
  }

  return {
    handoffRounds: handoffRounds,
    evaluateHandoff: evaluateHandoff,
    refuseHandoff: refuseHandoff,
    slotRounds: slotRounds,
    evaluateSlots: evaluateSlots,
    renderSlots: renderSlots,
    jobRounds: jobRounds,
    evaluateJob: evaluateJob,
    wrapperRounds: wrapperRounds,
    evaluatePackage: evaluatePackage,
    packageLine: packageLine,
    evaluateWrapper: evaluateWrapper,
    quizItems: quizItems,
    evaluateQuiz: evaluateQuiz,
    roast: roast,
    shareText: shareText
  };
});
