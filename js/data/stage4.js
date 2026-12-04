export const stage4 = {
  id: 4,
  title: "Boundaries, Signals & Word Craft",
  zh: "边界、信号与精准用词",
  summary: "Capitals and punctuation are traffic signals that prevent misreading — and where English uses pure convention, we label it honestly.",
  lessons: [
    {
      id: "capitalization-signals",
      num: 12,
      title: "Capitalization as a Reader's Signal",
      question: "Why do we capitalize 'Uncle Leo' and 'Mom,' yet keep 'my mom' and 'summer' lowercase?",
      probe: {
        prompt: "Try swapping your mom's actual first name (say, 'Sarah') into both sentences: “Ask ___” vs. “Ask my ___.” Which one works?",
        options: [
          { text: "Only “Ask Sarah” works — “Ask my Sarah” sounds unnatural.", ok: true, why: "Exactly! When 'Mom' replaces her actual name ('Ask Mom'), it takes a capital; with 'my' in front ('my mom'), it's a general relation and stays lowercase." },
          { text: "Both sound equally normal.", ok: false, why: "Read 'Ask my Sarah' aloud — 'my' already signals a general role rather than using her name directly." }
        ]
      },
      tension: {
        already: "You capitalize the first word of a sentence and people's names.",
        stuck: "Titles, family words, seasons, compass directions, and book titles have edge cases that feel random if you only memorize long lists.",
        growth: "Separate the ONE causal signal (is it acting as a specific proper name right here?) from pure English conventions (seasons stay lowercase)."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Acts as a Name → Capital",
          sentence: "Please ask Mom if Doctor Reyes lives near the Ohio River.",
          note: "'Mom' replaces her name; 'Doctor' sits before a name; 'Ohio River' is a specific place."
        },
        {
          kind: "warn",
          tag: "General Word → Lowercase",
          sentence: "My mom visited a doctor in the summer.",
          note: "'My' turns 'mom' into a general relation; 'doctor' has no name; seasons stay lowercase."
        }
      ],
      toy: {
        type: "surgeon",
        title: "Capitalize Only the True Signals",
        prompt: "Click each word that MUST be capitalized. Watch out for seasons, family titles with 'my', and small words inside titles.",
        cases: [
          {
            mode: "caps",
            prompt: "Fix capitals: days, months, seasons, and specific places.",
            words: ["on", "friday", "in", "august,", "we", "crossed", "the", "colorado", "river", "after", "summer", "camp."],
            answerCaps: [0, 1, 3, 7, 8],
            okWhy: "Spot on! Sentence start (On), day (Friday), month (August), and proper place (Colorado River) are capitalized — 'summer' stays lowercase.",
            hint: "Days and months take capitals, but seasons (spring, summer, fall, winter) do NOT."
          },
          {
            mode: "caps",
            prompt: "Fix capitals: family titles, pronoun I, God/Bible, and direct quotes.",
            words: ["mom", "said,", "\"i", "read", "psalms", "in", "the", "bible", "with", "my", "uncle.\""],
            answerCaps: [0, 2, 4, 7],
            okWhy: "Clean! 'Mom' is used as her name, 'I' is always capital, 'Psalms' & 'Bible' refer to Scripture, and 'my uncle' stays lowercase.",
            hint: "Check 'Mom' (used as a name), the pronoun 'I', Scripture words, and 'my uncle' (possessive 'my' makes it lowercase)."
          },
          {
            mode: "caps",
            prompt: "Fix capitals: proper adjectives, titles of respect, and book titles.",
            words: ["captain", "chen", "loves", "japanese", "food", "and", "the", "wind", "in", "the", "willows."],
            answerCaps: [0, 1, 3, 6, 7, 10],
            okWhy: "Nailed it! Title before name (Captain Chen), proper adjective (Japanese), and first/last/important words of a title (The Wind in the Willows).",
            hint: "In a title, capitalize the first, last, and important words — leave short prepositions/articles ('in', 'the') in the middle lowercase."
          }
        ]
      },
      rule: "Capitalize the first word of every sentence/direct quote, proper nouns (specific names, initials, titles before names or in direct address, family titles used AS names, streets/cities/states/countries/rivers/oceans), proper adjectives, and the first, last, and important words in titles.",
      convention: "Pure English conventions (memorize directly): days, months, holidays, the pronoun 'I', and words referring to God/the Bible are ALWAYS capitalized, while seasons (spring, summer, fall, winter) stay lowercase.",
      anchor: "Test family titles by swapping in a first name ('Ask [Sarah]' works → 'Ask Mom'; 'My [Sarah]' sounds weird → 'my mom'). Seasons stay small.",
      terms: [
        { en: "proper noun / proper adjective", zh: "专有名词 / 专有形容词", def: "Specific names (Ohio River, Memorial Day) and adjectives made from them (Swiss)." },
        { en: "direct address", zh: "直接称呼语", def: "Calling someone directly by name or title ('Thank you, Doctor.')." }
      ],
      transfer: {
        prompt: "Which sentence has ZERO capitalization errors?",
        options: [
          { text: "Next Tuesday, Aunt Nora will drive south for the Winter.", ok: false, why: "Seasons like 'winter' stay lowercase." },
          { text: "Next Tuesday, Aunt Nora will drive south for the winter.", ok: true, why: "'Tuesday' (day) and 'Aunt Nora' (title + name) take capitals; direction 'south' and season 'winter' stay lowercase." },
          { text: "Next Tuesday, my Aunt will drive south for the winter.", ok: false, why: "With 'my' in front and no name after it, 'aunt' stays lowercase." }
        ],
        repair: "Re-test the two traps: (1) seasons are a pure lowercase convention; (2) put a possessive ('my') in front of a family word with no name after it and it drops its capital."
      },
      recall: [
        {
          id: "rec-seasons-family",
          front: "“Last (Autumn / autumn), I helped (Grandpa / grandpa) and my (Uncle / uncle).”",
          q: "Which words get capitals?",
          back: "autumn (lowercase — season convention), Grandpa (Capital — used as his name), my uncle (lowercase — preceded by 'my')."
        }
      ]
    },
    {
      id: "punctuation-boundaries",
      num: 13,
      title: "Periods, Commas, Semicolons & Colons",
      question: "How does one tiny mark change 'Let's eat Grandpa' into 'Let's eat, Grandpa'?",
      probe: {
        prompt: "Read “The bridge was closed ___ however ___ the ferry was running.” Why isn't a comma BEFORE 'however' enough?",
        options: [
          { text: "Because both sides are full standing sentences — a comma would create a comma splice!", ok: true, why: "Nailed it! 'however' is a transitional adverb, NOT a FANBOYS conjunction, so it needs a semicolon (;) before it and a comma (,) after it." },
          { text: "Because 'however' is just like 'but' and only needs a comma.", ok: false, why: "That's the #1 semicolon trap! Unlike 'but', 'however' cannot legally bridge two independent clauses with just a comma." }
        ]
      },
      tension: {
        already: "You use periods, question marks, and exclamation points at sentence ends.",
        stuck: "Inside a sentence, writers randomly sprinkle commas — or confuse commas, semicolons, and colons.",
        growth: "Assign each mark its exact boundary strength: commas separate internal units, semicolons balance two equal clauses, colons announce what follows."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Semicolon (Equal Bridge)",
          sentence: "The sky cleared; however, the trail stayed slick.",
          note: "Use ';' between two close sentences without FANBOYS, and before a transitional word followed by a comma."
        },
        {
          kind: "warn",
          tag: "Colon (Announcement)",
          sentence: "Dear Ms. Alvarez:  |  8:15 a.m.  |  Psalm 23:1",
          note: "Colons follow business letter greetings and separate hours:minutes or Bible chapter:verse."
        }
      ],
      toy: {
        type: "surgeon",
        title: "Place the Exact Boundary Marks",
        prompt: "Click the dashed slots between words to cycle punctuation marks until every boundary is clean.",
        cases: [
          {
            mode: "punct",
            prompt: "Add commas for introductory word, direct address, and series (plus end mark).",
            words: ["Well", "Maya", "pack", "boots", "gloves", "and", "a", "lantern"],
            gapIndexes: [0, 1, 3, 4, 7],
            marks: ["", ",", ".", ";"],
            answerGaps: { 0: ",", 1: ",", 3: ",", 4: ",", 7: "." },
            okWhy: "Perfect! Comma after introductory 'Well', set off direct address 'Maya', separate items in a series, and close with a period.",
            hint: "Set off 'Well' and direct address 'Maya', then separate 'boots, gloves, and a lantern'."
          },
          {
            mode: "punct",
            prompt: "Add commas for an introductory dependent clause and a city/state + date.",
            words: ["When", "we", "reached", "Denver", "Colorado", "on", "June", "4", "2026", "snow", "fell"],
            gapIndexes: [3, 4, 7, 8, 10],
            marks: ["", ",", ".", ";"],
            answerGaps: { 3: ",", 4: ",", 7: ",", 8: ",", 10: "." },
            okWhy: "Clean! Separate city from state (Denver, Colorado,), day from year (June 4, 2026,), and mark the end of the introductory clause.",
            hint: "Remember: both city/state AND dates need commas separating their parts AND closing them off in the middle of a sentence."
          },
          {
            mode: "punct",
            prompt: "Join two independent clauses with a semicolon + transitional word.",
            words: ["The", "bridge", "was", "closed", "however", "the", "ferry", "was", "running"],
            gapIndexes: [3, 4, 8],
            marks: ["", ",", ";", "."],
            answerGaps: { 3: ";", 4: ",", 8: "." },
            okWhy: "Textbook! Semicolon before 'however', comma right after 'however'.",
            hint: "When 'however' joins two full sentences, put a semicolon BEFORE it and a comma AFTER it."
          }
        ]
      },
      rule: "Periods end declarative/imperative sentences and abbreviations (Mr., Dr., Nov.). Commas mark internal boundaries: introductory words (well, yes, no, why), coordinate adjectives, before FANBOYS in compound sentences, after introductory dependent clauses, direct address, direct quotes, cities/states, dates/addresses, series, and friendly letter greetings/closings. Semicolons join closely related sentences or precede transitional words (; therefore,).",
      convention: "Using a colon (:) in written time (7:30), Scripture references (John 3:16), and after business letter greetings (Dear Sir:) is a standard formatting convention — memorize those three spots directly.",
      anchor: "Semicolon = soft period (two full sentences). Colon = announcement ('here comes...'). Comma = internal separator (never a solo bridge between two full sentences).",
      terms: [
        { en: "semicolon (;)", zh: "分号", def: "Joins two closely related independent clauses without a coordinating conjunction." },
        { en: "colon (:)", zh: "冒号", def: "Used in time, Bible references, and after the greeting of a business letter." },
        { en: "coordinate adjectives", zh: "并列形容词", def: "Two equal adjectives before a noun that can take 'and' between them (a cold, windy night)." }
      ],
      transfer: {
        prompt: "Which sentence punctuates a compound sentence + business greeting correctly?",
        options: [
          { text: "Dear Principal Gomez,  |  The roof leaked, so we moved the desks.", ok: false, why: "A business letter greeting takes a COLON (:), not a comma." },
          { text: "Dear Principal Gomez:  |  The roof leaked, so we moved the desks.", ok: true, why: "Colon after business greeting; comma before coordinating conjunction 'so' joining two clauses." },
          { text: "Dear Principal Gomez:  |  The roof leaked; so we moved the desks.", ok: false, why: "Don't pair a semicolon with FANBOYS ('so') — use a comma before 'so'." }
        ],
        repair: "Check the two boundary rules separately: (1) business greeting always takes ':' ; (2) 'so' is a FANBOYS conjunction, so it takes a comma — never a semicolon."
      },
      recall: [
        {
          id: "rec-semi-trans",
          front: "“We packed raincoats ___ however ___ the sun shone all day.”",
          q: "What marks belong around 'however'?",
          back: "; however,  — Semicolon before the transitional word, comma after it (分号 + 过渡词 + 逗号)."
        }
      ]
    },
    {
      id: "quotes-apostrophes-underlines",
      num: 14,
      title: "Voices, Ownership, Titles & Proofreading",
      question: "When does a title wear quotation marks vs. an underline — and where does the apostrophe go in 'dogs'' vs. 'children's'?",
      probe: {
        prompt: "You want to write “the coats belonging to the children.” Since 'children' is already plural, which spelling is right?",
        options: [
          { text: "the childrens' coats", ok: false, why: "The plural word is 'children' (no -s!). You never invent 'childrens' before adding the apostrophe." },
          { text: "the children's coats", ok: true, why: "Yes! Write the owner FIRST ('children'). Since it does NOT end in -s, add 's." }
        ]
      },
      tension: {
        already: "You can punctuate sentence boundaries and lists.",
        stuck: "Writers mix up quotation marks vs. underlining for titles, and put plural possessive apostrophes in the wrong spot on irregular plurals.",
        growth: "Use the 2-step Owner-First rule for possessives and the Big-Container vs. Small-Piece convention for titles."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Big Container vs. Small Piece",
          sentence: "Underlined: Charlotte's Web (book), Titanic (ship)  |  Quotes: “Stopping by Woods” (poem)",
          note: "Long standalone works, ships/planes/trains/spacecraft, and artworks are underlined (italicized in print). Short works inside them wear quotes."
        },
        {
          kind: "warn",
          tag: "Singular vs. Plural Possessive",
          sentence: "one dog's bowl  |  two dogs' bowls  |  the children's coats",
          note: "Rule: Write the owner FIRST. Plural ending in s? Add only '. Does NOT end in s (like children)? Add 's!"
        }
      ],
      toy: {
        type: "sorter",
        title: "Quotes, Underlines, Apostrophes & Proofreader's Marks",
        prompt: "Route each example to the exact rule it belongs to.",
        bins: [
          { id: "quote", label: "Quotation Marks (“ ”)", sub: "Direct speech & short works" },
          { id: "under", label: "Underline (Italics)", sub: "Books, ships, planes, art, films" },
          { id: "apos", label: "Apostrophe (')", sub: "Contractions & ownership" },
          { id: "proof", label: "Proofreader's Mark", sub: "Editing symbols (≡, ^, ¶, sp)" }
        ],
        cards: [
          { text: "The poem [The Road Not Taken] inside an anthology", bin: "quote", why: "Short works (poems, short stories, songs, articles) go in quotation marks." },
          { text: "The spacecraft [Voyager 1] and the painting [Starry Night]", bin: "under", why: "Names of ships, planes, trains, spacecraft, books, plays, films, and artworks are underlined." },
          { text: "“The [girls'] locker room” (belongs to several girls)", bin: "apos", why: "Owner = 'girls' (plural ending in s) → add apostrophe AFTER the s: girls'." },
          { text: "“The [mice's] nest” (belongs to several mice)", bin: "apos", why: "Owner = 'mice' (plural NOT ending in s) → add 's: mice's!" },
          { text: "Three short lines under a letter (≡) or a caret (^) between words", bin: "proof", why: "Proofreader's marks: ≡ means capitalize; ^ means insert; ¶ means new paragraph; / through a capital means lowercase." },
          { text: "“Watch the step,” whispered Elena.", bin: "quote", why: "Direct quotation! In American English, commas and periods go INSIDE the closing quotation mark." }
        ]
      },
      rule: "Use apostrophes to mark omitted letters in contractions and ownership in possessives: write the exact owner first — if it is a plural ending in -s, add only '; otherwise add 's. Quotation marks isolate direct speech and short works; underlining marks standalone long works, artworks, and named vehicles.",
      convention: "Underlining ship/plane/train/spacecraft names, placing periods and commas INSIDE closing quotation marks (American publishing style), and proofreader's symbols (≡, ^, ¶) are publishing conventions — memorize them directly.",
      anchor: "Possessive 2-Step: (1) Write the exact owner word. (2) Plural ending in -s? Add ' — otherwise add 's.",
      terms: [
        { en: "direct quotation", zh: "直接引语", def: "A speaker's exact words enclosed in quotation marks." },
        { en: "singular / plural possessive", zh: "单数 / 复数所有格", def: "Showing ownership with 's (dog's, children's) or s' (dogs')." },
        { en: "proofreader's marks", zh: "校对符号", def: "Standard editing symbols (≡ capitalize, ^ insert, ¶ new paragraph, ₰ delete)." }
      ],
      produce: {
        title: "Active Recall · Type 2 Tricky Possessives",
        prompt: "Apply the 2-Step Owner-First rule and type the exact possessive word.",
        items: [
          { label: "the coats belonging to the children → the ___ coats", placeholder: "possessive of children", accepts: ["children's"], okWhy: "Owner = children (no -s) → add 's: children's!", missWhy: "Write the owner first ('children'). Because it doesn't end in -s, add 's → children's." },
          { label: "the dens belonging to several foxes → the ___ dens", placeholder: "possessive of foxes", accepts: ["foxes'"], okWhy: "Owner = foxes (plural ending in -s) → add ': foxes'!", missWhy: "Write the plural owner first ('foxes'). Because it already ends in -s, add only ' → foxes'." }
        ]
      },
      transfer: {
        prompt: "Which phrase shows ownership by SEVERAL foxes correctly?",
        options: [
          { text: "the fox's den", ok: false, why: "That belongs to ONE fox." },
          { text: "the foxes' den", ok: true, why: "Step 1: owner = foxes (plural ending in s). Step 2: add ' → foxes'." },
          { text: "the foxe's den", ok: false, why: "Never chop inside the plural word 'foxes'!" }
        ],
        repair: "Run the 2-Step Possessive rule without skipping Step 1: write the plural owner first ('foxes'), THEN check whether it already ends in -s."
      },
      recall: [
        {
          id: "rec-titles-big-small",
          front: "Book title vs. chapter/poem title — which gets underlined and which gets quotes?",
          q: "Underline or Quotes?",
          back: "Big standalone container (book, magazine, ship, film) → Underline. Small piece inside (poem, song, article, short story) → Quotation marks (“ ”)."
        }
      ]
    },
    {
      id: "word-craft-and-inference",
      num: 15,
      title: "Word Choice, Usage Pairs & Inference",
      question: "Why do we say 'fewer pebbles' but 'less sand' — and what is the line between reading a fact and making an inference?",
      probe: {
        prompt: "Imagine a beach bucket: you can count 1, 2, 3 pebbles, but you scoop sand in bulk. Which pair matches that physical difference?",
        options: [
          { text: "fewer pebbles / less sand", ok: true, why: "Exactly! The word choice tracks a real physical distinction: countable units (fewer/number) vs. uncountable mass (less/amount)." },
          { text: "less pebbles / fewer sand", ok: false, why: "That flips the physical test — you can't count 'one sand, two sands'." }
        ]
      },
      tension: {
        already: "You can write grammatically solid, cleanly punctuated sentences.",
        stuck: "Vague words ('nice', 'went'), look-alike usage pairs (between/among, can/may, less/fewer, amount/number), and unsupported guesses blur meaning.",
        growth: "Ground usage pairs in countable vs. mass / pairwise vs. group distinctions, and anchor every inference to actual text clues."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Countable vs. Uncountable",
          sentence: "fewer pebbles / a large number of pebbles   vs.   less sand / a large amount of sand",
          note: "If you can count them (1, 2, 3...) → fewer & number. If it's a mass you measure → less & amount."
        },
        {
          kind: "warn",
          tag: "Stated Fact vs. Inference",
          sentence: "Stated: “Maya shook out her dripping umbrella.”  →  Inference: It is raining outside.",
          note: "An inference combines a real clue in the text with what you know — never a wild guess."
        }
      ],
      toy: {
        type: "sorter",
        title: "Precision Usage & Inference Radar",
        prompt: "Match each sentence to the exact usage rule or reasoning skill it demonstrates.",
        bins: [
          { id: "count", label: "Countable (fewer / number)", sub: "Individual items you can count" },
          { id: "mass", label: "Mass (less / amount)", sub: "Bulk stuff you measure" },
          { id: "pair", label: "between/among · can/may", sub: "Two vs. group · ability vs. permission" },
          { id: "infer", label: "Inference / Word Study", sub: "Clue-based deduction · syn/ant/hom" }
        ],
        cards: [
          { text: "“There are [fewer] lanterns on the dock tonight.”", bin: "count", why: "You can count lanterns (1, 2, 3) → fewer (and 'number of lanterns')." },
          { text: "“The recipe needs [less] salt and a small [amount] of oil.”", bin: "mass", why: "Salt and oil are measured in bulk → less / amount." },
          { text: "“Split the trail mix [between] Leo and Priya; share the rest [among] the whole troop.”", bin: "pair", why: "'between' for two (or distinct pairwise items); 'among' when treating three or more as a group." },
          { text: "“I [can] swim across the cove, so [may] I join the race?”", bin: "pair", why: "In careful school writing, 'can' marks ability and 'may' asks permission." },
          { text: "“The baker's apron was dusted with flour, and the oven timer chimed.” → He was baking.", bin: "infer", why: "Valid inference (推理): directly supported by flour + oven timer clues." },
          { text: "“pair / pear” (homonyms) · “sprinted” instead of “went fast” (specific verb)", bin: "infer", why: "Homonyms sound alike with different meanings; a thesaurus helps swap vague verbs for vivid specific ones." }
        ]
      },
      rule: "Use specific words (dictionary for exact meaning; thesaurus for synonyms/antonyms). Key pairs: fewer/number (countable units) vs. less/amount (uncountable mass); between (two/pairwise) vs. among (group of 3+). An inference is a logical deduction grounded in explicit text clues.",
      convention: "Distinguishing 'can' (ability) from 'may' (permission) is a formal school-writing convention; everyday spoken English frequently uses 'can' for both.",
      anchor: "Count it? Fewer + Number. Scoop/pour it? Less + Amount. Two? Between. Group? Among.",
      terms: [
        { en: "synonym / antonym / homonym", zh: "同义词 / 反义词 / 同音异义词", def: "Same meaning / opposite meaning / same sound with different meaning." },
        { en: "inference", zh: "推理（基于文本线索）", def: "Reading between the lines using evidence actually in the text." }
      ],
      transfer: {
        prompt: "Choose the sentence that uses BOTH countable/mass and group words accurately.",
        options: [
          { text: "A large amount of students brought less notebooks.", ok: false, why: "Students and notebooks are countable → 'number' and 'fewer'." },
          { text: "A large number of students brought fewer notebooks.", ok: true, why: "Both 'students' and 'notebooks' can be counted → number + fewer." },
          { text: "Divide the six apples between the whole class.", ok: false, why: "A whole class treated as a group takes 'among'." }
        ],
        repair: "Run the Count Test on each noun: can you say '1, 2, 3 students' and '1, 2, 3 notebooks'? If yes, BOTH require countable words ('number' and 'fewer')."
      },
      recall: [
        {
          id: "rec-fewer-less",
          front: "“(Less / Fewer) clouds” vs. “(Less / Fewer) rain”",
          q: "Which word fits each?",
          back: "Fewer clouds (countable 可数). Less rain (uncountable mass 不可数)."
        }
      ]
    }
  ]
};
