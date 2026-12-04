export const stage2 = {
  id: 2,
  title: "Words by Their Job",
  zh: "词的岗位",
  summary: "A word's part of speech is never glued to its spelling — it is the job the word performs inside this sentence.",
  lessons: [
    {
      id: "eight-word-jobs",
      num: 5,
      title: "Eight Jobs, One Sentence",
      question: "Why can the exact same spelling be a noun in one breath and a verb in the next?",
      probe: {
        prompt: "Look at the word “cook” in “The cook can cook.” Is it the same kind of word both times?",
        options: [
          { text: "Yes — same spelling means same part of speech.", ok: false, why: "That's the dictionary-memorization trap! The first names a person; the second names an action." },
          { text: "No — the first names a person and the second names what they do.", ok: true, why: "Exactly! A word's class comes from its JOB in this sentence, not its spelling." }
        ]
      },
      tension: {
        already: "You can spot subjects, verbs, and clauses.",
        stuck: "Memorizing 'water = noun' breaks the second someone says 'Water the plants.'",
        growth: "Classify words into eight jobs by what they DO right here — never by a fixed spelling list."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Same Spelling, Two Jobs",
          sentence: "The cook (noun) can cook (verb).",
          note: "First 'cook' names a person. Second 'cook' names the action."
        },
        {
          kind: "warn",
          tag: "Articles Are Adjectives",
          sentence: "the small dog  |  an old map",
          note: "'a, an, the' point out which noun — in Grade 5 grammar they sit inside the adjective job."
        }
      ],
      toy: {
        type: "role",
        badge: "Word-Job Chameleon",
        title: "Watch One Spelling Switch Jobs",
        prompt: "Click through how the same word shifts its grammatical job when the sentence changes.",
        scenes: [
          {
            tab: "cook (Noun)",
            sentence: "The head cook tasted the broth.",
            target: "cook",
            job: "Noun",
            zh: "名词",
            why: "Names the person doing the tasting."
          },
          {
            tab: "cook (Verb)",
            sentence: "We will cook dinner over the campfire.",
            target: "cook",
            job: "Verb",
            zh: "动词",
            why: "Names the action paired with helping verb 'will'."
          },
          {
            tab: "over (Preposition)",
            sentence: "The fox leaped over the stone wall.",
            target: "over",
            job: "Preposition",
            zh: "介词",
            why: "Relates 'leaped' to its object 'wall'."
          },
          {
            tab: "over (Adverb)",
            sentence: "The storm is finally over.",
            target: "over",
            job: "Adverb",
            zh: "副词",
            why: "No object follows 'over' — it modifies the state alone."
          },
          {
            tab: "fast (Adj vs Adv)",
            sentence: "A fast train runs fast.",
            target: "fast",
            job: "Adjective (1st) · Adverb (2nd)",
            zh: "形容词 / 副词",
            why: "First 'fast' describes the noun 'train'; second 'fast' tells how it 'runs'."
          }
        ],
        probe: {
          prompt: "In 'Please water the dry ferns,' what job is 'water' doing?",
          options: [
            { text: "Noun (the liquid)", ok: false, why: "No liquid is being named as a thing here; you are giving a command." },
            { text: "Verb (the action)", ok: true, why: "Imperative verb! Understood subject 'you' performs the action 'water'." },
            { text: "Adjective", ok: false, why: "'dry' is the adjective describing 'ferns'." }
          ]
        }
      },
      rule: "English groups words into eight parts of speech by job: noun (names), pronoun (stands in), verb (action/state), adjective (modifies noun — including a, an, the), adverb (modifies verb/adj/adv), preposition (links noun to sentence), conjunction (joins), interjection (bursts in).",
      convention: "School grammar keeps 8 parts of speech and puts articles (a, an, the) inside adjectives; modern linguistics often calls them 'determiners'. That is a classification convention, not a law of nature.",
      anchor: "Never ask 'What IS this word?' Always ask 'What JOB is it doing in THIS sentence?'",
      terms: [
        { en: "eight parts of speech", zh: "八大词性", def: "Noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection." },
        { en: "articles (a, an, the)", zh: "冠词（归入形容词）", def: "Special adjectives signaling which or any noun." }
      ],
      transfer: {
        prompt: "In 'Oh, the bright lantern glowed softly in the fog, and we cheered,' which word is the interjection?",
        options: [
          { text: "Oh", ok: true, why: "'Oh' is a burst of feeling standing outside the clause structure." },
          { text: "and", ok: false, why: "'and' is a conjunction joining the two clauses." },
          { text: "softly", ok: false, why: "'softly' is an adverb telling how the lantern glowed." }
        ],
        repair: "Check what each word connects to: 'and' joins two clauses (conjunction), 'softly' modifies 'glowed' (adverb), while an interjection stands completely outside the clause."
      },
      recall: [
        {
          id: "rec-eight-jobs",
          front: "“The game is over.” vs. “Jump over the puddle.”",
          q: "How does the job of 'over' change?",
          back: "No object → Adverb (副词). Followed by object 'puddle' → Preposition (介词)."
        }
      ]
    },
    {
      id: "nouns-and-pronouns",
      num: 6,
      title: "Nouns, Plurals & Pronoun Cases",
      question: "Why is 'Me and Sam went' broken, and why does 'leaf' become 'leaves' while 'roof' stays 'roofs'?",
      probe: {
        prompt: "Which sounds right when you drop 'Elena' from “The coach handed Elena and ___ the whistles”?",
        options: [
          { text: "handed I the whistles", ok: false, why: "Say 'handed I' out loud — your ear immediately rejects it!" },
          { text: "handed me the whistles", ok: true, why: "That's the whole secret! Adding a friend never changes the pronoun's job." }
        ]
      },
      tension: {
        already: "You recognize nouns as naming words and pronouns as stand-ins.",
        stuck: "Pronouns change shape depending on whether they DO the action (I/she/they) or RECEIVE it (me/her/them), and English plurals have historical exceptions.",
        growth: "Use the causal Drop-the-Friend test for pronoun case, and memorize the irregular plural exceptions directly."
      },
      contrasts: [
        {
          kind: "good",
          tag: "The Drop-the-Friend Test",
          sentence: "Sam and I went.  (Drop Sam → 'I went' ✓)",
          note: "Never say 'Sam and me went' — you wouldn't say 'Me went'."
        },
        {
          kind: "warn",
          tag: "Plural Counterexamples",
          sentence: "leaf → leaves   vs.   roof → roofs   |   deer → deer",
          note: "Some -f nouns switch to -ves; others keep -f. Irregulars (children, mice, deer) ignore -s."
        }
      ],
      toy: {
        type: "sorter",
        title: "Noun Lenses & Pronoun Case Radar",
        prompt: "Sort each bracketed word by its exact noun type or pronoun case.",
        bins: [
          { id: "sub", label: "Subjective Pronoun (主格)", sub: "I, he, she, we, they" },
          { id: "obj", label: "Objective Pronoun (宾格)", sub: "me, him, her, us, them" },
          { id: "abs", label: "Abstract / Compound Noun", sub: "Idea or multi-word noun" },
          { id: "dem", label: "Demonstrative / Interrogative", sub: "this/that/these/those · who/which" }
        ],
        cards: [
          { text: "“The coach handed Elena and [me] the whistles.”", bin: "obj", why: "Drop Elena → 'handed me'. Receiving the object needs objective case 'me'." },
          { text: "“Maya and [she] mapped the trail.”", bin: "sub", why: "Drop Maya → 'she mapped'. Doing the action needs subjective case 'she'." },
          { text: "“[Courage] kept the explorers moving.”", bin: "abs", why: "Abstract noun — a quality you can't touch on a table." },
          { text: "“[Those] are the fossils we found.”", bin: "dem", why: "Demonstrative pronoun pointing out specific things (stands alone without a noun after it)." },
          { text: "“[Who] left the compass on the bench?”", bin: "dem", why: "Interrogative pronoun asking a question." },
          { text: "“Wait at the [bus stop] by the park.”", bin: "abs", why: "Compound noun — two words acting as one single naming unit." }
        ]
      },
      rule: "Nouns can be common/proper, compound, or abstract. Pronouns must match their antecedent in number and shift case by job: subjective (I, he, she, we, they), objective (me, him, her, us, them), possessive (my, hers, their, its — no apostrophe!).",
      convention: "Irregular plurals (children, mice, geese, deer, sheep) and f/o splits (leaf→leaves vs. roof→roofs; tomato→tomatoes vs. piano→pianos) are historical English spellings — memorize them directly without hunting for a hidden rule.",
      anchor: "Pronoun Case Hack: Cross out the other person ('Sam and ___'). Your ear instantly knows whether 'I' or 'me' fits.",
      terms: [
        { en: "antecedent", zh: "先行词", def: "The noun a pronoun stands in for and must agree with." },
        { en: "subjective / objective / possessive", zh: "主格 / 宾格 / 所有格", def: "The three pronoun shapes determined by sentence job." },
        { en: "demonstrative / interrogative pronoun", zh: "指示代词 / 疑问代词", def: "this, that, these, those / who, whom, whose, which, what." }
      ],
      produce: {
        title: "Active Recall · Type 3 Tricky Plurals",
        prompt: "Type the plural form for each noun (watch the -f counterexample and irregular!).",
        items: [
          { label: "one leaf → two ___", placeholder: "plural of leaf", accepts: ["leaves"], okWhy: "leaf → leaves", missWhy: "leaf changes -f to -ves: leaves." },
          { label: "one roof → two ___", placeholder: "plural of roof", accepts: ["roofs"], okWhy: "roof → roofs (convention exception!)", missWhy: "roof is the counterexample to leaf: roofs." },
          { label: "one child → two ___", placeholder: "plural of child", accepts: ["children"], okWhy: "child → children (irregular)", missWhy: "Irregular plural: children." }
        ]
      },
      transfer: {
        prompt: "Which sentence uses the pronoun case correctly?",
        options: [
          { text: "Between you and I, the bridge looks shaky.", ok: false, why: "'Between' is a preposition — its object must be objective case: 'you and me'." },
          { text: "The letter was addressed to Leo and me.", ok: true, why: "Drop Leo → 'addressed to me'. Object of the preposition 'to' takes 'me'." },
          { text: "Him and Marco built the raft.", ok: false, why: "Drop Marco → 'He built the raft' (subjective case)." }
        ],
        repair: "Apply the Drop-the-Friend test to every compound pair: test 'to I / to me' and 'Him built / He built' alone without the other name."
      },
      recall: [
        {
          id: "rec-drop-friend",
          front: "“Dad packed lunches for Nora and (I / me).”",
          q: "I or me?",
          back: "me (宾格). Drop Nora → 'for me'. Object of preposition 'for' takes objective case."
        },
        {
          id: "rec-poss-pronoun",
          front: "“The cabin lost (its / it's) shutter.”",
          q: "its or it's?",
          back: "its (所有格代词不加撇号). 'it's' always means 'it is' or 'it has'."
        }
      ]
    },
    {
      id: "verbs-in-motion",
      num: 7,
      title: "Verbs: Action, Helping, Linking & Agreement",
      question: "Why does 'The soup smelled great' behave differently from 'The dog smelled the soup'?",
      probe: {
        prompt: "In “The soup smelled great,” is the soup performing an action with a nose?",
        options: [
          { text: "Yes — 'smelled' is always an action verb.", ok: false, why: "Soup can't sniff! Here 'smelled' simply acts like an '=' sign: soup = great." },
          { text: "No — 'smelled' just connects 'soup' to 'great' (soup = great).", ok: true, why: "You just discovered linking verbs before even hearing the name!" }
        ]
      },
      tension: {
        already: "You can spot verbs as the engine of the predicate.",
        stuck: "The same verb ('smelled', 'felt', 'turned') can be an action in one sentence and an '=' link in another — while 'of...' phrases trick your ear on subject-verb agreement.",
        growth: "Test linking verbs by swapping in '=' (is/was), cross out 'of...' phrases for agreement, and memorize standard irregular verb parts."
      },
      contrasts: [
        {
          kind: "good",
          tag: "The '=' Test for Linking Verbs",
          sentence: "The soup smelled great.  →  The soup = great ✓",
          note: "If replacing the verb with 'is/was' keeps the sense, it's acting as a linking verb."
        },
        {
          kind: "bad",
          tag: "Action (Not Linking)",
          sentence: "The dog smelled the soup.  →  The dog = the soup ✗",
          note: "Here the dog performs an action landing on the soup."
        }
      ],
      toy: {
        type: "role",
        badge: "Verb Engine",
        title: "Four Verb Jobs + Agreement Traps",
        prompt: "Explore how the same verb shifts jobs, then nail the tricky agreement check.",
        scenes: [
          {
            tab: "Action Verb",
            sentence: "The otter cracked the clam shell.",
            target: "cracked",
            job: "Action Verb",
            zh: "行为动词",
            why: "Shows physical or mental action performed by the subject."
          },
          {
            tab: "Helping + Main",
            sentence: "The otter has been swimming since dawn.",
            target: "has been swimming",
            job: "Verb Phrase (Helping + Main)",
            zh: "助动词 + 主动词",
            why: "'has been' helps the main action 'swimming' show time."
          },
          {
            tab: "Linking Verb",
            sentence: "The harbor water tasted salty.",
            target: "tasted",
            job: "Linking Verb",
            zh: "连系动词",
            why: "Water isn't tasting anything! 'tasted' links 'water' to 'salty' (water = salty)."
          },
          {
            tab: "Troublesome Irregulars",
            sentence: "The balloon burst, and she brought a spare.",
            targets: ["burst", "brought"],
            job: "Standard Principal Parts",
            zh: "不规则动词标准形式",
            why: "Use burst (not busted), brought (not brung), climbed (not clumb), drowned (not drownded), threw (not throwed), stole (not stoled)."
          },
          {
            tab: "Agreement Trap",
            sentence: "The box of old compasses doesn't open.",
            target: "doesn't",
            job: "Singular Verb Agreement",
            zh: "主谓一致",
            why: "The subject is singular 'box', NOT 'compasses'! Use doesn't (he/she/it), never 'don't'."
          }
        ],
        probe: {
          prompt: "Which sentence has BOTH correct verb form AND correct subject-verb agreement?",
          options: [
            { text: "That stack of library books don't fit on the shelf.", ok: false, why: "Singular 'stack' takes 'doesn't', not 'don't'." },
            { text: "The balloon burst when the wind blew it into the thorns.", ok: true, why: "Standard past forms: burst (not busted) and blew." },
            { text: "The hikers clumb the ridge and brung back photos.", ok: false, why: "Standard forms are 'climbed' and 'brought'." }
          ]
        }
      },
      rule: "Verbs carry tense (past, present, future) and four roles: action, helping (forming a verb phrase), state-of-being (forms of be), and linking (connecting subject to a noun/adjective). Subjects and verbs must agree in number — ignore prepositional phrases between them.",
      convention: "Irregular verb principal parts (eat/ate/eaten, grow/grew/grown, steal/stole/stolen, throw/threw/thrown, burst/burst, bring/brought, sneak/sneaked) are inherited conventions — memorize the standard written forms directly.",
      anchor: "Linking Test: Swap the verb for '=' (is/was). Agreement Test: Cross out 'of...' phrases before matching the verb.",
      terms: [
        { en: "linking verb", zh: "连系动词", def: "Connects the subject to a word that renames or describes it (is, seem, become, feel, smell, taste)." },
        { en: "principal parts", zh: "动词主要形式", def: "Present, present participle, past, and past participle (e.g., throw / throwing / threw / thrown)." },
        { en: "subject-verb agreement", zh: "主谓一致", def: "Singular subjects take singular verbs; plural subjects take plural verbs." }
      ],
      produce: {
        title: "Active Recall · Type 3 Standard Past Forms",
        prompt: "Type the standard written past tense for each troublesome verb.",
        items: [
          { label: "Yesterday the balloon ___ (burst)", placeholder: "past of burst", accepts: ["burst"], okWhy: "burst (never 'busted')", missWhy: "Standard past form is burst, not busted." },
          { label: "Yesterday she ___ her compass (bring)", placeholder: "past of bring", accepts: ["brought"], okWhy: "brought (never 'brung')", missWhy: "Standard past form is brought, not brung." },
          { label: "Yesterday they ___ the ridge (climb)", placeholder: "past of climb", accepts: ["climbed"], okWhy: "climbed (never 'clumb')", missWhy: "Standard past form is climbed." }
        ]
      },
      transfer: {
        prompt: "Pick the standard verb form: 'The tide has ___ the sandcastle.'",
        options: [
          { text: "aten", ok: false, why: "'aten' is nonstandard." },
          { text: "eaten", ok: true, why: "Principal parts of eat: eat, eating, ate, (have/has) eaten." },
          { text: "ate", ok: false, why: "'ate' stands alone without 'has' ('The tide ate...')." }
        ],
        repair: "Notice the helper 'has' right before the blank: helping verbs (have/has/had) ALWAYS take the 4th principal part (past participle), never the simple past."
      },
      recall: [
        {
          id: "rec-linking-eq",
          front: "“The milk turned sour.” vs. “She turned the key.”",
          q: "Which 'turned' is a linking verb?",
          back: "'The milk turned sour' (milk = sour → linking verb 连系动词). 'She turned the key' is an action verb."
        },
        {
          id: "rec-doesnt",
          front: "“The jar of pickles (don't / doesn't) leak.”",
          q: "don't or doesn't?",
          back: "doesn't. Cross out 'of pickles' — singular subject 'jar' takes 'doesn't'."
        }
      ]
    },
    {
      id: "modifiers-and-links",
      num: 8,
      title: "Adjectives, Adverbs, Conjunctions & Interjections",
      question: "Why do we say 'She plays well' instead of 'She plays good' — and why does 'not never' flip your meaning?",
      probe: {
        prompt: "In “She plays the violin ___,” what word are you actually describing — 'she' or 'plays'?",
        options: [
          { text: "The noun 'she'", ok: false, why: "If you wanted to describe 'she' as a person, you'd say 'She is a good player'." },
          { text: "The action 'plays' (how she plays)", ok: true, why: "Right! Modifying a verb needs an adverb ('well'), not an adjective ('good')." }
        ]
      },
      tension: {
        already: "You know nouns and verbs form the sentence core.",
        stuck: "Modifiers misfire when aimed at the wrong target ('good' vs. 'well', '-er' vs. '-est'), and two negative words cancel each other out.",
        growth: "Always trace the arrow from a modifier to its exact target word: Noun → Adjective; Verb/Adj/Adv → Adverb."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Good (Adj) vs. Well (Adv)",
          sentence: "a good baker (noun)  |  bakes well (verb)",
          note: "'Good' modifies nouns; 'well' tells HOW you do an action (or describes health: 'I feel well')."
        },
        {
          kind: "bad",
          tag: "Double Negative Trap",
          sentence: "I don't have no map. ✗  →  I have no map. / I don't have any map. ✓",
          note: "Two negative words ('n't' + 'no/never/nothing/hardly') cancel each other in standard English."
        }
      ],
      toy: {
        type: "sorter",
        title: "Modifier & Conjunction Target Radar",
        prompt: "Identify the exact job of the bracketed word in each sentence.",
        bins: [
          { id: "adj", label: "Adjective (形容词)", sub: "Modifies noun/pronoun (incl. proper & possessive)" },
          { id: "adv", label: "Adverb (副词)", sub: "How, when, where, to what extent" },
          { id: "conj", label: "Conjunction (连词)", sub: "Coordinating, subordinating, or correlative" },
          { id: "int", label: "Interjection (感叹词)", sub: "Independent burst of emotion" }
        ],
        cards: [
          { text: "“We ordered [Italian] bread.”", bin: "adj", why: "Proper adjective (专有形容词) formed from 'Italy' — capitalized and modifies 'bread'." },
          { text: "“The [steaming] kettle whistled.”", bin: "adj", why: "An adjective that looks like a verb (participle) — here it tells WHICH kettle." },
          { text: "“The kite climbed [remarkably] high.”", bin: "adv", why: "Adverb modifying another adverb ('high') — tells to what extent." },
          { text: "“[Both] the map [and] the compass stayed dry.”", bin: "conj", why: "Correlative conjunction pair (both...and, either...or, neither...nor, not only...but also)." },
          { text: "“[Ouch!] That kettle handle is hot.”", bin: "int", why: "Interjection — punctuated with ! (strong) or , (mild), standing outside the clause." },
          { text: "“That is [Maya's] sketchpad.”", bin: "adj", why: "Possessive nouns and pronouns ('Maya's', 'her') function as adjectives telling whose." },
          { text: "“The [green] house beside the greenhouse” (green)", bin: "adj", why: "'green' is an adjective modifying 'house' — whereas 'greenhouse' is ONE compound noun naming a glass plant building!" }
        ]
      },
      rule: "Adjectives modify nouns/pronouns (comparative -er/more for 2; superlative -est/most for 3+). Adverbs modify verbs, adjectives, or other adverbs — never stack double negatives. Conjunctions join as coordinating (FANBOYS), subordinating (because, although, if), or correlative pairs (either...or).",
      convention: "Irregular comparisons (good/better/best, bad/worse/worst, little/less/least) and 'well' for physical health ('I feel well') are standard English conventions — memorize them directly.",
      anchor: "Target Rule: Ask 'What word does it point at?' Noun → Adjective. Verb/Adj/Adv → Adverb. Two things → -er; Three+ → -est.",
      terms: [
        { en: "proper adjective", zh: "专有形容词", def: "An adjective formed from a proper noun (French, Hawaiian)." },
        { en: "degrees of comparison", zh: "比较级与最高级", def: "Positive (tall), comparative (taller — 2 items), superlative (tallest — 3+)." },
        { en: "correlative conjunctions", zh: "关联连词", def: "Matched pairs: both...and, either...or, neither...nor." }
      ],
      transfer: {
        prompt: "Which sentence uses modifiers cleanly with NO errors?",
        options: [
          { text: "Between the two trails, the river path is the shortest.", ok: false, why: "Comparing TWO things takes the comparative: 'shorter'." },
          { text: "She can't hardly hear over the waterfall.", ok: false, why: "'can't' + 'hardly' is a double negative. Say 'She can hardly hear'." },
          { text: "He pitched really well in the final inning.", ok: true, why: "'well' modifies the verb 'pitched', and 'really' modifies 'well'." }
        ],
        repair: "Check two boundaries: (1) count how many items are compared (2 → -er, 3+ → -est); (2) count negative words ('not', 'n't', 'hardly', 'scarcely', 'never') — keep only ONE per clause."
      },
      recall: [
        {
          id: "rec-good-well",
          front: "“The violin sounded (good / well) tonight.” vs. “She played (good / well).”",
          q: "Which fits each blank?",
          back: "sounded GOOD (linking verb → adjective describing violin). played WELL (action verb → adverb telling how)."
        }
      ]
    }
  ]
};
