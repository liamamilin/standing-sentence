(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.stage2 = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function opt(id, text, ok, why) { return { id: id, text: text, ok: ok, why: why }; }
  function card(id, text, bin, why) { return { id: id, text: text, bin: bin, why: why }; }

  return [
    {
      id: "inverted",
      stage: 2,
      objectives: ["sent.inverted"],
      extraReviews: ["subject-predicate"],
      need: {
        already: "You can mark the subject and the predicate when the focus comes first, as in “The dog is sleeping under the table.” You can also tell a fragment from a run-on.",
        stuck: "The first word is not always the subject. In “Is the dog sleeping?” the sentence opens with the verb. In “Under the table slept the dog,” it opens with a place. If you always grab the opening words, you mark the wrong focus.",
        forces: "You need to find the verb first and then ask who or what is doing it, even when that focus comes later."
      },
      question: "When the usual order flips, where is the subject?",
      phenomenon: "Questions and some statements put the news, or a piece of the news, before the focus.",
      lines: ["Is the dog sleeping?", "Under the porch slept a fox.", "Down came the rain."],
      contrasts: [
        { text: "The dog is sleeping.", note: "Focus first, then the verb. This is the order you already know." },
        { text: "Is the dog sleeping?", note: "The helper comes first. The focus, dog, is still the subject." }
      ],
      counter: "In “Under the porch slept a fox,” under the porch is not the subject. A place cannot be what slept. The fox slept. The opening phrase only tells where.",
      before: [
        {
          id: "inv-mark-q",
          type: "mark",
          prompt: "Find the simple subject. Do not assume it is the first word.",
          tokens: ["Is", "the", "dog", "sleeping?"],
          tasks: [
            {
              prompt: "Which word is the simple subject?",
              indexes: [2],
              okWhy: "dog is the subject. Is and sleeping are the verb phrase, split around the subject.",
              missWhy: "Ask who is sleeping. The dog is.",
              extraWhy: "Is and sleeping are verbs. the only points at the dog."
            }
          ]
        },
        {
          id: "inv-mark-place",
          type: "mark",
          prompt: "A porch at dusk. Mark the simple subject.",
          tokens: ["Under", "the", "porch", "slept", "a", "fox."],
          tasks: [
            {
              prompt: "Who or what slept?",
              indexes: [5],
              okWhy: "fox is the subject. It comes after the verb slept.",
              missWhy: "The sleeper is the fox, not the porch.",
              extraWhy: "Under the porch tells where. slept is the verb."
            }
          ]
        }
      ],
      rule: "In inverted order the subject is not in its usual place before the verb. Questions often split the verb phrase around the subject. A sentence can also open with a place or a direction. Find the verb, then find who or what the verb is about.",
      terms: [
        { en: "inverted order", zh: "倒装语序" }
      ],
      transfer: {
        id: "inv-transfer",
        type: "choose",
        prompt: "A science lab. What is the simple subject of “On the windowsill sat two jars”?",
        options: [
          opt("a", "windowsill", false, "The windowsill is a place. It did not sit."),
          opt("b", "jars", true, "The jars sat. The place comes first; the subject comes after the verb."),
          opt("c", "sat", false, "sat is the verb, not the focus.")
        ]
      },
      reviewBank: {
        id: "inv-review",
        type: "choose",
        prompt: "What is the simple subject of “Down came the rain”?",
        options: [
          opt("a", "Down", false, "Down tells the direction. It is not what came."),
          opt("b", "came", false, "came is the verb."),
          opt("c", "rain", true, "The rain came. The subject follows the verb.")
        ]
      }
    },
    {
      id: "there-here",
      stage: 2,
      objectives: ["sent.there"],
      extraReviews: ["inverted"],
      need: {
        already: "You can find a subject that comes after the verb, as in “Under the porch slept a fox.”",
        stuck: "Some openers are not even part of the news. In “There is a dog under the table,” there is not under the table, and there is not the dog. It holds the subject’s usual spot without being the subject. “Here is your coat” works the same way.",
        forces: "If you mark there or here as the subject, agreement and meaning both slip. The real focus is the word that comes after the verb."
      },
      question: "What is there doing at the start of the sentence?",
      phenomenon: "There and here can open a sentence without naming the focus.",
      lines: ["There is a dog under the table.", "Here is your coat.", "There were two frogs in the bucket."],
      contrasts: [
        { text: "A dog is under the table.", note: "The focus, a dog, sits in the ordinary place." },
        { text: "There is a dog under the table.", note: "There fills the opening. The focus is still a dog." }
      ],
      counter: "There is not always an empty opener. In “There is the park we wanted,” there can point to a place. You test it by asking whether the word after the verb is the real focus. In “There is a dog,” you can usually rewrite it as “A dog is there” and the dog remains the subject. If there itself is the place you mean, the sentence will not rewrite that cleanly.",
      before: [
        {
          id: "there-mark",
          type: "mark",
          prompt: "Mark the simple subject, not the opener.",
          tokens: ["There", "is", "a", "dog", "under", "the", "table."],
          tasks: [
            {
              prompt: "What is the sentence really about?",
              indexes: [3],
              okWhy: "dog is the subject. There only holds the opening. is is the verb.",
              missWhy: "The focus is the dog. There does not name it.",
              extraWhy: "There, is, and under the table are not the focus."
            }
          ]
        },
        {
          id: "there-agree",
          type: "choose",
          prompt: "Which sentence matches the real subject?",
          options: [
            opt("a", "There is two frogs in the bucket.", false, "The subject is frogs, plural. The verb is does not agree with it. There is not the subject, so it cannot force a singular verb."),
            opt("b", "There are two frogs in the bucket.", true, "frogs is the subject. are agrees with frogs. There is only the opener."),
            opt("c", "There are a frog in the bucket.", false, "The subject frog is singular. are does not agree with it.")
          ]
        }
      ],
      rule: "When there or here begins a sentence of this kind, it is not the subject. The subject follows the verb. The verb agrees with that subject, not with there or here.",
      terms: [
        { en: "expletive there", zh: "虚位 there" }
      ],
      transfer: {
        id: "there-transfer",
        type: "choose",
        prompt: "A classroom. What is the subject of “Here are the maps”?",
        options: [
          opt("a", "Here", false, "Here opens the sentence. It is not what the sentence is about."),
          opt("b", "are", false, "are is the verb."),
          opt("c", "maps", true, "The maps are here. The subject follows the verb, and it is plural, which is why the verb is are.")
        ]
      },
      reviewBank: {
        id: "there-review",
        type: "choose",
        prompt: "Choose the sentence whose verb agrees with the real subject.",
        options: [
          opt("a", "There was three cracks in the jar.", false, "cracks is plural. was agrees with nothing real here."),
          opt("b", "There were three cracks in the jar.", true, "cracks is the subject. were agrees with it."),
          opt("c", "There were a crack in the jar.", false, "crack is singular.")
        ]
      }
    },
    {
      id: "clauses",
      stage: 2,
      objectives: ["sent.clauses"],
      extraReviews: ["finished-thought"],
      need: {
        already: "You can tell that “Because the dog is sleeping” leaves the listener waiting, and you can find subjects even when the order flips.",
        stuck: "“Because the dog is sleeping” has a subject and a verb, so it looks like a sentence if you only hunt for those two parts. It still cannot stand. “The dog is sleeping” can.",
        forces: "You need a name for a subject-plus-verb group that can stand, and for one that cannot."
      },
      question: "Which subject-plus-verb group can stand alone?",
      phenomenon: "A clause has a subject and a verb. Not every clause is a sentence.",
      lines: ["The dog is sleeping.", "because the dog is sleeping", "Although the gate was open, the dog stayed."],
      contrasts: [
        { text: "The dog is sleeping.", note: "Subject and verb, and the listener can stop." },
        { text: "because the dog is sleeping", note: "Subject and verb, and the listener cannot stop." }
      ],
      counter: "Having a subject and a verb is not enough. A dependent clause borrows its finish from another clause. “Although the gate was open” has a subject and a verb and still cannot be left alone. The dog stayed is the part that can stand. A command such as “Close the gate” is still an independent clause: the subject is the omitted you, so the subject does not have to be written on the page.",
      before: [
        {
          id: "cl-sort",
          type: "classify",
          prompt: "If you said only this group and stopped, what would the listener have?",
          bins: [
            { id: "ind", label: "A thought that can stand" },
            { id: "dep", label: "A thought that still leans" }
          ],
          cards: [
            card("a", "the dog is sleeping", "ind", "No leaning word. The listener can stop."),
            card("b", "because the dog is sleeping", "dep", "because makes the clause lean on a result."),
            card("c", "although the gate was open", "dep", "although signals a contrast you have not given."),
            card("d", "the dog stayed", "ind", "This one can stand. It does not lean.")
          ]
        },
        {
          id: "cl-mark",
          type: "mark",
          prompt: "In the whole sentence, mark only the clause that can stand alone.",
          tokens: ["Although", "the", "gate", "was", "open,", "the", "dog", "stayed."],
          tasks: [
            {
              prompt: "Which words are the independent clause?",
              indexes: [5, 6, 7],
              okWhy: "the dog stayed can stand. The although-clause cannot.",
              missWhy: "The standing clause is the dog stayed.",
              extraWhy: "Although the gate was open leans. It is not the clause that can stand alone."
            }
          ]
        }
      ],
      rule: "A clause has a subject and a verb. An independent clause can stand as a sentence. A dependent clause cannot, because a word such as because, although, when, if, or after makes it lean on another clause.",
      terms: [
        { en: "clause", zh: "分句" },
        { en: "independent clause", zh: "独立分句" },
        { en: "dependent clause", zh: "从属分句" }
      ],
      transfer: {
        id: "cl-transfer",
        type: "choose",
        prompt: "A bus stop. Which group is a dependent clause?",
        options: [
          opt("a", "the bus was late", false, "This can stand. It is independent."),
          opt("b", "when the bus was late", true, "when makes it lean. The listener asks: when the bus was late, what happened?"),
          opt("c", "The bus was late.", false, "This is an independent clause written as a sentence.")
        ]
      },
      reviewBank: {
        id: "cl-review",
        type: "choose",
        prompt: "Which clause can stand alone inside “If the jars crack, the jam spoils”?",
        options: [
          opt("a", "If the jars crack", false, "If makes this clause dependent."),
          opt("b", "the jam spoils", true, "This clause can be a sentence by itself."),
          opt("c", "Neither one", false, "the jam spoils has a subject and a verb and does not lean.")
        ]
      }
    },
    {
      id: "sentence-types",
      stage: 2,
      objectives: ["sent.types"],
      need: {
        already: "You can tell an independent clause from a dependent clause.",
        stuck: "Calling everything “a sentence with and” hides three different buildings. One independent clause is not the same building as two independent clauses, and neither is the same as an independent clause with a dependent clause attached.",
        forces: "You need to count which clauses can stand, because the punctuation and the meaning follow that count."
      },
      question: "How many clauses can stand, and is anything leaning on them?",
      phenomenon: "Three buildings. All of them are grammatical sentences. They are not the same kind.",
      lines: [
        "The dog is sleeping.",
        "The dog is sleeping, and the cat is watching.",
        "The dog is sleeping because the house is quiet."
      ],
      contrasts: [
        { text: "The dog is sleeping.", note: "One independent clause." },
        { text: "The dog is sleeping, and the cat is watching.", note: "Two independent clauses." }
      ],
      counter: "“The dog is sleeping because the house is quiet” has two subjects and two verbs, so it can look compound. It is not. because the house is quiet cannot stand alone. One independent clause plus a dependent clause is a complex sentence. A sentence such as “The dog slept because it was tired, and the cat watched” has two independent clauses and one dependent clause. It is not one of the three types this course asks you to sort. Do not call it simple, and do not ignore the because-clause just so the rest looks compound.",
      before: [
        {
          id: "type-sort",
          type: "classify",
          prompt: "Sort the buildings.",
          bins: [
            { id: "sim", label: "Simple: one independent clause" },
            { id: "cmp", label: "Compound: two or more independent clauses" },
            { id: "cx", label: "Complex: one independent clause plus at least one dependent clause" }
          ],
          cards: [
            card("s", "The dog is sleeping under the table.", "sim", "One subject-verb core. under the table is a phrase, not a clause."),
            card("c", "The dog is sleeping, and the cat is watching.", "cmp", "Two clauses that can each stand, joined by and."),
            card("x", "The dog is sleeping because the house is quiet.", "cx", "because the house is quiet cannot stand alone."),
            card("b", "The dog and the cat are sleeping.", "sim", "A compound subject is still one clause. There is only one verb core.")
          ]
        }
      ],
      rule: "A simple sentence has one independent clause. It may have a compound subject or a compound predicate and still be simple. A compound sentence has two or more independent clauses. A complex sentence has one independent clause and at least one dependent clause.",
      terms: [
        { en: "simple sentence", zh: "简单句" },
        { en: "compound sentence", zh: "并列句" },
        { en: "complex sentence", zh: "复合句" }
      ],
      transfer: {
        id: "type-transfer",
        type: "choose",
        prompt: "A garden. What kind of sentence is “When the frost came, the basil blackened”?",
        options: [
          opt("a", "Simple", false, "There are two clauses, not one."),
          opt("b", "Compound", false, "When the frost came cannot stand alone, so it is not a second independent clause."),
          opt("c", "Complex", true, "One dependent clause and one independent clause: the basil blackened.")
        ]
      },
      reviewBank: {
        id: "type-review",
        type: "choose",
        prompt: "What kind of sentence is “Mina washed the jars and labeled them”?",
        options: [
          opt("a", "Simple, with a compound predicate", true, "One subject, two verbs, one clause."),
          opt("b", "Compound", false, "There is no second subject. and joins verbs, not clauses."),
          opt("c", "Complex", false, "Nothing leans. There is no dependent clause.")
        ]
      }
    },
    {
      id: "diagram-compound",
      stage: 2,
      objectives: ["sent.diagram-compound"],
      need: {
        already: "You can tell a compound sentence from a simple sentence with a compound predicate.",
        stuck: "Saying “there are two clauses” still does not show the join. On a diagram, each independent clause keeps its own baseline. The conjunction does not sit inside either clause as a subject or a verb.",
        forces: "You need a picture that keeps the two baselines apart and puts the conjunction on the join, or the next time you see and you will drop it into the wrong clause."
      },
      question: "Where does each clause sit, and where does the join sit?",
      phenomenon: "The dog barked, and the cat hid.",
      lines: ["The dog barked, and the cat hid."],
      contrasts: [
        { text: "The dog barked", note: "Its own baseline: subject, then verb." },
        { text: "the cat hid", note: "A second baseline. It does not borrow the dog’s verb." }
      ],
      counter: "and is not the subject of the second clause and not an adverb on barked. If you drop and onto a baseline, you have erased the join. The diagram puts the conjunction on a dotted step between the two baselines. The step is only a picture of the relation you already found.",
      before: [
        {
          id: "diag-compound",
          type: "diagram",
          layout: "compound",
          prompt: "Place each word. The two baselines stay separate. The conjunction sits on the join between them.",
          bank: ["dog", "barked", "and", "cat", "hid"],
          slots: [
            { id: "s1", label: "First baseline: subject", accept: ["dog"] },
            { id: "v1", label: "First baseline: verb", accept: ["barked"] },
            { id: "conj", label: "The join, not on either baseline", accept: ["and"] },
            { id: "s2", label: "Second baseline: subject", accept: ["cat"] },
            { id: "v2", label: "Second baseline: verb", accept: ["hid"] }
          ],
          why: "dog | barked, and, cat | hid. Each clause keeps its own subject and verb. and only joins them."
        }
      ],
      rule: "A diagram of a compound sentence gives each independent clause a baseline, split into subject and verb. The coordinating conjunction is written on the step that joins the baselines. The picture does not create the relation. You already saw two clauses that can stand.",
      terms: [
        { en: "diagram", zh: "图解" }
      ],
      transfer: {
        id: "diag-transfer",
        type: "diagram",
        layout: "compound",
        prompt: "A hallway sentence: “The bell rang, but the class waited.” Place the words.",
        bank: ["bell", "rang", "but", "class", "waited"],
        slots: [
          { id: "s1", label: "First subject", accept: ["bell"] },
          { id: "v1", label: "First verb", accept: ["rang"] },
          { id: "conj", label: "Join", accept: ["but"] },
          { id: "s2", label: "Second subject", accept: ["class"] },
          { id: "v2", label: "Second verb", accept: ["waited"] }
        ],
        why: "but joins two independent clauses. It does not belong inside either baseline."
      },
      reviewBank: {
        id: "diag-review",
        type: "choose",
        prompt: "On a diagram of “The wind rose and the tents shook,” where does and go?",
        options: [
          opt("a", "Inside the first baseline, after rose", false, "That would make and look like part of the first predicate."),
          opt("b", "On the join between the two baselines", true, "and is the conjunction that ties two independent clauses."),
          opt("c", "As the subject of the second baseline", false, "tents is the second subject.")
        ]
      }
    },
    {
      id: "wordiness",
      stage: 2,
      objectives: ["sent.wordiness"],
      need: {
        already: "You can see when a sentence has one clause and when it has two, and you can put a compound sentence on two baselines.",
        stuck: "A sentence can be grammatically finished and still waste the listener’s attention. “The dog that is sleeping is a dog that is tired” says no more than “The sleeping dog is tired,” and the extra clauses make the focus harder to find.",
        forces: "Once you can see clauses, you can see which clauses repeat a noun you already named. Cutting them is not the same as cutting news."
      },
      question: "Which words repeat the focus without adding news?",
      phenomenon: "Two sentences report the same fact. One of them makes the listener walk in a circle.",
      lines: [
        "The dog that is sleeping is a dog that is tired.",
        "The sleeping dog is tired."
      ],
      contrasts: [
        { text: "The dog that is sleeping is a dog that is tired.", note: "Three passes over the same dog. The news is only sleeping and tired." },
        { text: "The sleeping dog is tired.", note: "The same news, once." }
      ],
      counter: "Short is not always better. “The dog slept.” drops news if the listener needed to know that the dog was tired. Wordiness means repeated structure with no new fact, not every long sentence. “Because the dog had worked all day, it slept through the storm” is long because the reason is real news.",
      before: [
        {
          id: "wordy-choose",
          type: "choose",
          prompt: "Which sentence gives the listener the news once?",
          options: [
            opt("a", "The dog that is sleeping is a dog that is tired.", false, "that is sleeping and that is a dog repeat the focus. The listener does extra work for the same fact."),
            opt("b", "The sleeping dog is tired.", true, "sleeping and tired are both here. The repeated “a dog that is” is gone."),
            opt("c", "The dog.", false, "This cuts the wordiness and also cuts the news. The listener no longer knows the dog is tired.")
          ]
        },
        {
          id: "wordy-edit",
          type: "edit",
          prompt: "Say this once, keeping both facts: the jars were warm, and the jam set. Cut the circle.",
          start: "The jars that were warm were jars in which the jam was a jam that set.",
          answers: [
            "The warm jars set the jam.",
            "In the warm jars, the jam set.",
            "The jam set in the warm jars."
          ],
          why: "Warm and set both survive. The repeated “jars that were” and “a jam that” do not.",
          miss: "Keep both facts, warm and set, in one clean sentence. End with a period and start with a capital."
        }
      ],
      rule: "Wordiness is structure that repeats a focus without adding news. Cut the circle, not the fact. A long sentence that brings a real reason or a real detail is not wordy just because it is long.",
      terms: [
        { en: "wordiness", zh: "冗辞" }
      ],
      transfer: {
        id: "wordy-transfer",
        type: "choose",
        prompt: "A field note. Which line keeps the news and drops the circle?",
        options: [
          opt("a", "The corn that was bent was corn that the wind had bent.", false, "The corn and the bending are named twice."),
          opt("b", "The wind bent the corn.", true, "Who did it, and what happened, once."),
          opt("c", "The corn.", false, "The wind is gone. That is not a cleaner sentence; it is a fragment of the news.")
        ]
      },
      reviewBank: {
        id: "wordy-review",
        type: "choose",
        prompt: "Which sentence is wordy rather than detailed?",
        options: [
          opt("a", "After the frost, the basil blackened overnight.", false, "The time and the result are both news."),
          opt("b", "The basil that was a plant was a plant that was black.", true, "“a plant that was” repeats the focus and adds nothing."),
          opt("c", "The basil blackened.", false, "Short, and it still gives the news. It is not wordy.")
        ]
      }
    },
    {
      id: "run-together",
      stage: 2,
      objectives: ["sent.run-together"],
      extraReviews: ["clauses"],
      need: {
        already: "You can split a run-on into two sentences or join it with a comma and and. You can also see a dependent clause.",
        stuck: "Some run-together sentences are not two equal facts. “The dog was tired it slept” is a reason and a result smashed together. A period works, but it hides the reason. and works, but it treats the two facts as partners. Neither repair shows that the sleeping happened because of the tiredness.",
        forces: "You need a third repair: open with the reason as a dependent clause, then a comma, then the result."
      },
      question: "How do you show that the first thought is the reason, not a second equal sentence?",
      phenomenon: "The dog was tired it slept.",
      lines: ["The dog was tired it slept."],
      contrasts: [
        { text: "The dog was tired. It slept.", note: "Clear boundary. The reason is only implied." },
        { text: "Because the dog was tired, it slept.", note: "The reason is marked, and a comma follows the introductory clause." }
      ],
      counter: "“Because the dog was tired it slept” still needs the comma after the introductory dependent clause. The conjunction because is not a substitute for that comma. And “The dog was tired, it slept” is the old comma splice. The introductory-word repair has to include both the leaning word and the comma.",
      before: [
        {
          id: "rt-sort",
          type: "classify",
          prompt: "Sort these repairs of “The dog was tired it slept.”",
          bins: [
            { id: "ok", label: "A listener can see the boundary" },
            { id: "bad", label: "Still crashed" }
          ],
          cards: [
            card("p", "The dog was tired. It slept.", "ok", "Two sentences."),
            card("a", "The dog was tired, and it slept.", "ok", "Comma plus and."),
            card("b", "Because the dog was tired, it slept.", "ok", "Introductory dependent clause, then a comma, then the result."),
            card("c", "The dog was tired, it slept.", "bad", "A comma alone is a comma splice."),
            card("d", "Because the dog was tired it slept.", "bad", "The leaning word is there, and the comma after the introductory clause is missing.")
          ]
        },
        {
          id: "rt-compose",
          type: "compose",
          prompt: "Repair “The path was icy the bus waited” by opening with an introductory because-clause and a comma.",
          placeholder: "Because the path was icy, …",
          spec: {
            minWords: 7,
            includeAll: ["because", "path", "bus"],
            includeVerb: ["waited", "stopped", "skidded", "delayed"],
            mustHaveComma: true,
            pattern: "complex"
          }
        }
      ],
      rule: "A run-together sentence can be repaired as two sentences, as a compound sentence with a comma and a coordinating conjunction, or as a complex sentence that opens with a dependent clause. After an introductory dependent clause, put a comma before the independent clause.",
      terms: [
        { en: "introductory clause", zh: "句首从句" },
        { en: "run-together sentence", zh: "粘连句" }
      ],
      transfer: {
        id: "rt-transfer",
        type: "edit",
        prompt: "A kitchen. Repair this with an introductory when-clause and a comma.",
        start: "the timer rang the bread came out",
        answers: ["When the timer rang, the bread came out."],
        why: "when marks the time as dependent, and the comma shows where the main clause starts.",
        miss: "Open with When, put a comma after rang, and finish with the bread coming out."
      },
      reviewBank: {
        id: "rt-review",
        type: "choose",
        prompt: "Which repair of “The creek rose the path closed” makes the cause introductory?",
        options: [
          opt("a", "The creek rose. The path closed.", false, "Clear, but the cause is not marked as a dependent opening."),
          opt("b", "Because the creek rose, the path closed.", true, "Because makes the cause a dependent clause, and the comma follows it."),
          opt("c", "The creek rose, the path closed.", false, "That comma splice is still a run-together sentence.")
        ]
      }
    }
  ];
});
