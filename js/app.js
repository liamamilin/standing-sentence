(function () {
  var app = document.querySelector("#app");
  var KEY = "standing-sentence.play.v1";

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  var state = {
    trail: -1,
    step: 0,
    map: false,
    choice: null,
    phase: 0,
    solved: false,
    phases: [],
    selection: [],
    feedback: "",
    bad: false,
    order: 0
  };

  var savedPlace = null;

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (!data || (data.v !== 1 && data.v !== 2)) return;
      if (typeof data.trail === "number" && data.trail >= 0) {
        savedPlace = { trail: data.trail, step: data.step || 0, map: !!data.map };
      }
    } catch (err) { /* keep defaults */ }
  }

  function save() {
    if (state.trail < 0) return;
    savedPlace = { trail: state.trail, step: state.step, map: !!state.map };
    try {
      localStorage.setItem(KEY, JSON.stringify({
        v: 2, trail: state.trail, step: state.step, map: state.map
      }));
    } catch (err) { /* private mode */ }
  }

  function placeLabel(place) {
    var t = trails[place.trail];
    if (!t) return "a later trail";
    if (place.map) return "the end of “" + t.seed + "”";
    var s = t.steps[place.step] || t.steps[0];
    return "“" + s.title + "”";
  }

  function resetStep() {
    state.choice = null;
    state.phase = 0;
    state.solved = false;
    state.phases = [];
    state.selection = [];
    state.feedback = "";
    state.bad = false;
    state.order = 0;
  }

  var trails = [];

  function choose(playTitle, help, options, nameTitle, nameBody) {
    return { kind: "choose", playTitle: playTitle, help: help, options: options, nameTitle: nameTitle, nameBody: nameBody };
  }
  function opt(text, feedback, ok) { return { text: text, feedback: feedback, ok: !!ok }; }

  function mark(playTitle, help, sentence, tasks, nameTitle, nameBody) {
    return { kind: "mark", playTitle: playTitle, help: help, sentence: sentence, tasks: tasks, nameTitle: nameTitle, nameBody: nameBody };
  }

  function headSpan(playTitle, help, sentence, head, span, nameTitle, nameBody) {
    return { kind: "head", playTitle: playTitle, help: help, sentence: sentence, head: head, span: span, nameTitle: nameTitle, nameBody: nameBody };
  }

  function phases(playTitle, help, questions, nameTitle, nameBody) {
    return { kind: "phases", playTitle: playTitle, help: help, questions: questions, nameTitle: nameTitle, nameBody: nameBody };
  }

  function order(playTitle, help, items, nameTitle, nameBody) {
    return { kind: "order", playTitle: playTitle, help: help, items: items, nameTitle: nameTitle, nameBody: nameBody };
  }

  function writeStep(playTitle, help, prompt, check, nameTitle, nameBody) {
    return { kind: "write", playTitle: playTitle, help: help, prompt: prompt, check: check, nameTitle: nameTitle, nameBody: nameBody };
  }

  trails.push({
    id: "stand",
    seed: "When has a sentence finished saying something?",
    nextSeed: "Once you can tell a complete sentence, what job is each word doing in it?",
    found: [
      ["A complete sentence", "Some words only name a thing. A complete sentence has already said what happened. A because-clause still leaves you waiting."],
      ["Subject and predicate", "Subject (主语) is what the sentence is about. Predicate (谓语) is what the sentence says about it."],
      ["The whole subject", "The head noun is not the whole subject."],
      ["The whole predicate", "A verb phrase is the core. The complete predicate holds more."],
      ["What and joins", "One subject can do two acts. Two clauses are a different structure."],
      ["Which half can stand", "Independent clause (独立子句) stands. A subordinate clause (从属子句) leans."]
    ],
    steps: [
      {
        tag: "THE SEED · 01",
        title: "When has a sentence finished saying something?",
        intro: "Do not start with a definition. Compare a few groups of words. Notice when you have already heard a complete sentence, and when you are still waiting.",
        bridgeTitle: "Where this starts",
        bridge: "You already hear sentences every day. Some groups of words only name a thing. Some sentences have already said what happened. Some start a reason and make you wait for the rest.",
        anchor: "Having the words is not yet a complete sentence.",
        play: choose(
          "Which of these is already a complete sentence?",
          "Imagine someone says this to you and then stops. Which one does not make you wait for more?",
          [
            opt("The iron lock.", "This names a thing. It has not said what happened. You are still waiting.", false),
            opt("The iron lock closed.", "This sentence has already said something complete. You do not need to wait.", true),
            opt("Because the iron lock closed.", "Because starts a reason. You still wait: because the lock closed, what happened?", false)
          ],
          "Sentence (句子)",
          "A sentence (句子) has already said something complete. A fragment (碎句) only names a thing, or only leans and leaves you waiting. You saw the difference first. The name is a handle for it."
        )
      },
      {
        tag: "GROWTH · 02",
        title: "What is the sentence about, and what does it say?",
        intro: "A complete sentence has an inside. Find both parts.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can tell a complete sentence from words that only name a thing. That still does not show how the sentence is built. Split it: what the sentence is about, and what it says about that.",
        anchor: "The night ferry left the dock.",
        play: mark(
          "Mark one part, check it, then mark the other.",
          "Select every word that belongs. Check. Change the selection and the next check answers that selection.",
          ["The", "night", "ferry", "left", "the", "dock."],
          [
            { id: "subject", label: "What is this sentence about?", expected: [0, 1, 2], ok: "The night ferry is the whole subject. Not only ferry." },
            { id: "predicate", label: "What does the sentence say about it?", expected: [3, 4, 5], ok: "left the dock is the whole predicate. The verb does not end the predicate." }
          ],
          "Subject (主语) and predicate (谓语)",
          "Subject (主语) is what the sentence is about. Predicate (谓语) is what the sentence says about it. The predicate is larger than the verb."
        )
      },
      {
        tag: "GROWTH · 03",
        title: "Why is the subject more than one word?",
        intro: "What the sentence is about can wear a description.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can find a subject. If you mark only the noun, you drop the words that say which one. Separate the head from the whole subject.",
        anchor: "The two rusty barges from Ohio",
        play: headSpan(
          "Find the head, then the whole subject.",
          "First tap the one word the sentence is really about. Then select every word that belongs to the subject and check.",
          ["The", "two", "rusty", "barges", "from", "Ohio", "entered", "the", "lock."],
          { index: 3, ok: "barges is the head. two, rusty, and from Ohio tell which barges.", bad: "That word only narrows which barges, or it is the claim about them. Which word is the thing itself?" },
          { expected: [0, 1, 2, 3, 4, 5], ok: "The two rusty barges from Ohio is the complete subject. entered the lock is said about them.", missing: "The subject includes the words that narrow which barges.", extra: "entered the lock is what is said about the barges, not part of the subject." },
          "Complete subject (完整主语)",
          "The head is barges. The complete subject is The two rusty barges from Ohio. A subject can be a phrase, not a single word."
        )
      },
      {
        tag: "GROWTH · 04",
        title: "The predicate is not one verb",
        intro: "The verb is the core. The predicate usually carries more.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can separate subject and predicate. Inside the predicate there may be a helper, the main verb, a target, and extra information. Calling all of that “the verb” throws the rest away.",
        anchor: "Nia has quietly raised the lamp before dawn.",
        play: mark(
          "First the verb phrase, then the whole predicate.",
          "A verb phrase here is the helper plus the main verb. The complete predicate is everything said about Nia.",
          ["Nia", "has", "quietly", "raised", "the", "lamp", "before", "dawn."],
          [
            { id: "verb", label: "Which words are the verb phrase?", expected: [1, 3], ok: "has raised. has helps raised. quietly is not part of the verb phrase." },
            { id: "pred", label: "What is the complete predicate?", expected: [1, 2, 3, 4, 5, 6, 7], ok: "From has through dawn. That is everything said about Nia." }
          ],
          "Verb phrase and complete predicate (完整谓语)",
          "The verb phrase is has raised. The complete predicate is has quietly raised the lamp before dawn. The verb does not have to carry the whole predicate."
        )
      },
      {
        tag: "GROWTH · 05",
        title: "Does and always start another sentence?",
        intro: "The word and is not the structure. What it joins is the structure.",
        bridgeTitle: "Why this had to grow",
        bridge: "You know a sentence has a subject and a predicate. One subject can do two acts. Or two subjects can each do an act. Looking only at and cannot tell those apart.",
        anchor: "Count subjects and acts, not conjunctions.",
        play: phases(
          "Same and. Different structures.",
          "Read both lines before you answer.",
          [
            {
              prompt: "Which sentence is one subject doing two acts?",
              cards: [
                { label: "A", text: "The barge scraped and stalled.", note: "One barge, two acts" },
                { label: "B", text: "The barge scraped, and the pilot cut the engine.", note: "A barge does one thing. A pilot does another." }
              ],
              options: [
                opt("Sentence A", "One subject, the barge, does both scraped and stalled.", true),
                opt("Sentence B", "In B, cut is done by the pilot, not by the barge.", false)
              ]
            },
            {
              prompt: "Which sentence has two clauses that could each stand alone?",
              options: [
                opt("Sentence A", "A has one subject. Two acts are not two clauses.", false),
                opt("Sentence B", "The barge scraped. The pilot cut the engine. Each can stand. Together they are one compound sentence (并列句).", true)
              ]
            }
          ],
          "Compound predicate and compound sentence (并列句)",
          "A compound predicate is one subject, more than one act. A compound sentence joins clauses that can each stand. and is only the joint. A conjunction (连词) does not decide the structure by itself."
        )
      },
      {
        tag: "GROWTH · 06",
        title: "Subject and verb, and it still will not stand?",
        intro: "Some halves look finished and still leave the listener waiting.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can see more than one clause. Not every clause can be handed over alone. A comma is not a joint between two clauses that can each stand.",
        anchor: "The rain stopped, we left the pier.",
        play: phases(
          "Repair the sentence, then test a new one.",
          "Both halves can stand. They are stuck together with only a comma.",
          [
            {
              prompt: "Which repair actually hands both events over?",
              options: [
                opt("The rain stopped, so we left the pier.", "so joins two clauses that can each stand, and it marks the result.", true),
                opt("Because the rain stopped.", "Because makes the half lean. The listener still asks: and then what?", false),
                opt("The rain stopped, we left the pier.", "That is the original problem. Two independent clauses cannot be joined by a comma alone.", false)
              ]
            },
            {
              prompt: "In “When the bell rang, the crew cast off,” which half can stand alone?",
              options: [
                opt("When the bell rang", "When makes this a time-leaner. The listener waits for what happened at the bell.", false),
                opt("the crew cast off", "That half can be handed over by itself. It is the independent clause (独立子句). When the bell rang is a subordinate clause (从属子句).", true)
              ]
            }
          ],
          "Independent clause (独立子句) and subordinate clause (从属子句)",
          "An independent clause can stand alone. A subordinate clause leans and must borrow a stand. A fragment is missing a stand. A run-on (黏连句), including a comma splice, pastes two stands together without a real joint."
        )
      }
    ]
  });

  trails.push({
    id: "jobs",
    seed: "What job is this word doing in this sentence?",
    nextSeed: "Some acts still owe a payment after the verb.",
    found: [
      ["Job is the slot", "The same slot accepts one kind of work."],
      ["Spelling is not the job", "run can name a thing or be an act."],
      ["Number has to match", "The -s on a present-tense verb marks one doer."],
      ["A pointer has to match", "A pronoun (代词) points at a name already in play."],
      ["A weld can be spare or required", "Removal tells you which."],
      ["A burst is not a claim", "An interjection (感叹词) sits off the frame."]
    ],
    steps: [
      {
        tag: "THE SEED · 01",
        title: "The slot refuses the wrong job",
        intro: "Do not sort a word by the list you memorized. See what the hole is asking for.",
        bridgeTitle: "Why this had to grow",
        bridge: "A sentence can stand and still snag: “The beautifully ferry quick docks.” The places are aimed at an event. The pieces will not sit. A place is a demand for a kind of work.",
        anchor: "Substitution is the test.",
        play: phases(
          "Fill the hole. Then fill a different hole.",
          "If another word of the same kind would sit there, you have found the job.",
          [
            {
              prompt: "The ferry ___ across the lock.",
              options: [
                opt("moved", "The hole is the claim itself. Another act-word would sit here. That job is a verb (动词).", true),
                opt("blue", "blue answers which kind of ferry. It can sit in “a blue ferry,” not in the act.", false),
                opt("slowly", "slowly answers how, and it needs an act to lean on. There is no act in the hole yet.", false)
              ]
            },
            {
              prompt: "A ___ ferry waited.",
              options: [
                opt("blue", "It answers which kind. That job is an adjective (形容词). Take it out and “A ferry waited” still stands.", true),
                opt("moved", "moved wants to be the claim. This claim already has waited.", false),
                opt("slowly", "slowly does not say which ferry.", false)
              ]
            },
            {
              prompt: "The ferry waited ___.",
              options: [
                opt("quietly", "It answers how. That job is an adverb (副词).", true),
                opt("blue", "blue describes the ferry, not the waiting.", false),
                opt("pier", "pier names a thing. The claim already has its thing. A naming word is a noun (名词).", false)
              ]
            }
          ],
          "Parts of speech (词类)",
          "The name means “which job.” Noun (名词), verb (动词), adjective (形容词), adverb (副词). The job is what the word is doing in this sentence. the, a, and an point at which one. Some books call each a determiner (限定词). They are not the act, and they are not how."
        )
      },
      {
        tag: "GROWTH · 02",
        title: "The same spelling can change jobs",
        intro: "Do not trust the first label you remember.",
        bridgeTitle: "Why this had to grow",
        bridge: "If “run” is always a verb, then “a long run” is impossible. The slot decides.",
        anchor: "a long run  /  they run",
        play: phases(
          "What is run doing here?",
          "Test the slot, not the spelling.",
          [
            {
              prompt: "In “a long run,” run is doing which job?",
              options: [
                opt("Naming a thing", "You can swap in walk or race. The slot is a noun slot.", true),
                opt("The act of the sentence", "There is no claim yet. long run is only a name.", false),
                opt("How something happened", "long is doing the describing. run is the thing described.", false)
              ]
            },
            {
              prompt: "In “They run at dawn,” run is doing which job?",
              options: [
                opt("The act", "Swap in leave or wait. The slot is the claim. Same spelling, other job.", true),
                opt("A name", "They already have a name. run is what they do.", false),
                opt("Which kind of they", "It does not narrow a noun.", false)
              ]
            }
          ],
          "Job follows the slot",
          "A dictionary list of meanings is a later tool. In a sentence, the slot you can substitute into is the job."
        )
      },
      {
        tag: "GROWTH · 03",
        title: "The right job can still wear the wrong number",
        intro: "Meaning may leak through. The fit can still snag.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The ferries runs at dawn” uses an act-word in the act slot. The listener can guess. The form still points at one doer while ferries is more than one.",
        anchor: "The -s marks one doer.",
        play: choose(
          "What is wrong with “The ferries runs at dawn,” if anything?",
          "Do not repair it by saying you understood it.",
          [
            opt("Nothing. The news arrived clean.", "You understood a friend with a mouthful of food. That is leakage, not a clean fit.", false),
            opt("The act is the right job and the wrong number.", "runs marks one doer: the ferry runs. ferries is more than one, so the act is run. That match is agreement (一致).", true),
            opt("It is a fragment, because dawn is only a time.", "There is a thing and a claim. Dawn is extra. The snag is the number.", false)
          ],
          "Agreement (一致)",
          "The doer and the present-tense act must match in number. The name is the test you just ran."
        )
      },
      {
        tag: "GROWTH · 04",
        title: "A pointer has to match what it points at",
        intro: "A pronoun stands in for a name already on the table.",
        bridgeTitle: "Why this had to grow",
        bridge: "Repeating “the ferries” every time is clumsy. The shortcut fails when the pointer has the wrong number.",
        anchor: "The ferries sounded ___ horns.",
        play: choose(
          "Which pointer matches ferries?",
          "Ask what is already in the listener’s hands.",
          [
            opt("their", "their points at more than one. ferries is more than one.", true),
            opt("its", "its points at one thing. Nothing here is one thing.", false),
            opt("his", "his points at one person. The word it has to match is ferries.", false)
          ],
          "Pronoun (代词)",
          "A pronoun points at a name already in play, and it has to match that name in number. That is agreement again, on a pointer."
        )
      },
      {
        tag: "GROWTH · 05",
        title: "Take the phrase off. Does the claim still stand?",
        intro: "A small welder can add a place, or it can be the payment the verb still owes.",
        bridgeTitle: "Why this had to grow",
        bridge: "“in the park” after a bite can disappear and the bite remains. “under the mat” after “the key is” cannot. Same shape. Different debt.",
        anchor: "Removal is the test.",
        play: phases(
          "Remove each phrase and read what is left.",
          "Do not decide from the little word’s reputation.",
          [
            {
              prompt: "Take “in the park” off “The dog bit the man in the park.”",
              options: [
                opt("The bite still stands. The phrase was where.", "It was extra. A preposition (介词) welded it on. The whole tie is a prepositional phrase (介词短语).", true),
                opt("The claim falls.", "Say the remainder aloud: The dog bit the man. It stands.", false),
                opt("It becomes a question.", "Nothing asked.", false)
              ]
            },
            {
              prompt: "Take “under the mat” off “The key is under the mat.”",
              options: [
                opt("“The key is” does not stand. The phrase was the payment.", "Same shape as the park phrase. Opposite relation. It was required.", true),
                opt("The keys still exist, so the sentence stands.", "You added existence. The sentence only said where.", false),
                opt("under is an adjective.", "under welds the mat on. It does not by itself say which kind of key.", false)
              ]
            }
          ],
          "Prepositional phrase (介词短语)",
          "Ask what the phrase makes more specific, the thing or the act. Then remove it. If the claim falls, the phrase was the complement the verb owed, not spare cloth. On a diagram (图解), hang a spare phrase under the word it modifies."
        )
      },
      {
        tag: "GROWTH · 06",
        title: "A shout can wear an exclamation mark and still hand over nothing",
        intro: "Force is not news.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The soup is hot!” stands, and the mark adds force. “Wow!” wears the same mark. The listener cannot repeat any news.",
        anchor: "The mark is not the claim.",
        play: choose(
          "What arrived with “Wow!”?",
          "Use the first test: can the listener repeat the news?",
          [
            opt("A burst. Attention, and no claim.", "An interjection (感叹词). Draw it beside the frame, not on the baseline.", true),
            opt("News that something is wow.", "There is no something, and no claim about it.", false),
            opt("A command to be impressed.", "Nobody was told to do an act.", false)
          ],
          "Interjection (感叹词)",
          "Diagram it beside the sentence, not on the baseline. “Wow!” beside “The ferry left.” is a burst plus a claim. The burst is not the subject and not the object. An exclamation (感叹句) is different: a sentence that already stands, said with force."
        )
      }
    ]
  });

  trails.push({
    id: "debts",
    seed: "What does the verb still owe?",
    nextSeed: "On paper, nobody can hear where you started or what you want.",
    found: [
      ["The target", "Place decides who did what to whom. Direct object (直接宾语)."],
      ["A description or a new name", "Linking verbs open a debt. Predicate adjective (表语形容词) or predicate noun (表语名词)."],
      ["A receiver", "Indirect object (间接宾语) is not the thing that changed hands."],
      ["A drawing of the slots", "A diagram (图解) only shows places you already found."],
      ["No comma in the debt", "Do not cut a verb off from the word that pays it."]
    ],
    steps: [
      {
        tag: "THE SEED · 01",
        title: "The same words, the other event",
        intro: "Completeness does not decide which news arrived.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The ferry struck the pier” and “The pier struck the ferry” both stand. The places inside the sentence decide the event.",
        anchor: "Say the event in other words before you trust it.",
        play: phases(
          "Read the sentence you actually have.",
          "Do not let the usual world rewrite the sentence.",
          [
            {
              prompt: "“The mailman chased the dog.” Who did the chasing?",
              options: [
                opt("The mailman.", "The place before the act is what the claim is about.", true),
                opt("The dog. That is how mail usually goes.", "Habit rewrote the sentence. The places say the mailman chased.", false),
                opt("The letter.", "No letter is in the sentence.", false)
              ]
            },
            {
              prompt: "Swap them: “The dog chased the mailman.” What arrived?",
              options: [
                opt("The other event. The dog did the chasing.", "Same words. The places changed the news. The mailman is now the direct object (直接宾语), the target.", true),
                opt("The same news as before.", "The receipts are opposites.", false),
                opt("Nothing. Dogs do not deliver mail.", "Unlikely events can still stand.", false)
              ]
            }
          ],
          "Direct object (直接宾语)",
          "The direct object is the target the act is done to. No comma belongs between the verb and that target."
        )
      },
      {
        tag: "GROWTH · 02",
        title: "Some verbs do not act on a target",
        intro: "“The soup is” does not stand. The verb owes a name or a description.",
        bridgeTitle: "Why this had to grow",
        bridge: "A target finishes “struck.” It does not finish “is” or “became.” Those verbs open a debt.",
        anchor: "The soup is ___.",
        play: phases(
          "Pay the debt. Then notice the two ways to pay it.",
          "loudly is built to say how an act was done. is is not that kind of act.",
          [
            {
              prompt: "Which word pays “The soup is ___”?",
              options: [
                opt("hot", "The listener can stop: the soup is hot. hot describes. It is not something the soup did.", true),
                opt("loudly", "The question “what is the soup?” is still unpaid.", false),
                opt("bit", "bit tries to start a second act. The debt stays open.", false)
              ]
            },
            {
              prompt: "“The soup is a meal.” What kind of payment is a meal?",
              options: [
                opt("A new name for the soup.", "Different payment from hot. Same debt. A linking verb (连系动词) connects the subject to that payment.", true),
                opt("The target the soup acted on.", "The soup did not act on a meal.", false),
                opt("A fragment.", "The claim landed.", false)
              ]
            }
          ],
          "Complement (补足语)",
          "A complement pays a verb by renaming or describing. Predicate adjective (表语形容词): hot. Predicate noun (表语名词): a meal. In a wider school use, complement also covers objects, because those also finish a verb. Ask which debt."
        )
      },
      {
        tag: "GROWTH · 03",
        title: "A gift owes a thing and a receiver",
        intro: "Both can be nouns. They are not the same debt.",
        bridgeTitle: "Why this had to grow",
        bridge: "“She gave the dog a bone” is not “she gave the dog to a bone.” Description-payments do not sort this.",
        anchor: "What changed hands? Who received it?",
        play: phases(
          "Use the to-test.",
          "Rewrite with to. The word after to is the receiver.",
          [
            {
              prompt: "“She gave a bone to the dog.” What changed hands?",
              options: [
                opt("A bone.", "The dog received it. The dog is the indirect object (间接宾语).", true),
                opt("The dog.", "That is who received the bone.", false),
                opt("She.", "She did the giving.", false)
              ]
            },
            {
              prompt: "“She gave the dog to a bone.” What arrived?",
              options: [
                opt("The dog was handed to a bone. Strange, and intact.", "The places changed the news.", true),
                opt("A bone was handed to the dog.", "That is the other sentence.", false),
                opt("Nothing, because it is nonsense.", "Nonsense can stand.", false)
              ]
            }
          ],
          "Indirect object (间接宾语)",
          "The indirect object is the receiver. The direct object is what changed hands. “She gave the dog a bone” is the same pair without to."
        )
      },
      {
        tag: "GROWTH · 04",
        title: "A diagram is a drawing of slots you already filled",
        intro: "The slant does not know anything the sentence failed to say.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can say the slots in words. A diagram (图解) is only those slots drawn. Pick the drawing that matches the sentence, not the drawing that looks official.",
        anchor: "The ferry struck the pier.",
        play: choose(
          "Which drawing is that sentence?",
          "Who acts stays on the baseline. The target hangs off the act.",
          [
            opt("ferry ——— struck\n              \\ pier", "Subject, act, direct object. The slant is ink.", true),
            opt("pier ——— struck\n             \\ ferry", "That is the other event.", false),
            opt("ferry   struck   pier", "A list has no places. The listener still cannot tell who struck what.", false)
          ],
          "Diagram (图解)",
          "Read a school diagram as these slots. A complement hangs on the linking verb the same way: soup ——— is \\ hot. It is not a second thing the soup acted on."
        )
      },
      {
        tag: "GROWTH · 05",
        title: "Do not cut the verb off from its payment",
        intro: "A comma is not a pause you sprinkle inside a debt.",
        bridgeTitle: "Why this had to grow",
        bridge: "You can find the four completers. A comma between the verb and the word that pays it splits a debt that was not finished.",
        anchor: "The soup is hot.  /  She gave the dog a bone.",
        play: choose(
          "Which comma is doing damage?",
          "Series commas and the comma after a leaning opener are not this problem.",
          [
            opt("The soup is, hot.", "The comma splits the linking verb from the complement that pays it.", true),
            opt("Mail, maps, and a lamp were missing.", "Those commas separate a list. They belong.", false),
            opt("When the fog lifted, we left.", "The comma ends an introductory leaner. It belongs.", false)
          ],
          "Punctuating complements",
          "Do not put a comma between a verb and its direct object, indirect object, predicate noun, or predicate adjective."
        )
      }
    ]
  });

  trails.push({
    id: "page",
    seed: "How does the page show what the voice would have done?",
    nextSeed: "The right job can still wear the wrong form.",
    found: [
      ["The end mark", "Statement, question, command, exclamation."],
      ["Capitals", "The start of a sentence, and a particular name."],
      ["Inside commas", "Lists, equal clauses, and a leaner that comes first."],
      ["Apostrophes", "Whose, or a folded pair of words. its / it's is a custom."],
      ["Quotation marks", "Someone else’s sentence, fenced inside yours."],
      ["Semicolon and colon", "Customs with a job you can state. Not a new kind of event."]
    ],
    steps: [
      {
        tag: "THE SEED · 01",
        title: "The end mark does your voice’s job",
        intro: "Same words. The listener is asked to do different things.",
        bridgeTitle: "Why this had to grow",
        bridge: "Spoken, your voice marks news, a question, or a command. Writing has no voice.",
        anchor: "You ate the last ration",
        play: phases(
          "Choose the mark for the move you want.",
          "Then separate a burst from a real exclamation.",
          [
            {
              prompt: "You want an answer, not a nod at settled news.",
              options: [
                opt("You ate the last ration?", "They answer, or they confess. A question (疑问句).", true),
                opt("You ate the last ration.", "You told them. A statement (陈述句). They can stay quiet.", false),
                opt("You ate the last ration!", "Force arrived. The question did not.", false)
              ]
            },
            {
              prompt: "Tell them to leave the hatch open. The listener is the one who should act.",
              options: [
                opt("Leave the hatch open.", "A command (祈使句). The listener is the unnamed subject.", true),
                opt("Leave the hatch open?", "You asked instead of telling.", false),
                opt("Wow!", "A burst. No act was aimed at anyone.", false)
              ]
            }
          ],
          "Four uses",
          "Statement (陈述句), question (疑问句), command (祈使句), exclamation (感叹句). An exclamation still has to be a sentence. Capitalization (大写) of the first word shows where the sentence starts."
        )
      },
      {
        tag: "GROWTH · 02",
        title: "Capitals mark a start, and a particular name",
        intro: "The end mark does not say which river.",
        bridgeTitle: "Why this had to grow",
        bridge: "“we crossed the hudson” can be heard as news. On the page the start is unmarked, and Hudson looks like any river.",
        anchor: "One river. One person. A name used as a description.",
        play: phases(
          "Make the particular name visible.",
          "A job-word is not automatically a name.",
          [
            {
              prompt: "You mean the river called the Hudson.",
              options: [
                opt("We crossed the Hudson.", "A particular name takes a capital.", true),
                opt("We crossed the hudson.", "The particular name is disguised as a common noun.", false),
                opt("We crossed the river.", "Grammatical, and it drops the particular river.", false)
              ]
            },
            {
              prompt: "Bread in the French style, on a menu.",
              options: [
                opt("French bread", "French is drawn from a proper name. A proper adjective (专有形容词).", true),
                opt("french bread", "The proper name inside the description disappeared.", false),
                opt("French Bread", "Bread is the common noun. It does not take the capital.", false)
              ]
            },
            {
              prompt: "The title is part of this person’s name.",
              options: [
                opt("Captain Ruiz closed the lock.", "The title is part of the name, so it is capitalized.", true),
                opt("The captain closed the lock.", "Here captain names a job, not one person’s name.", false),
                opt("captain Ruiz closed the lock.", "The name is broken in half.", false)
              ]
            }
          ],
          "Capitalization (大写)",
          "First word: the start of the sentence. Particular name: one person, place, or thing. Title: only when it is part of that name. Proper adjective (专有形容词): that name used to describe. A few frozen cases are custom. A dictionary settles those."
        )
      },
      {
        tag: "GROWTH · 03",
        title: "Commas are inside edges",
        intro: "The end mark never marked the joints inside a list.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The ferry carried mail maps and a lamp” makes the reader invent the boundaries.",
        anchor: "Three jobs: list, equal clauses, a leaner that opens.",
        play: phases(
          "Put the comma where the edge is. Refuse the comma that cuts a debt.",
          "A comma does not make a fragment stand.",
          [
            {
              prompt: "Three things in the hold.",
              options: [
                opt("The ferry carried mail, maps, and a lamp.", "A comma (逗号) separates items in a series.", true),
                opt("The ferry carried mail maps and a lamp.", "The items run together.", false),
                opt("The ferry carried, mail, maps, and a lamp.", "The comma after carried cuts the verb from its objects.", false)
              ]
            },
            {
              prompt: "Two claims, only a comma between them.",
              options: [
                opt("The lock opened, and the ferry left.", "Comma before the equal joiner, when each half could stand.", true),
                opt("The lock opened, the ferry left.", "A comma alone is not a joiner. That is a comma splice, a kind of run-on (黏连句).", false),
                opt("The lock, opened and the ferry left.", "The comma cuts the subject from its verb.", false)
              ]
            }
          ],
          "Comma (逗号)",
          "Series. Before and/but/or when both halves stand. After a leaning half that opens the sentence: After the storm, the ferry left. A comma is an inside edge, not a sentence maker."
        )
      },
      {
        tag: "GROWTH · 04",
        title: "Whose bowl, and it is",
        intro: "One mark does two different jobs. One spelling is a custom.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The dogs bowl fell” can be read three ways. Commas do not say whose.",
        anchor: "Unfold it's every time.",
        play: phases(
          "Mark the owner. Then unfold the spelling.",
          "Do not invent a story for its and it's.",
          [
            {
              prompt: "One dog owns the bowl.",
              options: [
                opt("The dog's bowl fell.", "Apostrophe (撇号) plus s marks one owner.", true),
                opt("The dogs bowl fell.", "Whose bowl is invisible.", false),
                opt("The dogs' bowl fell.", "That mark is for more than one owner, when the plural already ends in s.", false)
              ]
            },
            {
              prompt: "The dog wagged ___ tail.",
              options: [
                opt("its", "Belonging. No apostrophe. it's always unfolds to it is or it has.", true),
                opt("it's", "You wrote “it is tail.” Unfold the spelling, then read the sentence again.", false),
                opt("its'", "That is not the belonging form.", false)
              ]
            }
          ],
          "Apostrophe (撇号)",
          "Possession, or a contraction. its / it's is a custom: memorize the unfold. There is no picture that makes the apostrophe necessary."
        )
      },
      {
        tag: "GROWTH · 05",
        title: "Fence someone else’s words",
        intro: "The reader has to see where their sentence stops and yours continues.",
        bridgeTitle: "Why this had to grow",
        bridge: "“Nia said the gate is open” can be guessed. It does not show which words were hers.",
        anchor: "A sentence inside your sentence.",
        play: choose(
          "Nia said “The gate is open.” You are reporting that.",
          "The marks should catch her words, not yours.",
          [
            opt("Nia said, “The gate is open.”", "Quotation marks (引号) fence her sentence. In American custom the period sits inside the marks. That placement is a custom.", true),
            opt("Nia said the gate is open.", "The reader has to guess where her words stop.", false),
            opt("“Nia said the gate is open.”", "The marks swallowed your words and hers into one sentence.", false)
          ],
          "Quotation marks (引号)",
          "They show whose words are inside yours. They do not, by themselves, make a fragment stand."
        )
      },
      {
        tag: "GROWTH · 06",
        title: "Two customs: semicolon and colon",
        intro: "Do not invent a cause. State the job, then use it.",
        bridgeTitle: "Why this had to grow",
        bridge: "Two standing claims can already be two sentences, or one sentence with and. A heavier mark does not create a new event. It is a written habit with a describable use.",
        anchor: "Learn the job. Skip the myth.",
        play: phases(
          "Pick the mark whose job matches the sentence.",
          "If the words before a colon cannot stand, the colon is being asked to finish a verb. It cannot.",
          [
            {
              prompt: "Two sentences that can each stand, joined in one sentence, with no joining word.",
              options: [
                opt("The gate was open; the dog left.", "A semicolon (分号) holds them. A period would make two sentences. Same relation.", true),
                opt("The gate was open, the dog left.", "A comma is not this custom.", false),
                opt("Because the gate was open, the dog left.", "The first half leans. Different relation.", false)
              ]
            },
            {
              prompt: "She names three tools, and the words before the list already stand.",
              options: [
                opt("She packed three things: a map, a lamp, and a rope.", "A colon (冒号) introduces the list.", true),
                opt("She packed: a map, a lamp, and a rope.", "“She packed” does not stand. The colon cannot finish the verb.", false),
                opt("Dear Ms. Okonkwo;", "A semicolon does not greet. A business greeting uses a colon: Dear Ms. Okonkwo:", false)
              ]
            }
          ],
          "Semicolon (分号) and colon (冒号)",
          "Semicolon: two independent clauses, no coordinating conjunction. Colon: after a sentence that can stand, to introduce a list, or after a business greeting. A friendly greeting uses a comma. Those are customs."
        )
      }
    ]
  });

  trails.push({
    id: "forms",
    seed: "The right job can still wear the wrong form.",
    nextSeed: "A sentence can stand and still hand over a blur.",
    found: [
      ["Four forms", "Present, -ing, past, past participle. Irregular sets are memorized."],
      ["Twins split on the object", "lie/lay, sit/set, rise/raise."],
      ["Comparison", "Do not stack more and -er. good/better/best is a list."],
      ["Compound pointers", "Drop the other person and listen."],
      ["who and whom", "Answer with he or him."],
      ["Pairs and demonstratives", "either/or agrees with the nearer subject. this/these match number."]
    ],
    steps: [
      {
        tag: "THE SEED · 01",
        title: "has does not take the plain past",
        intro: "Agreement did not catch this. The form after has is a different slot in the set.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The ferry has went” uses an act-word. The form does not belong after has. A verb has a small set of forms.",
        anchor: "go, going, went, gone",
        play: choose(
          "“The ferry has ___ the lock.”",
          "has wants one member of the set, not all of them.",
          [
            opt("left", "left is the past participle of leave. has wants that form. Principal parts (动词的主要变化形式): present, present participle, past, past participle.", true),
            opt("went", "went is the plain past of go. After has the form is gone. go / went / gone is irregular (不规则动词). Memorize the set. Do not derive it.", false),
            opt("leaving", "The -ing form wants a helper such as is, not has, in this sentence.", false)
          ],
          "Principal parts (动词的主要变化形式)",
          "Regular verbs add -ed for the past and the participle. Irregular sets are a list: go/went/gone, see/saw/seen, run/ran/run. Learn the list."
        )
      },
      {
        tag: "GROWTH · 02",
        title: "Two verbs that look like twins",
        intro: "The test is whether the verb takes an object right now.",
        bridgeTitle: "Why this had to grow",
        bridge: "“She lay the map on the bench” looks like the past of lie. lay the map takes an object. lie does not.",
        anchor: "No object: lie, sit, rise. Object: lay, set, raise.",
        play: phases(
          "Ask whether something is the target of the verb.",
          "The past of lie is lay. That collision is why the pair is easy to confuse. The forms are a chart. The object is the test.",
          [
            {
              prompt: "The captain reclined on the bench. No object. Yesterday.",
              options: [
                opt("The captain lay on the bench.", "lie, lying, lay, lain. No object.", true),
                opt("The captain laid on the bench.", "laid is the past of lay, which takes an object: she laid the map down.", false),
                opt("The captain lied on the bench, meaning reclined.", "lied belongs to the verb that means “said something false.”", false)
              ]
            },
            {
              prompt: "Please ___ the lamp on the hook. The lamp is the object.",
              options: [
                opt("set", "set takes an object. sit does not.", true),
                opt("sit", "sit does not take the lamp as a target.", false),
                opt("rise", "rise does not take an object. raise does: raise the lamp.", false)
              ]
            }
          ],
          "lie/lay, sit/set, rise/raise",
          "If the verb takes an object now, it is lay, set, or raise. If it does not, it is lie, sit, or rise. Memorize the principal parts. Do not invent a story for why the past of lie is lay."
        )
      },
      {
        tag: "GROWTH · 03",
        title: "Do not compare a word twice",
        intro: "Two things, or a whole group. One pattern. A short list of refusals.",
        bridgeTitle: "Why this had to grow",
        bridge: "“more deeper” stacks the two ways English compares. You already hear deeper and more useful. The pattern, and the adjectives that refuse it, are the new piece.",
        anchor: "good, better, best",
        play: phases(
          "Pick one comparison, not two.",
          "Short adjectives usually take -er/-est. Longer ones, and -ly adverbs, take more/most.",
          [
            {
              prompt: "One canyon against one other canyon. The word is deep.",
              options: [
                opt("deeper", "Two things: -er. Not both more and -er.", true),
                opt("more deeper", "Stacked. Use deeper.", false),
                opt("deepest", "deepest is the extreme of a group, more than two.", false)
              ]
            },
            {
              prompt: "This map is the best of the three. Which set is real?",
              options: [
                opt("good, better, best", "An irregular adjective (不规则形容词). Memorize it. bad, worse, worst is the same kind of list.", true),
                opt("good, gooder, goodest", "Not the language’s list.", false),
                opt("good, more good, most good", "The irregular set replaces that pattern.", false)
              ]
            }
          ],
          "Comparison (比较)",
          "Two things: -er or more. A group: -est or most. Never both on the same word. good/better/best, bad/worse/worst, far/farther/farthest are irregular."
        )
      },
      {
        tag: "GROWTH · 04",
        title: "Drop the other person and listen",
        intro: "A compound pointer still has to fit the place.",
        bridgeTitle: "Why this had to grow",
        bridge: "“Sam and me crossed the lock” survives in speech. Drop Sam and you hear “Me crossed,” which fails.",
        anchor: "Subject place and object place want different forms.",
        play: phases(
          "Drop the other person. Keep the form that still stands.",
          "myself is not a patch for a place the drop-test can already answer.",
          [
            {
              prompt: "“Sam and ___ crossed the lock.”",
              options: [
                opt("I", "“I crossed” stands. “Me crossed” does not.", true),
                opt("me", "Drop Sam. “Me crossed” fails.", false),
                opt("myself", "The drop-test already chooses I. myself is a different job.", false)
              ]
            },
            {
              prompt: "“The lock stranded Sam and ___.”",
              options: [
                opt("me", "Object place. “Stranded me.”", true),
                opt("I", "“Stranded I” fails.", false),
                opt("we", "we would include the speaker as a subject, not as the target.", false)
              ]
            }
          ],
          "Compound pronoun",
          "Two people sharing a place still use the form that place demands. Subject: I, she, he, we, they. Object: me, her, him, us, them."
        )
      },
      {
        tag: "GROWTH · 05",
        title: "Answer the question with he or him",
        intro: "who and whom are the same test in question form.",
        bridgeTitle: "Why this had to grow",
        bridge: "Everyday speech often uses who for both. Careful writing still matches the form to the place. You need the test, not a slogan.",
        anchor: "he → who.  him → whom.",
        play: choose(
          "“___ did the ferry carry?” Answer it, then choose.",
          "If the answer uses him, the question word is the object form.",
          [
            opt("Whom", "“The ferry carried him.” him matches whom. An interrogative pronoun (疑问代词).", true),
            opt("Who", "who matches he, the subject form. “The ferry carried he” fails.", false),
            opt("Whose", "whose asks about possession. Nothing here is owned.", false)
          ],
          "Interrogative pronoun (疑问代词)",
          "who, whom, whose. Everyday who-for-both is a speech custom. The careful test is still he/him. Know which one you handed over."
        )
      },
      {
        tag: "GROWTH · 06",
        title: "Nearer subject, and this versus these",
        intro: "A pair of joiners is one tool in two places. A demonstrative still has a number.",
        bridgeTitle: "Why this had to grow",
        bridge: "“Either the ferry or the barges is late” asks which subject the verb should hear. either without or is only half a tool.",
        anchor: "either/or, both/and, this/these",
        play: phases(
          "Match the verb to the subject that actually governs it.",
          "both…and makes a plural subject. this and these must match the noun’s number.",
          [
            {
              prompt: "“Either the ferry or the barges ___ late.”",
              options: [
                opt("are", "barges is nearer the verb, and it is more than one. either/or is a correlative conjunction (关联连词).", true),
                opt("is", "That matches ferry, which is farther from the verb.", false),
                opt("be", "The sentence wants a present claim, matched in number.", false)
              ]
            },
            {
              prompt: "One nearby lamp. Then several nearby lamps.",
              options: [
                opt("this lamp, these lamps", "Demonstrative pronouns (指示代词): this/that are one. these/those are more than one.", true),
                opt("this lamps", "Number mismatch.", false),
                opt("these lamp", "Number mismatch the other way.", false)
              ]
            }
          ],
          "Correlative conjunction (关联连词) and demonstratives (指示代词)",
          "Pairs: either/or, neither/nor, both/and, not only/but also. With either/or and neither/nor, the verb agrees with the nearer subject. With both/and, the subject is plural. this, that, these, those match number."
        )
      }
    ]
  });

  trails.push({
    id: "event",
    seed: "Which standing sentence hands over the event you meant?",
    nextSeed: "Several finished lines still need one job as a group.",
    found: [
      ["Sharp is not the same as accurate", "A vivid verb can be the wrong event."],
      ["Sound-alikes", "A homonym (同音异义词) can stand and name the wrong thing."],
      ["Neighbors", "A thesaurus (同义词词典) offers candidates. It does not certify them."],
      ["Count or mass", "fewer/less and number/amount."],
      ["Permission, ability, crowd", "may/can and between/among. Some of this is a maintained distinction, not a law."]
    ],
    steps: [
      {
        tag: "THE SEED · 01",
        title: "Both lines stand. Only one is the event.",
        intro: "Grammar already passed both. The listener still does not receive the same picture.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The dog went down the street” and “The dog bolted down the street” both stand, fit, and show their edges. The act-word decided how much of the event arrived.",
        anchor: "What can the listener picture?",
        play: choose(
          "You meant: the dog left fast, frightened. All three lines stand. Which one hands that over?",
          "If several incompatible events fit, the word is too wide. If the picture is sharp and wrong, the word is the wrong event.",
          [
            opt("The dog bolted down the street.", "One event, the one you meant.", true),
            opt("The dog went down the street.", "Walking, trotting, and bolting all fit. The listener has to guess.", false),
            opt("The dog baked a cake on the street.", "Vivid, and the wrong event. Sharp is not the same as accurate.", false)
          ],
          "Specific word choice",
          "Among lines that already stand, the noun and the verb decide how much of the event arrives. A synonym (同义词) is a near neighbor. An antonym (反义词) is an opposite."
        )
      },
      {
        tag: "GROWTH · 02",
        title: "The sentence can stand and name the wrong word",
        intro: "Same sound. Different word.",
        bridgeTitle: "Why this had to grow",
        bridge: "Specificity does not catch a homonym. “The peer held the boat” is a finished sentence about a person, when you meant the landing.",
        anchor: "pier / peer",
        play: choose(
          "You meant the landing structure.",
          "A dictionary splits sound-alikes. Guessing from the sentence’s grammar will not.",
          [
            opt("The pier held the boat.", "pier is the structure. A homonym (同音异义词) of peer.", true),
            opt("The peer held the boat.", "That hands over a person. It stands. It is the wrong word.", false),
            opt("The pier, because pier means a friend.", "That swaps the two words.", false)
          ],
          "Homonym (同音异义词)",
          "Homonyms sound alike and mean different things. The sentence will not warn you. Check the word."
        )
      },
      {
        tag: "GROWTH · 03",
        title: "A neighbor is not automatically the event",
        intro: "A thesaurus offers other ways people say a nearby act.",
        bridgeTitle: "Why this had to grow",
        bridge: "You wanted bolted. The list also offers sprinted, escaped, and exploded. The list does not know what the dog did.",
        anchor: "Dictionary: what a word is. Thesaurus: candidates.",
        play: choose(
          "Which check comes first?",
          "Do not pick the longest word.",
          [
            opt("Does the neighbor name the event you meant? If you are unsure what it is, use a dictionary.", "A thesaurus (同义词词典) does not guarantee synonyms.", true),
            opt("Pick the longest word on the list.", "Length is not the event.", false),
            opt("Never open a thesaurus.", "It is a tool. The test is still the event.", false)
          ],
          "Thesaurus (同义词词典)",
          "A dictionary tells you what a word is. A thesaurus offers neighbors. You still test the neighbor against the event you meant."
        )
      },
      {
        tag: "GROWTH · 04",
        title: "Count them, or treat them as a mass",
        intro: "The picture can be clear and the fitting still wrong.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The three dogs ate less biscuits” stands and paints a scene. Biscuits are countable one by one. less is the mass fitting.",
        anchor: "fewer / less, number / amount",
        play: phases(
          "Ask whether you can count them one by one.",
          "The picture test will not ask this for you.",
          [
            {
              prompt: "The dogs ate ___ biscuits.",
              options: [
                opt("fewer", "You can count biscuits. fewer.", true),
                opt("less", "less is for what you do not count one by one: less soup.", false),
                opt("amount", "amount does not fill this hole.", false)
              ]
            },
            {
              prompt: "The ___ of barges grew.",
              options: [
                opt("number", "Barges are countable. number with what you count. amount with a mass: an amount of rain.", true),
                opt("amount", "That treats barges as a mass.", false),
                opt("fewer", "fewer does not sit in this noun slot.", false)
              ]
            }
          ],
          "fewer/less and number/amount",
          "Count them one by one: fewer, number. A mass: less, amount. This is a test, not a costume."
        )
      },
      {
        tag: "GROWTH · 05",
        title: "Permission, ability, two, or a crowd",
        intro: "Some of these are distinctions careful writing keeps. One is a house rule with a boundary.",
        bridgeTitle: "Why this had to grow",
        bridge: "A sharp, countable sentence can still ask the wrong kind of question, or place someone in the wrong kind of group.",
        anchor: "may / can, between / among",
        play: phases(
          "Name the relation you are actually handing over.",
          "Everyday speech uses can for permission. The careful fitting is still may. Do not pretend the other sentence is unintelligible.",
          [
            {
              prompt: "You are asking permission to open the hatch, in careful writing.",
              options: [
                opt("May I open the hatch?", "may is permission. can is ability: Can the hatch open by itself?", true),
                opt("Can I open the hatch?", "A listener may still hear a request. The careful word for permission is may.", false),
                opt("Fewer I open the hatch?", "Not a request.", false)
              ]
            },
            {
              prompt: "She walked ___ the crowd in the market.",
              options: [
                opt("among", "A crowd treated as a group.", true),
                opt("between", "between is the safe choice for two, and also for items related one to another. A market crowd is the group case.", false),
                opt("less", "Not a place word.", false)
              ]
            }
          ],
          "can/may and between/among",
          "can: ability. may: permission, in careful writing. between: two, or each related to each. among: a group treated as a crowd. A rule that forbids between past two is a house rule, not the whole fact."
        )
      }
    ]
  });

  trails.push({
    id: "use",
    seed: "What job do several finished lines have together?",
    nextSeed: null,
    found: [
      ["One promise", "A topic sentence (主题句). Unity cuts what wanders."],
      ["A map before the draft", "Topic outline or sentence outline."],
      ["A letter has a frame", "Friendly comma. Thank-you names the gift."],
      ["Fact and opinion", "Do not dress a judgment as a measurement."],
      ["Show a person", "A character sketch is a detail, not the word brave."],
      ["Sources before the final", "Notes and bibliography cards before two drafts."],
      ["A stranger, one request", "Business letter (商务信) and email (电子邮件)."]
    ],
    steps: [
      {
        tag: "THE SEED · 01",
        title: "Three good sentences can still have no job",
        intro: "Each sentence can stand. Together they may hand the reader nothing they can keep.",
        bridgeTitle: "Why this had to grow",
        bridge: "A fitted sentence is one complete sentence. A paragraph is several sentences that keep one promise. Without a sentence that states the promise, the group has no job.",
        anchor: "Every other sentence owes that promise.",
        play: phases(
          "Choose the promise. Then catch the sentence that leaves it.",
          "A true sentence can still break unity.",
          [
            {
              prompt: "Which sentence can head a paragraph about how a lock lifts a boat?",
              options: [
                opt("A lock lifts a boat by letting water in until the levels match.", "That is a topic sentence (主题句). The rest owes it the steps.", true),
                opt("Locks are interesting.", "interesting does not say what will be shown.", false),
                opt("The canyon is deep.", "A different topic. Unity would fail at once.", false)
              ]
            },
            {
              prompt: "The promise is the lock lifting a boat. Which sentence wanders?",
              options: [
                opt("My uncle prefers trains.", "It does not develop the lock. Cut it.", true),
                opt("Gates close behind the boat before the valves open.", "A step in the lifting.", false),
                opt("Then the water rises, and the boat rises with it.", "Then is a transition (过渡). The sentence pays the promise.", false)
              ]
            }
          ],
          "Topic sentence (主题句), unity, transition (过渡)",
          "The topic sentence states the job. Unity means every other sentence develops it. A transition marks the relation: next, however, for example. A random word is not a transition."
        )
      },
      {
        tag: "GROWTH · 02",
        title: "Make the map before the paragraphs exist",
        intro: "A promise list is not yet prose.",
        bridgeTitle: "Why this had to grow",
        bridge: "One paragraph can be held in your head. Several paragraphs need their promises visible before the draft, or unity arrives too late.",
        anchor: "Phrases, or full sentences.",
        play: phases(
          "Tell the two maps apart.",
          "Entries at the same level should share a shape.",
          [
            {
              prompt: "Which map is a topic outline?",
              options: [
                opt("I. How a lock works\n    A. Gates\n    B. Valves", "Phrases, ranked. A topic outline (主题大纲).", true),
                opt("I. A lock lifts a boat by leveling water.\n    A. The rear gate closes.", "Those are sentences. A sentence outline (句子大纲).", false),
                opt("Once a ferry felt lonely.", "A draft, not a map.", false)
              ]
            },
            {
              prompt: "Under “Storm damage,” the details are the bridge and the steps. Where do they go?",
              options: [
                opt("As 1 and 2 under that heading.", "Details stay under the promise they develop.", true),
                opt("As new Roman numerals beside the whole piece.", "Then they look like separate essays.", false),
                opt("They should be deleted. Outlines forbid details.", "The lower levels are the details.", false)
              ]
            }
          ],
          "Topic outline (主题大纲) and sentence outline (句子大纲)",
          "A topic outline uses phrases. A sentence outline uses full sentences that could become topic sentences. The outline is the map, not the essay."
        )
      },
      {
        tag: "GROWTH · 03",
        title: "A note someone can receive",
        intro: "An outline cannot be mailed as thanks.",
        bridgeTitle: "Why this had to grow",
        bridge: "A reader of a friendly note expects a frame. The business colon is the wrong custom here.",
        anchor: "Name the gift.",
        play: phases(
          "Build the frame. Then make the thanks specific.",
          "A postcard is the short form. It still needs a receiver and a sender.",
          [
            {
              prompt: "Which order is a friendly letter?",
              options: [
                opt("Heading, greeting, body, closing, signature.", "The frame around the message.", true),
                opt("Signature, then a greeting at the end.", "The reader meets the close before the hello.", false),
                opt("Greeting, outline, bibliography.", "Those parts belong to other forms.", false)
              ]
            },
            {
              prompt: "A note to Sam. Then a real thank-you for a lamp.",
              options: [
                opt("Dear Sam, — Thank you for the lamp. I hung it by the chart table.", "Friendly greeting ends with a comma. A thank-you card (感谢卡) names the gift and the use. A postcard (明信片) is the same news, shorter.", true),
                opt("Dear Sam: — Thanks for everything.", "The colon is the business greeting. “Everything” never names the gift.", false),
                opt("Hey; — Your lamp is a noun.", "Not a greeting, and not thanks.", false)
              ]
            }
          ],
          "Friendly letter (友好信件)",
          "Heading, greeting with a comma, body, closing, signature. A postcard is short, not a license for a fragment. A thank-you names the gift and what you did with it."
        )
      },
      {
        tag: "GROWTH · 04",
        title: "A judgment is not a measurement",
        intro: "Persuasion may use both. It may not costume one as the other.",
        bridgeTitle: "Why this had to grow",
        bridge: "“The lock is unsafe” and “The lock failed twice this month” do not do the same work. One can be checked. One is a judgment.",
        anchor: "Say which is which.",
        play: phases(
          "Sort the sentence. Then catch the costume.",
          "should marks a judgment. A width can be measured. ugly cannot.",
          [
            {
              prompt: "“The ferry missed two departures on Tuesday.”",
              options: [
                opt("A fact. Someone can look at the log.", "A fact (事实) can be checked.", true),
                opt("An opinion, because ferries are emotional.", "The departures can be counted.", false),
                opt("A topic outline.", "It is a sentence, not a map.", false)
              ]
            },
            {
              prompt: "“The pier is twelve feet wide, so it is ugly.”",
              options: [
                opt("A fact glued to an opinion as if the width proved the ugliness.", "Width can be measured. ugly is an opinion (意见). Do not pretend the second was checked.", true),
                opt("Two facts.", "ugly is not a measurement.", false),
                opt("A correct business greeting.", "No.", false)
              ]
            }
          ],
          "Fact (事实) and opinion (意见)",
          "A persuasive paragraph (劝说段) states the judgment you want accepted, then pays it with reasons you can actually offer. Label the opinion. Do not dress it as a measurement."
        )
      },
      {
        tag: "GROWTH · 05",
        title: "A sketch shows a person. A label does not.",
        intro: "brave is a conclusion you have not paid for.",
        bridgeTitle: "Why this had to grow",
        bridge: "A book report walks a process, and it includes a character sketch. The process has an order. The sketch has a test: can the reader see a body in a scene?",
        anchor: "Hands, voice, a tool. Not the word brave.",
        play: phases(
          "Order the work. Then choose the sentence that shows.",
          "Sharing a blank page skips the work that produces the page.",
          [
            {
              prompt: "What can happen first?",
              options: [
                opt("Read and collect.", "The later steps use what this one gathers. Then plan, draft, revise, share. That is the writing process (写作过程).", true),
                opt("Share.", "There is nothing to share yet.", false),
                opt("Revise a draft you have not written.", "Revision needs a draft.", false)
              ]
            },
            {
              prompt: "Which sentence is a character sketch (人物速写)?",
              options: [
                opt("She kept one hand on the wet rope and counted the bells before she spoke.", "The reader can see a person.", true),
                opt("She was brave and nice and good.", "Three labels. No picture.", false),
                opt("The theme is courage.", "That may belong in the report. It is not a body in a scene.", false)
              ]
            }
          ],
          "Writing process (写作过程) and character sketch (人物速写)",
          "Collect, plan, draft, revise, share. Five sketches across a year are five returns to this test, not a gradebook. A book report (读书报告) is that process aimed at a book, with the sketch inside it."
        )
      },
      {
        tag: "GROWTH · 06",
        title: "Do not draft the final before the notes exist",
        intro: "A research paper starts before you know which facts you can stand on.",
        bridgeTitle: "Why this had to grow",
        bridge: "The book-report process assumes you already have the book. Research has to gather sources, remember how to find them, and only then draft.",
        anchor: "A card that says “a website” fails next week.",
        play: order(
          "Put the research work in the order each step needs.",
          "Click the step that can happen next. A wrong step names what it still needs.",
          [
            "Preliminary outline",
            "Notes from sources",
            "Bibliography cards",
            "Formal outline",
            "First draft",
            "Second draft",
            "Final copy"
          ],
          "Research paper, in order",
          "A preliminary outline is a guess. Notes test it. Bibliography cards (书目卡) remember the sources: author, title, and where to find them. The formal outline is the map you can support. Then two drafts, then the final. A five-paragraph form (五段式) is a frame: a thesis, three developments, a closing. A note that does not support the thesis stays out."
        )
      },
      {
        tag: "GROWTH · 07",
        title: "A stranger should not have to hunt for the request",
        intro: "The research paper informs. A business letter asks someone to do one thing.",
        bridgeTitle: "Why this had to grow",
        bridge: "You already know the colon after a business greeting. The form around it still fails if the request is buried, or if the email has no subject.",
        anchor: "One request. One fact. One date.",
        play: phases(
          "Make the errand visible.",
          "A friendly comma on a company letter mixes two houses.",
          [
            {
              prompt: "You are writing the harbor office.",
              options: [
                opt("Dear Harbor Office:", "A business letter (商务信) uses a colon after the greeting.", true),
                opt("Dear Harbor Office,", "That comma is the friendly custom.", false),
                opt("Hey,", "Not this house.", false)
              ]
            },
            {
              prompt: "Which body can the office obey?",
              options: [
                opt("Please send the lock schedule for May. Our barge arrives on the 12th.", "The request is first. A checkable fact follows. An email (电子邮件) puts that request in the subject line too.", true),
                opt("I have always loved water. Also, schedules.", "The request never becomes a sentence they can obey.", false),
                opt("Send stuff soon.", "No date, no object, no reason.", false)
              ]
            }
          ],
          "Business letter (商务信) and email (电子邮件)",
          "Address, date, greeting with a colon, body that leads with the request, closing, signature. A formal email needs a subject line that states the errand. A casual note to a friend can use the friendly comma. Do not mix them by accident."
        )
      }
    ]
  });

  function trail() { return trails[state.trail]; }
  function step() { return trail().steps[state.step]; }

  function progress() {
    var html = '<div class="progress" aria-label="Steps">';
    var i;
    for (i = 0; i < trail().steps.length; i++) html += '<span class="' + (i <= state.step ? "on" : "") + '"></span>';
    return html + "</div>";
  }

  function nextButton(label, enabled) {
    return '<button class="button" data-action="next"' + (enabled ? "" : " disabled") + ">" + esc(label) + "</button>";
  }

  function choiceList(options, selected) {
    return '<div class="choice-list">' + options.map(function (option, i) {
      var cls = "choice";
      if (selected === i) cls += option.ok ? " is-correct" : " is-wrong";
      return '<button class="' + cls + '" data-choice="' + i + '">' + esc(option.text) + "</button>";
    }).join("") + "</div>";
  }

  function feedbackBox() {
    if (!state.feedback) return '<div class="feedback">Make a move. The receipt will answer that move.</div>';
    return '<div class="feedback' + (state.bad ? " bad" : "") + '">' + esc(state.feedback) + "</div>";
  }

  function nameBox(play) {
    if (!state.solved) return "";
    return '<div class="reveal-note"><strong>Name for what you just saw: ' + esc(play.nameTitle) + '</strong><p>' + esc(play.nameBody) + "</p></div>";
  }

  function playChoose(play) {
    var selected = state.choice;
    if (selected !== null) {
      state.feedback = play.options[selected].feedback;
      state.bad = !play.options[selected].ok;
      state.solved = !!play.options[selected].ok;
    }
    return '<div class="play-card"><p class="eyebrow">Play</p><h3>' + esc(play.playTitle) + "</h3><p>" + esc(play.help) + "</p>" +
      choiceList(play.options, selected) + feedbackBox() + nameBox(play) +
      '<div class="next-row"><span class="muted">Next stays shut until this distinction is the one you made.</span>' +
      nextButton("Next", state.solved) + "</div></div>";
  }

  function missingExtra(words, expected, selected) {
    var missing = [];
    var extra = [];
    var i;
    for (i = 0; i < expected.length; i++) if (selected.indexOf(expected[i]) === -1) missing.push(words[expected[i]]);
    for (i = 0; i < selected.length; i++) if (expected.indexOf(selected[i]) === -1) extra.push(words[selected[i]]);
    if (!missing.length && !extra.length) return null;
    var text = "";
    if (missing.length) text += "Still missing: " + missing.join(" ") + ". ";
    if (extra.length) text += "Not part of this piece: " + extra.join(" ") + ".";
    return text;
  }

  function wordButtons(words, selected) {
    return '<div class="sentence-builder">' + words.map(function (word, i) {
      var cls = "word-chip" + (selected.indexOf(i) !== -1 ? " selected" : "");
      return '<button class="' + cls + '" data-word="' + i + '">' + esc(word) + "</button>";
    }).join("") + "</div>";
  }

  function playMark(play) {
    var task = play.tasks[state.phase];
    var all = state.phase >= play.tasks.length;
    state.solved = all;
    var body = '<div class="play-card"><p class="eyebrow">Play</p><h3>' + esc(play.playTitle) + "</h3><p>" + esc(play.help) + '</p><div class="quote">' + esc(play.sentence.join(" ")) + "</div>";
    if (!all) {
      body += '<p class="task-label">Part ' + (state.phase + 1) + " of " + play.tasks.length + "</p><p>" + esc(task.label) + "</p>";
      body += wordButtons(play.sentence, state.selection);
      body += '<button class="button secondary" data-action="check-mark">Check this selection</button>';
    }
    body += feedbackBox() + (all ? nameBox(play) : "") +
      '<div class="next-row"><span class="muted">Change a word, then check again. The receipt is about this selection.</span>' +
      nextButton("Next", all) + "</div></div>";
    return body;
  }

  function playHead(play) {
    if (state.phase === 0 && state.choice === play.head.index) {
      state.phase = 1;
      state.choice = null;
      state.selection = [];
      state.feedback = play.head.ok + " Now select the whole subject.";
      state.bad = false;
    }
    var body = '<div class="play-card"><p class="eyebrow">Play</p><h3>' + esc(play.playTitle) + "</h3><p>" + esc(play.help) + '</p><div class="quote">' + esc(play.sentence.join(" ")) + "</div>";
    if (state.phase === 0) {
      body += '<p class="task-label">Part A · the head</p><p>Which one word is the thing the sentence is about?</p>';
      body += wordButtons(play.sentence, state.choice === null ? [] : [state.choice]);
      if (state.choice !== null) {
        state.feedback = play.head.bad;
        state.bad = true;
      }
    } else if (state.phase === 1) {
      body += '<p class="task-label">Part B · the whole subject</p><p>Select every word in the subject, then check.</p>';
      body += wordButtons(play.sentence, state.selection);
      body += '<button class="button secondary" data-action="check-span">Check this selection</button>';
    }
    state.solved = state.phase > 1;
    body += feedbackBox() + (state.solved ? nameBox(play) : "") +
      '<div class="next-row"><span class="muted">The head is not the whole subject.</span>' +
      nextButton("Next", state.solved) + "</div></div>";
    return body;
  }

  function playPhases(play) {
    var q = play.questions[state.phase];
    var done = state.phase >= play.questions.length;
    state.solved = done;
    var body = '<div class="play-card"><p class="eyebrow">Play</p><h3>' + esc(play.playTitle) + "</h3><p>" + esc(play.help) + "</p>";
    if (!done) {
      if (q.cards) {
        body += '<div class="compare">' + q.cards.map(function (card) {
          return '<div class="compare-card"><span class="task-label">' + esc(card.label) + "</span><strong>" + esc(card.text) + "</strong><small>" + esc(card.note) + "</small></div>";
        }).join("") + "</div>";
      }
      body += "<p>" + esc(q.prompt) + "</p>";
      body += choiceList(q.options, state.choice);
      if (state.choice !== null) {
        state.feedback = q.options[state.choice].feedback;
        state.bad = !q.options[state.choice].ok;
      }
    }
    body += feedbackBox() + (done ? nameBox(play) : "") +
      '<div class="next-row"><span class="muted">A wrong choice stays available. Click it and the receipt changes.</span>' +
      nextButton(state.phase + 1 < play.questions.length ? "This part is not finished" : "Next", done) + "</div></div>";
    return body;
  }

  function playOrder(play) {
    var done = state.order >= play.items.length;
    state.solved = done;
    var body = '<div class="play-card"><p class="eyebrow">Play</p><h3>' + esc(play.playTitle) + "</h3><p>" + esc(play.help) + "</p>";
    if (state.order > 0) {
      body += '<ol class="done-list">' + play.items.slice(0, state.order).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ol>";
    }
    if (!done) {
      body += '<div class="choice-list">' + play.items.map(function (item, i) {
        if (i < state.order) return "";
        return '<button class="choice" data-order="' + i + '">' + esc(item) + "</button>";
      }).join("") + "</div>";
    }
    body += feedbackBox() + (done ? nameBox(play) : "") +
      '<div class="next-row"><span class="muted">The next step has to be possible with what you have already made.</span>' +
      nextButton("Next", done) + "</div></div>";
    return body;
  }

  function gradeSketch(text) {
    var trimmed = text.trim();
    if (/\b(brave|awesome|heroic|courageous|nice)\b/i.test(trimmed)) {
      return { ok: false, bad: true, text: "That word is a label. The reader got a judgment, not a person. Take it out and put in what someone did with their hands or voice. Check again." };
    }
    if (trimmed.length < 60) {
      return { ok: false, bad: true, text: "The reader cannot picture a body in a scene yet. You have " + trimmed.length + " characters. Add one concrete action, then check again." };
    }
    return { ok: true, bad: false, text: "A detail arrived: “" + trimmed.slice(0, 90) + (trimmed.length > 90 ? "…" : "") + ".” Change the action and check again if you want a different sentence." };
  }

  function playWrite(play) {
    return '<div class="play-card"><p class="eyebrow">Play</p><h3>' + esc(play.playTitle) + "</h3><p>" + esc(play.help) + "</p><p>" + esc(play.prompt) + '</p>' +
      '<textarea class="write-box" id="sketch" placeholder="Write the detail. Then check it."></textarea>' +
      '<button class="button secondary" data-action="check-write">Check this sketch</button>' +
      feedbackBox() + (state.solved ? nameBox(play) : "") +
      '<div class="next-row"><span class="muted">Edit and check again. The receipt is about this draft.</span>' +
      nextButton("Next", state.solved) + "</div></div>";
  }

  function panel() {
    var play = step().play;
    if (play.kind === "choose") return playChoose(play);
    if (play.kind === "mark") return playMark(play);
    if (play.kind === "head") return playHead(play);
    if (play.kind === "phases") return playPhases(play);
    if (play.kind === "order") return playOrder(play);
    if (play.kind === "write") return playWrite(play);
    return "";
  }

  function lesson() {
    var s = step();
    return '<section><p class="kicker">' + esc(s.tag) + " · Trail " + (state.trail + 1) + " of " + trails.length + '</p><h2>' + esc(s.title) + '</h2><p>' + esc(s.intro) + "</p>" +
      progress() + '<div class="lesson-grid"><aside class="thought-card"><p class="eyebrow">' + (state.step === 0 ? "Where this starts" : "Why this had to grow") + '</p><h3>' + esc(s.bridgeTitle) + "</h3><p>" + esc(s.bridge) + '</p><div class="quote">' + esc(s.anchor) + "</div></aside>" +
      panel() + "</div></section>";
  }

  function hero() {
    var later = savedPlace && (savedPlace.trail > 0 || savedPlace.step > 0 || savedPlace.map);
    var html = '<section class="hero"><p class="eyebrow">Start with a sentence</p><h1>When has a sentence finished saying something?</h1>' +
      '<p class="hero-copy">Do not start with a definition. You already hear sentences. Some groups of words only name a thing. Some sentences have already said what happened. Some leave you waiting for the rest.</p>' +
      '<div class="seed-line">Which of these is already a complete sentence?</div>' +
      '<div class="hero-actions"><button class="button" data-action="begin">Begin with a sentence</button>';
    if (later) {
      html += '<button class="button secondary" data-action="resume">Resume: ' + esc(placeLabel(savedPlace)) + "</button>";
    }
    html += "</div>";
    if (later) {
      html += '<p class="muted">Begin always starts at the sentence. Resume returns to the place named on that button.</p>';
    }
    return html + "</section>";
  }

  function mapView() {
    var t = trail();
    var html = '<section><p class="kicker">Trail closed</p><h2>What this trail made visible</h2><div class="result-card">';
    t.found.forEach(function (row, i) {
      html += '<div class="result-step"><span>' + String(i + 1).padStart(2, "0") + "</span><div><strong>" + esc(row[0]) + "</strong><p>" + esc(row[1]) + "</p></div></div>";
    });
    html += "</div>";
    if (t.nextSeed) {
      html += '<div class="next-seed"><p class="eyebrow">Next seed · not open until you choose it</p><h3>' + esc(t.nextSeed) + "</h3><p>The steps of that trail are not on this page yet. Open it only when you want that question.</p>" +
        '<div class="hero-actions"><button class="button" data-action="open-next">Open that seed</button><button class="button secondary" data-action="restart">Walk this trail again</button></div></div>';
    } else {
      html += '<div class="next-seed"><p class="eyebrow">The trails you walked</p><h3>You can hand a sentence over, mark it, fit it, and use it.</h3><p>Nothing further is hidden behind a menu. Walk any trail again from the start. The work is the same: act, read the receipt, earn the name.</p>' +
        '<div class="hero-actions"><button class="button" data-action="home">Back to the first seed</button></div></div>';
    }
    html += "</section>";
    return html;
  }

  function render() {
    if (state.trail < 0) app.innerHTML = hero();
    else if (state.map) app.innerHTML = mapView();
    else app.innerHTML = lesson();
    save();
  }

  function goNext() {
    if (state.step < trail().steps.length - 1) {
      state.step += 1;
      resetStep();
      render();
      app.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      state.map = true;
      resetStep();
      render();
    }
  }

  app.addEventListener("click", function (event) {
    var target = event.target.closest("button");
    if (!target || target.disabled) return;
    var action = target.getAttribute("data-action");

    if (action === "begin") {
      state.trail = 0;
      state.step = 0;
      state.map = false;
      resetStep();
      render();
      return;
    }
    if (action === "resume") {
      if (!savedPlace) return;
      state.trail = savedPlace.trail;
      state.step = savedPlace.step || 0;
      state.map = !!savedPlace.map;
      if (state.trail >= trails.length) state.trail = 0;
      if (state.trail >= 0 && state.step >= trails[state.trail].steps.length) state.step = 0;
      resetStep();
      render();
      return;
    }
    if (action === "home") {
      state.trail = -1;
      state.step = 0;
      state.map = false;
      resetStep();
      render();
      return;
    }
    if (action === "restart") {
      state.step = 0;
      state.map = false;
      resetStep();
      render();
      return;
    }
    if (action === "open-next") {
      if (state.trail < trails.length - 1) {
        state.trail += 1;
        state.step = 0;
        state.map = false;
        resetStep();
        render();
      }
      return;
    }
    if (action === "next") { goNext(); return; }

    if (target.hasAttribute("data-choice")) {
      state.choice = Number(target.getAttribute("data-choice"));
      var play = step().play;
      if (play.kind === "phases") {
        var q = play.questions[state.phase];
        var picked = q.options[state.choice];
        state.feedback = picked.feedback;
        state.bad = !picked.ok;
        if (picked.ok) {
          state.phase += 1;
          state.choice = null;
          if (state.phase >= play.questions.length) state.solved = true;
          else state.feedback = picked.feedback + " Next part is open.";
        }
      }
      render();
      return;
    }

    if (target.hasAttribute("data-word")) {
      var index = Number(target.getAttribute("data-word"));
      var playWord = step().play;
      if (playWord.kind === "head" && state.phase === 0) {
        state.choice = index;
        render();
        return;
      }
      var at = state.selection.indexOf(index);
      if (at === -1) state.selection.push(index);
      else state.selection.splice(at, 1);
      state.feedback = "Selection changed. Check again. The receipt will name what is missing or extra in this set.";
      state.bad = false;
      if (playWord.kind === "head") state.phase = Math.min(state.phase, 1);
      render();
      return;
    }

    if (action === "check-mark") {
      var task = step().play.tasks[state.phase];
      var problem = missingExtra(step().play.sentence, task.expected, state.selection);
      if (!problem) {
        state.feedback = task.ok;
        state.bad = false;
        state.phase += 1;
        state.selection = [];
        if (state.phase >= step().play.tasks.length) state.solved = true;
      } else {
        state.feedback = problem;
        state.bad = true;
      }
      render();
      return;
    }

    if (action === "check-span") {
      var span = step().play.span;
      var spanProblem = missingExtra(step().play.sentence, span.expected, state.selection);
      if (!spanProblem) {
        state.feedback = span.ok;
        state.bad = false;
        state.phase = 2;
        state.solved = true;
      } else {
        state.feedback = spanProblem;
        state.bad = true;
      }
      render();
      return;
    }

    if (target.hasAttribute("data-order")) {
      var want = state.order;
      var got = Number(target.getAttribute("data-order"));
      var items = step().play.items;
      if (got === want) {
        state.order += 1;
        state.bad = false;
        state.feedback = "“" + items[got] + "” can happen now. Later steps use what it produces.";
        if (state.order >= items.length) {
          state.solved = true;
          state.feedback = "The order holds. Each step had the product it needed.";
        }
      } else {
        state.bad = true;
        state.feedback = "“" + items[got] + "” needs something you have not made. Next you can do “" + items[want] + ".”";
      }
      render();
      return;
    }

    if (action === "check-write") {
      var area = document.getElementById("sketch");
      var result = gradeSketch(area ? area.value : "");
      state.feedback = result.text;
      state.bad = result.bad;
      state.solved = result.ok;
      var keep = area ? area.value : "";
      render();
      var again = document.getElementById("sketch");
      if (again) again.value = keep;
      return;
    }
  });

  load();
  if (state.trail >= trails.length) state.trail = -1;
  render();
})();
