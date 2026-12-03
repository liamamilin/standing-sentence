(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.stage1 = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function opt(id, text, ok, why) { return { id: id, text: text, ok: ok, why: why }; }
  function card(id, text, bin, why) { return { id: id, text: text, bin: bin, why: why }; }

  return [
    {
      id: "three-lines",
      stage: 1,
      objectives: ["sent.thought"],
      question: "What does each line actually tell another person?",
      phenomenon: "Same dog. Three lines. The only change is how much news you hand over.",
      lines: ["The dog.", "The dog is sleeping.", "The dog is sleeping under the table."],
      contrasts: [
        { text: "The dog.", note: "The other person knows the focus, and nothing you know about it." },
        { text: "The dog is sleeping.", note: "The other person can picture a finished fact." }
      ],
      counter: "The third line adds a place, but the thought was already complete before the place arrived. Length is not what finishes a thought. “Under the old table by the door.” is long and still only a place.",
      before: [
        {
          id: "three-sort",
          type: "classify",
          prompt: "Sort the lines by what the other person actually knows when you stop talking.",
          bins: [
            { id: "focus", label: "Only a focus" },
            { id: "news", label: "A focus, plus news about it" },
            { id: "place", label: "That same news, plus a place" }
          ],
          cards: [
            card("dog", "The dog.", "focus", "This names the focus and stops. There is no news yet."),
            card("sleep", "The dog is sleeping.", "news", "A focus, and something you know about it: it is sleeping."),
            card("under", "The dog is sleeping under the table.", "place", "The sleeping is already news. Under the table only adds where.")
          ]
        },
        {
          id: "three-earliest",
          type: "choose",
          prompt: "Which line is the earliest complete thought? The other person can hold it without asking what you know about the focus.",
          options: [
            opt("a", "The dog.", false, "The other person knows which thing you might mean, and still does not know what you know about it."),
            opt("b", "The dog is sleeping.", true, "This is the first line that pairs a focus with news. The thought is complete here."),
            opt("c", "The dog is sleeping under the table.", false, "This is also complete, but it is not the earliest. The place is extra. Completeness happened in the line before it.")
          ]
        }
      ],
      rule: "If you have a focus and you know something about that focus, you can form a complete thought. Naming the focus alone does not tell the other person what you know. Extra detail can come after the thought is already complete.",
      terms: [],
      transfer: {
        id: "three-transfer",
        type: "choose",
        prompt: "New setting: a storm, not a dog. Which line is the earliest complete thought?",
        options: [
          opt("a", "The thunder.", false, "Thunder is only the focus. The listener is still waiting for news."),
          opt("b", "The thunder rattled the windows.", true, "Focus plus news. The listener can picture what the thunder did."),
          opt("c", "The thunder rattled the windows after midnight.", false, "Also complete, and later than it needed to be. After midnight adds when. It does not create the thought.")
        ]
      },
      reviewBank: {
        id: "three-review",
        type: "classify",
        prompt: "A lunchbox this time. What does each line give the listener?",
        bins: [
          { id: "focus", label: "Only a focus" },
          { id: "news", label: "Focus plus news" },
          { id: "place", label: "News plus a place" }
        ],
        cards: [
          card("l1", "The lunchbox.", "focus", "A thing, and no news about it."),
          card("l2", "The lunchbox is open.", "news", "The listener now knows something about the lunchbox."),
          card("l3", "The lunchbox is open on the bus seat.", "place", "Open was already the news. The bus seat adds where.")
        ]
      }
    },
    {
      id: "finished-thought",
      stage: 1,
      objectives: ["sent.definition"],
      extraReviews: [],
      need: {
        already: "You can tell that “The dog.” only names a focus, and that “The dog is sleeping.” tells something about that focus.",
        stuck: "A longer line can still leave the other person waiting. “Because the dog is sleeping” already contains a focus and news, and it is not finished.",
        forces: "You need a way to tell a finished thought from a piece that only leans on a result you never gave. Length will not decide it."
      },
      question: "When has the thought actually finished?",
      phenomenon: "Some lines are short and finished. Some are long and still waiting. The listener’s question is the test: can I hold this, or am I still asking “and then what?”",
      lines: ["The dog is sleeping.", "Because the dog is sleeping.", "Under the old wooden table by the kitchen door."],
      contrasts: [
        { text: "The dog is sleeping.", note: "The listener can stop. A fact has landed." },
        { text: "Because the dog is sleeping.", note: "Because promises a result. The result never comes." }
      ],
      counter: "“Under the old wooden table by the kitchen door.” has more words than “The dog is sleeping.” It still fails. It is only a place. A fragment can be long.",
      before: [
        {
          id: "finish-choose",
          type: "choose",
          prompt: "Someone says one line and stops. Which line can the listener hold without asking for the rest?",
          options: [
            opt("a", "The dog is sleeping.", true, "Focus and news, and no word left leaning. The listener is not waiting."),
            opt("b", "Because the dog is sleeping.", false, "Because opens a reason. The listener is still waiting for what happened because of it."),
            opt("c", "Under the old wooden table by the kitchen door.", false, "This is longer, and it is only a place. Nothing is said about a focus."),
            opt("d", "Sleeping under the table.", false, "Sleeping needs to be tied to a focus. Right now it is a loose piece of news.")
          ]
        },
        {
          id: "finish-compose",
          type: "compose",
          prompt: "Keep the reason “because the dog is sleeping,” and add the result so the listener is not left waiting. Example shape: Because the dog is sleeping, the house stayed quiet.",
          placeholder: "Because the dog is sleeping, …",
          spec: {
            minWords: 7,
            includeAll: ["because", "dog"],
            includeVerb: ["stayed", "closed", "tiptoed", "whispered", "waited", "left", "dimmed", "stopped"],
            mustHaveComma: true
          }
        }
      ],
      rule: "A sentence has already said a complete thought. A fragment only names a piece, or starts a reason and leaves the result out. The listener’s wait is the test, not the number of words.",
      terms: [
        { en: "sentence", zh: "句子" },
        { en: "fragment", zh: "残句" }
      ],
      transfer: {
        id: "finish-transfer",
        type: "choose",
        prompt: "A school hallway, not a dog. Which line is a sentence?",
        options: [
          opt("a", "When the bell rang.", false, "When opens a time and never gives the event. The listener waits."),
          opt("b", "The bell rang.", true, "Focus and news. The listener can stop."),
          opt("c", "Lining up at the door.", false, "An action is floating. Who lined up?")
        ]
      },
      reviewBank: {
        id: "finish-review",
        type: "choose",
        prompt: "A science table. Which line is a sentence?",
        options: [
          opt("a", "After the water boiled.", false, "After leans on an event you did not give."),
          opt("b", "The water boiled.", true, "The focus did something. The thought is finished."),
          opt("c", "Boiling on the burner.", false, "Boiling is not yet said about a focus.")
        ]
      }
    },
    {
      id: "subject-predicate",
      stage: 1,
      objectives: ["sent.subject-predicate", "pos.noun-subject"],
      need: {
        already: "You can tell a finished sentence from a fragment. “The dog is sleeping.” holds. “Because the dog is sleeping.” does not.",
        stuck: "Knowing that a sentence is finished still does not show which words name the focus and which words carry the news. If those two parts are tangled, you cannot yet repair a sentence that lost one of them.",
        forces: "You have to be able to point at the part the sentence is about, and the part that says something about it."
      },
      question: "Which words name the focus, and which words carry the news?",
      phenomenon: "The sentence is finished. Its inside is still unmarked.",
      lines: ["The dog is sleeping under the table."],
      contrasts: [
        { text: "The dog", note: "If you stop here, the listener has a focus and no news." },
        { text: "is sleeping under the table", note: "If you start here, the news has no focus. Sleeping under the table does not say who." }
      ],
      counter: "The word dog by itself is not the whole focus of this sentence: the listener needs The dog. And sleeping is not the whole news: under the table rides with the news. You are marking the two big parts first, not the single most important word.",
      before: [
        {
          id: "sp-mark",
          type: "mark",
          prompt: "Mark one part, check it, then mark the other.",
          tokens: ["The", "dog", "is", "sleeping", "under", "the", "table."],
          tasks: [
            {
              prompt: "Which words name what this sentence is about?",
              indexes: [0, 1],
              okWhy: "The dog is the focus. Everything else is news about that dog.",
              missWhy: "The focus is The dog. Leaving out The, or stopping after only one of those words, hands the listener a thinner focus than the sentence used.",
              extraWhy: "Those extra words tell what the dog is doing or where. They are news, not the focus."
            },
            {
              prompt: "Which words say something about the dog?",
              indexes: [2, 3, 4, 5, 6],
              okWhy: "is sleeping under the table is the news. The news is larger than the word sleeping.",
              missWhy: "The news runs from is through table. Sleeping alone drops the place that came with it.",
              extraWhy: "The dog is what the news is about. It is not part of the news."
            }
          ]
        }
      ],
      rule: "Every sentence you have met so far splits into what it is about and what it says about that. The news is often more than one word. In “My sister burned the toast,” sister is the focus and burned the toast is the news. burned is the verb inside that news. The predicate is the whole news, not the verb alone. A noun can do the job of naming the focus.",
      terms: [
        { en: "subject", zh: "主语" },
        { en: "predicate", zh: "谓语（整段消息，不只是动词）" }
      ],
      transfer: {
        id: "sp-transfer",
        type: "mark",
        prompt: "A kitchen sentence. Mark the subject, then the predicate.",
        tokens: ["My", "sister", "burned", "the", "toast."],
        tasks: [
          {
            prompt: "What is the sentence about?",
            indexes: [0, 1],
            okWhy: "My sister is the subject. Toast is not what the sentence is about; toast is part of what she did.",
            missWhy: "Include both My and sister.",
            extraWhy: "burned the toast is what the sentence says about the sister."
          },
          {
            prompt: "What does it say about her?",
            indexes: [2, 3, 4],
            okWhy: "burned the toast is the predicate.",
            missWhy: "The predicate includes the toast, not only burned.",
            extraWhy: "My sister is the subject."
          }
        ]
      },
      reviewBank: {
        id: "sp-review",
        type: "mark",
        prompt: "A river after rain. Subject, then predicate.",
        tokens: ["The", "river", "flooded", "the", "path."],
        tasks: [
          { prompt: "Subject?", indexes: [0, 1], okWhy: "The river is the subject.", missWhy: "The focus is The river.", extraWhy: "flooded the path is news." },
          { prompt: "Predicate?", indexes: [2, 3, 4], okWhy: "flooded the path is the predicate.", missWhy: "Include the path.", extraWhy: "The river is the subject." }
        ]
      }
    },
    {
      id: "simple-complete",
      stage: 1,
      objectives: ["sent.complete-subject-predicate", "sent.simple-subject-verb"],
      need: {
        already: "You can split “The dog is sleeping under the table” into the subject The dog and the predicate is sleeping under the table.",
        stuck: "That split fails when the focus wears extra words. In “The old dog from next door is sleeping under the table,” marking only dog throws away which dog. Marking only sleeping throws away the helper and the place.",
        forces: "You need the one word the focus hangs on, and the whole focus; the verb core, and the whole news."
      },
      question: "What is the one word the focus hangs on, and what is the whole focus?",
      phenomenon: "The old dog from next door is sleeping under the table.",
      lines: ["The old dog from next door is sleeping under the table."],
      contrasts: [
        { text: "dog", note: "The word the focus hangs on. It does not say which dog." },
        { text: "The old dog from next door", note: "The whole focus, including which dog." }
      ],
      counter: "from next door cannot be the subject by itself. It only tells which dog. And under the table cannot be the verb. It only tells where the sleeping happens.",
      before: [
        {
          id: "sc-mark",
          type: "mark",
          prompt: "Four marks on one sentence. Check each before the next.",
          tokens: ["The", "old", "dog", "from", "next", "door", "is", "sleeping", "under", "the", "table."],
          tasks: [
            { prompt: "Which one word does the focus hang on?", indexes: [2], okWhy: "dog is the simple subject. old and from next door only tell which dog.", missWhy: "The focus hangs on dog.", extraWhy: "That word narrows the dog, or it belongs to the news." },
            { prompt: "Which words are the whole subject?", indexes: [0, 1, 2, 3, 4, 5], okWhy: "The old dog from next door is the complete subject.", missWhy: "The complete subject includes the words that tell which dog.", extraWhy: "is sleeping under the table is the news, not part of the subject." },
            { prompt: "Which words are the verb core (the helper and the main verb)?", indexes: [6, 7], okWhy: "is sleeping is the simple predicate. is helps sleeping.", missWhy: "Both is and sleeping are the verb core.", extraWhy: "under the table tells where. It is not part of the verb core." },
            { prompt: "Which words are the whole predicate?", indexes: [6, 7, 8, 9, 10], okWhy: "is sleeping under the table is the complete predicate.", missWhy: "The complete predicate includes the place.", extraWhy: "The old dog from next door is the subject." }
          ]
        }
      ],
      rule: "The simple subject is the word the focus hangs on. The complete subject is that word plus the words that tell which one. The simple predicate is the verb or the verb phrase, the core of the news. The complete predicate is everything the sentence says about the subject, including a place, an object, or a description that belongs to that news. Calling the verb the simple predicate does not make the verb the whole predicate.",
      terms: [
        { en: "simple subject", zh: "简单主语" },
        { en: "complete subject", zh: "完整主语" },
        { en: "simple predicate", zh: "简单谓语" },
        { en: "complete predicate", zh: "完整谓语" }
      ],
      transfer: {
        id: "sc-transfer",
        type: "mark",
        prompt: "A street corner. Mark the simple subject, then the complete subject.",
        tokens: ["The", "red", "bus", "at", "the", "corner", "stopped", "beside", "the", "curb."],
        tasks: [
          { prompt: "Simple subject?", indexes: [2], okWhy: "bus is the word the focus hangs on.", missWhy: "The focus hangs on bus.", extraWhy: "red and at the corner tell which bus. stopped is news." },
          { prompt: "Complete subject?", indexes: [0, 1, 2, 3, 4, 5], okWhy: "The red bus at the corner is the whole subject.", missWhy: "Include the words that tell which bus.", extraWhy: "stopped beside the curb is the predicate." }
        ]
      },
      reviewBank: {
        id: "sc-review",
        type: "mark",
        prompt: "A garden. Simple predicate, then complete predicate.",
        tokens: ["Bees", "were", "working", "inside", "the", "flowers."],
        tasks: [
          { prompt: "Simple predicate (the verb phrase)?", indexes: [1, 2], okWhy: "were working is the verb phrase.", missWhy: "Include the helper were and the main verb working.", extraWhy: "inside the flowers tells where." },
          { prompt: "Complete predicate?", indexes: [1, 2, 3, 4, 5], okWhy: "were working inside the flowers is the whole predicate.", missWhy: "Include the place.", extraWhy: "Bees is the subject." }
        ]
      }
    },
    {
      id: "compound-parts",
      stage: 1,
      objectives: ["sent.compound-subject-verb"],
      need: {
        already: "You can find the simple subject, the complete subject, and the predicate in a sentence with one focus and one verb core.",
        stuck: "The word and does not always mean the same structure. “The dog and the cat are sleeping” is one piece of news about two focuses. “The dog is sleeping and dreaming” is two pieces of news about one focus. “The dog is sleeping, and the cat is watching” is two whole sentences joined.",
        forces: "You have to count focuses and verb cores. Counting the word and is not enough."
      },
      question: "What is and actually joining?",
      phenomenon: "Three sentences use and. The structures are not the same.",
      lines: [
        "The dog and the cat are sleeping.",
        "The dog is sleeping and dreaming.",
        "The dog is sleeping, and the cat is watching."
      ],
      contrasts: [
        { text: "The dog and the cat are sleeping.", note: "Two focuses, one verb core: are sleeping." },
        { text: "The dog is sleeping and dreaming.", note: "One focus, two verb cores: is sleeping and dreaming." }
      ],
      counter: "In “The dog is sleeping, and the cat is watching,” and joins two sentences that could each stand alone. It is not a compound subject and it is not a compound predicate. The comma is a clue that a whole thought ended before and.",
      before: [
        {
          id: "cp-sort",
          type: "classify",
          prompt: "Sort by what and joins.",
          bins: [
            { id: "subj", label: "Two focuses, one verb core" },
            { id: "pred", label: "One focus, two verb cores" },
            { id: "two", label: "Two sentences that could each stand" }
          ],
          cards: [
            card("a", "The dog and the cat are sleeping.", "subj", "dog and cat share are sleeping."),
            card("b", "The dog is sleeping and dreaming.", "pred", "One dog does both sleeping and dreaming."),
            card("c", "The dog is sleeping, and the cat is watching.", "two", "Each side has its own focus and its own verb. You could put a period before and.")
          ]
        },
        {
          id: "cp-mark",
          type: "mark",
          prompt: "Mark only the compound subject.",
          tokens: ["Mina", "and", "her", "brother", "washed", "the", "jars."],
          tasks: [
            {
              prompt: "Which words are the two focuses, including the word that joins them?",
              indexes: [0, 1, 2, 3],
              okWhy: "Mina and her brother is a compound subject. washed the jars is said about both.",
              missWhy: "Both Mina and her brother belong to the subject, and so does and.",
              extraWhy: "washed the jars is the predicate, not part of the subject."
            }
          ]
        }
      ],
      rule: "A compound subject is two or more focuses joined by and or or, sharing one verb core. A compound predicate is two or more verb cores sharing one subject. If each side has its own subject and its own verb, you have joined two sentences, not just two subjects or two verbs.",
      terms: [
        { en: "compound subject", zh: "并列主语" },
        { en: "compound predicate", zh: "并列谓语" }
      ],
      transfer: {
        id: "cp-transfer",
        type: "choose",
        prompt: "A field in the wind. What is and joining in “The wind and the rain bent the corn”?",
        options: [
          opt("a", "Two focuses sharing one verb core", true, "wind and rain both did the bending. One verb: bent."),
          opt("b", "One focus doing two actions", false, "There is only one verb core, bent. Rain is not an action."),
          opt("c", "Two sentences", false, "The rain does not have its own verb. bent belongs to both focuses.")
        ]
      },
      reviewBank: {
        id: "cp-review",
        type: "choose",
        prompt: "What is and joining in “The class gathered the jars and labeled them”?",
        options: [
          opt("a", "A compound subject", false, "There is one focus: the class."),
          opt("b", "A compound predicate", true, "gathered and labeled are two verb cores about the same class."),
          opt("c", "Two full sentences", false, "labeled them has no new subject. The class is still the focus.")
        ]
      }
    },
    {
      id: "four-kinds",
      stage: 1,
      objectives: ["sent.kinds", "sent.imperative-you"],
      need: {
        already: "You can find subjects and predicates, including a compound subject or a compound predicate.",
        stuck: "The same news can be handed over in different ways, and one of those ways hides the subject. “The dog is sleeping.” tells you. “Is the dog sleeping?” asks you. “Close the gate.” tells you to do it, and never writes the word you.",
        forces: "If you demand a written subject in every complete sentence, you will call a real command a fragment."
      },
      question: "How is this thought being handed to the other person?",
      phenomenon: "One situation, four ways of speaking. The last one does not write its subject.",
      lines: ["The dog is sleeping.", "Is the dog sleeping?", "The dog is finally sleeping!", "Close the gate."],
      contrasts: [
        { text: "The dog is sleeping.", note: "News, offered as a fact." },
        { text: "Close the gate.", note: "A request. The subject you is understood, not written." }
      ],
      counter: "“Close the gate.” is a complete sentence. It is not a fragment just because no subject is written. The subject of a command is usually the omitted you. An imperative does not need a spoken subject to be finished.",
      before: [
        {
          id: "kind-sort",
          type: "classify",
          prompt: "Sort each line by the job it is doing for the listener.",
          bins: [
            { id: "dec", label: "Tells a fact" },
            { id: "int", label: "Asks" },
            { id: "exc", label: "Bursts with feeling" },
            { id: "imp", label: "Tells someone to do something" }
          ],
          cards: [
            card("d", "The dog is sleeping.", "dec", "A fact, in a calm voice. It ends with a period."),
            card("q", "Is the dog sleeping?", "int", "The listener is supposed to answer."),
            card("e", "The dog is finally sleeping!", "exc", "The fact arrives with a burst. The end mark shows the feeling."),
            card("c", "Close the gate.", "imp", "Someone is being told to act. The you is not on the page.")
          ]
        },
        {
          id: "kind-you",
          type: "choose",
          prompt: "Who is the subject of “Close the gate”?",
          options: [
            opt("a", "The gate", false, "The gate receives the action. It is not the one being told."),
            opt("b", "You, even though you is not written", true, "A command is aimed at the listener. The subject you is usually omitted, and the sentence is still complete."),
            opt("c", "Nobody. A command has no subject, so it is a fragment.", false, "Missing from the page is not the same as missing from the sentence. The listener knows who is being told.")
          ]
        }
      ],
      rule: "A declarative sentence states. An interrogative sentence asks. An exclamatory sentence shows strong feeling. An imperative sentence gives a command or a request. The subject of an imperative is usually the omitted you, so a written subject is not a requirement of every complete sentence.",
      terms: [
        { en: "declarative sentence", zh: "陈述句" },
        { en: "interrogative sentence", zh: "疑问句" },
        { en: "exclamatory sentence", zh: "感叹句" },
        { en: "imperative sentence", zh: "祈使句" }
      ],
      transfer: {
        id: "kind-transfer",
        type: "classify",
        prompt: "A kitchen. Sort the lines.",
        bins: [
          { id: "dec", label: "Tells a fact" },
          { id: "int", label: "Asks" },
          { id: "exc", label: "Bursts with feeling" },
          { id: "imp", label: "Tells someone to act" }
        ],
        cards: [
          card("a", "The soup is ready.", "dec", "A fact."),
          card("b", "Is the soup ready?", "int", "A question."),
          card("c", "The soup is boiling over!", "exc", "A fact shouted."),
          card("d", "Stir the soup.", "imp", "A command. You is understood.")
        ]
      },
      reviewBank: {
        id: "kind-review",
        type: "choose",
        prompt: "Is “Pass the ruler.” a fragment?",
        options: [
          opt("a", "Yes. It has no written subject.", false, "The subject you is understood. Commands work this way."),
          opt("b", "No. It is an imperative sentence whose subject is you.", true, "The listener knows who should pass the ruler."),
          opt("c", "No. Ruler is the subject.", false, "The ruler does not do the passing. It is what gets passed.")
        ]
      }
    },
    {
      id: "broken-sentences",
      stage: 1,
      objectives: ["sent.fragment-runon"],
      need: {
        already: "You can recognize a finished sentence, a subject and a predicate, and a command whose subject you is not written.",
        stuck: "Two new failures look alike if you only hunt for periods. “Sleeping under the table.” has a period and is still a fragment. “The dog is sleeping the cat is awake.” has two thoughts and no working boundary, so they crash.",
        forces: "You need to repair both failures: finish a piece that cannot stand, and separate thoughts that have been smashed together."
      },
      question: "Is this one finished thought, a piece, or two thoughts crashed together?",
      phenomenon: "A period does not make a fragment into a sentence. A missing boundary lets two sentences become a run-on.",
      lines: ["Sleeping under the table.", "The dog is sleeping the cat is awake.", "The dog is sleeping."],
      contrasts: [
        { text: "Sleeping under the table.", note: "A period, and still no focus. The listener asks who." },
        { text: "The dog is sleeping the cat is awake.", note: "Two focuses, two verbs, and no boundary. The listener cannot see where one thought ended." }
      ],
      counter: "“The dog is sleeping, the cat is awake.” adds a comma and is still a run-on. A comma cannot join two sentences by itself. That crash is sometimes called a comma splice. It needs a period, or a comma plus a coordinating conjunction.",
      before: [
        {
          id: "broken-sort",
          type: "classify",
          prompt: "Sort each line.",
          bins: [
            { id: "frag", label: "Fragment" },
            { id: "run", label: "Run-on" },
            { id: "ok", label: "One finished sentence" }
          ],
          cards: [
            card("f", "Sleeping under the table.", "frag", "The news has no subject. A period did not finish it."),
            card("r", "The dog is sleeping the cat is awake.", "run", "Two sentences are jammed together."),
            card("s", "The dog is sleeping.", "ok", "One subject, one predicate, one boundary."),
            card("c", "Close the gate.", "ok", "A command. You is understood, so this is not a fragment.")
          ]
        },
        {
          id: "broken-repair",
          type: "classify",
          prompt: "Which repairs of “The dog is sleeping the cat is awake” actually hold?",
          bins: [
            { id: "holds", label: "The listener can see both thoughts" },
            { id: "fails", label: "Still broken" }
          ],
          cards: [
            card("p", "The dog is sleeping. The cat is awake.", "holds", "Two sentences. Each one stands."),
            card("a", "The dog is sleeping, and the cat is awake.", "holds", "A comma plus and joins two sentences without crashing them."),
            card("n", "The dog is sleeping the cat is awake.", "fails", "Nothing shows where the first thought ended."),
            card("m", "The dog is sleeping, the cat is awake.", "fails", "A comma alone cannot join two sentences.")
          ]
        }
      ],
      rule: "A fragment is missing a piece the listener needs, often the subject or the predicate, or it is a dependent piece left alone. A run-on smashes two sentences together. Repair a run-on by separating the sentences, or by joining them with a comma and a coordinating conjunction. A comma by itself is not a join.",
      terms: [
        { en: "run-on sentence", zh: "连写句" },
        { en: "comma splice", zh: "逗号拼接" }
      ],
      transfer: {
        id: "broken-transfer",
        type: "edit",
        prompt: "A path after rain. Repair this so the listener gets two clear thoughts. A period, or a comma plus and, will work.",
        start: "the rain stopped the path stayed muddy",
        answers: [
          "The rain stopped. The path stayed muddy.",
          "The rain stopped, and the path stayed muddy."
        ],
        why: "Each repair gives the rain its own thought and the path its own thought.",
        miss: "The listener still cannot see the boundary, or a capital or end mark is missing. Try two sentences, or a comma plus and."
      },
      reviewBank: {
        id: "broken-review",
        type: "choose",
        prompt: "A locker at school. Which line is a fragment?",
        options: [
          opt("a", "The locker stuck.", false, "Subject and predicate. It stands."),
          opt("b", "Because the locker stuck.", true, "Because leaves the result out. The listener waits."),
          opt("c", "The locker stuck, and the bell rang.", false, "Two sentences joined legally.")
        ]
      }
    }
  ];
});
