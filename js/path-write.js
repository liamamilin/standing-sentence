(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else api.install(root.Standing);
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function install(S) {
    var q = S.q;
    var proc = S.proc;
    var writing = S.writing;
    function add(stage) { S.stages.push(stage); }

    add({
      id: "sharper",
      title: "A standing sentence can still hand over a blur, or a vivid mistake.",
      forced: "“The dog went down the street” and “The dog bolted down the street” both stand. The listener does not receive the same event. The last benches can pass both lines.",
      already: [
        "You can make a package stand, fit, and show its edges. Among packages that pass those tests, the naming word and the act-word decide how specific the news is."
      ],
      rounds: [
        q("bolt", "What you meant: the dog left fast, frightened. All three lines stand. Which hands over that event?",
          "The dog bolted down the street.", "One event, the one you meant.",
          "The dog went down the street.", "A family of events. Walking, trotting, and bolting all fit. The listener has to guess.",
          "The dog baked a cake on the street.", "Vivid, and the wrong event. Sharp is not the same as accurate."),
        q("slam", "What you meant: rain started suddenly and hit the roof hard.",
          "Rain slammed the roof.", "The act is specific, and it matches.",
          "Rain happened.", "A blur.",
          "Rain apologized to the roof.", "Specific, wrong event."),
        q("bird", "What you meant: some bird, species unseen, flew off.",
          "A bird flew off.", "You did not invent a species.",
          "The eagle stooped.", "Vivid, and you added an eagle the moment did not contain.",
          "The animal left.", "“Animal” is so wide it barely names the event."),
        q("neighbor", "You wrote “bolted.” A thesaurus offers “sprinted,” “escaped,” and “exploded.” Which check comes first?",
          "Does the neighbor name the event you meant? Then, if you are unsure what it literally is, a dictionary.", "A thesaurus (同义词词典) offers neighbors. It does not guarantee they are synonyms (同义词). A dictionary tells you what a word is.",
          "Pick the longest word.", "Length is not the event.",
          "Never use a thesaurus.", "It is a tool. The test is still the event.")
      ],
      test: [
        "Ask what the listener can picture. If several incompatible events fit, the act-word or the noun is too wide. If the picture is sharp and it is not the event you meant, the word is the wrong one.",
        "A synonym is a neighbor with nearly the same meaning. An antonym (反义词) is an opposite. A homonym (同音异义词) sounds alike and means something else: pier and peer. The dictionary separates homonyms. The thesaurus does not."
      ],
      names: [
        "Specific word choice: the noun and the verb that make one event arrive.",
        "Synonym (同义词), antonym (反义词), homonym (同音异义词).",
        "Dictionary: what a word is. Thesaurus (同义词词典): other ways people say a nearby act. You still test the neighbor against the event you meant."
      ],
      transfer: [
        q("peer", "“The peer held the boat.” You meant the landing structure.",
          "Wrong homonym. The structure is a pier.", "Same sound, different word. A dictionary splits them.",
          "Correct, because peer means person, and people hold boats.", "You meant the structure.",
          "A fragment.", "It stands. It names the wrong thing."),
        q("ant", "You want the opposite of “opened,” about a lock.",
          "closed", "Antonym.",
          "unfastened", "That is a neighbor of opened, a synonym, not the opposite.",
          "locket", "A sound-alike toy, not the opposite of the act.")
      ],
      spiral: [
        q("either2", "“Either the lamp or the horns ___ failed.”",
          "have", "Nearer subject is horns. Pairs bench. “Have,” not “has,” if the verb is have. Use “have.”",
          "has", "That matches lamp, the farther one.",
          "having", "The claim is not left open.")
      ],
      limit: "“The three dogs ate less biscuits.” You can picture the dogs and the biscuits, and “less” treats biscuits as a mass. The picture test did not catch the fitting. Some fittings have a count test. Some are careful distinctions people maintain. Some are house rules.",
      next: "usage"
    });

    add({
      id: "usage",
      title: "Some snags are fittings: count, permission, or a house rule.",
      forced: "“The three dogs ate less biscuits” stands, fits, and paints a picture. Biscuits are countable one by one, and “less” is the mass fitting. The sharper-word bench did not ask that question.",
      already: [
        "You can see an event. A fitting is a smaller match: what kind of quantity, what kind of request, what kind of group."
      ],
      rounds: [
        q("fewer", "The dogs ate ___ biscuits.",
          "fewer", "You can count biscuits one by one. Fewer.",
          "less", "Less is for what you do not count one by one: less soup.",
          "amount", "“Amount” does not fill this slot. The contrast is fewer and less."),
        q("soup", "She spilled ___ soup.",
          "less", "Soup is a mass here.",
          "fewer", "You are not counting soups one by one.",
          "many", "“Many soup” treats it as countable pieces."),
        q("number", "The ___ of barges grew.",
          "number", "Barges are countable. Number goes with what you count. Amount goes with mass: an amount of rain.",
          "amount", "Amount of barges treats them as a mass.",
          "fewer", "“Fewer” does not sit in this noun slot."),
        q("may", "You are asking permission to open the hatch, in careful writing.",
          "May I open the hatch?", "May is permission. Can is ability: “Can the hatch open by itself?” Everyday speech uses can for permission. Know which one you handed over. The distinction is maintained in careful writing. It is not a law that makes the other line unintelligible.",
          "Can I open the hatch?", "A listener may still hear a request. The careful fitting for permission is may.",
          "Fewer I open the hatch?", "Not a request."),
        q("among", "She walked ___ the crowd in the market.",
          "among", "A crowd treated as a group. Among.",
          "between", "Between is the safe choice for two. Careful writers also use between when each item is related to each. A market crowd she walks through is the group case.",
          "less", "Not a place word.")
      ],
      test: [
        "Count them one by one: fewer, number. A mass: less, amount.",
        "Can is ability. May is permission, in careful writing.",
        "Between for two, or for items related one to another. Among for a group treated as a crowd. A workbook that demands among for every group of three is applying a house rule. State the relation you actually mean."
      ],
      names: [
        "Usage pairs with a test: fewer/less, amount/number, can/may.",
        "Between/among: two parties, or a crowd. The finer between-for-relations use is real. Do not invent a story that one word is always wrong past two."
      ],
      transfer: [
        q("rain", "A large ___ of rain fell on the canyon.",
          "amount", "Rain as a mass.",
          "number", "You are not counting rains.",
          "fewer", "Wrong slot, and rain is not counted here."),
        q("two", "The argument was ___ the two pilots.",
          "between", "Two parties.",
          "among", "Among is the crowd.",
          "less", "Not this relation.")
      ],
      spiral: [
        q("vague", "What you meant: the barge left in a hurry. Which line matches?",
          "The barge bolted from the dock.", "Sharper bench. One event.",
          "The barge went.", "A blur.",
          "The barge recited a poem.", "Sharp, wrong event.")
      ],
      limit: "You can hand over a fitted, sharp, standing sentence and still not have a paragraph. Several sentences in a row can each stand and still be about different things, with no sentence that tells the reader what the group is for. Grammar held the packages. It did not give them one job as a group.",
      next: "paragraph"
    });

    add({
      id: "paragraph",
      title: "A paragraph is several handoffs with one job.",
      forced: "Three standing sentences about a ferry, a canyon, and a birthday can sit in a row. Each passes every earlier test. Together they do not hand the reader one thing. The missing piece is a sentence that states the job, and a refusal to wander.",
      already: [
        "You can test a sentence. A paragraph is a group of sentences that keep one promise."
      ],
      rounds: [
        q("topic", "Which sentence can head a paragraph about how a canal lock lifts a boat?",
          "A lock lifts a boat by letting water in until the levels match.", "That is a topic sentence. The rest of the paragraph owes it evidence.",
          "Locks are interesting.", "“Interesting” does not tell the reader what will be shown.",
          "The Grand Canyon is deep.", "Different topic. A true sentence can still break unity."),
        q("unity", "Topic: a lock lifts a boat by leveling the water. Which sentence wanders?",
          "My uncle prefers trains.", "It does not develop the lock. Cut it. Unity.",
          "Gates close behind the boat before the valves open.", "That is a step in the lifting.",
          "The water rises, and the boat rises with it.", "Same promise."),
        q("trans", "Which word actually joins the two steps?",
          "Then the upper gate opens.", "A transition (过渡) tells the reader the relation: next, however, for example.",
          "Banana the upper gate opens.", "A random word is not a transition.",
          "The upper gate opens, with no link, after a sentence about closing the lower gate.", "The reader can guess “next.” A transition does the guessing for them. It is allowed to be plain."),
        q("order", "Which order keeps the promise?",
          "Topic sentence, then the steps in the order they happen, then a closing line that returns to the lift.", "The reader can see the job and the path.",
          "A joke about rain, then the topic sentence, then a recipe.", "The job never governs the group.",
          "Five topic sentences and no steps.", "Promises without payment.")
      ],
      test: [
        "A topic sentence states what the paragraph will show. Unity means every other sentence develops that promise. A transition marks the relation between sentences: time, contrast, example.",
        "A beautiful sentence that changes the subject fails the paragraph even though it stands."
      ],
      names: [
        "Topic sentence (主题句): the promise.",
        "Unity (统一性): every sentence pays that promise.",
        "Transition (过渡词): the relation between handoffs."
      ],
      transfer: [
        q("park", "Topic: Mesa Verde’s cliff houses used the alcoves for shelter. Which sentence belongs?",
          "The stone rooms sit back from the weather inside the curve of the cliff.", "Develops shelter.",
          "Denali has moose.", "Other park, other promise.",
          "Houses are nice.", "No development."),
        q("however", "Sentence one: the lower gate is shut. You need a contrast: water is about to enter.",
          "However, the valves then open.", "Contrast transition.",
          "Meanwhile bananas grow.", "Not the relation, and not the topic.",
          "No word, and a new paragraph about your lunch.", "The contrast never got marked, and the topic moved.")
      ],
      spiral: [
        q("less2", "___ boats waited in the lock. You can count them.",
          "Fewer", "Usage.",
          "Less", "Mass fitting on a count.",
          "Amount", "Wrong slot.")
      ],
      limit: "A paragraph can keep its promise and still be hard to plan when the piece is longer than one block. You need a map that is not yet prose: a list of the promises, either in phrases or in full sentences. Those are two different outlines.",
      next: "outlines"
    });

    add({
      id: "outlines",
      title: "An outline is a map: phrases, or full sentences, before the paragraphs exist.",
      forced: "You can write one unified paragraph. A report with several paragraphs needs its promises visible before you draft, or the unity test arrives too late.",
      already: [
        "A topic sentence is a promise. An outline is the list of promises, in order, before you spend them."
      ],
      rounds: [
        q("which", "Which map is a topic outline?",
          "I. How a lock works\n   A. Gates\n   B. Valves", "Phrases, not full sentences. A topic outline.",
          "I. A lock lifts a boat by leveling water.\n   A. The gates close behind the boat.", "Those are sentences. A sentence outline.",
          "Once upon a time a ferry felt lonely.", "A draft, not a map."),
        q("sentence", "Which map is a sentence outline?",
          "I. A lock lifts a boat by leveling the water.\n   A. Closing the rear gate traps the boat.", "Each entry is a sentence that could become a topic sentence.",
          "I. Locks\n   A. Gates", "Phrases. Topic outline.",
          "I. Locks are cool.\n   A. Stuff happens.", "Sentences, and they promise nothing you can develop."),
        q("order2", "You are about to draft. Which comes first?",
          "The outline, then the draft.", "The map before the journey. You can revise the map.",
          "The final copy, then the outline, as a souvenir.", "Then the outline cannot guide the draft.",
          "No outline, because good writers never plan.", "Planning is the tool. Talent is not the requirement."),
        q("parallel", "Which topic outline keeps the entries in the same kind of shape?",
          "A. Closing the gates\nB. Opening the valves\nC. Waiting for the level", "All are -ing phrases. Parallel.",
          "A. Closing the gates\nB. Valves are important\nC. Wait", "Three different shapes. The map is harder to read.",
          "A. Once the gates had been closed by the keeper who…", "That is a draft sentence wearing a letter.")
      ],
      test: [
        "A topic outline uses words and phrases. A sentence outline uses full sentences. Both show order and rank: I, A, 1.",
        "Entries at the same level should share a shape, so the map is readable. The outline is not the essay. It is the promise list."
      ],
      names: [
        "Topic outline (主题大纲): phrases.",
        "Sentence outline (句子大纲): full sentences, each able to act as a topic sentence."
      ],
      transfer: [
        q("parkmap", "Pick the topic outline about a state park trail.",
          "I. Trail closure\n   A. Storm damage\n   B. New signs", "Phrases, ranked.",
          "I. The trail closed because the storm took the bridge.\n   A. Signs went up on Friday.", "Sentence outline.",
          "Dear Ranger,", "A letter, not an outline."),
        q("rank", "Under “Storm damage,” you have two details: the bridge, the steps. How do they rank?",
          "As 1 and 2 under that A, not as new Roman numerals beside the whole topic.", "Details stay under the promise they develop.",
          "As I and II, equal to the whole essay.", "Then they look like separate essays.",
          "They should be deleted, because outlines forbid details.", "Details are the point of the lower levels.")
      ],
      spiral: [
        q("unity2", "Topic: how a lock lifts a boat. Which sentence breaks unity?",
          "The cafeteria serves soup on Fridays.", "Paragraph bench.",
          "The valves let water in.", "On topic.",
          "The boat rises with the water.", "On topic.")
      ],
      limit: "A map is not yet a letter someone can receive. A friendly note, a postcard, and a thank-you have parts, and those parts are a custom of the form. The colon you met on a business greeting is the wrong custom here.",
      next: "letters"
    });

    add({
      id: "letters",
      title: "A friendly letter, a postcard, and a thank-you are packages with parts.",
      forced: "An outline cannot be mailed as a thank-you. The reader of a note expects a greeting, a body, a close, and a signature, and a comma after the greeting, not the business colon.",
      already: [
        "You can write a unified paragraph. A letter is that paragraph plus a frame the custom requires."
      ],
      rounds: [
        q("parts", "Which order is a friendly letter?",
          "Heading, greeting, body, closing, signature.", "The frame around the message.",
          "Signature, then a secret greeting at the end.", "The reader meets the close before the hello.",
          "Greeting, outline, bibliography.", "Those parts belong to other forms."),
        q("greet", "A note to a friend, Sam.",
          "Dear Sam,", "Friendly greeting ends with a comma.",
          "Dear Sam:", "That colon is the business-letter custom. Wrong house.",
          "Dear Sam;", "Not a greeting mark."),
        q("card", "A postcard has room for a few lines. What must still be true?",
          "The sentences stand, and the reader can tell who wrote and who receives it.", "Short is not a license for fragments, unless you are deliberately clipping and the reader still gets the news.",
          "Postcards must be fragments.", "No.",
          "A postcard needs a bibliography.", "No."),
        q("thanks", "Which thank-you actually thanks?",
          "Thank you for the lamp. I hung it by the chart table, and I use it on the night watch.", "It names the gift and the use. A thank-you card (感谢卡) that only says “Thanks for everything” does not hand over what you received.",
          "Thanks for everything. Bye.", "The gift never appears.",
          "Your lamp is a noun.", "A grammar note is not thanks.")
      ],
      test: [
        "Friendly letter: heading (place and date), greeting with a comma, body, closing, signature.",
        "A postcard (明信片) is the short form: still a receiver, still news, still a sender.",
        "A thank-you names the gift and what you did with it or why it mattered."
      ],
      names: [
        "Friendly letter (友好信件), postcard (明信片), thank-you card (感谢卡).",
        "The greeting comma is the friendly custom. The business colon waits."
      ],
      transfer: [
        q("close", "Which closing fits a friendly letter?",
          "Your friend,", "Then the signature on the next line.",
          "To whom it may concern:", "That is a business opening, and it is not a closing.",
          "Bibliography", "Not a close."),
        q("gift", "Aunt Lin sent a map of the canal.",
          "Thank you for the canal map. I used it to find the old lock.", "Gift plus use.",
          "Thank you for the thing.", "The gift is unnamed.",
          "Your map has a predicate.", "Not a thank-you.")
      ],
      spiral: [
        q("outlinekind", "“I. Gates  A. Rear gate” is:",
          "A topic outline.", "Phrases.",
          "A sentence outline.", "No full sentences.",
          "A run-on.", "It is a map.")
      ],
      limit: "A thank-you does not argue. A paragraph that tries to move someone needs a different test: which sentences are facts, which are opinions, and which opinions are wearing a fact’s coat.",
      next: "persuade"
    });

    add({
      id: "persuade",
      title: "A persuasive paragraph separates fact from opinion, and then uses both on purpose.",
      forced: "“The lock is unsafe” and “The lock failed twice this month” do not do the same work. One is a judgment. One can be checked. A persuasive paragraph that hides the difference hands the reader a costume.",
      already: [
        "You can keep a paragraph unified. Persuasion adds a job: move the reader. The tool is the difference between what can be checked and what is a judgment."
      ],
      rounds: [
        q("fact", "Which sentence can be checked against the world?",
          "The ferry missed two departures on Tuesday.", "A fact (事实). Someone can look at the log.",
          "The ferry is the best boat on the river.", "“Best” is a judgment. An opinion (意见).",
          "Everyone knows the ferry is cursed.", "“Everyone knows” dresses an opinion as a fact. The costume fails."),
        q("use", "You want the council to fund the repair. Which paragraph is honest persuasion?",
          "The ferry missed two departures on Tuesday, and I think we should fund the repair.", "Fact, then a labeled opinion.",
          "Everyone agrees the ferry is a disaster, so the vote is obvious.", "The “everyone” costume, and no checkable claim.",
          "Boats exist.", "True, and it does not aim at the repair."),
        q("topicp", "Which topic sentence promises a persuasive paragraph about keeping the night ferry?",
          "The town should keep the night ferry, because the late shift has no other crossing.", "A judgment plus the kind of reason that will follow.",
          "Ferries are boats.", "No pressure, no promise of reasons.",
          "I like soup.", "Unity would fail immediately."),
        q("mix", "“The pier is twelve feet wide, so it is ugly.”",
          "A fact glued to an opinion as if the width proved the ugliness.", "Width can be measured. Ugly cannot. Do not pretend the second was checked.",
          "Two facts.", "“Ugly” is not a measurement.",
          "Two opinions.", "The width can be checked.")
      ],
      test: [
        "A fact can be checked. An opinion is a judgment. Persuasion may use both. It labels the opinion as a judgment, and it does not dress the opinion up as something that was measured.",
        "The topic sentence of a persuasive paragraph states what you want the reader to accept, and the other sentences owe it reasons."
      ],
      names: [
        "Fact (事实) and opinion (意见).",
        "Persuasive paragraph (劝说段): a unified paragraph aimed at a judgment, paid for with reasons you can actually offer."
      ],
      transfer: [
        q("canyon", "“The trail drops four hundred feet.”",
          "Fact, if the survey says so. Checkable.", "Not yet a judgment.",
          "Opinion, because numbers are emotional.", "Numbers can be checked.",
          "A fragment.", "It stands."),
        q("should", "“The park should close that trail in ice.”",
          "Opinion. “Should” marks the judgment. Reasons must follow if this is the topic sentence.", "Label it as the claim you are arguing.",
          "Fact, because safety is real.", "The value of closing it is the judgment.",
          "A business greeting.", "No.")
      ],
      spiral: [
        q("dear2", "Friendly greeting.",
          "Dear Sam,", "Comma.",
          "Dear Sam:", "Business colon.",
          "Dear Sam;", "Neither custom.")
      ],
      limit: "A persuasive paragraph is one block. A book report asks for a piece of writing that went through a process, including a sketch of a character that shows rather than labels. Five such pieces, across time, are workshops you can return to. They are not a gradebook.",
      next: "report"
    });

    add({
      id: "report",
      title: "A book report is a process, and a character sketch shows instead of labeling.",
      forced: "You can argue one paragraph. A report on a book is a longer handoff: you collect, you plan, you draft, you revise, you share. A character sketch that says “brave” hands over a label. A sketch that shows the hands on the wet rope hands over a person.",
      already: [
        "Outlines, unity, and fact versus opinion are in your hands. The new demand is the order of the work, and the difference between a label and a shown detail."
      ],
      rounds: [
        proc("process", "Put the writing process in the order the report actually gets made.", [
          { id: "read", text: "Read and collect" },
          { id: "plan", text: "Think and plan" },
          { id: "draft", text: "Write a draft" },
          { id: "revise", text: "Check and revise" },
          { id: "share", text: "Share" }
        ], "That step uses something the earlier step has not produced yet.", "Each step consumes the one before it."),
        q("show", "Which line is a character sketch detail, not a label?",
          "She kept one hand on the wet rope and counted the bells before she spoke.", "The reader can see a person. Shown, not “brave.”",
          "She was brave and nice and good.", "Three labels. No picture.",
          "The theme is courage.", "That may belong in the report. It is not the sketch of a body in a scene."),
        writing("sit1", "Sitting 1, deep water. Sketch the lock keeper who stays on the wall during a night storm. Show the hands or the voice. Do not use the word brave. Saved only in this browser.", { avoid: ["brave"] }),
        writing("sit2", "Sitting 2, transportation. Sketch a ferry pilot who counts bridges out loud. One concrete habit. Saved only in this browser.", { avoid: ["nice"] }),
        writing("sit3", "Sitting 3, a world wonder. Sketch a canyon guide who refuses the word awesome and points at one rock instead. Saved only in this browser.", { avoid: ["awesome"] }),
        writing("sit4", "Sitting 4, a state park. Sketch a ranger closing a trail, including what they do with the sign. Saved only in this browser.", {}),
        writing("sit5", "Sitting 5. Sketch a mapmaker at a desk, with one tool and one decision. Any theme you choose. Saved only in this browser.", {})
      ],
      test: [
        "The writing process is a sequence: read and collect, think and plan, draft, check and revise, share. Skipping to share leaves the reader with a promise you did not build.",
        "A character sketch (人物速写) gives a detail the reader can picture. A label such as brave is a conclusion you have not paid for.",
        "Five sittings live on this bench. One saved sketch plus the process is enough to open the next bench. The other sittings stay here. Come back. Nothing is sent to a teacher. This is not a homework tracker."
      ],
      names: [
        "Writing process (写作过程): collect, plan, draft, revise, share.",
        "Character sketch (人物速写): shown detail, not a pile of labels.",
        "Book report (读书报告): that process aimed at a book, with the sketch inside it. The five sittings are workshops on original scenes, so you can practice the move without copying a textbook prompt."
      ],
      transfer: [
        q("label", "“He was very, very courageous.”",
          "A label, repeated. No scene.", "Replace it with what he did.",
          "A sketch, because courageous is specific.", "It is a conclusion. The reader cannot see him.",
          "A fact.", "It is a judgment, and an empty one."),
        q("skip", "You share a report that skips the draft and the revision.",
          "The reader gets a plan’s ghost. The process was cut.", "Collecting and planning do not replace the draft.",
          "Efficient. Sharing is the only real step.", "Sharing is last because the others produce it.",
          "A correct outline.", "An outline is not the shared piece.")
      ],
      spiral: [
        q("opinion2", "“The canyon is the best view in the state.”",
          "Opinion. “Best” is a judgment.", "Persuade bench.",
          "Fact, because canyons are large.", "Size is not “best.”",
          "A topic outline.", "It is a sentence.")
      ],
      limit: "A book report uses sources you already hold, the book. A library research paper has to gather sources you do not yet have, keep track of them, and build a five-paragraph piece from notes. The order of that work is easy to scramble, and scrambling it means you draft before you know what you can actually support.",
      next: "research"
    });

    add({
      id: "research",
      title: "A research paper is a process with sources, notes, and two drafts before the final.",
      forced: "The book-report process assumes you already have the book. A research paper starts earlier: you do not yet know which facts you can stand on. Drafting a five-paragraph claim before you have notes means the paragraphs owe evidence you never collected.",
      already: [
        "You can order collect, plan, draft, revise, share. Research inserts source-tracking into the collecting, and it asks for a formal outline and more than one draft."
      ],
      rounds: [
        proc("steps", "Order the research-paper work.", [
          { id: "pre", text: "Preliminary outline" },
          { id: "notes", text: "Notes from sources" },
          { id: "cards", text: "Bibliography cards" },
          { id: "formal", text: "Formal outline" },
          { id: "d1", text: "First draft" },
          { id: "d2", text: "Second draft" },
          { id: "final", text: "Final copy" }
        ], "That step needs a product you have not made yet.", "The preliminary outline is a guess. Notes test it. Cards remember the sources. The formal outline is the map you can actually support. Then two drafts, then the final."),
        q("card", "What does a bibliography card have to hold?",
          "Enough to find the source again: author, title, and where it lives.", "A card that says “a website” fails the next week.",
          "Your opinion of the author.", "That can go in a note. It does not replace the source’s name.",
          "The final paragraph.", "The card is not the draft."),
        q("five", "A five-paragraph form (五段式) on how drawbridges work. Which set is the skeleton?",
          "Introduction with a thesis, three body paragraphs each with one reason, a closing that returns to the thesis.", "Five parts, one job.",
          "Five jokes and a title.", "No thesis.",
          "One paragraph repeated five times.", "Repetition is not development."),
        q("off", "Thesis: a drawbridge stops road traffic so a mast can pass. Which note does not belong?",
          "My favorite ice cream is mango.", "It cannot support the thesis. Leave it out of the formal outline.",
          "The bridge opens after the gates stop cars.", "A step. It belongs.",
          "A mast taller than the closed bridge is why the opening exists.", "Supports the thesis."),
        writing("mini", "Draft only the thesis sentence and one body sentence for a paper about a state park bridge or a canal. Name one checkable detail. Saved in this browser.", { check: "thesis" })
      ],
      test: [
        "Preliminary outline: your first guess at the shape. Notes: what the sources actually said. Bibliography cards (书目卡): how to find those sources again. Formal outline: the map revised to match the notes. First draft, second draft, final copy.",
        "A five-paragraph form is a frame, not a magic number: a thesis, three developments, a close. If a note does not support the thesis, it stays out."
      ],
      names: [
        "Library research paper (图书馆研究论文): this process, whether or not the sources are in a library building.",
        "Preliminary outline, notes, bibliography cards, formal outline, two drafts, final copy.",
        "Five-paragraph form (五段式): thesis, three body paragraphs, closing."
      ],
      transfer: [
        q("early", "You write the final copy, then take notes.",
          "The notes cannot guide a copy that is already called final.", "The order is the tool.",
          "Efficient.", "You will either invent facts or rewrite anyway.",
          "Correct, because finals inspire notes.", "The dependence runs the other way."),
        q("thesis", "Which sentence can be a thesis about canal freight?",
          "Canal freight lasts where a barge still beats a truck on bulk goods.", "A claim the body can support or fail.",
          "Canals are nice.", "No promise of support.",
          "This paper will be about stuff.", "The reader learned nothing.")
      ],
      spiral: [
        q("sketch", "Which is a character sketch detail?",
          "He wiped the lamp soot on his sleeve before he signed the log.", "Shown.",
          "He was a good man.", "Label.",
          "The theme is light.", "Not a person in a scene.")
      ],
      limit: "A research paper is not the letter you send a company, and it is not the note you send a friend. A business letter and a formal email have the colon you already met, plus a subject line and a request a stranger can act on. The friendly comma is the wrong custom.",
      next: "business"
    });

    add({
      id: "business",
      title: "A business letter and a formal email ask a stranger to do one thing.",
      forced: "The research paper informs. A business letter has a receiver who does not know you, and it fails if the request is buried or the greeting uses the friendly comma. You already know the colon. The form around it is the new piece.",
      already: [
        "Friendly letters use a comma after the greeting. Business greetings use a colon. A stranger needs the request early, the facts that justify it, and a close that says what happens next."
      ],
      rounds: [
        q("greet", "You are writing the harbor office, not your aunt.",
          "Dear Harbor Office:", "Business letter (商务信): colon after the greeting.",
          "Dear Harbor Office,", "Friendly custom.",
          "Hey,", "Not this house."),
        q("ask", "Which body makes the request usable?",
          "Please send the lock schedule for May. Our barge arrives on the 12th, and we need the night openings.", "The request is first. The fact that justifies it follows.",
          "I have always loved water, and schedules are interesting, and by the way May.", "The request never becomes a sentence the office can obey.",
          "Send stuff soon.", "No date, no object, no reason."),
        q("email", "A formal email to the same office.",
          "Subject line that states the request, then a greeting, then the same body, then your name.", "Email (电子邮件) keeps the request visible in the subject. A colon after the greeting still fits a formal note.",
          "No subject, and a poem.", "The office cannot file it.",
          "Only the word May.", "The request is missing."),
        q("close", "Which closing fits?",
          "Sincerely,", "Then your name. A business close.",
          "Your pal forever,", "Friendly, wrong house.",
          "Bibliography,", "Not a close."),
        writing("letter", "Write the body only: ask a park office for the hours of a bridge or a ferry. One request, one fact, one date. Saved in this browser.", { check: "letter" })
      ],
      test: [
        "Business letter parts: sender’s address and date, inside address, greeting with a colon, body, closing, signature.",
        "The body leads with the request. Facts follow. The close says what you will do or what you hope they will do.",
        "A formal email needs a subject line that states the errand. The greeting colon is still appropriate. A casual email to a friend can use the friendly comma. Do not mix the houses by accident."
      ],
      names: [
        "Business letter (商务信) and email (电子邮件).",
        "The colon after a business greeting is the custom you met earlier. Here it sits in the whole form."
      ],
      transfer: [
        q("bury", "“Since childhood I have admired canals. Also, please waive the fee.”",
          "The request is buried. Move it to the first sentence.", "A stranger should not hunt.",
          "Perfect, because stories persuade offices.", "The office needed the request.",
          "A correct bibliography.", "No."),
        q("mix", "“Dear Ms. Okonkwo,” on a letter that asks her company for a schedule.",
          "Friendly comma on a business greeting. Use a colon.", "House mix-up.",
          "Correct, because all letters use commas.", "Business greetings use colons.",
          "A semicolon would be warmer.", "No.")
      ],
      spiral: [
        q("thesis2", "Which is a thesis a short paper could support?",
          "Night ferries remain because the late shift has no other crossing.", "Research bench. A claim.",
          "This paper is about ferries.", "Empty promise.",
          "Ferries are nice.", "Judgment with no path.")
      ],
      limit: "You can now build a sentence, mark it, fit it, sharpen it, and put it to work in a paragraph, an outline, a report, a research skeleton, and a letter. None of that retires the earlier tests. The practice range mixes them on new lines, including lines from deep water, roads and ferries, canyons, and parks. A scorecard you can show someone sits beside it. The path does not end in a single quiz.",
      next: null,
      nextHref: "practice.html",
      nextLabel: "Open the practice range"
    });
  }
  return { install: install };
});
