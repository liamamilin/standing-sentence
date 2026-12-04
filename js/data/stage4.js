(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.stage4 = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function opt(id, text, ok, why) { return { id: id, text: text, ok: ok, why: why }; }
  function card(id, text, bin, why) { return { id: id, text: text, bin: bin, why: why }; }
  function rub(id, label, help) { return { id: id, label: label, help: help }; }
  function tok(text, cap) { return { text: text, cap: !!cap }; }

  return [
    {
      id: "capitals-core",
      stage: 4,
      objectives: ["cap.sentence-i-quote", "cap.names", "cap.family", "cap.days-months", "cap.holidays", "cap.god-bible", "cap.geo"],
      need: {
        already: "You can build a sentence the listener can hold, and you can see proper nouns as particular names.",
        stuck: "Without capitals, the listener cannot see where a sentence starts, that I is the pronoun, or that Nile is a particular river rather than a common noun. Family words are the trap: Mother is a name when you call her that, and a common noun after my.",
        forces: "Capitals here are signals, not decoration. Each signal has a different job."
      },
      question: "What is the capital telling the reader?",
      phenomenon: "Last summer I asked Mother about the Nile. We read a Bible story on Monday, the day after Thanksgiving.",
      lines: ["Last summer I asked Mother about the Nile.", "I asked my mother about a river.", "Monday, Thanksgiving, summer"],
      contrasts: [
        { text: "I asked Mother.", note: "Mother is used as her name, so it is capitalized." },
        { text: "I asked my mother.", note: "my mother is a common noun. The capital would pretend it is her name." }
      ],
      counter: "Seasons stay lowercase: summer, not Summer, unless the word is part of a proper name. Days, months, and holidays do not. Capitalizing God, Bible, and often the pronouns that refer to God is a convention of many religious texts and of this curriculum’s tradition. It is not a rule that every publisher of English follows. You are learning that convention, not a law of the language itself. A direct quotation starts with a capital when it is a full sentence: She said, “The map is wet.”",
      before: [
        {
          id: "cap-sort",
          type: "classify",
          prompt: "Why is the marked word capitalized — or why must it stay lowercase?",
          bins: [
            { id: "start", label: "Starts a sentence or a full quoted sentence" },
            { id: "i", label: "The pronoun I" },
            { id: "name", label: "A particular name, place, day, month, or holiday" },
            { id: "family", label: "A family title used as a name" },
            { id: "lower", label: "Must stay lowercase" },
            { id: "conv", label: "Capitalized by the religious-text convention this course uses" }
          ],
          cards: [
            card("last", "Last summer I asked… (Last)", "start", "It opens the sentence."),
            card("i", "Last summer I asked (I)", "i", "The pronoun I is always capitalized."),
            card("mother", "I asked Mother.", "family", "Used as a name, with no my or the in front of it."),
            card("mym", "I asked my mother.", "lower", "After my, mother is a common noun."),
            card("nile", "the Nile", "name", "A particular river."),
            card("monday", "on Monday", "name", "A day of the week."),
            card("summer", "last summer", "lower", "A season is not capitalized."),
            card("thanks", "after Thanksgiving", "name", "A holiday."),
            card("bible", "a Bible story", "conv", "This course capitalizes Bible as the name of that book."),
            card("quote", "She said, “The map is wet.” (The)", "start", "A full sentence inside quotation marks starts with a capital."),
            card("dr", "Dr. Ruiz", "name", "A title of respect with a person’s name. Dr. also takes a period."),
            card("street", "on Cedar Street", "name", "A particular street.")
          ]
        },
        {
          id: "cap-edit",
          type: "edit",
          prompt: "Fix the capitals. Leave summer lowercase. Mother is used as a name. The Nile is a river.",
          start: "last summer i asked mother about the nile.",
          answer: "Last summer I asked Mother about the Nile.",
          why: "The sentence opens with a capital. I is the pronoun. Mother is a name here. Nile is a particular river. summer stays lowercase.",
          miss: "Check the first word, I, Mother used as a name, and Nile. Do not capitalize summer."
        }
      ],
      rule: "Capitalize the first word of a sentence and of a full sentence in quotation marks, the pronoun I, particular names of people and places, initials and titles of respect used with names, family titles used as names, days, months, and holidays. Do not capitalize seasons or family titles that follow a possessive such as my. In this course, capitalize God and Bible. Treat deity pronouns (He, His) as a convention of many religious texts when you are writing inside that tradition.",
      terms: [
        { en: "capitalization", zh: "大写" }
      ],
      transfer: {
        id: "cap-transfer",
        type: "edit",
        prompt: "A coast trip. Fix the capitals. The ocean’s name is particular. The season is not.",
        start: "in july uncle mateo saw the pacific ocean.",
        answer: "In July Uncle Mateo saw the Pacific Ocean.",
        why: "July is a month. Uncle Mateo is a family title used as a name plus a name. Pacific Ocean is a particular ocean. in opens the sentence.",
        miss: "Capitalize the first word, July, Uncle Mateo, and Pacific Ocean."
      },
      reviewBank: {
        id: "cap-review",
        type: "choose",
        prompt: "Which sentence treats the family word correctly?",
        options: [
          opt("a", "I asked my Mother for the map.", false, "After my, mother is not being used as a name."),
          opt("b", "I asked Mother for the map.", true, "Mother stands as her name."),
          opt("c", "i asked Mother for the map.", false, "The pronoun I is missing its capital, and the sentence’s opening capital is missing if you read i as the first word.")
        ]
      }
    },
    {
      id: "capitals-titles",
      stage: 4,
      objectives: ["cap.proper-adj", "cap.title-words", "cap.title-before-name", "cap.title-address"],
      need: {
        already: "You can capitalize particular names, days, and family titles used as names.",
        stuck: "A title of a person is capitalized before a name and in direct address, and lowercased when it is only a job: the doctor, Doctor Ruiz, “Yes, Doctor.” A book title capitalizes the first word, the last word, and the important words, not every short in or the in the middle. Spanish olives keeps a capital that spanish olives throws away.",
        forces: "These capitals tell the reader “this is a title or a proper adjective,” which is a different signal from “this starts the sentence.”"
      },
      question: "Is this capital marking a title, a proper adjective, or just a job word?",
      phenomenon: "Doctor Ruiz closed the clinic. We saw the doctor. Yes, Doctor, the clinic is open. A Walk in the Rain.",
      lines: ["Doctor Ruiz", "the doctor", "Yes, Doctor,", "A Walk in the Rain", "Spanish olives"],
      contrasts: [
        { text: "Doctor Ruiz", note: "The title comes right before the name, so Doctor is capitalized." },
        { text: "We saw the doctor.", note: "doctor is a common noun here. No name is attached, and nobody is being addressed." }
      ],
      counter: "In a title, short prepositions, articles, and coordinating conjunctions in the middle stay lowercase: A Walk in the Rain. The first and last words are capitalized even if they are short: In the Pines starts with In. A proper adjective is not the proper noun itself: Spain is a noun, Spanish is the adjective, and both take capitals.",
      before: [
        {
          id: "ct-sort",
          type: "classify",
          prompt: "Sort the choice that fits.",
          bins: [
            { id: "before", label: "Title before a name, or used instead of a name in address" },
            { id: "job", label: "Only a job word, lowercase" },
            { id: "title", label: "A title’s important words" },
            { id: "padj", label: "A proper adjective" }
          ],
          cards: [
            card("dr", "Doctor Ruiz closed the clinic.", "before", "Doctor sits directly before the name."),
            card("the", "We saw the doctor.", "job", "No name, no direct address."),
            card("yes", "Yes, Doctor, the clinic is open.", "before", "Doctor is used instead of a name while speaking to the person."),
            card("walk", "A Walk in the Rain", "title", "First, last, and important words. in and the stay lowercase in the middle."),
            card("span", "Spanish olives", "padj", "Spanish comes from Spain and modifies olives.")
          ]
        },
        {
          id: "ct-punct",
          type: "punctuate",
          prompt: "Capitalize by tapping a word. Add marks in the gaps. You want: Yes, Captain, the map is ready.",
          tokens: [tok("yes", true), tok("captain", true), tok("the", false), tok("map", false), tok("is", false), tok("ready", false)],
          gaps: [",", ",", "", "", "", "."],
          why: "Yes opens the sentence. Captain is a title used in direct address, set off by commas. The statement ends with a period."
        }
      ],
      rule: "Capitalize a person’s title when it comes immediately before a name, and when it is used instead of a name in direct address. Leave it lowercase when it is only a common noun. In titles of works, capitalize the first word, the last word, and the important words. Keep short articles, short prepositions, and coordinating conjunctions lowercase in the middle. Capitalize proper adjectives.",
      terms: [
        { en: "proper adjective", zh: "专有形容词" },
        { en: "direct address", zh: "直接称呼" }
      ],
      transfer: {
        id: "ct-transfer",
        type: "choose",
        prompt: "Which title is capitalized correctly?",
        options: [
          opt("a", "A Walk In The Rain", false, "In and The are a short preposition and an article in the middle. They stay lowercase."),
          opt("b", "A Walk in the Rain", true, "First word, last word, and Walk. The short middle words stay lowercase."),
          opt("c", "A walk in the rain", false, "Walk and Rain are important and need capitals. The first word already has one.")
        ]
      },
      reviewBank: {
        id: "ct-review",
        type: "choose",
        prompt: "Which sentence uses captain correctly?",
        options: [
          opt("a", "The captain closed the gate.", true, "No name and no direct address. Lowercase common noun."),
          opt("b", "The Captain closed the gate.", false, "Nothing here makes captain a title before a name or a direct address."),
          opt("c", "Yes, captain, the gate is shut.", false, "In direct address the title is capitalized: Yes, Captain, the gate is shut.")
        ]
      }
    },
    {
      id: "end-marks",
      stage: 4,
      objectives: ["punct.period", "punct.period-initials", "punct.abbrev", "punct.question", "punct.exclamation"],
      extraReviews: ["four-kinds"],
      need: {
        already: "You can tell a statement, a question, an exclamation, and a command apart.",
        stuck: "The end mark is how the reader hears which of those four you meant. A question without a question mark is read as a statement. Initials and abbreviations use periods that are not end marks, and those periods can sit in the middle of a sentence.",
        forces: "You need the end mark that matches the sentence’s job, and the smaller periods that mark shortened words."
      },
      question: "What should the reader hear at this boundary?",
      phenomenon: "Dr. Ruiz closed the clinic at 4 p.m. Did the dog sleep? The creek rose!",
      lines: ["Dr. Ruiz closed the clinic at 4 p.m.", "Did the dog sleep?", "The creek rose!"],
      contrasts: [
        { text: "Did the dog sleep?", note: "The reader hears a question because of the mark, not only because of did." },
        { text: "Dr. Ruiz", note: "The period after Dr is an abbreviation, not the end of the sentence." }
      ],
      counter: "An imperative usually ends with a period: “Close the gate.” It takes an exclamation point only when the feeling is strong: “Close the gate!” A polite request shaped as a question still takes a question mark: “Would you close the gate?” Do not put a period after every title. “the doctor” is not an abbreviation. Dr., Mr., Mrs., Ms., and a.m. / p.m. are.",
      before: [
        {
          id: "end-sort",
          type: "classify",
          prompt: "Which mark closes the sentence?",
          bins: [
            { id: "per", label: "Period" },
            { id: "q", label: "Question mark" },
            { id: "exc", label: "Exclamation point" }
          ],
          cards: [
            card("s", "The dog is sleeping", "per", "A statement."),
            card("q", "Is the dog sleeping", "q", "A question."),
            card("e", "The creek is over the bridge", "exc", "Said here as a shout. The words could have been a calm statement; the feeling is the reason for the exclamation point."),
            card("i", "Close the gate", "per", "A calm command. you is understood.")
          ]
        },
        {
          id: "end-edit",
          type: "edit",
          prompt: "Fix the abbreviation periods and the end mark. The sentence is a statement.",
          start: "dr ruiz locked the clinic at 4 pm",
          answer: "Dr. Ruiz locked the clinic at 4 p.m.",
          why: "Dr. and p.m. are abbreviations. The statement ends with one more period.",
          miss: "Dr. needs a period, p.m. needs periods, and the sentence ends with a period."
        }
      ],
      rule: "Most statements and calm commands end with a period. Questions end with a question mark. Exclamations end with an exclamation point. Periods also follow initials and abbreviations such as Dr., Mr., Ms., and p.m. Those inner periods are not end marks.",
      terms: [
        { en: "abbreviation", zh: "缩写" }
      ],
      transfer: {
        id: "end-transfer",
        type: "punctuate",
        prompt: "A shouted warning. Build: The beaker is cracking!",
        tokens: [tok("the", true), tok("beaker", false), tok("is", false), tok("cracking", false)],
        gaps: ["", "", "", "!"],
        why: "The capital starts the sentence. The exclamation point is the feeling. No commas belong in this short warning."
      },
      reviewBank: {
        id: "end-review",
        type: "choose",
        prompt: "Which sentence uses periods correctly?",
        options: [
          opt("a", "Ms Diaz arrived at 8 am.", false, "Ms. and a.m. are abbreviations."),
          opt("b", "Ms. Diaz arrived at 8 a.m.", true, "Both abbreviations have their periods, and the statement ends there. The final period does double duty as the end mark after m."),
          opt("c", "Ms. Diaz arrived at 8 a.m.?", false, "This is a statement, not a question.")
        ]
      }
    },
    {
      id: "commas",
      stage: 4,
      objectives: ["punct.comma-openers", "punct.comma-adjectives", "punct.comma-compound", "punct.comma-intro", "punct.comma-address", "punct.comma-quote", "punct.comma-place", "punct.comma-series", "punct.comma-date", "punct.comma-letter"],
      extraReviews: ["sentence-types"],
      need: {
        already: "You can see a compound sentence, an introductory dependent clause, a series, and a direct address.",
        stuck: "Those structures are invisible if the comma is missing or dumped in everywhere. “The dog slept and the cat watched” can be read as one messy predicate. “Because the dog was tired it slept” glues the reason to the result. A comma between two adjectives is right only when the adjectives could trade places.",
        forces: "Each comma in this lesson marks a boundary you can already name. If you cannot name the boundary, you do not get the comma."
      },
      question: "Which boundary is this comma marking?",
      phenomenon: "Yes, the tired, muddy dog slept, and the cat watched.",
      lines: [
        "Yes, the dog slept.",
        "the tired, muddy dog",
        "The dog slept, and the cat watched.",
        "Because the dog was tired, it slept."
      ],
      contrasts: [
        { text: "The dog slept, and the cat watched.", note: "Comma before and because two independent clauses are joined." },
        { text: "The dog slept and dreamed.", note: "No comma. and joins two verbs, not two clauses." }
      ],
      counter: "Do not put a comma between adjectives that do not trade places. “the old stone bridge” — stone names the kind, and old modifies the whole stone bridge. You would not say “the stone old bridge.” No comma. “the tired, muddy dog” works as “the muddy, tired dog,” so the comma belongs. A comma does not join two sentences by itself. That was the comma splice.",
      before: [
        {
          id: "cm-sort",
          type: "classify",
          prompt: "Does this boundary need a comma?",
          bins: [
            { id: "yes", label: "A comma marks a real boundary here" },
            { id: "no", label: "A comma would invent a boundary" }
          ],
          cards: [
            card("yesw", "Yes the dog slept.", "yes", "A comma follows Yes, No, Well, or Why when it opens the sentence."),
            card("adj", "the tired muddy dog", "yes", "tired and muddy can trade places, so a comma separates those coordinate adjectives."),
            card("stone", "the old stone bridge", "no", "old and stone do not trade places. No comma."),
            card("comp", "The dog slept and the cat watched.", "yes", "Two independent clauses. Comma before and."),
            card("pred", "The dog slept and dreamed.", "no", "Compound predicate. No comma."),
            card("intro", "Because the dog was tired it slept.", "yes", "Comma after the introductory dependent clause."),
            card("addr", "Mina the map is wet.", "yes", "Direct address: Mina, the map is wet."),
            card("city", "Tucson Arizona", "yes", "Comma between city and state."),
            card("series", "jars lids and labels", "yes", "Commas separate a series: jars, lids, and labels."),
            card("date", "May 3 2026", "yes", "Comma between the day and the year: May 3, 2026."),
            card("dear", "Dear Mina", "yes", "A friendly greeting ends with a comma: Dear Mina,"),
            card("quote", "Mina said “The map is wet.”", "yes", "A comma sets off the quoted sentence from said: Mina said, “The map is wet.”")
          ]
        },
        {
          id: "cm-edit",
          type: "edit",
          prompt: "Put in the commas this sentence’s boundaries need. It has an opener, a city and state, and a date.",
          start: "Well we left Tucson Arizona on May 3 2026.",
          answer: "Well, we left Tucson, Arizona, on May 3, 2026.",
          why: "Comma after Well. Comma between Tucson and Arizona. Comma between the day and the year. The comma after Arizona separates the place from the rest of the sentence.",
          miss: "Well needs a comma, Tucson needs a comma before Arizona, and May 3 needs a comma before 2026."
        }
      ],
      rule: "Use a comma after yes, no, well, or why at the start; between coordinate adjectives that can trade places; before a coordinating conjunction that joins two independent clauses; after an introductory dependent clause; around a name in direct address; between a quoted sentence and the words that introduce it; between a city and a state; among items in a series; in a date or an address; and after the greeting of a friendly letter and the closing of any letter. Do not use a comma only because a sentence is long.",
      terms: [
        { en: "coordinate adjectives", zh: "并列形容词" }
      ],
      transfer: {
        id: "cm-transfer",
        type: "edit",
        prompt: "A letter opening and a compound sentence. Add only the commas the boundaries need.",
        start: "Dear Priya\nThe frost came and the basil blackened.",
        answers: [
          "Dear Priya,\nThe frost came, and the basil blackened."
        ],
        why: "A friendly greeting takes a comma. The two clauses take a comma before and.",
        miss: "Comma after Priya, and a comma before and. Do not put a comma after came only."
      },
      reviewBank: {
        id: "cm-review",
        type: "choose",
        prompt: "Which sentence’s comma is doing a real job?",
        options: [
          opt("a", "The dog, slept.", false, "Nothing is set off. The comma splits the subject from the verb."),
          opt("b", "When the frost came, the basil blackened.", true, "The comma closes an introductory dependent clause."),
          opt("c", "The dog slept, dreamed.", false, "Two verbs in one predicate are not a series of clauses, and this comma does not use and.")
        ]
      }
    },
    {
      id: "apostrophes",
      stage: 4,
      objectives: ["punct.apostrophe-contraction", "punct.apostrophe-singular", "punct.apostrophe-plural"],
      need: {
        already: "You can make nouns plural, and you know possessive nouns can work as adjectives.",
        stuck: "dogs, dog’s, and dogs’ look almost the same and mean three different things: more than one dog, one dog owning something, more than one dog owning something. it’s and its are the same trap. The apostrophe is not a decoration on every s.",
        forces: "You have to decide whether something was left out, or whether a noun owns something, and then whether that owner is singular or plural."
      },
      question: "Is this apostrophe standing for missing letters, or for ownership?",
      phenomenon: "it’s = it is. its = belonging to it. the dog’s bowl. the dogs’ bowls. the children’s boots.",
      lines: ["it's late / its bowl", "the dog's bowl", "the dogs' bowls", "the children's boots"],
      contrasts: [
        { text: "The dog’s bowl is full.", note: "One owner. Apostrophe before the s." },
        { text: "The dogs’ bowls are full.", note: "The plural dogs already ends in s. The apostrophe follows that s." }
      ],
      counter: "Stand-alone possessive pronouns do not take apostrophes: yours, hers, ours, theirs. its in its bowl does not take one either, and there it modifies the noun. It is not a stand-alone form like hers. it’s always means it is or it has. An irregular plural that does not end in s takes ’s: children’s, not childrens’. A plural that is not possessive takes no apostrophe at all: two dogs, not two dog’s.",
      before: [
        {
          id: "ap-sort",
          type: "classify",
          prompt: "What does the form show?",
          bins: [
            { id: "con", label: "Contraction: letters left out" },
            { id: "sing", label: "One owner" },
            { id: "plur", label: "More than one owner" },
            { id: "none", label: "Plural or possessive pronoun: no apostrophe" }
          ],
          cards: [
            card("its", "it's late", "con", "it is late. The apostrophe marks the missing i."),
            card("bowl", "its bowl", "none", "its modifies bowl. No apostrophe. This is not the stand-alone form hers."),
            card("dog", "the dog's bowl", "sing", "One dog owns the bowl."),
            card("dogs", "the dogs' bowls", "plur", "More than one dog. The plural ends in s, so the apostrophe follows."),
            card("child", "the children's boots", "plur", "children is an irregular plural with no s, so ownership adds ’s. The meaning is still plural owners."),
            card("two", "two dogs", "none", "A plain plural. Nobody owns anything in this phrase.")
          ]
        },
        {
          id: "ap-edit",
          type: "edit",
          prompt: "Fix the apostrophes. One dog owns the bowl. The animal is hungry, and it is time to fill that bowl.",
          start: "Its time to fill the dogs bowl because its hungry.",
          answer: "It's time to fill the dog's bowl because it's hungry.",
          why: "Both it's mean it is. dog's is one owner. its would have been right only for possession, which is not what these two words are doing.",
          miss: "it's, dog's, it's. The middle one is ownership by one dog."
        }
      ],
      rule: "An apostrophe in a contraction marks missing letters. An apostrophe plus s makes a singular noun possessive, and also a plural noun that does not already end in s. A plural that ends in s adds only the apostrophe. Stand-alone possessive pronouns do not take apostrophes. its before a noun does not take one either. A plain plural takes none.",
      terms: [
        { en: "contraction", zh: "缩写（省字符）" },
        { en: "possessive", zh: "所有格" }
      ],
      transfer: {
        id: "ap-transfer",
        type: "choose",
        prompt: "Several students own the garden. Which form fits “the tools belonging to the students”?",
        options: [
          opt("a", "the student's tools", false, "That is one student."),
          opt("b", "the students' tools", true, "students already ends in s. The apostrophe follows."),
          opt("c", "the students tools", false, "Without the apostrophe, the phrase does not show ownership.")
        ]
      },
      reviewBank: {
        id: "ap-review",
        type: "choose",
        prompt: "The leash belongs to it. Which word?",
        options: [
          opt("a", "it's leash", false, "it's means it is. “It is leash” does not make sense."),
          opt("b", "its leash", true, "its modifies leash. No apostrophe. It is not the stand-alone form hers."),
          opt("c", "its' leash", false, "Possessive pronouns do not grow an apostrophe.")
        ]
      }
    },
    {
      id: "quotes-underlines",
      stage: 4,
      objectives: ["punct.quotes", "punct.short-titles", "punct.underline-publications", "punct.underline-vehicles", "punct.underline-art"],
      need: {
        already: "You can set a comma between a speaker and a quoted sentence, and you can capitalize the first word of that quotation.",
        stuck: "The listener cannot see where the speaker’s words start unless the quotation marks are there. Titles have a second problem: a short work that lives inside a longer one is marked differently from the long work, a ship, a film, or a painting. On a screen, italics often do the job underlining does on paper.",
        forces: "You need quotation marks for speech and for short titles, and underlining for the long or standalone works this course marks that way."
      },
      question: "Is this someone speaking, a short work, or a long work standing on its own?",
      phenomenon: "Mina said, “The map is wet.” She read the poem “Night Rain” in the book River Notes. The ship Cedar crossed at dusk.",
      lines: [
        "Mina said, “The map is wet.”",
        "the poem “Night Rain”",
        "the book River Notes",
        "the ship Cedar"
      ],
      contrasts: [
        { text: "“Night Rain”", note: "A poem, a short work. Quotation marks." },
        { text: "River Notes", note: "A book. This course underlines it. A screen may show it in italics for the same reason." }
      ],
      counter: "A paraphrase does not take quotation marks: Mina said that the map was wet. You did not quote her words. Do not underline a short story or a song; those take quotation marks. Do underline, in this course, the names of ships, planes, trains, spacecraft, plays, films, and works of art, along with books, newspapers, and magazines. The underline and the italic are two ways to mark the same class of title. This course asks you to underline so the mark is visible in plain text.",
      before: [
        {
          id: "qu-sort",
          type: "classify",
          prompt: "How does this course mark it?",
          bins: [
            { id: "quote", label: "Quotation marks" },
            { id: "under", label: "Underline (italics on many screens)" },
            { id: "none", label: "No title marks: it is not a title or a direct quote" }
          ],
          cards: [
            card("said", "Mina said, The map is wet.", "quote", "Those are her words. Quotation marks go around them."),
            card("that", "Mina said that the map was wet.", "none", "A paraphrase. No quotation marks."),
            card("poem", "the poem Night Rain", "quote", "A poem is a short work."),
            card("song", "the song River Road", "quote", "A song is a short work."),
            card("book", "the book River Notes", "under", "A book."),
            card("paper", "the newspaper Cedar Daily", "under", "A newspaper."),
            card("ship", "the ship Cedar", "under", "A ship’s name."),
            card("film", "the film Night Market", "under", "A film."),
            card("art", "the painting Blue Jar", "under", "A work of art.")
          ]
        },
        {
          id: "qu-edit",
          type: "edit",
          prompt: "Punctuate the direct quotation. The words inside the quotes are a full sentence.",
          start: "Mina said the map is wet.",
          answers: ["Mina said, \"The map is wet.\""],
          why: "Comma after said, capital The, quotation marks around the sentence she spoke, period inside.",
          miss: "You need a comma, quotation marks, a capital on The, and a period before the closing quote."
        }
      ],
      rule: "Put quotation marks around a speaker’s exact words and around titles of short works: poems, songs, short stories, articles, and other parts of books, magazines, or newspapers. Underline titles of books, newspapers, and magazines, and the names of ships, planes, trains, spacecraft, plays, films, and works of art. Italics are the on-screen form of that same underline. Do not put quotation marks around a paraphrase.",
      terms: [
        { en: "direct quotation", zh: "直接引语" },
        { en: "underline", zh: "下划线（书名等）" }
      ],
      transfer: {
        id: "qu-transfer",
        type: "choose",
        prompt: "You mention a short story inside a book. How do you mark the two titles in this course?",
        options: [
          opt("a", "Underline both.", false, "The short story is not a standalone book."),
          opt("b", "Quotation marks around the short story, underline the book.", true, "Short work in quotes. Long work underlined."),
          opt("c", "Quotation marks around both.", false, "The book is a long work. This course underlines it.")
        ]
      },
      reviewBank: {
        id: "qu-review",
        type: "choose",
        prompt: "How does this course mark the name of a spacecraft?",
        options: [
          opt("a", "Quotation marks", false, "A spacecraft’s name is marked like a ship, not like a poem."),
          opt("b", "Underline", true, "Ships, planes, trains, and spacecraft are underlined in this course."),
          opt("c", "No mark", false, "The name would look like an ordinary noun.")
        ]
      }
    },
    {
      id: "colons-semicolons",
      stage: 4,
      objectives: ["punct.colon-scripture", "punct.colon-time", "punct.colon-business", "punct.semi-clauses", "punct.semi-transition", "gram.transitions"],
      extraReviews: ["conjunctions"],
      need: {
        already: "You can join independent clauses with a comma and a coordinating conjunction, and you know however is not on the list of those conjunctions.",
        stuck: "Two independent clauses with no conjunction still need a boundary stronger than a comma. A transitional word such as however is not that conjunction. Time, a scripture reference, and a business greeting each use a colon for a different, narrower job. Using a semicolon before and is one mark too many.",
        forces: "You need the colon’s three jobs and the semicolon’s two, or formal sentences and business letters will use a comma for a job it cannot do."
      },
      question: "Is this a colon’s announcement, or a semicolon’s boundary between equals?",
      phenomenon: "The reference is written John 3:16. The bus leaves at 7:30. Dear Ms. Cole: The dog slept; the cat watched. The dog slept; however, the cat watched.",
      lines: ["John 3:16", "7:30", "Dear Ms. Cole:", "The dog slept; the cat watched.", "The dog slept; however, the cat watched."],
      contrasts: [
        { text: "The dog slept, and the cat watched.", note: "Comma plus a coordinating conjunction." },
        { text: "The dog slept; the cat watched.", note: "No conjunction. The semicolon holds two independent clauses apart." }
      ],
      counter: "however cannot be glued on with only a comma: “The dog slept, however, the cat watched” is still a comma splice. The pattern is semicolon, transitional word, comma. A colon does not join two ordinary clauses in this lesson. It introduces a scripture reference’s verse, the minutes of a time, or the body of a business letter after the greeting. A friendly letter’s greeting still takes a comma, not a colon.",
      before: [
        {
          id: "cs-sort",
          type: "classify",
          prompt: "Which mark does this job?",
          bins: [
            { id: "colon", label: "Colon" },
            { id: "semi", label: "Semicolon" },
            { id: "comma", label: "Comma, not a colon or semicolon" }
          ],
          cards: [
            card("verse", "Between chapter and verse: John 3 and 16", "colon", "John 3:16. You are marking the reference, not quoting the verse."),
            card("time", "Between hour and minute: 7 and 30", "colon", "7:30."),
            card("biz", "After Dear Ms. Cole in a business letter", "colon", "A business greeting ends with a colon."),
            card("friend", "After Dear Mina in a friendly letter", "comma", "A friendly greeting ends with a comma, not a colon."),
            card("two", "Two independent clauses with no conjunction", "semi", "The dog slept; the cat watched."),
            card("how", "Before however when it joins two clauses", "semi", "The dog slept; however, the cat watched. Comma after however.")
          ]
        },
        {
          id: "cs-edit",
          type: "edit",
          prompt: "Repair the comma splice by using however as a transition, with the semicolon and the comma.",
          start: "The frost came, however the basil survived.",
          answer: "The frost came; however, the basil survived.",
          why: "however is a transitional word, not a coordinating conjunction. Semicolon before it, comma after it.",
          miss: "Put a semicolon before however and a comma after it."
        }
      ],
      rule: "Use a colon between the chapter and verse of a scripture reference, between the hour and the minute, and after the greeting of a business letter. Use a semicolon between independent clauses that are not joined by a coordinating conjunction. When a transitional word such as however, therefore, or meanwhile joins those clauses, put a semicolon before it and a comma after it. A friendly greeting still takes a comma.",
      terms: [
        { en: "colon", zh: "冒号" },
        { en: "semicolon", zh: "分号" },
        { en: "transitional word", zh: "过渡词" }
      ],
      transfer: {
        id: "cs-transfer",
        type: "choose",
        prompt: "A business email’s cousin on paper. Which greeting fits a business letter?",
        options: [
          opt("a", "Dear Ms. Cole,", false, "That comma fits a friendly letter."),
          opt("b", "Dear Ms. Cole:", true, "A business greeting ends with a colon."),
          opt("c", "Dear Ms. Cole;", false, "A semicolon does not end a greeting.")
        ]
      },
      reviewBank: {
        id: "cs-review",
        type: "choose",
        prompt: "Which sentence punctuates the transition?",
        options: [
          opt("a", "The bus waited, therefore the class was late.", false, "Comma splice. therefore is not a coordinating conjunction."),
          opt("b", "The bus waited; therefore, the class was late.", true, "Semicolon before the transition, comma after it."),
          opt("c", "The bus waited therefore the class was late.", false, "No boundary at all.")
        ]
      }
    },
    {
      id: "proofreading",
      stage: 4,
      objectives: ["mech.proofreader"],
      extraReviews: ["commas", "apostrophes"],
      need: {
        already: "You can fix capitals, end marks, commas, and apostrophes when you are looking for one of them.",
        stuck: "A real draft has several faults at once, and another reader often marks them with proofreader’s marks instead of rewriting the line. If you cannot read the marks, you cannot use the note.",
        forces: "You need the few marks that say delete, insert, capitalize, lowercase, transpose, and start a new paragraph."
      },
      question: "What change is this mark asking for?",
      phenomenon: "A marked line is an instruction, not a finished sentence. The mark tells you the operation.",
      lines: ["delete the extra word", "insert a missing word", "three underlines: capitalize", "a slash: lowercase", "a swap mark: transpose", "¶ : new paragraph"],
      contrasts: [
        { text: "the the dog slept  (delete mark on the second the)", note: "The mark removes a word. It does not comment on the dog." },
        { text: "the dog slept  (caret between dog and slept, with quietly above)", note: "The caret inserts. The line is not already complete." }
      ],
      counter: "A proofreader’s mark is not a grade and not a rewrite. If the caret has no word with it, you do not get to invent news. You insert only what the mark supplies. And a paragraph mark does not mean “indent one word.” It means this sentence starts a new paragraph.",
      before: [
        {
          id: "pf-sort",
          type: "classify",
          prompt: "Match the mark to the operation.",
          bins: [
            { id: "del", label: "Delete" },
            { id: "ins", label: "Insert" },
            { id: "cap", label: "Capitalize" },
            { id: "low", label: "Lowercase" },
            { id: "tr", label: "Transpose (swap)" },
            { id: "para", label: "New paragraph" }
          ],
          cards: [
            card("del", "A loop with a tail through extra word", "del", "Delete what the mark crosses."),
            card("ins", "A caret with a word written above the line", "ins", "Insert that word at the caret."),
            card("cap", "Three short underlines under a letter", "cap", "Capitalize that letter."),
            card("low", "A slanted slash through a capital", "low", "Make it lowercase."),
            card("tr", "A curved swap over two letters or words", "tr", "Trade their places."),
            card("p", "The pilcrow ¶ in the margin before a sentence", "para", "Start a new paragraph there.")
          ]
        },
        {
          id: "pf-edit",
          type: "edit",
          prompt: "Apply all of these marks to the line: capitalize the; delete the second the; insert quietly between dog and slept; put a period at the end. Result: The dog quietly slept.",
          start: "the dog the slept",
          answer: "The dog quietly slept.",
          why: "Capital, one the, the inserted adverb, and a period. Every change was one of the marks.",
          miss: "The dog quietly slept. — capital, no doubled the, quietly inserted, period at the end."
        }
      ],
      rule: "Proofreader’s marks are operations: delete, insert at a caret, capitalize (three underlines), lowercase (a slash), transpose, and start a paragraph (¶). Do the operation the mark names. Do not add news the mark did not supply.",
      terms: [
        { en: "proofreader's marks", zh: "校对符号" }
      ],
      transfer: {
        id: "pf-transfer",
        type: "edit",
        prompt: "Marks on a garden note: lowercase the capital on And; transpose crate wooden into wooden crate; delete very. The sentence should read: The basil sat in a wooden crate.",
        start: "The basil sat in a crate wooden very. And",
        answers: ["The basil sat in a wooden crate."],
        why: "wooden crate is the swapped order. very is deleted. The stray And is not part of the sentence once the mark ends the thought at crate.",
        miss: "The basil sat in a wooden crate."
      },
      reviewBank: {
        id: "pf-review",
        type: "choose",
        prompt: "Three underlines under the m in monday mean what?",
        options: [
          opt("a", "Delete monday", false, "Delete is a loop through the word, not three underlines."),
          opt("b", "Capitalize the m", true, "Three underlines mean capitalize."),
          opt("c", "Start a new paragraph", false, "That mark is the pilcrow ¶.")
        ]
      }
    },
    {
      id: "diction",
      stage: 4,
      objectives: ["word.specific", "word.syn-ant-hom", "word.dictionary", "word.thesaurus"],
      need: {
        already: "You can choose an effective verb such as trotted instead of went, and you can proofread the marks on a line.",
        stuck: "A correct sentence can still hand the listener the wrong picture. “The animal went away” might be a fox or a beetle. A thesaurus can list large next to big, and large still fails for a voice. Bark can be a covering or a cry. Opening a dictionary does not help if the word you need is not on that page.",
        forces: "You need to find the page, read the numbered senses, and test a near-synonym in the sentence you actually have."
      },
      question: "Which word makes the listener see the thing you mean?",
      phenomenon: "A dictionary page is headed seal — seed. bark is not on it. On the right page, bark has more than one sense. large sits next to big in a thesaurus and still will not do for a voice.",
      lines: ["Guide words: seal — seed", "bark 1. noun. a tree’s outer covering  2. verb. to cry as a dog", "a big rock / a big voice"],
      contrasts: [
        { text: "a big rock / a large rock", note: "Here large can stand in for big. Both name size." },
        { text: "a big voice / a large voice", note: "large does not name a sound. loud does. The thesaurus pair is not a free swap." }
      ],
      counter: "Synonyms are not interchangeable. slumber is a near-synonym of sleep and sounds literary or heavy. nap is a short daytime sleep. A thesaurus that lists all three is offering candidates, not matches. Homonyms share a sound or a spelling and not a meaning. Guide words are the first and last entries on the page, so those two words are on the page. A word that comes before the first guide word, or after the last, is on a different page. Reading a sense you remember will not fix the wrong page.",
      before: [
        {
          id: "dic-guide",
          type: "classify",
          prompt: "The guide words at the top of the page are seal and seed. Those two words are the first and last entries on the page, so they belong on it. A word also belongs here if it comes after seal and before seed. Sort each word.",
          bins: [
            { id: "on", label: "On this page" },
            { id: "early", label: "Before this page" },
            { id: "late", label: "After this page" }
          ],
          cards: [
            card("seal", "seal", "on", "seal is the first guide word. It is the first entry on this page, not a word from the page before."),
            card("seed", "seed", "on", "seed is the last guide word. It is the last entry on this page. The next page starts after it."),
            card("seam", "seam", "on", "seal, seam, seed. seam sits between the guide words, so it is on this page."),
            card("seat", "seat", "on", "seat comes after seal and before seed, so it is on this page."),
            card("bark", "bark", "early", "b comes before s. bark is before the first guide word, so it is not on this page."),
            card("sell", "sell", "late", "sell comes after seed. It is past the last guide word. Turn forward.")
          ]
        },
        {
          id: "dic-entry",
          type: "choose",
          prompt: "Dictionary entry — bark. 1. noun. the tough outer covering of a tree or shrub. 2. verb. to make the short loud cry of a dog. 3. noun. that cry. Which meaning fits “The birch bark peeled in curls”?",
          options: [
            opt("a", "Meaning 2, the cry", false, "Nothing in the sentence is making a sound. peeled in curls fits a covering."),
            opt("b", "Meaning 1, the covering", true, "Birch bark is the outer covering, and it peeled."),
            opt("c", "Meaning 3, the noun for the cry", false, "A cry does not peel in curls.")
          ]
        },
        {
          id: "dic-thes",
          type: "choose",
          prompt: "Thesaurus candidates for sleep: slumber, nap, sleep. The sentence is about a twenty-minute rest after lunch. Which word fits?",
          options: [
            opt("a", "slumber", false, "Near in meaning, wrong in weight. slumber sounds long, deep, or literary."),
            opt("b", "nap", true, "A nap is a short rest, often in the daytime. The twenty minutes after lunch match it."),
            opt("c", "sleep", false, "Not wrong, and less exact. The listener does not learn that the rest was short.")
          ]
        },
        {
          id: "dic-ant",
          type: "classify",
          prompt: "What relation is this pair?",
          bins: [
            { id: "syn", label: "Synonyms: close in meaning, not copies" },
            { id: "ant", label: "Antonyms: opposite in this context" },
            { id: "hom", label: "Homonyms: same sound or spelling, different meaning" }
          ],
          cards: [
            card("s", "nap / slumber", "syn", "Both are kinds of sleep. They are not interchangeable."),
            card("a", "scarce / plentiful", "ant", "Opposites when you are talking about how much there is."),
            card("h", "bark (covering) / bark (cry)", "hom", "Same spelling, different meanings. Context chooses.")
          ]
        },
        {
          id: "dic-swap",
          type: "choose",
          prompt: "A thesaurus lists large next to big. The sentence is “She has a big voice.” Which revision keeps the meaning?",
          options: [
            opt("a", "She has a large voice.", false, "large fits the size of a thing, as in a large rock. It does not name the sound of a voice. The list offered it. This sentence refuses it."),
            opt("b", "She has a loud voice.", true, "loud names the sound. It is a fit for this sentence, not a free replacement for every big."),
            opt("c", "She has a voice.", false, "You removed big and also removed the news about the sound.")
          ]
        }
      ],
      rule: "Choose the specific word the listener can picture. Synonyms are near in meaning and still differ in use. Antonyms oppose each other in a given context. Homonyms share a sound or a spelling and not a meaning. The two guide words are the first and last entries on the dictionary page, so both of them are on that page. A word between them is on the page too. A word before the first, or after the last, is not. Then read the numbered senses and the part of speech. The sentence chooses the sense, not the first meaning in the entry. A thesaurus offers near-synonyms. Test each one in the sentence. A word that works for a rock may fail for a voice.",
      terms: [
        { en: "guide words", zh: "引导词" },
        { en: "synonym", zh: "同义词" },
        { en: "antonym", zh: "反义词" },
        { en: "homonym", zh: "同音异义词" },
        { en: "thesaurus", zh: "同义词词典" }
      ],
      transfer: {
        id: "dic-transfer",
        type: "write",
        prompt: "Write one group of your own about a specific bird moving quickly from a fence to an oak. Do not copy a sentence from earlier in this lesson. The check looks for a capital and an end mark. It does not verify that the group is a complete sentence, and it does not judge whether your noun or your verb is accurate. You do that with the boxes. A complete sentence here needs a subject and a predicate, or a command whose you is understood. “The old green tree.” has a capital and a period and is still not one.",
        placeholder: "A …",
        saveAs: "diction-bird",
        spec: { minSentences: 1 },
        rubric: [
          rub("noun", "I named a specific kind of bird.", "Sparrow, wren, or finch is specific. “An animal” or “a bird” alone is not. The machine did not check this."),
          rub("verb", "The verb shows a quick movement.", "Darted, flashed, or swooped shows the speed. went does not. The machine did not check this."),
          rub("place", "The sentence gets the bird from the fence to the oak.", "Both places are in the sentence. The machine did not check this."),
          rub("whole", "What I wrote is a complete thought: a subject and a predicate, or a command whose you is understood.", "The machine only saw a capital and an end mark. “The old green tree.” would pass that and still not be a complete sentence.")
        ]
      },
      reviewBank: {
        id: "dic-review",
        type: "choose",
        prompt: "seal: 1. verb. to close tightly. 2. noun. a sea mammal. Which meaning fits “Seal the jar before the jam cools”?",
        options: [
          opt("a", "The sea mammal", false, "A mammal is not what you do to a jar."),
          opt("b", "To close tightly", true, "The verb meaning matches the jar."),
          opt("c", "Either one. Homonyms are the same word.", false, "They share a spelling. The sentence uses only one meaning.")
        ]
      }
    },
    {
      id: "usage-pairs",
      stage: 4,
      objectives: ["word.between-among", "word.can-may", "word.less-fewer", "word.amount-number"],
      need: {
        already: "You can pick a specific word and reject a near-synonym that does not fit.",
        stuck: "Four pairs are taught as if they were grammar laws. They are not all the same kind of fact. less and fewer track countability closely in formal writing. can and may, in ordinary speech, do not stay in the textbook lanes. between is also used for more than two when the relation is pairwise.",
        forces: "You need the formal choice this course asks for, and you need to know which part is a convention of register rather than a rule of the language."
      },
      question: "What distinction is this pair actually marking, and where does speech go its own way?",
      phenomenon: "between two, among a group; can for ability and may for permission in formal writing; fewer crumbs, less rice; the number of jars, the amount of jam.",
      lines: ["between / among", "can / may", "fewer / less", "number / amount"],
      contrasts: [
        { text: "fewer crumbs / less rice", note: "crumbs can be counted. rice, in this phrase, cannot." },
        { text: "Can you lift this jar? / May I open the window?", note: "Formal writing splits ability from permission. At the lunch table, Can I open the window? is ordinary English." }
      ],
      counter: "Do not “correct” a person’s spoken “Can I sit here?” as if it were a broken sentence. It is a register difference. between is the school choice for two items, and it is also standard when distinct pairs are in view: “a path between the three oaks” can mean each pair of oaks. among is for people or things talked about as members of a group or as a whole, as in “among the students” or “among friends.” Those students and friends can be counted. among is not the mass-noun idea that makes rice take less. For the exercises, use between for two and among for a group unless the sentence is about pairwise relations. less with count nouns (“less people”) is common in speech; formal writing here uses fewer for count nouns.",
      before: [
        {
          id: "use-sort",
          type: "classify",
          prompt: "Which word fits formal school writing in this sentence?",
          bins: [
            { id: "between", label: "between" },
            { id: "among", label: "among" },
            { id: "fewer", label: "fewer" },
            { id: "less", label: "less" },
            { id: "number", label: "number" },
            { id: "amount", label: "amount" },
            { id: "can", label: "can (ability)" },
            { id: "may", label: "may (permission, formal)" }
          ],
          cards: [
            card("two", "The path runs ____ the river and the road.", "between", "Two landmarks. between."),
            card("group", "We divided the seeds ____ the four classes.", "among", "The four classes are talked about as one group. among is not a word for uncountable nouns. Rice is a mass and takes less; the classes can be counted and still take among. If you meant each class paired with each other class, between would also be defensible."),
            card("crumbs", "There are ____ crumbs on the plate.", "fewer", "Crumbs are countable."),
            card("rice", "There is ____ rice in the pot.", "less", "Rice here is a mass, not counted grains."),
            card("jars", "The ____ of jars is six.", "number", "Jars are countable."),
            card("jam", "The ____ of jam is small.", "amount", "Jam is a mass."),
            card("lift", "____ you lift this crate?", "can", "The question is about ability."),
            card("open", "____ I open the window?", "may", "In formal writing, permission takes may. Spoken English often uses can here. That spoken use is not a mistake. It is a different register.")
          ]
        },
        {
          id: "use-three",
          type: "choose",
          prompt: "The trail runs between the three oaks, one gap at a time. Which word fits that pairwise reading?",
          options: [
            opt("a", "among, because any group larger than two must take among", false, "Three does not force among. between is standard when each pair is in view. among is for members of a group talked about as a whole, not a rule that starts at the number three, and not a mass-noun word."),
            opt("b", "between", true, "One gap at a time is pairwise. between is not a rule that dies at the number two."),
            opt("c", "into", false, "Nothing is crossing into the oaks. into marks a different relation.")
          ]
        },
        {
          id: "use-friends",
          type: "choose",
          prompt: "She sat ____ her friends and talked. The friends are several people, talked about as one group. Which word fits, and why?",
          options: [
            opt("a", "among, because friends are an uncountable mass like rice", false, "Friends can be counted. among is not the mass-noun word. less is the word that goes with a mass such as rice."),
            opt("b", "among, because the friends are talked about as members of a group", true, "No pair is named. The sentence treats the friends as one group she sat with."),
            opt("c", "between, because people always form pairs", false, "between would fit if the sentence named a pair, or one gap at a time. This sentence does not.")
          ]
        }
      ],
      rule: "In this course’s formal writing, use between for two, and also for a clear pairwise relation when there are more than two, as in one gap at a time between three oaks. Use among when the people or things are talked about as members of a group or as a whole: among the students, among friends. Those can be counted. Do not treat among as the mass-noun partner of less. fewer and number go with count nouns. less and amount go with noncount nouns. can is ability. may is permission in formal writing. can for permission and less with some count nouns are common in speech. Name the register. Do not pretend the spoken forms are broken grammar.",
      terms: [
        { en: "count noun", zh: "可数名词" },
        { en: "noncount noun", zh: "不可数名词" },
        { en: "register", zh: "语体" }
      ],
      transfer: {
        id: "use-transfer",
        type: "choose",
        prompt: "A pantry. Which sentence fits the formal count distinction?",
        options: [
          opt("a", "We have less jars than last year.", false, "jars are countable. Formal writing wants fewer."),
          opt("b", "We have fewer jars and less flour than last year.", true, "jars can be counted. flour is a mass."),
          opt("c", "We have fewer flour than last year.", false, "flour is not counted with fewer in this use.")
        ]
      },
      reviewBank: {
        id: "use-review",
        type: "choose",
        prompt: "A friend says, “Can I borrow your pencil?” What is true?",
        options: [
          opt("a", "The sentence is not English.", false, "It is ordinary spoken English."),
          opt("b", "In formal writing, may would mark permission. In speech, can is the usual permission word.", true, "You can hear both facts at once."),
          opt("c", "can can only mean permission, never ability.", false, "“Can you lift this?” is ability.")
        ]
      }
    },
    {
      id: "inference",
      stage: 4,
      objectives: ["word.inference"],
      need: {
        already: "You can choose words that show a picture, and you can tell a formal convention from a spoken one.",
        stuck: "A sentence can be true and still not say what a listener concludes. “The dog’s bowl is still full at noon” states one fact. “The dog has not eaten” is a fair inference. “The dog is sick” is a leap. If you treat the leap as something the sentence said, you report news that was never given.",
        forces: "You need to separate what the words state, what a careful listener may infer, and what would be an overclaim."
      },
      question: "What did the sentence say, and what did you add?",
      phenomenon: "The dog’s bowl is still full at noon. The classroom lights are off and the chairs are up.",
      lines: ["The dog’s bowl is still full at noon.", "The classroom lights are off and the chairs are up."],
      contrasts: [
        { text: "The bowl is still full at noon.", note: "Stated. You could check it." },
        { text: "The dog may not have eaten this morning.", note: "A fair inference. Other explanations exist: someone refilled the bowl." }
      ],
      counter: "An inference is not a fact just because it is reasonable. “The dog is sick” does not follow. The sentence gave you a full bowl, not a symptom. And the absence of a stated cause is not a stated cause. When you write, label an inference as one, or show the facts and let the reader infer.",
      before: [
        {
          id: "inf-sort",
          type: "classify",
          prompt: "The only stated fact is: the dog’s bowl is still full at noon. Sort the claims.",
          bins: [
            { id: "said", label: "The sentence stated this" },
            { id: "fair", label: "A fair inference, not a fact" },
            { id: "leap", label: "More than the words can carry" }
          ],
          cards: [
            card("full", "The bowl is full at noon.", "said", "That is the sentence."),
            card("ate", "The dog may not have eaten yet.", "fair", "Possible, and not proven. Someone may have refilled the bowl."),
            card("sick", "The dog is sick.", "leap", "No symptom was stated."),
            card("noon", "It is noon.", "said", "The sentence places the fact at noon.")
          ]
        },
        {
          id: "inf-class",
          type: "choose",
          prompt: "The classroom lights are off and the chairs are up. Which claim is a fair inference rather than a fact or a leap?",
          options: [
            opt("a", "The lights are off.", false, "That part is stated. It is a fact in the scene, not an inference."),
            opt("b", "Class may be over.", true, "Chairs up and lights off often mean the room is done for now. You do not know it. You infer it."),
            opt("c", "The teacher is angry.", false, "Nothing in the two facts supports a feeling.")
          ]
        }
      ],
      rule: "A stated fact is in the words. An inference is a conclusion you draw from those words, and it stays possible rather than proven. An overclaim adds a cause, a feeling, or a fact the words cannot carry. When you write, do not hand an inference to the reader as if the source had stated it.",
      terms: [
        { en: "inference", zh: "推断" }
      ],
      transfer: {
        id: "inf-transfer",
        type: "choose",
        prompt: "A garden note states only: the soil under the mulch is damp, and the bare soil is dry. Which is a fair inference?",
        options: [
          opt("a", "The mulch kept the water from evaporating.", true, "That is a reasonable conclusion. The note did not say the word mulch “caused” it in those words, so you still mark it as an inference if you write it up."),
          opt("b", "The bare soil is dry.", false, "Stated."),
          opt("c", "The garden will die tomorrow.", false, "One dry patch does not carry that prediction.")
        ]
      },
      reviewBank: {
        id: "inf-review",
        type: "choose",
        prompt: "You write, “The dog is sick because the bowl is full.” What went wrong?",
        options: [
          opt("a", "Nothing. An inference is a fact.", false, "An inference is a conclusion, not a stated fact."),
          opt("b", "A possible inference was written as the cause.", true, "The full bowl does not state sickness. If you mention the idea, mark it as a possibility."),
          opt("c", "Bowls cannot be full at noon.", false, "The scene stated that they can.")
        ]
      }
    }
  ];
});
