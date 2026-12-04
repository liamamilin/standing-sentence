export const stage1 = {
  id: 1,
  title: "Making a Thought Stand",
  zh: "让思想站立",
  summary: "Start from one concrete test: can the listener hold your thought without asking 'and then what?'",
  lessons: [
    {
      id: "standing-thought",
      num: 1,
      title: "What Makes a Thought Stand?",
      question: "Why can three words stand on their own while nine words tip over?",
      probe: {
        prompt: "Someone walks in, says ONE of these lines, and stops talking. Which line leaves you waiting for the rest?",
        options: [
          { text: "“The dog is sleeping.”", ok: false, why: "You can picture a finished fact here — nothing is left hanging." },
          { text: "“Because the dog is sleeping under the old wooden table.”", ok: true, why: "Exact bottleneck! It has 9 words, a dog, and an action — yet 'Because' opens a promise whose result never arrives." }
        ]
      },
      tension: {
        already: "You can name a thing ('The dog.') and pile on details ('under the old wooden table').",
        stuck: "Word count lies: nine words with 'Because' still leave the listener asking 'so what happened?'",
        growth: "A thought stands only when a focus meets finished news with no dangling promise word."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Stands",
          sentence: "The dog is sleeping.",
          note: "Focus (the dog) + finished news (is sleeping). The listener can stop."
        },
        {
          kind: "bad",
          tag: "Tips Over",
          sentence: "Because the dog is sleeping under the old wooden table.",
          note: "Nine words long, yet 'Because' promises a result that never arrives."
        }
      ],
      toy: {
        type: "balance",
        title: "Test What Makes the Beam Stand",
        prompt: "Toggle chunks on and off to complete both missions below.",
        tip: "Try turning on ONLY the place detail — it's long, yet the beam still tips!",
        missions: [
          { id: "m-dep", label: "Tip the beam with 'Because'", kinds: ["dep-fragment"] },
          { id: "m-cpx", label: "Land the result so it stands", kinds: ["complex"] }
        ],
        chunks: [
          { id: "sub", text: "Because", role: "subordinator", label: "promise word", defaultOn: false },
          { id: "s", text: "the dog", role: "subject", label: "focus", defaultOn: true },
          { id: "p", text: "is sleeping", role: "predicate", label: "news", defaultOn: false },
          { id: "m", text: "under the oak table", role: "modifier", label: "place", defaultOn: false },
          { id: "c2", text: ", the kitchen stayed quiet.", role: "clause2", label: "result clause", defaultOn: false }
        ]
      },
      rule: "A sentence delivers a complete thought (focus + finished news). A fragment leaves out the focus, the news, or the result promised by a word like 'because' or 'when'.",
      anchor: "The Listener Test: Say it aloud and stop. If your listener asks 'Who?' or 'And then what?', it is a fragment.",
      terms: [
        { en: "sentence", zh: "句子", def: "A word group that expresses a complete, standing thought." },
        { en: "fragment", zh: "残句", def: "An incomplete piece punctuated as if it were a sentence." }
      ],
      transfer: {
        prompt: "A hallway before class. Which line stands on its own?",
        options: [
          { text: "When the brass bell rang across the hall.", ok: false, why: "'When' opens a time promise and never gives the main event." },
          { text: "The brass bell rang.", ok: true, why: "Focus + finished news. Short, yet completely standing." },
          { text: "Lining up quietly beside the painted lockers.", ok: false, why: "Action is floating without a focus doing it." }
        ],
        repair: "Go back to the Balance Lab: turn on 'Because' + 'the dog' + 'is sleeping' without a result clause. Notice how a promise word ('When', 'Because') turns a finished fact into a waiting piece."
      },
      recall: [
        {
          id: "rec-frag-len",
          front: "“Because the storm knocked out the power.”",
          q: "Complete sentence or fragment? Why?",
          back: "Fragment (残句). 'Because' turns a standing clause into a promise that still waits for a main result."
        }
      ]
    },
    {
      id: "subject-predicate",
      num: 2,
      title: "Simple, Complete & Compound Parts",
      question: "Inside a standing sentence, what is the core bone and what is the extra coat?",
      probe: {
        prompt: "In “The red bus at the corner stopped beside the curb,” if you had to boil the whole sentence down to TWO core words that still tell what happened, which pair works?",
        options: [
          { text: "corner / curb", ok: false, why: "Neither 'corner' nor 'curb' did the stopping — they are just location details." },
          { text: "bus / stopped", ok: true, why: "Yes! Everything else ('The red', 'at the corner', 'beside the curb') narrows or colors those two core bones." }
        ]
      },
      tension: {
        already: "You can tell a complete sentence from a fragment.",
        stuck: "Extra modifiers cling to the focus ('at the corner') and 'and' can double either half ('washed and labeled').",
        growth: "Separate the core bone (simple) from the full unit (complete), and check what 'and' is doubling."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Core Bone (Simple)",
          sentence: "bus  |  stopped",
          note: "Simple subject = the one naming word. Simple predicate = the verb (or verb phrase)."
        },
        {
          kind: "warn",
          tag: "Full Unit (Complete)",
          sentence: "The red bus at the corner  |  stopped beside the curb.",
          note: "Complete subject/predicate includes every modifier riding along with that bone."
        }
      ],
      toy: {
        type: "role",
        badge: "Sentence X-Ray",
        title: "Zoom From Full Unit to Core Bone",
        prompt: "Switch views on the same sentence, then test what 'and' is actually joining.",
        scenes: [
          {
            tab: "Simple Subject",
            sentence: "The red bus at the corner stopped beside the curb.",
            target: "bus",
            job: "Simple Subject",
            zh: "简单主语",
            why: "Strip away 'The red' and 'at the corner' — 'bus' is the single word the focus hangs on."
          },
          {
            tab: "Complete Subject",
            sentence: "The red bus at the corner stopped beside the curb.",
            target: "The red bus at the corner",
            job: "Complete Subject",
            zh: "完整主语",
            why: "The focus word plus every word telling which bus."
          },
          {
            tab: "Simple Predicate",
            sentence: "The red bus at the corner has stopped beside the curb.",
            target: "has stopped",
            job: "Simple Predicate (Verb Phrase)",
            zh: "简单谓语",
            why: "The verb core, including any helping verb ('has')."
          },
          {
            tab: "Compound Subject",
            sentence: "Wind and rain rattled the shutters.",
            target: "Wind and rain",
            job: "Compound Subject",
            zh: "并列主语",
            why: "Two focuses sharing one verb ('rattled')."
          },
          {
            tab: "Compound Predicate",
            sentence: "Mina washed and labeled the jars.",
            target: "washed and labeled",
            job: "Compound Predicate",
            zh: "并列谓语",
            why: "One focus doing two verb actions."
          }
        ],
        probe: {
          prompt: "In 'The class gathered the maps and checked the compass,' what is 'and' joining?",
          options: [
            { text: "A compound subject (two focuses)", ok: false, why: "Only one focus ('The class') does both actions." },
            { text: "A compound predicate (two verb cores)", ok: true, why: "'gathered' and 'checked' are two actions sharing one subject." },
            { text: "Two separate sentences", ok: false, why: "'checked the compass' has no new subject of its own." }
          ]
        }
      },
      rule: "The simple subject is the core naming word; the simple predicate is the verb (or verb phrase). The complete subject/predicate includes all attached modifiers. Compound subjects or predicates share the other half of the sentence.",
      anchor: "Find the verb first, then ask 'Who or what [verb]?' — that always lands straight on the simple subject.",
      terms: [
        { en: "simple subject", zh: "简单主语", def: "The main noun or pronoun the sentence is about." },
        { en: "complete predicate", zh: "完整谓语", def: "The verb plus every word that completes or modifies it." },
        { en: "compound subject / predicate", zh: "并列主语 / 并列谓语", def: "Two or more subjects or verbs joined by a conjunction." }
      ],
      transfer: {
        prompt: "What is the simple predicate in 'Bees were humming inside the clover'?",
        options: [
          { text: "humming", ok: false, why: "Don't drop the helper! 'were' is part of the verb phrase." },
          { text: "were humming", ok: true, why: "Helping verb + main verb = the complete verb core (simple predicate)." },
          { text: "were humming inside the clover", ok: false, why: "That is the complete predicate — 'inside the clover' only tells where." }
        ],
        repair: "Re-check the 'Simple Predicate' tab in the X-Ray above: the simple predicate keeps ALL helping verbs ('were humming') while dropping location phrases ('inside the clover')."
      },
      recall: [
        {
          id: "rec-simple-vs-complete",
          front: "“The tall pines along the ridge swayed.”",
          q: "Simple subject vs. complete subject?",
          back: "Simple subject: pines (简单主语). Complete subject: The tall pines along the ridge (完整主语). 'ridge' is inside a prepositional phrase, never the subject."
        }
      ]
    },
    {
      id: "four-moods-and-order",
      num: 3,
      title: "Four Sentence Jobs & Hidden Subjects",
      question: "Where did the subject go in a command, a question, or a 'There is...' opener?",
      probe: {
        prompt: "Look at “Close the gate.” No person is named on the page. Does that make it a fragment?",
        options: [
          { text: "Yes — every complete sentence must write its subject.", ok: false, why: "That's the exact trap! Commands aim straight at the listener ('you') without writing it." },
          { text: "No — the listener already knows who is being told to act.", ok: true, why: "Spot on! Missing from the page is not missing from the thought." }
        ]
      },
      tension: {
        already: "You find the subject near the start of a normal statement.",
        stuck: "Commands ('Close the gate.') omit the subject entirely; questions ('Is the soup hot?') and 'There are three owls.' move the subject after the verb.",
        growth: "Look at the communicative job first — and flip inverted sentences back to normal order to expose the real subject."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Hidden Subject (Imperative)",
          sentence: "(You) Close the gate.",
          note: "A command is NOT a fragment. The subject 'you' is understood."
        },
        {
          kind: "warn",
          tag: "Fake Opener ('There')",
          sentence: "There are three owls in the barn. → Three owls are there.",
          note: "'There' is just a pointer, never the subject. Flip it to find 'owls'."
        }
      ],
      toy: {
        type: "sorter",
        title: "Four Sentence Kinds & Subject Traps",
        prompt: "Sort each sentence by its real job — watch out for commands and inverted order.",
        bins: [
          { id: "dec", label: "Declarative (陈述句)", sub: "States a fact (.)" },
          { id: "int", label: "Interrogative (疑问句)", sub: "Asks a question (?)" },
          { id: "exc", label: "Exclamatory (感叹句)", sub: "Bursts with feeling (!)" },
          { id: "imp", label: "Imperative (祈使句)", sub: "Gives a command (you)" }
        ],
        cards: [
          { text: "Pass the ruler.", bin: "imp", why: "Imperative! The subject is understood 'you' — 'ruler' receives the action." },
          { text: "Where did the ferry dock?", bin: "int", why: "Interrogative. Flip it to find the subject: 'The ferry did dock where.'" },
          { text: "There goes the last train!", bin: "exc", why: "Exclamatory burst. Note: 'train' is the subject, not 'There'!" },
          { text: "The tide rises every six hours.", bin: "dec", why: "Declarative statement ending with a period." },
          { text: "Please check the latch before leaving.", bin: "imp", why: "Polite requests are still imperative — understood subject is 'you'." }
        ]
      },
      rule: "Sentences do four jobs: declarative (.), interrogative (?), exclamatory (!), and imperative (. or !, with understood subject 'you'). In questions and 'there/here' openers, turn the sentence into normal order to locate the true subject.",
      anchor: "'There' and 'Here' are NEVER the subject — cross them out and ask 'Who or what is?'",
      terms: [
        { en: "declarative / interrogative", zh: "陈述句 / 疑问句", def: "Statements (.) and questions (?)." },
        { en: "imperative / exclamatory", zh: "祈使句 / 感叹句", def: "Commands (understood 'you') and strong exclamations (!)." },
        { en: "inverted order", zh: "倒装语序", def: "Verb (or part of it) appears before the subject." }
      ],
      transfer: {
        prompt: "What is the subject of 'There were four lanterns on the porch'?",
        options: [
          { text: "There", ok: false, why: "'There' is an introductory pointer, never a subject." },
          { text: "lanterns", ok: true, why: "Flip it: 'Four lanterns were on the porch.' That's why the verb is plural 'were'." },
          { text: "porch", ok: false, why: "'on the porch' is a prepositional phrase telling where." }
        ],
        repair: "Flip the sentence out of 'There...' order: ask 'Who or what were on the porch?' That exposes the real subject immediately."
      },
      recall: [
        {
          id: "rec-imp-you",
          front: "“Close the window.” — Is it a fragment because no subject is written?",
          q: "Yes or No?",
          back: "No. It is a complete imperative sentence (祈使句) whose subject is the understood 'you'."
        },
        {
          id: "rec-there-subj",
          front: "“Here come the runners.” — What is the simple subject?",
          q: "Here or runners?",
          back: "runners. 'Here' and 'There' are never subjects (倒装语序)."
        }
      ]
    },
    {
      id: "clauses-and-crashes",
      num: 4,
      title: "Clauses, Sentence Types & Fixing Crashes",
      question: "How do you join two thoughts without crashing them into a run-on?",
      probe: {
        prompt: "Compare: “The rain stopped, the path stayed muddy.” Does that comma cleanly join the two thoughts?",
        options: [
          { text: "Yes — the comma shows a pause between them.", ok: false, why: "A speech pause isn't a legal structural bridge! Two standing thoughts need more than a bare comma." },
          { text: "No — two full thoughts are colliding across a weak comma.", ok: true, why: "Right! A comma alone cannot hold two independent thoughts together." }
        ]
      },
      tension: {
        already: "You can build one solid subject-predicate thought.",
        stuck: "When two thoughts sit side by side with no mark or only a comma, the reader can't tell whether the second thought is equal or dependent.",
        growth: "Distinguish independent vs. dependent clauses, choose one legal join (period, ', FANBOYS', semicolon, or subordinator), and cut wordy repetition."
      },
      contrasts: [
        {
          kind: "bad",
          tag: "Comma Splice (Crash)",
          sentence: "The rain stopped, the path stayed muddy.",
          note: "A comma alone is too weak to hold two independent clauses."
        },
        {
          kind: "good",
          tag: "Three Legal Fixes",
          sentence: "The rain stopped, but the path stayed muddy.",
          note: "Fix with: (1) period, (2) comma + FANBOYS, (3) semicolon, or (4) make one clause dependent ('Although...')."
        }
      ],
      toy: {
        type: "balance",
        title: "Crash-Test Two Clauses",
        prompt: "Complete both repairs below. Watch how the exact same comma CRASHES two equal clauses yet is REQUIRED after 'Although'.",
        missions: [
          { id: "m-cmp", label: "Fix with ', but' or ';' (Compound)", kinds: ["compound"] },
          { id: "m-cpx", label: "Fix with 'Although' + ',' (Complex)", kinds: ["complex"] }
        ],
        chunks: [
          { id: "sub", text: "Although", role: "subordinator", label: "dependent opener", defaultOn: false },
          { id: "s1", text: "the rain", role: "subject", label: "subject 1", defaultOn: true },
          { id: "p1", text: "stopped", role: "predicate", label: "verb 1", defaultOn: true },
          { id: "badc", text: ",", role: "comma-only", label: "comma", group: "mid", defaultOn: true },
          { id: "goodc", text: ", but", role: "join", label: "comma + FANBOYS", group: "mid", defaultOn: false },
          { id: "semi", text: ";", role: "join", label: "semicolon", group: "mid", defaultOn: false },
          { id: "c2", text: "the path stayed muddy.", role: "clause2", label: "clause 2", defaultOn: true }
        ]
      },
      produce: {
        title: "Quick Repair · Type One Clean Fix",
        prompt: "Fix this run-on in your own words: “the lantern flickered the cabin went dark” (use a period, ', and', or ';').",
        items: [
          {
            label: "Your repaired sentence(s)",
            placeholder: "The lantern flickered, and the cabin went dark.",
            mode: "runon-fix",
            accepts: [
              "The lantern flickered. The cabin went dark.",
              "The lantern flickered, and the cabin went dark.",
              "The lantern flickered, so the cabin went dark.",
              "The lantern flickered; the cabin went dark.",
              "When the lantern flickered, the cabin went dark.",
              "Because the lantern flickered, the cabin went dark."
            ],
            okWhy: "Clean boundary! Both thoughts are now clearly separated or legally joined.",
            missWhy: "Make sure you capitalize the start, end with a period, and use a legal boundary ('. The', ', and', ', so', ';', or 'When...,')."
          }
        ]
      },
      rule: "An independent clause stands alone; a dependent clause begins with a subordinator (because, although, when, if) and leans on an independent clause. Simple = 1 ind; Compound = 2+ ind (joined by ', FANBOYS' or ';'); Complex = 1 ind + 1+ dep. Also cut wordiness (avoid 'The boy he ran').",
      anchor: "Comma + NOTHING = Crash (Comma Splice). Comma + FANBOYS (for, and, nor, but, or, yet, so) = Legal Bridge.",
      terms: [
        { en: "independent / dependent clause", zh: "独立分句 / 从属分句", def: "A clause that can stand alone vs. one that leans on another." },
        { en: "simple / compound / complex", zh: "简单句 / 并列句 / 复合句", def: "The three sentence architectures by clause combination." },
        { en: "run-on / comma splice", zh: "连写句 / 逗号拼接", def: "Two independent clauses joined with no mark or only a comma." }
      ],
      transfer: {
        prompt: "Which sentence is a COMPLEX sentence (one independent + one dependent clause)?",
        options: [
          { text: "The wind howled, and the shutters banged.", ok: false, why: "Both sides can stand alone — that is a compound sentence." },
          { text: "When the wind howled, the shutters banged.", ok: true, why: "'When the wind howled' depends on 'the shutters banged'." },
          { text: "The wind and rain rattled the shutters.", ok: false, why: "Only one clause with a compound subject — that is a simple sentence." }
        ],
        repair: "Test each half alone: in a compound sentence BOTH halves stand alone; in a complex sentence ONE half begins with a leaning word ('When', 'Although', 'Because') and cannot stand alone."
      },
      recall: [
        {
          id: "rec-splice",
          front: "“The bell rang, the students stood up.”",
          q: "Legal compound sentence or comma splice?",
          back: "Comma splice (逗号拼接). Fix it with ', and', a semicolon (;), or a period (.)."
        }
      ]
    }
  ]
};
