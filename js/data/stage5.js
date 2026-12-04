(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.stage5 = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function opt(id, text, ok, why) { return { id: id, text: text, ok: ok, why: why }; }
  function card(id, text, bin, why) { return { id: id, text: text, bin: bin, why: why }; }
  function rub(id, label, help) { return { id: id, label: label, help: help }; }

  var story = "Mara found a blue notebook under the bus seat. A name, Luis Ortega, was written inside the cover, and a bakery receipt was tucked in the back. She could have left the notebook with the driver. Instead she got off two stops early, walked to the bakery on Cedar Street, and held the notebook out without reading the pages. Luis wiped his hands on a towel, saw the receipt, and started to thank her. Mara nodded, said the notebook had been under the seat, and left before he finished the sentence. On the walk home she counted the cracks in the sidewalk. At dinner she talked about the math quiz and did not mention the notebook.";

  var scene = "Mr. Okonkwo stood at the crosswalk with a bag of oranges splitting at the bottom. When one orange rolled toward the storm drain, he set the bag down, stopped the orange with his foot, and waved the waiting cars through before he picked it up.";

  return [
    {
      id: "paragraph-unity",
      stage: 5,
      objectives: ["write.topic", "write.unity"],
      need: {
        already: "You can write a sentence the listener can hold, and you can tell an inference from a stated fact.",
        stuck: "A stack of true sentences can still fail. If one sentence is about the bus and the next is about a movie, the listener cannot tell what you are doing. A paragraph needs one focus, usually announced in a topic sentence, and every other sentence has to stay with that focus.",
        forces: "You need to see which sentence walks away, and then write a paragraph that does not."
      },
      question: "What is this paragraph about, and which sentence refuses to help?",
      phenomenon: "One of these sentences does not belong to the others. The topic is the late bus, not the writer’s whole afternoon.",
      lines: [
        "The late bus changed the start of science class.",
        "The class reached the lab after the demonstration had started.",
        "Two students missed the safety talk.",
        "I like popcorn at the movies."
      ],
      contrasts: [
        { text: "The late bus changed the start of science class.", note: "This sentence tells the reader the focus. It can work as the topic sentence." },
        { text: "I like popcorn at the movies.", note: "True or not, it does not help the reader understand the late bus." }
      ],
      counter: "A topic sentence is not always the first sentence, though in this course’s paragraphs it usually is. Unity is not “all the sentences are true.” A true sentence about popcorn breaks a paragraph about a bus. Unity is also not repetition: three sentences that say “the bus was late” in different words are unified and empty. Details come next. First the paragraph has to be about one thing.",
      before: [
        {
          id: "pu-sort",
          type: "classify",
          prompt: "The focus is the late bus and science class. Sort the sentences.",
          bins: [
            { id: "in", label: "Stays with that focus" },
            { id: "out", label: "Walks away" }
          ],
          cards: [
            card("t", "The late bus changed the start of science class.", "in", "Announces the focus. A topic sentence."),
            card("d", "The class reached the lab after the demonstration had started.", "in", "A detail about that late start."),
            card("s", "Two students missed the safety talk.", "in", "Another result of the same lateness."),
            card("p", "I like popcorn at the movies.", "out", "A different afternoon. It does not develop the bus.")
          ]
        },
        {
          id: "pu-revise",
          type: "edit",
          prompt: "Revise the draft. The focus is the late bus and science class. Take out the sentence that changes the subject. Do not fix this by changing spelling. Keep the two sentences that stay on the bus.",
          start: "The late bus changed the start of science class. The class reached the lab after the demonstration had started. I like popcorn at the movies.",
          answers: [
            "The late bus changed the start of science class. The class reached the lab after the demonstration had started."
          ],
          why: "The popcorn sentence is true or not, and it is a different subject. Cutting it is a revision of the paragraph, not a spelling fix. The two bus sentences still tell the focus and one result.",
          miss: "The popcorn sentence is still there, or a sentence about the bus was deleted. Keep the two bus sentences and drop the movies."
        },
        {
          id: "pu-write",
          type: "write",
          prompt: "Write a paragraph of at least three finished sentences about a school garden after a hot day. The first sentence should announce that focus. Every later sentence has to stay with the garden. Do not add a second topic.",
          placeholder: "The school garden …",
          saveAs: "paragraph-unity",
          spec: { minSentences: 3, includeAny: ["garden"] },
          rubric: [
            rub("topic", "My first sentence tells the reader the paragraph is about the garden.", "If a stranger read only that sentence, they would know the focus."),
            rub("unity", "Every other sentence stays on the garden.", "Cross out any sentence that starts a new subject. If you found one, fix it before you check this box."),
            rub("listen", "A reader who was not there can tell what happened or what the garden was like.", "Nouns and verbs do the work. A string of “it was nice” does not.")
          ]
        }
      ],
      rule: "A paragraph is a group of sentences with one focus. The topic sentence announces that focus. Unity means every other sentence develops the same focus. A true sentence about something else still breaks the paragraph.",
      terms: [
        { en: "topic sentence", zh: "主题句" },
        { en: "unity", zh: "统一性" }
      ],
      transfer: {
        id: "pu-transfer",
        type: "choose",
        prompt: "A new paragraph’s focus is a cracked jar of jam. Which sentence breaks unity?",
        options: [
          opt("a", "The crack ran from the rim to the base.", false, "That develops the jar."),
          opt("b", "Jam had dried along the crack.", false, "That is still the jar."),
          opt("c", "Our soccer team practices on Tuesdays.", true, "True or not, soccer does not develop the cracked jar.")
        ]
      },
      reviewBank: {
        id: "pu-review",
        type: "choose",
        prompt: "Which sentence could be a topic sentence for a paragraph about a lost locker key?",
        options: [
          opt("a", "The lost locker key made Mina late for music.", true, "A reader knows the focus and the point."),
          opt("b", "Keys are metal.", false, "Too wide. The paragraph would not know which fact to develop."),
          opt("c", "Then she found it.", false, "Then needs a focus the reader does not have yet. It cannot open the paragraph.")
        ]
      }
    },
    {
      id: "details-closing",
      stage: 5,
      objectives: ["write.details", "write.concluding", "write.cause-effect"],
      need: {
        already: "You can keep a paragraph on one focus and announce that focus in a topic sentence.",
        stuck: "A unified paragraph can still be a list of repeats, or it can end by opening a new subject. The reader needs details that develop the topic sentence, and a closing sentence that lands the same point. Cause and effect is one way a detail can develop a point: the path was icy, so the bus waited.",
        forces: "You need details that are actually details, a cause tied to its effect, and a closing sentence that does not start a sequel."
      },
      question: "What detail develops the point, and what sentence should close it?",
      phenomenon: "The bus waited because the path was icy. That is a cause and an effect, not two unrelated facts.",
      lines: ["The path was icy, so the bus waited at the corner.", "The bus is a vehicle.", "Next week I might talk about trains."],
      contrasts: [
        { text: "The path was icy, so the bus waited.", note: "The ice is the cause. The waiting is the effect. The detail develops a topic about the delay." },
        { text: "The bus is a vehicle.", note: "True, and useless. It does not develop a delay, a danger, or a decision." }
      ],
      counter: "A concluding sentence is not a copy of the topic sentence with very stuck in front, and it is not a new topic. “Next week I might talk about trains” abandons the bus. Time order is not the same as cause. “The bus waited, and then the ice melted” tells sequence. “The bus waited because the path was icy” tells cause. Do not write because if you only mean after.",
      before: [
        {
          id: "dc-sort",
          type: "classify",
          prompt: "The topic sentence is “The icy path delayed the bus.” Sort the follow-up lines.",
          bins: [
            { id: "detail", label: "A detail that develops the delay" },
            { id: "cause", label: "Names a cause or an effect of that delay" },
            { id: "dead", label: "Does not develop the topic" },
            { id: "new", label: "Starts a new topic at the end" }
          ],
          cards: [
            card("skid", "The rear wheels slid before the driver stopped.", "detail", "The reader can see the delay."),
            card("why", "Ice on the shaded corner caused the stop.", "cause", "This names the cause."),
            card("veh", "A bus has wheels.", "dead", "True and empty for this topic."),
            card("train", "Trains are more interesting than buses.", "new", "A concluding sentence that changes the subject.")
          ]
        },
        {
          id: "dc-write",
          type: "write",
          prompt: "Write at least four finished sentences. Topic: a school garden lost water on a hot day. Include a because or so that ties a cause to an effect. End with a sentence that closes the garden point and does not start a new subject.",
          placeholder: "The garden …",
          saveAs: "details-paragraph",
          spec: { minSentences: 4, includeAny: ["because", "so"] },
          rubric: [
            rub("detail", "At least two sentences give details a reader can check or picture.", "Soil, leaves, time of day, or what someone did. Not only “it was bad.”"),
            rub("cause", "The because or so really links a cause to an effect.", "If you meant only “later,” you used the wrong word. Fix it before checking this."),
            rub("close", "The last sentence closes the garden point.", "It does not introduce a new topic such as lunch, homework, or a different place.")
          ]
        }
      ],
      rule: "Supporting details develop the topic sentence with facts, actions, or examples the reader can picture. A cause tells why. An effect tells what followed from that cause. A concluding sentence closes the same point. It does not copy the topic sentence word for word, and it does not open a new subject.",
      terms: [
        { en: "supporting detail", zh: "支撑细节" },
        { en: "concluding sentence", zh: "收束句" },
        { en: "cause and effect", zh: "因果" }
      ],
      transfer: {
        id: "dc-transfer",
        type: "choose",
        prompt: "Topic: the jar cracked in the freezer. Which closing sentence stays on that point?",
        options: [
          opt("a", "Freezers are appliances.", false, "A definition, not a close."),
          opt("b", "By morning the jam had frozen and pushed the crack wider.", false, "That is a useful detail, not a close. It could sit in the middle."),
          opt("c", "The freezer, not a fall, was what split the jar.", true, "It lands the cause and does not start a new topic.")
        ]
      },
      reviewBank: {
        id: "dc-review",
        type: "choose",
        prompt: "Which sentence shows cause and effect rather than only time?",
        options: [
          opt("a", "The rain stopped, and then we ate.", false, "Then marks time. It does not say the rain caused lunch."),
          opt("b", "Because the rain stopped, the path dried.", true, "The drying is the effect of the rain stopping."),
          opt("c", "The rain stopped.", false, "One fact. No effect is stated.")
        ]
      }
    },
    {
      id: "paragraph-transitions",
      stage: 5,
      objectives: ["write.transitions"],
      extraReviews: ["colons-semicolons"],
      need: {
        already: "You can write a unified paragraph with details, a cause, and a closing sentence. You also know however is a transitional word, not a coordinating conjunction.",
        stuck: "Inside a paragraph the reader still has to see how the next sentence relates. therefore and however point in opposite directions. The wrong one does not merely sound odd. It tells the reader the logic is the reverse of what you mean.",
        forces: "You need a transition that matches the relation, not a transition stuck on for style."
      },
      question: "What relation does the next sentence actually have?",
      phenomenon: "The path was icy. ____ the bus waited. The path was icy. ____ the driver kept going.",
      lines: ["The path was icy; therefore, the bus waited.", "The path was icy; however, the driver kept going."],
      contrasts: [
        { text: "therefore, the bus waited", note: "The second sentence is a result." },
        { text: "however, the driver kept going", note: "The second sentence cuts against what the reader expects." }
      ],
      counter: "A transition does not repair a paragraph that has no relation. If the next sentence is about popcorn, however will not make it about the bus. And is a conjunction, not a substitute for a transition that names the logic. You may use both in a longer piece. They are not the same tool.",
      before: [
        {
          id: "tr-choose",
          type: "choose",
          prompt: "The second fact cuts against the first. Which transition is honest?",
          sentence: "The safety talk had already started. ____ Mina was in time to hear the rule about the burner.",
          options: [
            opt("a", "Therefore", false, "Therefore promises a result. Hearing the rule is not the result of missing the start. It is the surprise."),
            opt("b", "However", true, "The reader expects she missed the rule. However marks the turn."),
            opt("c", "For example", false, "The second sentence is not an example of the safety talk starting. It is a contrast.")
          ]
        },
        {
          id: "tr-write",
          type: "write",
          prompt: "Write at least three finished sentences about a garden after rain. Use one of these transitions for a real relation: however, therefore, for example, or then. The transition has to match the logic.",
          placeholder: "Rain soaked the beds. …",
          saveAs: "transition-paragraph",
          spec: { minSentences: 3, includeAny: ["however", "therefore", "for example", "then"] },
          rubric: [
            rub("match", "The transition matches the relation.", "therefore is a result. however is a turn. for example gives an instance. then is time. If the logic is a turn, you did not write therefore."),
            rub("unity", "The sentences stay on the garden after rain.", "The transition is not an excuse to change the subject."),
            rub("hear", "A reader can say the relation in their own words.", "If you cannot, the transition is decoration. Change it.")
          ]
        }
      ],
      rule: "A transitional word tells the reader how the next sentence relates: however for a turn, therefore for a result, for example for an instance, then for time. The word has to match the relation. A transition cannot unify a paragraph that changed the subject.",
      terms: [
        { en: "transition", zh: "过渡" }
      ],
      transfer: {
        id: "tr-transfer",
        type: "choose",
        prompt: "“The lid was tight. ____ the jam did not spill.” Which word is honest?",
        options: [
          opt("a", "However", false, "Not spilling is what a tight lid leads you to expect, not a turn against it."),
          opt("b", "Therefore", true, "Not spilling is the result."),
          opt("c", "For example", false, "The second sentence is the result, not an example of tightness.")
        ]
      },
      reviewBank: {
        id: "tr-review",
        type: "choose",
        prompt: "Which word introduces an example rather than a result?",
        options: [
          opt("a", "therefore", false, "Result."),
          opt("b", "for example", true, "It promises an instance of the statement you just made."),
          opt("c", "however", false, "A turn.")
        ]
      }
    },
    {
      id: "outlines",
      stage: 5,
      objectives: ["write.outline-topical", "write.outline-sentence"],
      need: {
        already: "You can keep a paragraph on one point and show how the next sentence relates.",
        stuck: "A longer piece has more than one point. If you start writing before you know which details belong to which point, the paragraphs will trade details. A topical outline uses short labels. A sentence outline uses full sentences. They are not the same tool, and a detail filed under the wrong point will become a paragraph that breaks unity.",
        forces: "You need both kinds of outline before a research piece or a report will have a path."
      },
      question: "Which details belong under which point, and is the outline in words or in sentences?",
      phenomenon: "A garden piece has three points. The details are already known. They are in the wrong piles.",
      lines: ["I. Mulch slows drying", "II. Mulch is not water", "III. Mulch helps the next rain"],
      contrasts: [
        { text: "Mulch slows drying", note: "A topical label. Not a sentence." },
        { text: "Mulch slows drying because it shades the soil.", note: "A sentence outline states the point as a sentence." }
      ],
      counter: "An outline is not the essay. A topical outline that sneaks in a full paragraph has stopped being an outline. A sentence outline that uses fragments has stopped being a sentence outline. And a beautiful order does not fix a detail under the wrong point: “wood chips two inches deep” develops shading, not the warning that mulch is not a substitute for water.",
      before: [
        {
          id: "out-topical",
          type: "outline",
          mode: "topical",
          prompt: "Build a topical outline. Put the main points in an order a reader can follow: what mulch does to drying, what it cannot do, then what it does for the next rain. File each detail under the point it develops.",
          mains: [
            { id: "m1", text: "Slows drying" },
            { id: "m2", text: "Does not replace water" },
            { id: "m3", text: "Helps the next rain sink in" }
          ],
          mainOrder: ["m1", "m2", "m3"],
          details: [
            { id: "d1", text: "Shade keeps water from leaving the soil quickly", parent: "m1" },
            { id: "d2", text: "About two inches of wood chips", parent: "m1" },
            { id: "d3", text: "The water has to be in the soil already", parent: "m2" },
            { id: "d4", text: "A crust on bare soil blocks the next rain", parent: "m3" }
          ]
        }
      ],
      rule: "A topical outline uses short labels for main points and details. A sentence outline uses full sentences for those same jobs. In both, order is the reader’s path, and a detail belongs under the point it develops. An outline is a plan, not a paragraph.",
      terms: [
        { en: "topical outline", zh: "标题式大纲" },
        { en: "sentence outline", zh: "句子式大纲" }
      ],
      transfer: {
        id: "out-sentence",
        type: "outline",
        mode: "sentence",
        prompt: "The same garden, as a sentence outline. Each item is now a full sentence. Order the main sentences, then file each detail sentence.",
        mains: [
          { id: "m1", text: "Mulch slows the drying of garden soil." },
          { id: "m2", text: "Mulch does not take the place of water." },
          { id: "m3", text: "Mulch helps later rain soak in." }
        ],
        mainOrder: ["m1", "m2", "m3"],
        details: [
          { id: "d1", text: "Shaded soil loses water to the air more slowly.", parent: "m1" },
          { id: "d2", text: "Students still have to water the garden.", parent: "m2" }
        ]
      },
      reviewBank: {
        id: "out-review",
        type: "choose",
        prompt: "Which line belongs in a topical outline rather than a sentence outline?",
        options: [
          opt("a", "Mulch slows drying because it shades the soil.", false, "That is a sentence. It fits a sentence outline."),
          opt("b", "Shade and drying", true, "A label, not a sentence. Topical."),
          opt("c", "Does mulch help?", false, "A question is not a label or a statement of a point.")
        ]
      }
    },
    {
      id: "persuade",
      stage: 5,
      objectives: ["write.fact-opinion", "write.persuasive"],
      extraReviews: ["inference"],
      need: {
        already: "You can outline points, and you can separate a stated fact from an inference.",
        stuck: "A persuasive paragraph asks the reader to adopt an opinion. If you offer only the opinion, the reader has nothing to check. If you offer only facts, you never say what you want the reader to think. An opinion written as a fact is the same failure you already saw with inference.",
        forces: "You need an opinion the reader can find, and facts that actually support it, labeled so the opinion is not disguised."
      },
      question: "Which sentence is an opinion, and which sentence could be checked?",
      phenomenon: "The class should keep the window open during silent reading. The room was 78 degrees at noon.",
      lines: ["The class should keep the window open during silent reading.", "The room was 78 degrees at noon."],
      contrasts: [
        { text: "The class should keep the window open.", note: "Should makes this an opinion. A reader can disagree." },
        { text: "The room was 78 degrees at noon.", note: "A fact. A thermometer could check it. It does not, by itself, tell the reader what to do." }
      ],
      counter: "A fact does not become an opinion because you care about it, and an opinion does not become a fact because you left out “I think.” “This room is unbearable” is an opinion. “Open windows are always healthy” reaches past the evidence. A persuasive paragraph can use one careful inference if you mark it as one. It cannot pretend the inference was measured.",
      before: [
        {
          id: "per-sort",
          type: "classify",
          prompt: "Sort the sentences.",
          bins: [
            { id: "fact", label: "A fact a reader could check" },
            { id: "op", label: "An opinion" },
            { id: "mix", label: "An opinion disguised as a fact" }
          ],
          cards: [
            card("temp", "The room was 78 degrees at noon.", "fact", "Checkable."),
            card("should", "The class should open the window.", "op", "Should signals an opinion."),
            card("un", "The room is unbearable.", "op", "Unbearable is a judgment, not a measurement."),
            card("always", "Hot rooms always ruin reading.", "mix", "Always and ruin smuggle an opinion into a sentence that looks like a fact. The temperature might be a fact. This sentence is not.")
          ]
        },
        {
          id: "per-write",
          type: "write",
          prompt: "Write a persuasive paragraph of at least four finished sentences. Opinion: the class should or should not open the window during silent reading. Include at least one checkable detail (a temperature, a noise, a time, or something people did). Use because or so to connect your reason.",
          placeholder: "The class should …",
          saveAs: "persuasive",
          spec: { minSentences: 4, includeAny: ["because", "so"], includeAll: ["window"] },
          rubric: [
            rub("op", "A reader can point to my opinion.", "should, should not, or a clear request. Not only a list of facts."),
            rub("fact", "At least one detail could be checked by someone who was there.", "A number, a time, a sound, or an action. “It is nice” does not count."),
            rub("fit", "The detail supports the opinion I actually stated.", "A fact about lunch does not support a claim about the window."),
            rub("honest", "I did not write an opinion as if it were a measurement.", "Words such as always and unbearable were either cut or openly treated as judgments.")
          ]
        }
      ],
      rule: "A fact can be checked. An opinion is a judgment or a request, often marked by should or by a value word. A persuasive paragraph states an opinion and supports it with facts that bear on that opinion. Disguising an opinion as a fact does not make it one.",
      terms: [
        { en: "fact", zh: "事实" },
        { en: "opinion", zh: "观点" },
        { en: "persuasive paragraph", zh: "劝说段" }
      ],
      transfer: {
        id: "per-transfer",
        type: "choose",
        prompt: "A garden argument. Which sentence is a fact that could support an opinion about mulch?",
        options: [
          opt("a", "Mulch is the best idea anyone has ever had.", false, "An opinion, and an oversized one."),
          opt("b", "The soil under the mulch was damp at 4 p.m., and the bare soil was dry.", true, "Checkable, and relevant to a mulch opinion."),
          opt("c", "Gardens are important.", false, "An opinion too wide to support a specific claim about mulch.")
        ]
      },
      reviewBank: {
        id: "per-review",
        type: "choose",
        prompt: "“Everyone knows the window should be open.” What is it?",
        options: [
          opt("a", "A fact, because of the word everyone", false, "Everyone knows does not make a judgment checkable."),
          opt("b", "An opinion wearing a fact’s coat", true, "should is the opinion. everyone knows disguises it."),
          opt("c", "An inference from a thermometer", false, "No measurement is in the sentence.")
        ]
      }
    },
    {
      id: "alliteration",
      stage: 5,
      objectives: ["write.alliteration"],
      need: {
        already: "You can choose a specific word instead of a vague one.",
        stuck: "Sometimes the sound is part of the meaning you want the reader to hear. “The weary wind worried the window” repeats a sound. “The wind blew hard on the window” reports the same weather and does not make the reader hear it. Sound can also be a gimmick that hides a missing fact.",
        forces: "You need alliteration as a choice you can make and also refuse, not as a decoration required on every sentence."
      },
      question: "What does the repeated sound do that the plain sentence does not?",
      phenomenon: "Wild wind worried the window. The wind blew hard against the window.",
      lines: ["Wild wind worried the window.", "The wind blew hard against the window."],
      contrasts: [
        { text: "Wild wind worried the window.", note: "The repeated w makes the gusts feel continuous." },
        { text: "The wind blew hard against the window.", note: "Clear, and silent. The reader gets the fact without the sound." }
      ],
      counter: "Alliteration is a beginning sound, not a beginning letter. phone, photo, and fun share /f/ and do not share a letter. cat, city, and cake share the letter c, and city does not share their /k/: city begins with /s/. A checker on this page cannot hear your sentence. It asks you to name the subject, the predicate, and the sound, and to mark that you read aloud. It does not check that those words really are the subject and the predicate, and it does not check the sound. “The old green tree.” can pass the marks if you name tree and green. You still have to see that green is not a predicate. Repeating a sound without news is still a weak sentence.",
      before: [
        {
          id: "al-sounds",
          type: "classify",
          prompt: "Sort by the sound you hear at the beginning, not by the first letter.",
          bins: [
            { id: "f", label: "Begins with /f/" },
            { id: "k", label: "Begins with /k/" },
            { id: "s", label: "Begins with /s/" }
          ],
          cards: [
            card("phone", "phone", "f", "ph spells /f/. The letter p is not the sound."),
            card("photo", "photo", "f", "Same /f/ as phone and as fun."),
            card("fun", "fun", "f", "The letter is f. The sound matches phone, which is not spelled with f."),
            card("cat", "cat", "k", "c spells /k/ here."),
            card("cake", "cake", "k", "Same /k/ as cat."),
            card("city", "city", "s", "The letter is c, as in cat, and the sound is /s/. The same letter does not guarantee the same sound.")
          ]
        },
        {
          id: "al-choose",
          type: "choose",
          prompt: "Which sentence uses a repeated beginning sound and still tells what happened?",
          options: [
            opt("a", "Wild wind worried the window.", true, "The /w/ sound repeats, and the wind does something to the window."),
            opt("b", "Cat, city, cake.", false, "The letter c repeats. city does not begin with the /k/ of cat and cake. There is also no finished news."),
            opt("c", "The wind blew hard against the window.", false, "Clear news, and the beginning sounds are not repeating.")
          ]
        },
        {
          id: "al-write",
          type: "alliteration",
          prompt: "Write about rain on a roof. Name the subject and the predicate yourself, name the beginning sound you are repeating, and mark that you read it aloud. The page cannot hear you. It only checks that the words you named appear, and that you marked the sound and the reading. It does not verify the subject, the predicate, or the pronunciation. “The old green tree.” can pass those marks. You still decide whether it is a complete thought.",
          placeholder: "Rain …"
        }
      ],
      rule: "Alliteration repeats a beginning sound in nearby words. phone, photo, and fun alliterate on /f/. cat and city do not alliterate just because both start with c. Use the sound when it helps the meaning. A sentence that only repeats a sound, with no news, still fails the listener.",
      terms: [
        { en: "alliteration", zh: "头韵" }
      ],
      transfer: {
        id: "al-transfer",
        type: "choose",
        prompt: "A kitchen. Which line is alliteration that still reports an action?",
        options: [
          opt("a", "Spoons struck the steel sink.", true, "Three s sounds, and a real action."),
          opt("b", "Spoons are silver sometimes.", false, "Letters repeat inside a sentence that does not show an action worth hearing."),
          opt("c", "The spoons hit the sink.", false, "Clear, and not alliteration.")
        ]
      },
      reviewBank: {
        id: "al-review",
        type: "choose",
        prompt: "When is alliteration the wrong tool?",
        options: [
          opt("a", "When you want the reader to hear a repeated sound that matches the scene", false, "That is a fair use."),
          opt("b", "When the repeated sound is the only thing the sentence has", true, "Sound cannot substitute for a focus and news."),
          opt("c", "Whenever a sentence is about weather", false, "Weather is a common place for it, not a ban.")
        ]
      }
    },
    {
      id: "friendly-letter",
      stage: 5,
      objectives: ["write.friendly", "write.letter-parts"],
      extraReviews: ["commas"],
      need: {
        already: "You can write a unified paragraph, and you know a friendly greeting ends with a comma.",
        stuck: "A letter is not a paragraph floating on a page. The reader looks for the date, a greeting, the news, a closing, and a name. Miss the comma after the greeting or the date’s shape, and the letter looks unfinished even when the news is clear.",
        forces: "You need the five parts, in order, with the marks that belong to a friendly letter."
      },
      question: "Can the other person tell who wrote, when, and what the news is?",
      phenomenon: "A friendly letter has a heading, a greeting, a body, a closing, and a signature.",
      lines: ["May 3, 2026", "Dear Priya,", "Your friend,", "Mara"],
      contrasts: [
        { text: "Dear Priya,", note: "A friendly greeting ends with a comma." },
        { text: "Dear Ms. Shah:", note: "That colon belongs to a business letter, not this one." }
      ],
      counter: "The body still has to be real sentences. A perfect heading with “Hey what’s up” in the middle fails the letter for a different reason. The closing needs a comma: “Your friend,” not “Your friend.” The signature is your name, not a second closing.",
      before: [
        {
          id: "fl-letter",
          type: "letter",
          kind: "friendly",
          prompt: "Write a friendly letter to a cousin about a hot day in a school garden. Use a real date shape, a comma after the greeting, at least two finished sentences of news, a comma after the closing, and your name.",
          saveAs: "friendly-letter",
          spec: { kind: "friendly" },
          rubric: [
            rub("news", "The body tells the cousin something that happened.", "A place, an action, or a result. Not only “How are you?”"),
            rub("one", "The body stays on that day in the garden.", "Unity still applies inside a letter."),
            rub("voice", "The greeting and closing sound like a letter to a cousin, not a complaint to a company.", "Dear Priya and Your friend fit. Dear Sir or Madam does not.")
          ]
        }
      ],
      rule: "A friendly letter has five parts: the heading (place optional, date required here as Month Day, Year), the greeting with a comma, the body, the closing with a comma, and the signature. The body follows the same sentence and paragraph standards as the rest of the course.",
      terms: [
        { en: "heading", zh: "信头" },
        { en: "greeting", zh: "称呼" },
        { en: "closing", zh: "结尾敬语" },
        { en: "signature", zh: "签名" }
      ],
      transfer: {
        id: "fl-transfer",
        type: "choose",
        prompt: "Which closing fits a friendly letter?",
        options: [
          opt("a", "Your friend,", true, "A comma, and a closing a cousin could receive."),
          opt("b", "Your friend:", false, "A colon is the business greeting’s mark, not the closing’s."),
          opt("c", "Sincerely yours", false, "Possible as words, and missing the comma this course requires after a closing.")
        ]
      },
      reviewBank: {
        id: "fl-review",
        type: "choose",
        prompt: "Where does the date go in the friendly letter you practiced?",
        options: [
          opt("a", "In the heading, before the greeting", true, "The reader sees when the letter was written before the news."),
          opt("b", "After the signature", false, "The signature ends the letter."),
          opt("c", "Inside the greeting, instead of a comma", false, "The greeting still needs its comma.")
        ]
      }
    },
    {
      id: "notes-cards",
      stage: 5,
      objectives: ["write.postcard", "write.thankyou"],
      need: {
        already: "You can write a friendly letter with all five parts.",
        stuck: "A postcard has almost no room and often no full heading. A thank-you note that says only “Thanks for the gift” does not tell the giver you remember what it was or what you did with it. The short forms fail in opposite ways: one is cramped, the other is vague.",
        forces: "You need a postcard that still carries one piece of news, and a thank-you note that names the gift and a use."
      },
      question: "What can a short note leave out, and what must it still say?",
      phenomenon: "A postcard from a bus trip. A thank-you note for a sketchbook.",
      lines: ["Wish you were here is not news.", "Thank you for the sketchbook. I drew the oak behind the garden."],
      contrasts: [
        { text: "The cedar trees at the park were taller than the bus.", note: "One picture. A postcard can hold that." },
        { text: "Thanks for the present.", note: "The giver cannot tell which present, or whether you used it." }
      ],
      counter: "A postcard is not a friendly letter squeezed into bad handwriting. It can omit the full heading. It cannot omit the person you are writing to and one specific piece of news. A thank-you note keeps a greeting, a body, a closing, and a signature. Naming the gift is not bragging. It is how the giver knows the note is for this gift.",
      before: [
        {
          id: "pc",
          type: "letter",
          kind: "postcard",
          prompt: "Write a postcard to a grandparent from a state park. Name the person. In the message, mention the cedars or the trail so the card is not a blank greeting.",
          saveAs: "postcard",
          spec: { kind: "postcard", includeAny: ["cedar", "trail", "park"] },
          rubric: [
            rub("who", "The card names a real person, not “whom it may concern.”", "A grandparent’s name or a clear family name."),
            rub("one", "The message has one picture or event.", "A tree, a trail, a weather fact. Not three topics."),
            rub("room", "I did not try to include a full letter heading.", "A postcard can skip the inside address and still work.")
          ]
        },
        {
          id: "ty",
          type: "letter",
          kind: "thankyou",
          prompt: "Write a thank-you note for a sketchbook. Name the sketchbook. Say what you drew or how you used it. Greeting with a comma, closing with a comma, and your name.",
          saveAs: "thankyou",
          spec: { kind: "thankyou", gift: "sketchbook", useAny: ["drew", "draw", "used", "sketched", "tried", "filled", "opened", "carried"] },
          rubric: [
            rub("gift", "The gift is named.", "sketchbook, not “the thing.”"),
            rub("use", "I said what I did with it.", "A verb of use, not only “I like it.”"),
            rub("person", "The note sounds like it is to the giver.", "The greeting names them or a real relationship.")
          ]
        }
      ],
      rule: "A postcard needs a receiver and a specific piece of news. It does not need a full letter heading. A thank-you note names the gift and a use or a specific moment, and it keeps a greeting, a body, a closing, and a signature.",
      terms: [
        { en: "postcard", zh: "明信片" },
        { en: "thank-you note", zh: "感谢便条" }
      ],
      transfer: {
        id: "nc-transfer",
        type: "choose",
        prompt: "Which thank-you sentence does the job?",
        options: [
          opt("a", "Thank you for the gift.", false, "The giver cannot tell which gift."),
          opt("b", "Thank you for the gloves. I wore them while I watered the garden.", true, "The gift and the use are both there."),
          opt("c", "Gloves are useful in winter.", false, "No thanks, and no sign you received these gloves.")
        ]
      },
      reviewBank: {
        id: "nc-review",
        type: "choose",
        prompt: "What may a postcard leave out that a friendly letter includes?",
        options: [
          opt("a", "The person you are writing to", false, "Then nobody knows who the card is for."),
          opt("b", "A full heading with a date line", true, "The card is short. One piece of news still has to be there."),
          opt("c", "Any news at all", false, "“Hi” is not a postcard. It is an empty card.")
        ]
      }
    },
    {
      id: "book-report",
      stage: 5,
      objectives: ["write.book-report", "write.character", "write.book-checklist", "write.summary", "meta.book-count"],
      passage: story,
      extraReviews: ["paragraph-unity"],
      need: {
        already: "You can write a paragraph with a topic sentence, details, and unity.",
        stuck: "A book report asks for two different jobs at once: what happened, and what a person is like. “Mara is kind” is a label. The story showed her getting off early and leaving before the thanks finished. A summary that only says “it was good” never tells the plot. A summary that copies every sentence is not a summary. And a short story printed on this page is not a book you read. Practicing the two jobs here does not fill the five reports.",
        forces: "You need a summary of the events and a character sketch built from actions. Then you need to know which piece of work is the practice, and which piece is a report on a whole book."
      },
      question: "What did the person do, and what happened — and is this page the book report itself?",
      phenomenon: "The short story is on this page. Mara is not described with the word kind. The actions are the evidence. The five book reports are a different assignment: five books you have read.",
      lines: ["She got off two stops early.", "She did not read the pages.", "She left before he finished thanking her."],
      contrasts: [
        { text: "Mara is kind.", note: "A label. The reader got your judgment, not a person." },
        { text: "Mara left before Luis finished thanking her.", note: "An action. The reader can decide what it shows." },
        { text: "The Blue Notebook is great. Mara is kind.", note: "A first draft. great and kind are a feeling and a label. A reader still cannot say what happened." },
        { text: "Mara found Luis Ortega’s notebook on the bus and left before he finished thanking her.", note: "The revised draft. The label is gone. Two events from the story are in. A reader can see the change. Spelling was not the problem." },
        { text: "Mara found Luis Ortega’s notebook under the bus seat. She got off two stops early and returned it to him at the bakery. She left before he finished thanking her, then went home without mentioning the notebook at dinner.", note: "The final draft. It adds where the notebook was, the two stops, the bakery, and the quiet dinner. Each of those is in the story. The draft is longer because those facts were missing, not because longer is better." }
      ],
      counter: "A character sketch may include a careful judgment after the actions, not instead of them. “Kind” beside three actions is different from “kind” alone. This course will not fail you for using a judging word if the actions are there. A summary leaves out turns that do not change the story and keeps the ones that do. Do not invent a scene that is not in the story. Accuracy is part of the writing. Two paragraphs about “The Blue Notebook” are practice on a short story. They are not a book report. A book report names a book you read and the person who wrote it, tells what happens in that book, and shows a character by what that person does. The five saved reports are that work. This page cannot tell whether you read the book. Writing the practice story five times would not make five reports.",
      before: [
        {
          id: "br-which",
          type: "choose",
          prompt: "What is the writing on this page for?",
          options: [
            opt("a", "It replaces the five book reports, because a short story is a kind of book.", false, "A short story printed here is the practice text. A book report is about a book you read, with that book’s title and author. Five copies of this story are not five reports."),
            opt("b", "It practices the two jobs a book report uses: what happened, and what a person did. The five reports, each on a book you read, are saved separately.", true, "Summary and character come first, on a text you can check. The five reports use those jobs on books this page does not contain."),
            opt("c", "It is a book report because it can be two paragraphs long.", false, "Length does not turn a practice story into a report on a book.")
          ]
        },
        {
          id: "br-model",
          type: "choose",
          prompt: "The first draft is “The Blue Notebook is great. Mara is kind.” Which next draft is a revision?",
          options: [
            opt("a", "The Blue Notebook is really great. Mara is very kind.", false, "really and very only make the same opinion louder. A reader still cannot say what happened."),
            opt("b", "Mara found Luis Ortega’s notebook on the bus and left before he finished thanking her.", true, "The opinion and the label became events from the story. That is a change a reader can see."),
            opt("c", "The Blue Notebook is grate. Mara is kinde.", false, "Those are spelling changes. The report still does not say what happened.")
          ]
        },
        {
          id: "br-final",
          type: "choose",
          prompt: "The revised draft is “Mara found Luis Ortega’s notebook on the bus and left before he finished thanking her.” Which final draft is more complete and still faithful to the story?",
          options: [
            opt("a", "Mara is wonderfully, amazingly, truly kind, and the notebook is the best notebook.", false, "More praise is still a label. Length did not add an event."),
            opt("b", "Mara found Luis Ortega’s notebook under the bus seat. She got off two stops early and returned it to him at the bakery. She left before he finished thanking her, then went home without mentioning the notebook at dinner.", true, "The seat, the two stops, the bakery, and the quiet dinner are in the story. The final draft adds those missing facts. It does not invent a new ending."),
            opt("c", "Mara flew the notebook to a castle and was crowned queen.", false, "None of that is in the story. A complete report can still be unfaithful.")
          ]
        },
        {
          id: "br-summary-choice",
          type: "choose",
          prompt: "Which sentence belongs in a summary of this story?",
          options: [
            opt("a", "Mara returned Luis Ortega’s notebook to the bakery and left before he finished thanking her.", true, "That is the plot’s spine. A reader who has not read the story can see what happened."),
            opt("b", "Mara is a wonderful person and the story is great.", false, "An opinion with no event. The reader still does not know what happened."),
            opt("c", "Mara counted sidewalk cracks, which is the main event.", false, "That detail is in the story and it is not the main event. A summary that promotes it hides the return of the notebook.")
          ]
        },
        {
          id: "br-sketch",
          type: "write",
          prompt: "Write a character sketch of Mara in at least three finished sentences. Use what she did. You may judge her only after an action is on the page. Do not invent scenes.",
          placeholder: "Mara …",
          saveAs: "mara-sketch",
          spec: { minSentences: 3, includeAny: ["mara"] },
          rubric: [
            rub("act", "At least two actions come from the story.", "Getting off early, not reading the pages, leaving early, or staying quiet at dinner. The machine did not judge this. A verb on a list would not prove the sketch either."),
            rub("acc", "I did not invent a scene.", "If I was not sure, I cut the sentence."),
            rub("label", "Any judging word sits next to an action.", "Kind, shy, or brave alone does not show her.")
          ]
        },
        {
          id: "br-report",
          type: "write",
          prompt: "Practice the two jobs on this short story. Write a title line, a summary of what happened, the character shown by actions, and a closing thought. At least two paragraphs, separated by a blank line. The story’s title is “The Blue Notebook.” This piece is not one of the five book reports. Those name a book you read and its author, and they are saved on the book-report page.",
          placeholder: "The Blue Notebook\n\n",
          saveAs: "book-report",
          spec: { minSentences: 5, minParagraphs: 2, includeAny: ["notebook", "Mara"] },
          rubric: [
            rub("sum", "The summary tells the main event: she returns the notebook.", "A reader who skipped the story could retell that much."),
            rub("char", "Mara is shown by action, not only by a label.", "The sketch’s standard still applies."),
            rub("acc", "The events match the story.", "No new ending, no extra characters."),
            rub("form", "A title is visible, and the paragraphs are separated.", "The checklist is this list. I used it on the draft, not after I was done looking.")
          ]
        }
      ],
      rule: "This page practices two jobs a book report needs: a summary of what happened, and a character shown by actions. The text here is a short story, not a whole book, so the writing you do here is not one of the five book reports. A book report names a book you read and its author, tells what happens in that book without copying it, and shows a character by actions. On the book-report page each of the five reports keeps three separate pieces: a first draft, a revised draft, and a final report. The earlier piece stays on the page while you write the next one, so you can see what changed. A revision replaces a label or a bare opinion with events. The model’s first draft says the story is great and Mara is kind. The revised draft says she found Luis Ortega’s notebook on the bus and left before he finished thanking her. The final draft adds the bus seat, the two early stops, the bakery, and the dinner where she does not mention the notebook. Those facts are in the story. The draft is longer because they were missing, not because longer is better. Adding really, or fixing a spelling, is not that change. Changing the final report clears the checklist, because the list was about the pages you just replaced. The page cannot tell whether you read the book, and it does not score the prose. Liking the story is optional. Accuracy to the text you are writing about is not.",
      terms: [
        { en: "summary", zh: "梗概" },
        { en: "character sketch", zh: "人物速写" },
        { en: "writing process", zh: "写作过程" }
      ],
      transfer: {
        id: "br-transfer",
        type: "write",
        prompt: "A new scene, not the notebook story. Write at least two finished sentences showing Mr. Okonkwo by what he did. The scene: he set a splitting bag down, stopped a rolling orange with his foot, and waved cars through before he picked it up.",
        placeholder: "Mr. Okonkwo …",
        saveAs: "okonkwo-sketch",
        spec: { minSentences: 2, includeAny: ["okonkwo", "orange"] },
        rubric: [
          rub("act", "I used an action from the scene.", "The bag, the orange, the foot, or the wave. The machine did not judge this."),
          rub("new", "I did not copy Mara’s story into this sketch.", "Different person, different actions.")
        ]
      },
      reviewBank: {
        id: "br-review",
        type: "choose",
        prompt: "Which line is a summary rather than a reaction?",
        options: [
          opt("a", "I loved every page.", false, "A reaction. No event."),
          opt("b", "Mara returns a lost notebook and will not stay for the thanks.", true, "The plot, compressed."),
          opt("c", "Notebooks are blue.", false, "Not this story’s event, and not always true.")
        ]
      }
    },
    {
      id: "business-email",
      stage: 5,
      objectives: ["write.business", "write.email"],
      extraReviews: ["colons-semicolons"],
      need: {
        already: "You can write a friendly letter, a postcard, and a thank-you note.",
        stuck: "A business letter is not a friendly letter with bigger words. It needs an inside address and a greeting that ends with a colon. An email adds an address and a subject line. “Hi” in the subject tells the reader nothing about whether to open it. The body still has to say what you want.",
        forces: "You need both forms, because the parts are not the same set."
      },
      question: "What does this reader need before the body, and what mark does the greeting take?",
      phenomenon: "A letter to a park office asking about a trail closure. An email to a librarian asking whether a book is in.",
      lines: ["Dear Ms. Cole:", "To: ada@cedarlibrary.example", "Subject: Is River Notes checked in?"],
      contrasts: [
        { text: "Dear Ms. Cole:", note: "Business greeting, colon." },
        { text: "Subject: Is River Notes checked in?", note: "The subject says the matter. The reader can file the message before reading the body." }
      ],
      counter: "An email is not an excuse to drop sentences. The body still needs finished sentences and a request the reader can act on. The inside address of a business letter includes a city and a state separated by a comma. A friendly “Dear Priya,” inside a business letter mixes the two forms.",
      before: [
        {
          id: "biz",
          type: "letter",
          kind: "business",
          prompt: "Write a business letter to a park office. Ask whether the cedar trail is open on Saturday. Include a date, an inside address with a city and state, a greeting with a colon, a body of at least two sentences, a closing with a comma, and your name.",
          saveAs: "business-letter",
          spec: { kind: "business" },
          rubric: [
            rub("ask", "The body asks a question the office can answer.", "Open or closed, Saturday, the cedar trail. Not “How are you?”"),
            rub("tone", "The words are polite and direct.", "No slang greeting, no insult about the park."),
            rub("facts", "I did not invent a closure.", "I asked. I did not report a fact I do not have.")
          ]
        },
        {
          id: "em",
          type: "letter",
          kind: "email",
          prompt: "Write an email to a librarian asking whether the book River Notes is on the shelf. Use a real-looking address ending in .example, a subject line that states the matter, a greeting, at least two sentences, a closing, and your name.",
          saveAs: "email-librarian",
          spec: { kind: "email" },
          rubric: [
            rub("sub", "The subject line names the book or the request.", "A reader can tell what the email wants without opening a mystery."),
            rub("ask", "The body asks the question.", "Shelf, checked in, or available."),
            rub("sent", "The sentences are finished.", "An email is still writing.")
          ]
        }
      ],
      rule: "A business letter has a heading, an inside address, a greeting that ends with a colon, a body, a closing with a comma, and a signature. An email has an address, a subject line that states the matter, a greeting, a body, a closing, and a name. Both make a request the reader can act on.",
      terms: [
        { en: "inside address", zh: "信内地址" },
        { en: "subject line", zh: "主题行" }
      ],
      transfer: {
        id: "be-transfer",
        type: "choose",
        prompt: "Which subject line helps a librarian?",
        options: [
          opt("a", "Hi", false, "The reader learns nothing."),
          opt("b", "River Notes — is it on the shelf?", true, "The book and the question are both in the subject."),
          opt("c", "Question", false, "Too wide to file or to answer.")
        ]
      },
      reviewBank: {
        id: "be-review",
        type: "choose",
        prompt: "Which greeting belongs on the business letter, not the friendly one?",
        options: [
          opt("a", "Dear Priya,", false, "Friendly comma, and a first name with no reason to be formal."),
          opt("b", "Dear Ms. Cole:", true, "Colon, and a title with a name."),
          opt("c", "Hey Cole", false, "Not a business greeting.")
        ]
      }
    },
    {
      id: "research",
      stage: 5,
      objectives: ["write.research", "write.prelim", "write.notes", "write.bib", "write.final-outline", "write.drafts", "meta.library-building"],
      extraReviews: ["outlines"],
      need: {
        already: "You can build a topical outline and a sentence outline, and you can write a report that stays accurate to a text.",
        stuck: "A research piece has to carry facts you did not watch yourself. If you start the draft before an outline, the notes have nowhere to go. If the notes copy the source, you have not made them yours. If the paper never names the source, the reader cannot check you. A library search is not something this page can do for you.",
        forces: "You need the path: a narrow question, a preliminary outline, notes in your own words, bibliography cards, a final outline, and three drafts. The sources here are printed on the page so the path can be practiced without pretending you visited a library."
      },
      question: "How do you carry someone else’s fact into your own paragraph without hiding where it came from?",
      phenomenon: "Three short sources about mulch and water. The question is narrower than “gardens.”",
      lines: [
        "How does mulch help a school garden keep water?",
        "Amina Cole, “Soil That Keeps a Drink,” Madison: Field Notes Press, 2019",
        "Luis Ortega, “Mulch and Shade,” 2021",
        "Priya Shah, “A Garden After Rain,” 2018"
      ],
      contrasts: [
        { text: "Write about gardens.", note: "Too wide. Any fact fits, so no fact has a job." },
        { text: "How does mulch help a school garden keep water?", note: "Narrow enough that each source either helps or does not." },
        { text: "Shaded soil loses water to the air more slowly than bare soil.", note: "Those are Cole’s words. In a paper they need quotation marks and her name. They are not a note." },
        { text: "Soil kept in the shade dries more slowly than soil left bare.", note: "Same fact, your words. It is still Cole’s fact, so the draft names her beside that sentence." }
      ],
      counter: "These three cards are practice. They are not your library search. Your own question, sources, bibliography cards, notes, outlines, and three drafts are saved on the library research page. Copying five words in a row from a source is one warning, not a test of plagiarism and not a test of a good paraphrase. “Shaded dirt loses moisture to the atmosphere more slowly than naked ground” shares no five-word run with Cole and is still her sentence with the nouns swapped. A quotation keeps the source’s exact words inside quotation marks and names the author. A paraphrase rebuilds the sentence and keeps the fact, and it still names the author beside that fact. Three surnames at the end do not cite anything. Five finished sentences in one block are not five paragraphs. A five-paragraph shape — introduction, three body points, closing — is a school form. Longer essays in the world do not always have three body paragraphs. You are practicing this form, not learning that every essay must have five paragraphs forever. A source can mention gardens and still fail your question: a page about flower color does not answer how mulch keeps water.",
      before: [
        {
          id: "rs-question",
          type: "choose",
          prompt: "Which question is narrow enough for these three sources?",
          options: [
            opt("a", "How does everything in nature work?", false, "No source list could answer it, and these three do not try."),
            opt("b", "How does mulch help a school garden keep water?", true, "Each source has a fact that can sit under that question."),
            opt("c", "What color is mulch?", false, "None of the sources are about color. A narrow question still has to match the sources.")
          ]
        },
        {
          id: "rs-prelim",
          type: "outline",
          mode: "topical",
          prompt: "Preliminary outline, made before the notes are polished. Order the three points, then file each detail.",
          mains: [
            { id: "m1", text: "Slows drying" },
            { id: "m2", text: "Does not replace watering" },
            { id: "m3", text: "Helps later rain" }
          ],
          mainOrder: ["m1", "m2", "m3"],
          details: [
            { id: "d1", text: "Shade slows water loss", parent: "m1" },
            { id: "d2", text: "Water must already be in the soil", parent: "m2" },
            { id: "d3", text: "Mulch softens a crust so rain can sink", parent: "m3" }
          ]
        },
        {
          id: "rs-own",
          type: "choose",
          prompt: "Cole wrote: “Shaded soil loses water to the air more slowly than bare soil.” You are writing a note, which is a paraphrase. Which line is the note?",
          options: [
            opt("a", "Shaded soil loses water to the air more slowly.", false, "Those are still Cole’s words in a row. A shorter copy is not a paraphrase. Without quotation marks it also pretends the wording is yours."),
            opt("b", "Soil that is shaded gives up its water more slowly than soil left open to the air.", true, "The fact is Cole’s. The wording is yours. When this fact reaches the draft, her name has to sit beside it."),
            opt("c", "Mulch makes every garden beautiful.", false, "The words are yours, and the claim is not Cole’s. A paraphrase still has to carry the source’s fact.")
          ]
        },
        {
          id: "rs-swap",
          type: "choose",
          prompt: "Cole wrote: “Shaded soil loses water to the air more slowly than bare soil.” Which note is a paraphrase? The five-word check would accept both a and b.",
          options: [
            opt("a", "Shaded dirt loses moisture to the atmosphere more slowly than naked ground.", false, "The nouns were swapped and the sentence frame is still Cole’s. Missing a five-word copy does not make the note yours. Passing that check is not proof of a paraphrase."),
            opt("b", "Bare soil dries faster than soil kept in the shade.", true, "The comparison is still Cole’s: bare soil dries faster, so shaded soil loses water more slowly. No new fact is added. The wording is not hers. Her name still has to sit beside the sentence. The five-word check is not what makes this a paraphrase."),
            opt("c", "Mulch always saves a garden from drought.", false, "That claim is not in Cole’s sentence. A new opinion is not a paraphrase.")
          ]
        },
        {
          id: "rs-blocks",
          type: "choose",
          prompt: "Which piece is the five-paragraph form you are practicing?",
          options: [
            opt("a", "Five sentences, one after another, with no blank line.", false, "The checker can count five sentences and still see one block. A paragraph break here is a blank line, and the point has to change. Five sentences do not prove five paragraphs."),
            opt("b", "An introduction, three body points, and a closing, with a blank line between them.", true, "The blank lines are what a checker can see. You still check that each block has its own point. The checker cannot."),
            opt("c", "The names Cole, Ortega, and Shah on the last line.", false, "Names are not paragraphs, and a list of names is not a citation.")
          ]
        },
        {
          id: "rs-cite",
          type: "choose",
          prompt: "Which sentence ties a source to a claim?",
          options: [
            opt("a", "Cole, Ortega, and Shah.", false, "Three surnames and no fact. The checker can see the names and still cannot see a citation."),
            opt("b", "Cole reports that soil in the shade dries more slowly than bare soil.", true, "The name sits on Cole’s fact. That is the tie you have to make. The checker only notices that the name appears."),
            opt("c", "Gardens are important, according to people.", false, "No author, and the claim is an opinion the sources did not make.")
          ]
        },
        {
          id: "rs-notes",
          type: "notes",
          prompt: "Take one note from each source. A note is one finished sentence that rebuilds the fact. Swapping soil for dirt inside the source’s sentence is still too close, even when five words in a row have changed. A quotation would keep the source’s words inside quotation marks. The checker can catch a five-word copy. It will accept a synonym swap, and that acceptance is not a judgment that the paraphrase works.",
          sources: [
            { id: "cole", title: "Soil That Keeps a Drink", author: "Amina Cole", text: "A layer of mulch shades the soil. Shaded soil loses water to the air more slowly than bare soil. In a school garden, wood chips about two inches deep are enough to show the difference after one hot day." },
            { id: "ortega", title: "Mulch and Shade", author: "Luis Ortega", text: "Mulch does not water a garden by itself. It protects water that is already in the soil. Students who measure dampness under mulch and on bare ground usually find the covered soil wetter by evening." },
            { id: "shah", title: "A Garden After Rain", author: "Priya Shah", text: "After a rain, uncovered soil can crust. A mulch layer softens that crust so water can sink in on the next rain. The garden still needs someone to check that the mulch is not piled against plant stems." }
          ]
        },
        {
          id: "rs-card",
          type: "card",
          prompt: "Make a bibliography card for Amina Cole’s source. The facts are: Author Amina Cole. Title Soil That Keeps a Drink. City Madison. Publisher Field Notes Press. Year 2019. Put each fact in its own field. The note was yours. These facts are the source’s.",
          fields: [
            { id: "author", label: "Author", expect: "Amina Cole", miss: "The author is Amina Cole." },
            { id: "title", label: "Title", expect: "Soil That Keeps a Drink", miss: "The title is Soil That Keeps a Drink." },
            { id: "city", label: "City", expect: "Madison", miss: "The city is Madison. Do not put the publisher in this field." },
            { id: "publisher", label: "Publisher", expect: "Field Notes Press", miss: "The publisher is Field Notes Press. It is not part of the city." },
            { id: "year", label: "Year", expect: "2019", miss: "The year is 2019." }
          ]
        },
        {
          id: "rs-final-outline",
          type: "outline",
          mode: "sentence",
          prompt: "Final outline, in sentences, after the notes. Same three points, now stated so a paragraph could open on each one.",
          mains: [
            { id: "m1", text: "Mulch slows drying by shading the soil." },
            { id: "m2", text: "Mulch protects water but does not replace it." },
            { id: "m3", text: "Mulch helps the next rain sink in." }
          ],
          mainOrder: ["m1", "m2", "m3"],
          details: [
            { id: "d1", text: "About two inches of wood chips can show the difference in a day.", parent: "m1" },
            { id: "d2", text: "Students still need to water.", parent: "m2" },
            { id: "d3", text: "Mulch should not be piled against the stems.", parent: "m3" }
          ]
        },
        {
          id: "rs-d1",
          type: "write",
          prompt: "First draft. Five paragraphs, with a blank line between them: an introduction that states how mulch helps a school garden keep water, three body paragraphs, and a closing. Five sentences in one block are not five paragraphs. The checker counts end marks and blank lines. It does not know whether each block has its own point. If you keep a source’s exact words, put them in quotation marks and name the author. A paraphrase does not take quotation marks. It still belongs to the person who reported the fact, and a synonym swap of that person’s sentence is not yet a paraphrase.",
          placeholder: "Mulch helps a school garden keep water.\n\n",
          saveAs: "research-draft-1",
          spec: { minSentences: 5, minParagraphs: 5, includeAny: ["mulch"] },
          rubric: [
            rub("q", "The introduction states the question’s answer in a sentence.", "Not only the word mulch."),
            rub("three", "Each body paragraph has its own point.", "Drying, watering, and later rain are the three you outlined."),
            rub("own", "I am not looking at a copied sentence from the source.", "If a line sounds like Cole, Ortega, or Shah, say it another way.")
          ]
        },
        {
          id: "rs-d2",
          type: "write",
          prompt: "Second draft. Change something a reader could notice: a vague verb, a missing cause, a paragraph in the wrong order, or a sentence that copied a source. Keep five paragraphs. The check only verifies that this draft is not identical to the first and that it is still a five-paragraph piece. It does not grade the prose.",
          placeholder: "Second draft…",
          saveAs: "research-draft-2",
          spec: { minSentences: 5, minParagraphs: 5, includeAny: ["mulch"], differFromWriting: "research-draft-1" },
          rubric: [
            rub("change", "I can point to the change I made.", "Name it to yourself: a verb, an order, a fact, a transition."),
            rub("sources", "A fact that came from a source is still accurate after the change.", "I did not “improve” a fact into something the source did not say."),
            rub("path", "The three body points are still there.", "A revision that deletes the question is not a revision.")
          ]
        },
        {
          id: "rs-final",
          type: "write",
          prompt: "Final draft. Five paragraphs. Put Cole beside the shade fact, Ortega beside the fact that mulch does not replace water, and Shah beside the next rain or the stems. The checker only sees that the three names appear, that there are five paragraphs, and that this draft is not a copy of the second. It cannot see whether each name sits beside the right fact. You check that. Keep the focus on mulch and water.",
          placeholder: "Final draft…",
          saveAs: "research-final",
          spec: { minSentences: 5, minParagraphs: 5, includeAny: ["mulch"], sourcesMention: ["Cole", "Ortega", "Shah"], differFromWriting: "research-draft-2" },
          rubric: [
            rub("name", "Each source is named next to a fact that source could support. The checker did not verify this.", "Cole on shade, Ortega on water that is already there, Shah on the next rain or the stems."),
            rub("close", "The last paragraph closes the question and does not start a new topic.", "No sudden turn to a favorite plant unless it answers the question."),
            rub("infer", "Any inference is marked as one.", "“Mulch may…” is different from “Mulch always…”")
          ]
        }
      ],
      rule: "The research path is a question narrow enough that a source can answer it or fail it, a preliminary outline, notes that rebuild each fact, bibliography cards with the source’s author, title, and publication facts, a final outline, a first draft, a second draft that changes something a reader could notice, and a final draft that puts each author beside the claim that source supports. A quotation keeps the words and the quotation marks. A paraphrase keeps the fact and changes the sentence, not only the nouns. Five words in a row are one copying warning. They do not prove plagiarism, and their absence does not prove a paraphrase. Five sentences do not prove five paragraphs. Three surnames do not prove a citation. The checker can see names, blank lines, and a five-word copy. It cannot see whether a claim is warranted or a source is reliable. The five-paragraph shape is the school form you are practicing. The sources on this page stand in for a library search; they do not replace one.",
      terms: [
        { en: "bibliography card", zh: "书目卡" },
        { en: "preliminary outline", zh: "初步大纲" },
        { en: "final draft", zh: "定稿" }
      ],
      transfer: {
        id: "rs-transfer",
        type: "card",
        prompt: "A new source, same card habit. Author: Elena Voss. Title: Stem Clearance. Year: 2020. City: Boise.",
        fields: [
          { id: "author", label: "Author", expect: "Elena Voss", miss: "Elena Voss." },
          { id: "title", label: "Title", expect: "Stem Clearance", miss: "Stem Clearance." },
          { id: "year", label: "Year", expect: "2020", miss: "2020." },
          { id: "city", label: "City", expect: "Boise", miss: "Boise." }
        ]
      },
      reviewBank: {
        id: "rs-review",
        type: "choose",
        prompt: "When do you make the preliminary outline?",
        options: [
          opt("a", "After the final draft, as a decoration", false, "Then it cannot guide the notes or the draft."),
          opt("b", "Before the notes are turned into paragraphs", true, "It is a path for the reading, not a souvenir."),
          opt("c", "Instead of a bibliography card", false, "The card does a different job: it records the source.")
        ]
      }
    },
    {
      id: "capstone",
      stage: 5,
      objectives: ["sent.fragment-runon", "word.inference", "meta.quiz-count"],
      extraReviews: ["broken-sentences", "usage-pairs", "friendly-letter"],
      need: {
        already: "You can build a sentence, mark its jobs, punctuate it, choose an honest word, and carry a fact into a paragraph or a letter.",
        stuck: "A real message often arrives with several failures at once. “the dogs bowl is full its noon the dog is sick” crashes a possessive, a missing boundary, a contraction, and an overclaim. Fixing one layer leaves the listener with the other layers.",
        forces: "The last piece of work is the course’s question again: can another person tell what you meant, and what you did not yet have the right to claim?"
      },
      question: "What can the other person know when you stop writing?",
      phenomenon: "A neighbor left this note about a dog. It does not yet hold.",
      lines: ["the dogs bowl is full its noon the dog is sick"],
      contrasts: [
        { text: "The dog’s bowl is full. It is noon.", note: "Two facts the note can actually support, once the mechanics are repaired." },
        { text: "The dog is sick.", note: "The leap. A full bowl at noon does not state an illness." }
      ],
      counter: "Clear sentences can still carry a false claim. The goal is not a tidy overclaim. It is a message the neighbor can use: what you observed, and, if you infer, a word such as may that keeps the inference in its place.",
      before: [
        {
          id: "cap-edit",
          type: "edit",
          prompt: "Repair the note into stated facts only. One dog owns the bowl. Do not keep the sickness claim.",
          start: "the dogs bowl is full its noon the dog is sick",
          answers: [
            "The dog's bowl is full. It is noon.",
            "The dog's bowl is full at noon."
          ],
          why: "One owner, a finished boundary, and no illness the words did not state.",
          miss: "Capital, dog's, a real sentence boundary, and no claim that the dog is sick."
        },
        {
          id: "cap-write",
          type: "write",
          prompt: "Write a short message to the neighbor. At least three finished sentences. State the full bowl. If you mention any reason, mark it with may or might. Do not write that the dog is sick as a fact.",
          placeholder: "The dog's bowl …",
          saveAs: "capstone-message",
          spec: { minSentences: 3, includeAny: ["bowl"] },
          rubric: [
            rub("fact", "The full bowl is stated as a fact.", "The neighbor can check that sentence against the kitchen."),
            rub("may", "Any reason or illness is marked with may or might, or it is absent.", "I did not write “The dog is sick” as a fact."),
            rub("act", "The neighbor could act or could decide not to act.", "A message that only says “dog” does not help. A time, a place, or a request does.")
          ]
        }
      ],
      rule: "A message works when the other person can tell what you observed, what you are asking, and what you are only guessing. Mechanics, sentence boundaries, honest words, and the refusal to disguise an inference are one job, not four subjects.",
      terms: [],
      transfer: {
        id: "cap-transfer",
        type: "edit",
        prompt: "A different kitchen. Repair the facts. Several dogs share one bowl in this sentence? No: one dog, one bowl, and the water is the fact. Do not add a reason.",
        start: "the dogs water dish is empty its evening",
answers: [
            "The dog's water dish is empty. It is evening."
          ],
        why: "Ownership, a boundary, and the two facts. No invented cause.",
        miss: "The dog's water dish is empty. It is evening."
      },
      reviewBank: {
        id: "cap-review",
        type: "choose",
        prompt: "Which message can a neighbor use?",
        options: [
          opt("a", "Dog thing happened.", false, "No fact, no time, no request."),
          opt("b", "The dog's bowl is still full at noon, so the dog may not have eaten.", true, "A fact, and an inference marked with may."),
          opt("c", "The dog is sick and also the cat and also the bus.", false, "Claims stacked on a fact that was never written.")
        ]
      }
    }
  ];
});
