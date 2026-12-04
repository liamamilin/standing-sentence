export const stage3 = {
  id: 3,
  title: "Complements & Living Diagrams",
  zh: "补语与句法图解",
  summary: "See the hidden architecture of English: separate the skeleton that completes the verb from the modifiers hanging off it.",
  lessons: [
    {
      id: "objects-and-complements",
      num: 9,
      title: "Completing the Verb: DO, IO, PN, PA & Appositives",
      question: "Why does 'gave' leave you hanging without two nouns, while 'slept' needs zero?",
      probe: {
        prompt: "Compare: “Noah handed Maya the lantern” vs. “Noah handed the lantern to Maya.” Do they mean the same thing — and is 'Maya' built the same way in both?",
        options: [
          { text: "Same meaning, same grammar slot.", ok: false, why: "Same meaning, DIFFERENT structure! Once 'to' shows up, 'Maya' is trapped inside a prepositional phrase." },
          { text: "Same meaning, different structure because 'to' wraps 'Maya'.", ok: true, why: "Sharp eye! Grammar tracks the structural relation, not just the real-world meaning." }
        ]
      },
      tension: {
        already: "You can tell action verbs from linking verbs.",
        stuck: "Nouns and adjectives after a verb do four different jobs: receiving an action, receiving the object, renaming the subject, or describing the subject.",
        growth: "Match the complement to the verb type — and keep appositives (side-by-side renamers) and prepositional phrases out of complement slots."
      },
      contrasts: [
        {
          kind: "good",
          tag: "After an Action Verb (Handing & Receiving)",
          sentence: "Noah handed [Maya] the [lantern].",
          note: "'lantern' answers 'handed what?' 'Maya' sits BEFORE 'lantern' with NO 'to/for' — she receives the lantern."
        },
        {
          kind: "warn",
          tag: "After a Linking Verb (= Renaming or Describing)",
          sentence: "Noah is a [scout].  |  Noah is [ready].",
          note: "'scout' renames Noah (Noah = scout). 'ready' describes Noah (Noah = ready). Neither receives an action."
        }
      ],
      toy: {
        type: "sorter",
        title: "Five Noun/Adjective Jobs After the Subject",
        prompt: "Classify the bracketed word. Watch the preposition trap on indirect objects!",
        bins: [
          { id: "do", label: "Direct Object (直接宾语)", sub: "Receives the action" },
          { id: "io", label: "Indirect Object (间接宾语)", sub: "Receives the DO (no to/for)" },
          { id: "pn", label: "Predicate Nominative (表语名词)", sub: "Renames subject after LV" },
          { id: "pa", label: "Predicate Adjective (表语形容词)", sub: "Describes subject after LV" },
          { id: "app", label: "Appositive / Prep Object", sub: "Beside a noun, or after to/for" }
        ],
        cards: [
          { text: "“The baker handed the child a [roll].”", bin: "do", why: "Handed what? A roll. Direct object." },
          { text: "“The baker handed the [child] a roll.”", bin: "io", why: "Indirect object — sits between 'handed' and 'roll' with no 'to'." },
          { text: "“The baker handed a roll to the [child].”", bin: "app", why: "Once 'to' appears, 'child' becomes the object of the preposition, NOT an indirect object!" },
          { text: "“Dr. Lin is our astronomy [guide].”", bin: "pn", why: "Dr. Lin = guide. A noun renaming the subject after linking verb 'is'." },
          { text: "“The ocean breeze felt [crisp].”", bin: "pa", why: "Predicate adjective describing 'breeze' after linking verb 'felt'." },
          { text: "“Dr. Lin, our [guide], pointed toward Orion.”", bin: "app", why: "Appositive! It renames 'Dr. Lin' sitting right beside her — the verb 'pointed' is action." }
        ]
      },
      rule: "Complements complete the verb's meaning. Action verbs take Direct Objects (verb what/whom?) and optional Indirect Objects (to/for whom, sitting before the DO with no preposition). Linking verbs take Subject Complements: Predicate Nominatives (rename) or Predicate Adjectives (describe). An appositive renames a noun right beside it without a linking verb.",
      anchor: "Action verb → DO / IO. Linking verb (=) → PN / PA. Preposition 'to/for' present → Object of Preposition (never IO).",
      terms: [
        { en: "direct / indirect object", zh: "直接宾语 / 间接宾语", def: "Receiver of the action (DO) and receiver of the DO (IO)." },
        { en: "predicate nominative / adjective", zh: "表语名词 / 表语形容词", def: "Noun renaming or adjective describing the subject after a linking verb." },
        { en: "appositive", zh: "同位语", def: "A noun phrase placed beside another noun to rename it." }
      ],
      transfer: {
        prompt: "In 'The lighthouse keeper became a legend,' what is 'legend'?",
        options: [
          { text: "Direct object", ok: false, why: "'became' is a linking verb, not an action landing on an object." },
          { text: "Predicate nominative", ok: true, why: "keeper = legend. A noun renaming the subject after a linking verb." },
          { text: "Appositive", ok: false, why: "It follows a linking verb rather than sitting beside the noun." }
        ],
        repair: "Test the verb FIRST before naming the noun after it: swap 'became' for '=' ('keeper = legend'). Because it's a linking verb, a direct object is impossible — only PN or PA can follow."
      },
      recall: [
        {
          id: "rec-io-vs-op",
          front: "“She sent Leo a postcard.” vs. “She sent a postcard to Leo.”",
          q: "In which sentence is 'Leo' an indirect object?",
          back: "Only the first ('sent Leo a postcard'). In the second, 'to Leo' is a prepositional phrase, so 'Leo' is the object of the preposition (介词宾语)."
        }
      ]
    },
    {
      id: "prepositional-phrases",
      num: 10,
      title: "Prepositional Phrases: Adjective or Adverb?",
      question: "How can the exact same phrase ('under the bridge') change jobs just by sliding two words left?",
      probe: {
        prompt: "Compare: “The kayak under the bridge is red” vs. “The kayak glided under the bridge.” What question does 'under the bridge' answer in the FIRST sentence?",
        options: [
          { text: "Where it glided", ok: false, why: "There is no gliding in the first sentence — 'under the bridge' tells WHICH kayak." },
          { text: "Which kayak (narrowing the noun)", ok: true, why: "Exactly! Same phrase, different anchor word → adjective job instead of adverb job." }
        ]
      },
      tension: {
        already: "You know prepositions link a noun (object of the preposition) into the sentence.",
        stuck: "Learners confuse prepositional objects with direct objects — or miss how sliding a phrase switches it from adjective to adverb.",
        growth: "Wrap [preposition + object] as one movable modifier package, and trace the single word it points to."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Adjective Phrase (Which one?)",
          sentence: "The kayak [under the bridge] is red.",
          note: "Points at noun 'kayak' — tells WHICH kayak."
        },
        {
          kind: "warn",
          tag: "Adverb Phrase (Where / When / How?)",
          sentence: "The kayak glided [under the bridge].",
          note: "Points at verb 'glided' — tells WHERE it glided."
        }
      ],
      toy: {
        type: "role",
        badge: "Phrase Attachment Lab",
        title: "Move the Phrase, Watch Its Job Flip",
        prompt: "Compare how a prepositional phrase attaches to a noun vs. a verb — and what happens when the object disappears.",
        scenes: [
          {
            tab: "Adjective Phrase",
            sentence: "The lantern on the porch flickered.",
            target: "on the porch",
            job: "Adjective Phrase",
            zh: "形容词性介词短语",
            why: "Answers 'Which lantern?' — modifies the noun 'lantern'."
          },
          {
            tab: "Adverb Phrase",
            sentence: "We hung the lantern on the porch.",
            target: "on the porch",
            job: "Adverb Phrase",
            zh: "副词性介词短语",
            why: "Answers 'Where did we hang it?' — modifies the verb 'hung'."
          },
          {
            tab: "Preposition vs. Adverb",
            sentence: "The hikers stepped inside. / They stepped inside the cave.",
            target: "inside",
            job: "Adverb (1st) · Preposition (2nd)",
            zh: "副词 vs. 介词",
            why: "No object after 'inside' → Adverb. 'the cave' completes 'inside' → Preposition."
          }
        ],
        probe: {
          prompt: "In 'The jars on the top shelf cooled overnight,' what does 'on the top shelf' modify?",
          options: [
            { text: "cooled (adverb phrase)", ok: false, why: "It sits right on 'jars', identifying WHICH jars." },
            { text: "jars (adjective phrase)", ok: true, why: "Answers 'Which jars?' — an adjective phrase modifying the noun 'jars'." },
            { text: "Direct object of cooled", ok: false, why: "A prepositional phrase is never a direct object." }
          ]
        }
      },
      rule: "A prepositional phrase = preposition + its object (plus any modifiers of that object). It never contains the sentence's subject or direct object. If the phrase modifies a noun/pronoun, it is an adjective phrase; if it modifies a verb, adjective, or adverb, it is an adverb phrase. Without an object, the word is an adverb.",
      anchor: "Put prepositional phrases in (parentheses) mentally — the core subject and verb pop right out!",
      terms: [
        { en: "prepositional phrase", zh: "介词短语", def: "A preposition together with its object and modifiers." },
        { en: "object of the preposition", zh: "介词宾语", def: "The noun or pronoun that completes a preposition." },
        { en: "adjective / adverb phrase", zh: "形容词性 / 副词性短语", def: "A prepositional phrase modifying a noun vs. a verb/adj/adv." }
      ],
      transfer: {
        prompt: "In 'The guests walked in quietly,' what part of speech is 'in'?",
        options: [
          { text: "Preposition", ok: false, why: "'quietly' is an adverb, not a noun object of 'in'." },
          { text: "Adverb", ok: true, why: "No noun completes 'in' — it simply tells WHERE they walked." },
          { text: "Conjunction", ok: false, why: "It does not join two words or clauses." }
        ],
        repair: "Check the Preposition Test: ask 'in WHAT?' Because 'quietly' is not a thing/noun, 'in' has no object — and a preposition without an object becomes an adverb."
      },
      recall: [
        {
          id: "rec-prep-vs-adv",
          front: "“Look up!” vs. “Look up the chimney!”",
          q: "When is 'up' an adverb and when is it a preposition?",
          back: "'Look up!' → Adverb (no object). 'Look up the chimney!' → Preposition (object = chimney)."
        }
      ]
    },
    {
      id: "sentence-diagramming",
      num: 11,
      title: "Seeing the Skeleton: Sentence Diagramming",
      question: "How can a few straight and slanted lines reveal every relationship in a sentence at a glance?",
      probe: {
        prompt: "In “Small frogs leaped quickly,” if you delete 'Small' and 'quickly', does the sentence still stand?",
        options: [
          { text: "Yes — 'frogs leaped' still stands!", ok: true, why: "That is the exact insight behind diagramming: the standing skeleton sits on the horizontal baseline; removable modifiers hang underneath." },
          { text: "No — deleting modifiers breaks the sentence.", ok: false, why: "Try reading 'Frogs leaped.' aloud — it's completely standing! Modifiers narrow meaning; they don't hold the skeleton up." }
        ]
      },
      tension: {
        already: "You know the 8 word jobs, the 4 complements, and prepositional phrases.",
        stuck: "In flat text, essential complements and optional modifiers look identical sitting side by side.",
        growth: "Diagramming uses spatial geometry (horizontal baseline = skeleton; slants = modifiers) so model and notation reinforce each other."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Baseline = Skeleton",
          sentence: "Subject | Verb | Direct Object   (or   Subject | LV \\ PN/PA)",
          note: "Vertical bar stops at baseline for DO; slants back toward subject for PN/PA."
        },
        {
          kind: "warn",
          tag: "Slants = Modifiers & Prep Phrases",
          sentence: "Adjectives hang under nouns · Adverbs & IO hang under verbs",
          note: "Lift off the slants and the core sentence pattern still stands!"
        }
      ],
      toy: {
        type: "diagram",
        title: "Build & X-Ray 4 Core Sentence Patterns",
        prompt: "Place each word on its exact relation line. Toggle 'Skeleton Test' to watch modifiers vanish while the core pattern stands!",
        tasks: [
          {
            sentence: "Small frogs leaped quickly.",
            layout: "sv",
            bank: ["frogs", "leaped", "Small", "quickly"],
            slots: [
              { id: "s", hint: "Subject", accept: ["frogs"] },
              { id: "v", hint: "Verb", accept: ["leaped"] },
              { id: "adj", hint: "Adj (which?)", accept: ["Small"] },
              { id: "adv", hint: "Adv (how?)", accept: ["quickly"] }
            ],
            okWhy: "S–V pattern! Toggle 'Skeleton Test' to see 'frogs | leaped' stand without its modifiers."
          },
          {
            sentence: "Maya handed Leo maps.",
            layout: "sviodo",
            bank: ["Maya", "handed", "maps", "Leo"],
            slots: [
              { id: "s", hint: "Subject", accept: ["Maya"] },
              { id: "v", hint: "Verb", accept: ["handed"] },
              { id: "do", hint: "Direct Obj", accept: ["maps"] },
              { id: "io", hint: "Indirect Obj", accept: ["Leo"] }
            ],
            okWhy: "S–V–IO–DO pattern! 'maps' stays on the baseline; 'Leo' hangs directly under 'handed'."
          },
          {
            sentence: "The soup tasted warm.",
            layout: "svpa",
            bank: ["soup", "tasted", "warm", "The"],
            slots: [
              { id: "s", hint: "Subject", accept: ["soup"] },
              { id: "v", hint: "Linking V", accept: ["tasted"] },
              { id: "pa", hint: "Pred Adj", accept: ["warm"] },
              { id: "adj", hint: "Article", accept: ["The"] }
            ],
            okWhy: "S–LV–PA pattern! The slanted line points 'warm' right back at 'soup'."
          },
          {
            sentence: "The fox slept under the bridge.",
            layout: "prep",
            bank: ["fox", "slept", "The", "under", "bridge"],
            slots: [
              { id: "s", hint: "Subject", accept: ["fox"] },
              { id: "v", hint: "Verb", accept: ["slept"] },
              { id: "adj", hint: "Article", accept: ["The"] },
              { id: "prep", hint: "Prep", accept: ["under"] },
              { id: "op", hint: "Obj of Prep", accept: ["bridge"] }
            ],
            okWhy: "Prepositional phrase diagrammed! 'under' hangs on a slant below 'slept' and 'bridge' sits on the horizontal tail — toggle Skeleton Test to see 'fox | slept' stand alone."
          },
          {
            sentence: "Oh, rain fell, and wind blew.",
            layout: "compound",
            bank: ["Oh", "rain", "fell", "and", "wind", "blew"],
            slots: [
              { id: "ij", hint: "Interjection", accept: ["Oh"] },
              { id: "s1", hint: "Subj 1", accept: ["rain"] },
              { id: "v1", hint: "Verb 1", accept: ["fell"] },
              { id: "conj", hint: "Join", accept: ["and"] },
              { id: "s2", hint: "Subj 2", accept: ["wind"] },
              { id: "v2", hint: "Verb 2", accept: ["blew"] }
            ],
            okWhy: "Compound sentence + interjection! Two equal baselines bridged by 'and', with 'Oh' floating above."
          }
        ]
      },
      rule: "Five core sentence patterns: S–V, S–V–DO, S–V–IO–DO, S–LV–PN, S–LV–PA. On a diagram, the core skeleton stays on the horizontal baseline while modifiers hang beneath the exact word they narrow.",
      convention: "The specific Reed–Kellogg line shapes (| crosses for S/V, | stops for DO, \\ slants back for PN/PA, floating line for interjection, stepped dashed line for compound clauses) are a visual notation convention designed to make those relations unmistakable.",
      anchor: "Line Shapes Tell the Story: | crosses = S/V, | stops = DO, \\ leans back = PN/PA, floating line = Interjection.",
      terms: [
        { en: "sentence diagram", zh: "句法图解", def: "A visual map showing how every word relates to the baseline skeleton." },
        { en: "five sentence patterns", zh: "五大基本句型", def: "S-V, S-V-DO, S-V-IO-DO, S-LV-PN, S-LV-PA." }
      ],
      transfer: {
        prompt: "On a sentence diagram, why does the line before a predicate adjective slant back toward the subject?",
        options: [
          { text: "To save space on the baseline", ok: false, why: "Every line angle encodes a grammatical relation, not layout convenience." },
          { text: "To show that the word points back to describe or rename the subject", ok: true, why: "Unlike a direct object, a subject complement reflects back onto the subject." },
          { text: "To mark a prepositional phrase", ok: false, why: "Prepositional phrases hang underneath the baseline on a slant + tail." }
        ],
        repair: "Switch to Task #3 ('The soup tasted warm') in the Diagrammer above and look at the slanted line between 'tasted' and 'warm' — it leans left toward 'soup' because 'warm' describes 'soup'."
      },
      recall: [
        {
          id: "rec-diag-lines",
          front: "Diagram line shapes: vertical stops at baseline (|) vs. slants back (\\)",
          q: "Which marks a Direct Object and which marks a Predicate Nominative/Adjective?",
          back: "Stops at baseline (|) = Direct Object (直接宾语). Slants back (\\) = Predicate Nominative or Predicate Adjective (表语)."
        }
      ]
    }
  ]
};
