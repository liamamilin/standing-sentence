(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.stage3 = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function opt(id, text, ok, why) { return { id: id, text: text, ok: ok, why: why }; }
  function card(id, text, bin, why) { return { id: id, text: text, bin: bin, why: why }; }

  return [
    {
      id: "word-jobs",
      stage: 3,
      objectives: ["pos.eight", "adj.articles"],
      need: {
        already: "You can see clauses, subjects, and verbs. You can repair a run-together sentence by marking a reason as a dependent clause.",
        stuck: "The same word can do different work. In “The cook can cook,” the first cook names a person and the second names an action. If you label a word from a list in your memory, you will miss the job it has in this sentence.",
        forces: "You have to sort words by the job they are doing here. This course uses eight job-classes. The job comes first. The class name comes after."
      },
      question: "What job is this word doing in this sentence?",
      phenomenon: "One spelling, two jobs. Then one sentence that needs every kind of job.",
      lines: ["The cook can cook.", "Oh, the small dog quickly jumped over the gate, and it barked."],
      contrasts: [
        { text: "The cook can cook.", note: "First cook names a person. Second cook names the action." },
        { text: "The game is over. / The dog jumped over the gate.", note: "over has no object in the first sentence. In the second, the gate completes it." }
      ],
      counter: "a, an, and the are adjectives in this course: they tell which or how many, in a very general way. Some linguists call them determiners and count that as a separate class. This course does not. Do not add a ninth part of speech. Also, over is not always a preposition. Without an object, it is an adverb.",
      before: [
        {
          id: "job-cook",
          type: "choose",
          prompt: "In “The cook can cook,” what changed between the two cooks?",
          options: [
            opt("a", "Nothing. Both words name a person.", false, "The second cook does not name a second person. It tells what the person can do."),
            opt("b", "The first names a person. The second names the action.", true, "The spelling is the same. The job follows the sentence, not the spelling."),
            opt("c", "Both words name the action.", false, "The first cook is who can do it. Without that person, can cook has no focus.")
          ]
        },
        {
          id: "job-over",
          type: "classify",
          prompt: "Same word. Sort by the job in that sentence.",
          bins: [
            { id: "adv", label: "Nothing after it completes the word" },
            { id: "prep", label: "The gate completes it" }
          ],
          cards: [
            card("g", "The game is over.", "adv", "Nothing completes over. It tells the state of the game."),
            card("d", "The dog jumped over the gate.", "prep", "the gate completes over. Over relates jumped to the gate.")
          ]
        },
        {
          id: "job-eight",
          type: "classify",
          prompt: "In “Oh, the small dog quickly jumped over the gate, and it barked,” sort these words.",
          bins: [
            { id: "n", label: "Names a person, place, thing, or idea" },
            { id: "v", label: "Tells what the subject does" },
            { id: "adj", label: "Tells which or what kind of noun" },
            { id: "adv", label: "Tells how the action happened" },
            { id: "pro", label: "Stands in for a noun" },
            { id: "prep", label: "Relates a noun to another word" },
            { id: "conj", label: "Joins" },
            { id: "int", label: "Bursts in, outside the clause" }
          ],
          cards: [
            card("dog", "dog", "n", "It names the animal."),
            card("jumped", "jumped", "v", "It tells what the dog did."),
            card("small", "small", "adj", "It tells what kind of dog."),
            card("the", "the", "adj", "In this course the is an adjective. It points at a particular dog. It is not a ninth class."),
            card("quickly", "quickly", "adv", "It tells how the dog jumped."),
            card("it", "it", "pro", "It stands in for the dog."),
            card("over", "over", "prep", "It relates jumped to the gate."),
            card("and", "and", "conj", "It joins the two clauses."),
            card("oh", "Oh", "int", "It bursts in. It is not the subject and not the verb.")
          ]
        }
      ],
      rule: "A word’s part of speech is the job it has in this sentence. This course uses eight classes: noun, verb, adjective, adverb, pronoun, preposition, conjunction, and interjection. Articles are adjectives here. A word can change jobs when the sentence changes.",
      terms: [
        { en: "noun", zh: "名词" },
        { en: "verb", zh: "动词" },
        { en: "adjective", zh: "形容词" },
        { en: "adverb", zh: "副词" },
        { en: "pronoun", zh: "代词" },
        { en: "preposition", zh: "介词" },
        { en: "conjunction", zh: "连词" },
        { en: "interjection", zh: "感叹词" }
      ],
      transfer: {
        id: "job-transfer",
        type: "choose",
        prompt: "A kitchen. In “Please water the water on the plants,” what job does the first water do?",
        sentence: "Please water the plants. The water is cold.",
        options: [
          opt("a", "In “Please water the plants,” water names the action.", true, "You are telling someone to do the watering. water is the verb. You is understood."),
          opt("b", "In that sentence water names the liquid.", false, "The liquid would be a noun, as in “The water is cold.” That is a different sentence."),
          opt("c", "water is always a noun, whatever the sentence does.", false, "The job is not glued to the spelling.")
        ]
      },
      reviewBank: {
        id: "job-review",
        type: "choose",
        prompt: "In this course, what class is the in “the small dog”?",
        options: [
          opt("a", "A ninth part of speech called a determiner, added beside the eight", false, "Other descriptions use determiner. This course keeps eight classes and puts the with the adjectives."),
          opt("b", "An adjective", true, "It tells which dog. That is the job this course calls an adjective."),
          opt("c", "A conjunction", false, "It does not join clauses or words.")
        ]
      }
    },
    {
      id: "nouns",
      stage: 3,
      objectives: ["noun.common-proper", "noun.compound", "noun.abstract", "noun.plural-rules", "noun.irregular-plural"],
      need: {
        already: "You can tell when a word is naming something, so you can call that job a noun.",
        stuck: "Not every noun names a thing you can tap. Hunger is a noun. Notebook is one noun made of two ideas. dog and Mina are both nouns, and only one of them is the name of a particular being. And the plural of leaf is not leafs, while the plural of roof is not rooves.",
        forces: "You need the differences inside the naming job, or capitals, apostrophes, and plurals will be guesses."
      },
      question: "What kind of thing is this noun naming, and how does it become more than one?",
      phenomenon: "Nouns name. They do not all name the same kind of thing, and they do not all add -s.",
      lines: ["Mina fed the dog.", "The notebook was full.", "Hunger made the hike shorter.", "The leaf, the leaves, the roof, the roofs."],
      contrasts: [
        { text: "dog / Mina", note: "dog could be any dog. Mina names a particular person." },
        { text: "leaf / leaves, roof / roofs", note: "Some f endings become ves. Not all of them do." }
      ],
      counter: "Seasons are common nouns: summer is not capitalized just because it names a season. And deer can mean one deer or many deer. Sameness of form is not sameness of number. You get the number from the words around it: one deer, three deer.",
      before: [
        {
          id: "noun-sort",
          type: "classify",
          prompt: "Sort the nouns.",
          bins: [
            { id: "com", label: "Common: any one of its kind" },
            { id: "prop", label: "Proper: a particular name" },
            { id: "comp", label: "Compound: one noun built from more than one word" },
            { id: "abs", label: "Abstract: a name for something you cannot tap" }
          ],
          cards: [
            card("dog", "dog", "com", "Any dog. Not a particular name."),
            card("mina", "Mina", "prop", "A particular person."),
            card("book", "notebook", "comp", "note + book, written as one noun."),
            card("stop", "bus stop", "comp", "Two words, one noun. Compounds are not always one written word."),
            card("hunger", "hunger", "abs", "You can feel it. You cannot put it on a table."),
            card("street", "Cedar Street", "prop", "The street’s name, not the common noun street by itself.")
          ]
        },
        {
          id: "noun-plural",
          type: "drill",
          prompt: "Write the plural. The check is the form, not a definition.",
          items: [
            { id: "bus", prompt: "one bus → two …", answer: "buses", why: "After s, x, z, ch, and sh, add -es.", miss: "bus ends in s, so the plural adds -es: buses." },
            { id: "city", prompt: "one city → two …", answer: "cities", why: "Consonant + y: change y to i and add -es.", miss: "city ends in a consonant plus y: cities." },
            { id: "day", prompt: "one day → two …", answer: "days", why: "Vowel + y keeps the y and adds -s.", miss: "day has a vowel before y: days." },
            { id: "leaf", prompt: "one leaf → two …", answer: "leaves", why: "Some nouns ending in f or fe change to ves.", miss: "leaf becomes leaves." },
            { id: "roof", prompt: "one roof → two …", answer: "roofs", why: "Not every f becomes ves. roof adds -s.", miss: "roof stays roofs. It is the counterexample to leaf." },
            { id: "child", prompt: "one child → two …", answer: "children", why: "Irregular. The plural is not childs.", miss: "The plural is children." },
            { id: "mouse", prompt: "one mouse → two …", answer: "mice", why: "Irregular vowel change.", miss: "The plural is mice." },
            { id: "deer", prompt: "one deer → three …", answer: "deer", why: "The form does not change. The number comes from three.", miss: "The plural form is still deer." }
          ]
        }
      ],
      rule: "A common noun names any one of its kind. A proper noun names a particular person, place, or thing and is capitalized. A compound noun is one noun built from more than one word, whether it is written together, with a hyphen, or as separate words. An abstract noun names an idea, a quality, or a feeling. Plurals usually add -s or -es, change consonant-y to ies, and sometimes change f to ves. Some plurals are irregular, and a few do not change form.",
      terms: [
        { en: "common noun", zh: "普通名词" },
        { en: "proper noun", zh: "专有名词" },
        { en: "compound noun", zh: "复合名词" },
        { en: "abstract noun", zh: "抽象名词" }
      ],
      transfer: {
        id: "noun-transfer",
        type: "classify",
        prompt: "A school garden. Sort these.",
        bins: [
          { id: "com", label: "Common" },
          { id: "prop", label: "Proper" },
          { id: "comp", label: "Compound" },
          { id: "abs", label: "Abstract" }
        ],
        cards: [
          card("soil", "soil", "com", "Any soil."),
          card("park", "Riverside Park", "prop", "A particular park’s name."),
          card("bed", "earthworm", "comp", "earth + worm, one noun."),
          card("hope", "patience", "abs", "A quality, not a tool you can hold.")
        ]
      },
      reviewBank: {
        id: "noun-review",
        type: "drill",
        prompt: "One more plural set.",
        items: [
          { id: "tomato", prompt: "one tomato → two …", answer: "tomatoes", why: "After o, many nouns add -es. (A few, such as pianos, add only -s. Tomato takes -es.)", miss: "tomatoes" },
          { id: "man", prompt: "one man → two …", answer: "men", why: "Irregular.", miss: "men" },
          { id: "sheep", prompt: "one sheep → many …", answer: "sheep", why: "The form does not change.", miss: "sheep" }
        ]
      }
    },
    {
      id: "verbs-core",
      stage: 3,
      objectives: ["pos.verb", "verb.tense", "verb.action-being-helping", "verb.linking", "verb.phrase"],
      need: {
        already: "You can find the verb core of a predicate, such as is sleeping.",
        stuck: "is does not always do the same job. In “The dog is sleeping,” is helps sleeping. In “The dog is sleepy,” is links the dog to a description. In “The dog is under the table,” under the table tells where the dog is. It does not give the dog another name, and it does not describe a quality of the dog. In “The dog chased the cat,” the verb shows an action that lands on the cat. If every is is “just a verb,” you cannot yet see complements.",
        forces: "You have to name the job in this sentence without pretending the names are four kinds that never overlap. A form of be that links is still a state-of-being verb."
      },
      question: "What job is this verb doing in this sentence, and does that job sit inside state of being or only beside it?",
      phenomenon: "The spelling is keeps changing jobs. The words after it show which job.",
      lines: ["The dog chased the cat.", "The dog is sleeping.", "The dog is sleepy.", "The dog is a hunter.", "The dog is under the table."],
      contrasts: [
        { text: "The dog is sleeping.", note: "A second verb is there. is only helps sleeping." },
        { text: "The dog is sleepy.", note: "No second verb. sleepy describes the dog, so is links." },
        { text: "The dog is under the table.", note: "No second verb. under the table tells where the dog is. It does not give the dog another name or describe a quality of the dog. In this course, is here is a state-of-being verb and is not called linking." }
      ],
      counter: "is sleeping is not linking, and the helping is is not the state-of-being verb of that sentence: sleeping is the main verb. The verb phrase is the simple predicate, not the whole predicate. sleepy describes a quality, so that is is a state-of-being verb used as a linking verb. Those two names overlap. They are not two species. seem is linking and is not a form of be, so seem is not a state-of-being verb. under the table tells where the dog is. It does not give the dog another name, and it does not describe a quality of the dog. This course calls that is state of being, not linking. That is this course’s classification. It is not a claim about every grammar book.",
      before: [
        {
          id: "verb-sort",
          type: "classify",
          prompt: "Sort the verb jobs.",
          bins: [
            { id: "act", label: "Action" },
            { id: "help", label: "Helping + main verb" },
            { id: "link", label: "Linking in this sentence. If the verb is a form of be, it is also state of being." },
            { id: "be", label: "State of being with a place only. This course does not call this one linking." }
          ],
          cards: [
            card("chased", "The dog chased the cat.", "act", "chased is an action that lands on the cat."),
            card("sleeping", "The dog is sleeping.", "help", "is helps sleeping. sleeping is the main verb. This is is not the state-of-being verb of the sentence, because it is not the main verb."),
            card("sleepy", "The dog is sleepy.", "link", "sleepy describes the dog. is is a state-of-being verb, and the job in this sentence is linking. Sorting it here does not remove it from state of being."),
            card("hunter", "The dog is a hunter.", "link", "hunter renames the dog. Same overlap: state of being, used to link."),
            card("seem", "The road seems icy.", "link", "seems links road to icy. seem is not a form of be, so it is linking and it is not a state-of-being verb. The lists overlap on be. They are not the same list."),
            card("place", "The dog is under the table.", "be", "No second verb, so is is not helping. under the table tells where the dog is. It does not give the dog another name or describe a quality of the dog. This course calls this state of being, not linking.")
          ]
        },
        {
          id: "verb-tense",
          type: "classify",
          prompt: "Sort the time.",
          bins: [
            { id: "pres", label: "Present" },
            { id: "past", label: "Past" },
            { id: "fut", label: "Future" }
          ],
          cards: [
            card("p", "The dog sleeps.", "pres", "Now, or as a habit."),
            card("a", "The dog slept.", "past", "Already happened."),
            card("f", "The dog will sleep.", "fut", "will helps sleep and places it later.")
          ]
        },
        {
          id: "verb-overlap",
          type: "choose",
          prompt: "In “The dog is a hunter,” which description fits is?",
          options: [
            opt("a", "A linking verb, and not a state-of-being verb.", false, "is is a form of be. Forms of be are state-of-being verbs. hunter renames the dog, so this one is also linking. The names overlap."),
            opt("b", "A state-of-being verb doing the linking job.", true, "State of being is what this verb is. Linking is the job it is doing in this sentence."),
            opt("c", "Only a helping verb.", false, "A helping verb stands beside a main verb. hunter is a noun.")
          ]
        }
      ],
      rule: "An action verb tells what the subject does. A helping verb joins a main verb. Together they are a verb phrase, the simple predicate, not the whole predicate. When be helps, as in is sleeping, it is a helping verb in that sentence, not the state-of-being verb. Forms of be — am, is, are, was, were, be, being, been — are state-of-being verbs when they are the main verb. Linking is a job, not a separate species: the verb connects the subject to a word that renames the subject or describes a quality of the subject. A form of be that does that job is both state of being and linking. Verbs that are not be, such as seem, become, smell, or feel, can link too, and they are not state-of-being verbs. In this course, be plus a place only, as in is under the table, stays state of being and is not called linking. The phrase tells where the subject is. It does not give the subject another name or describe a quality of the subject. That is this course’s classification, not a claim about every grammar book. Tense places the verb in the present, the past, or the future.",
      terms: [
        { en: "action verb", zh: "行为动词" },
        { en: "helping verb", zh: "助动词" },
        { en: "verb phrase", zh: "动词短语" },
        { en: "state-of-being verb", zh: "状态动词" },
        { en: "linking verb", zh: "连系动词" },
        { en: "tense", zh: "时态" }
      ],
      transfer: {
        id: "verb-transfer",
        type: "choose",
        prompt: "A kitchen. In “The soup smelled wonderful,” what job is smelled doing?",
        options: [
          opt("a", "Action: the soup is sniffing something called wonderful.", false, "Soup does not sniff. wonderful describes the soup."),
          opt("b", "Linking: smelled connects the soup to a description.", true, "The test works: the soup is wonderful. smelled is linking here."),
          opt("c", "Helping: smelled helps wonderful.", false, "wonderful is not a verb. There is no verb phrase.")
        ]
      },
      reviewBank: {
        id: "verb-review",
        type: "choose",
        prompt: "In “The dog smelled the soup,” what is smelled?",
        options: [
          opt("a", "Linking, because smell can link", false, "Here the dog does the smelling, and the soup receives it. The dog is not the soup."),
          opt("b", "An action verb", true, "The action lands on the soup."),
          opt("c", "A helping verb", false, "There is no second verb after smelled.")
        ]
      }
    },
    {
      id: "direct-object",
      stage: 3,
      objectives: ["comp.do"],
      need: {
        already: "You can tell an action verb from a linking verb. “The dog chased the cat” is action. “The dog is sleepy” is linking.",
        stuck: "Not every word after an action verb receives the action. In “The dog slept under the table,” the table does not receive sleeping. In “The dog chased the cat,” the cat does. If you call every noun after the verb a receiver, places and descriptions sneak in.",
        forces: "You need the receiver of an action: the direct object. The test is “verb what?” or “verb whom?” after an action verb, and the answer has to be able to receive that action."
      },
      question: "Does the action land on something, or does the next noun only add a place or a description?",
      phenomenon: "The dog chased the cat. The dog slept under the table.",
      lines: ["The dog chased the cat.", "The dog slept under the table."],
      contrasts: [
        { text: "chased the cat", note: "Ask: chased what? The cat. The cat receives the action." },
        { text: "slept under the table", note: "Ask: slept what? There is no answer. under the table only tells where." }
      ],
      counter: "“The dog slept the cat” is not a hidden direct object. slept cannot land on the cat. A noun after a verb is not automatically a direct object. And in “The dog is a hunter,” hunter does not receive an action. is links. A direct object follows an action verb.",
      before: [
        {
          id: "do-sort",
          type: "classify",
          prompt: "Does this sentence have a direct object?",
          bins: [
            { id: "yes", label: "The action lands on a receiver" },
            { id: "no", label: "No receiver" }
          ],
          cards: [
            card("cat", "The dog chased the cat.", "yes", "chased what? the cat."),
            card("table", "The dog slept under the table.", "no", "slept what? Nothing. The table is only a place."),
            card("hunter", "The dog is a hunter.", "no", "is links. hunter renames the dog. It does not receive an action."),
            card("toast", "My sister burned the toast.", "yes", "burned what? the toast.")
          ]
        },
        {
          id: "do-mark",
          type: "mark",
          prompt: "Mark the direct object only.",
          tokens: ["The", "class", "elected", "Maya."],
          tasks: [
            {
              prompt: "Elected whom?",
              indexes: [3],
              okWhy: "Maya receives the electing. She is the direct object.",
              missWhy: "The receiver is Maya.",
              extraWhy: "The class is the subject. elected is the verb."
            }
          ]
        }
      ],
      rule: "A direct object receives the action of an action verb. Ask “verb what?” or “verb whom?” A noun that only tells where, or a word that renames the subject after a linking verb, is not a direct object.",
      terms: [
        { en: "direct object", zh: "直接宾语" },
        { en: "complement", zh: "补语" }
      ],
      transfer: {
        id: "do-transfer",
        type: "choose",
        prompt: "A lab. What is the direct object in “Priya measured the water”?",
        options: [
          opt("a", "Priya", false, "Priya is the subject, the one who measured."),
          opt("b", "water", true, "measured what? the water."),
          opt("c", "There is no direct object.", false, "measured lands on the water. It is not a place phrase and not a linking verb.")
        ]
      },
      reviewBank: {
        id: "do-review",
        type: "choose",
        prompt: "What is the direct object in “The fox crossed the creek”?",
        options: [
          opt("a", "fox", false, "The fox is the subject."),
          opt("b", "crossed", false, "crossed is the verb."),
          opt("c", "creek", true, "crossed what? the creek.")
        ]
      }
    },
    {
      id: "indirect-object",
      stage: 3,
      objectives: ["comp.io"],
      need: {
        already: "You can find a direct object: the receiver of the action, as in “The class elected Maya.”",
        stuck: "“The dog gave the cat a toy” has two nouns after the verb. The toy is what was given. The cat is who received the toy. If you call both of them direct objects, you lose who the giving was for. And “The dog gave a toy to the cat” means almost the same thing, but to the cat is not the same building.",
        forces: "You need the indirect object: the receiver that sits between the action verb and the direct object, with no preposition of its own."
      },
      question: "Who receives the direct object, and is a preposition hiding that job?",
      phenomenon: "The dog gave the cat a toy. The dog gave a toy to the cat.",
      lines: ["The dog gave the cat a toy.", "The dog gave a toy to the cat."],
      contrasts: [
        { text: "gave the cat a toy", note: "toy is what was given. cat is who received it, with no preposition." },
        { text: "gave a toy to the cat", note: "The same news. to the cat is a prepositional phrase, so cat is not an indirect object." }
      ],
      counter: "There is no indirect object without a direct object. “The dog gave the cat” leaves the listener asking gave what. And the indirect object is not the word after to, for, or of. Once the preposition appears, the noun is the object of the preposition.",
      before: [
        {
          id: "io-mark",
          type: "mark",
          prompt: "Mark the indirect object, then the direct object.",
          tokens: ["The", "dog", "gave", "the", "cat", "a", "toy."],
          tasks: [
            { prompt: "Who received the thing that was given?", indexes: [4], okWhy: "cat is the indirect object. It sits between gave and the thing given, with no preposition.", missWhy: "The receiver of the toy is the cat.", extraWhy: "toy is what was given, not who received it." },
            { prompt: "What was given?", indexes: [6], okWhy: "toy is the direct object.", missWhy: "The thing given is the toy.", extraWhy: "cat is the indirect object, not the thing given." }
          ]
        },
        {
          id: "io-choose",
          type: "choose",
          prompt: "In “The dog gave a toy to the cat,” what is cat?",
          options: [
            opt("a", "An indirect object", false, "The word to is present. An indirect object has no preposition of its own."),
            opt("b", "The object of the preposition to", true, "to the cat is a phrase. The meaning is close. The building is different."),
            opt("c", "The direct object", false, "The thing given is the toy.")
          ]
        }
      ],
      rule: "An indirect object tells to whom or for whom the action is done. It sits between an action verb and the direct object, and it has no preposition. If to or for appears, the noun is the object of that preposition instead.",
      terms: [
        { en: "indirect object", zh: "间接宾语" }
      ],
      transfer: {
        id: "io-transfer",
        type: "mark",
        prompt: "A classroom. Indirect object, then direct object.",
        tokens: ["Mr.", "Okada", "told", "the", "class", "a", "story."],
        tasks: [
          { prompt: "Who received the story?", indexes: [4], okWhy: "class is the indirect object.", missWhy: "The class received the story.", extraWhy: "story is what was told." },
          { prompt: "What was told?", indexes: [6], okWhy: "story is the direct object.", missWhy: "told what? a story.", extraWhy: "class is not the thing told." }
        ]
      },
      reviewBank: {
        id: "io-review",
        type: "choose",
        prompt: "Which sentence has an indirect object?",
        options: [
          opt("a", "Lina passed Mateo the beaker.", true, "Mateo sits between passed and the beaker, with no preposition. beaker is the direct object."),
          opt("b", "Lina passed the beaker to Mateo.", false, "to Mateo is a prepositional phrase."),
          opt("c", "Lina passed the beaker.", false, "There is a direct object and nobody receiving it as an indirect object.")
        ]
      }
    },
    {
      id: "subject-complement",
      stage: 3,
      objectives: ["comp.pn", "comp.pa", "adj.predicate"],
      need: {
        already: "You can find direct and indirect objects after action verbs. You also saw that “The dog is a hunter” does not have a direct object.",
        stuck: "The word after a linking verb still has to go somewhere. In “The dog is a hunter,” hunter names the dog again. In “The dog is sleepy,” sleepy describes a quality of the dog. Neither one receives an action. A place is a third temptation: in “The dog is under the table,” the phrase tells where the dog is. It does not give the dog another name or describe a quality of the dog. If you call all three direct objects, or call the place a predicate adjective, the diagram and the meaning both lie.",
        forces: "You need two subject complements: a predicate nominative that renames the subject, and a predicate adjective that describes it."
      },
      question: "Does the word after the linking verb rename the subject or describe it?",
      phenomenon: "The dog is a hunter. The dog is sleepy. The dog chased a hunter.",
      lines: ["The dog is a hunter.", "The dog is sleepy.", "The dog chased a hunter."],
      contrasts: [
        { text: "is a hunter", note: "The dog = a hunter. A noun renames the subject." },
        { text: "is sleepy", note: "Sleepy describes the dog. It is not a second name." }
      ],
      counter: "“The dog chased a hunter” uses the noun hunter and is not a predicate nominative. chased is an action, and the hunter receives it. The dog is not the hunter. A predicate nominative follows a linking verb and matches the subject. Also, “the sleepy dog barked” puts sleepy before the noun. That adjective is not a predicate adjective. A predicate adjective follows a linking verb. “The dog is under the table” is different again: under the table tells where the dog is. It does not give the dog another name, and it does not describe a quality of the dog the way sleepy does. is there is a state-of-being verb with a place phrase, not a subject complement.",
      before: [
        {
          id: "sc-sort",
          type: "classify",
          prompt: "Sort the word in bold idea — the noun or adjective after the verb, or the hunter in the last line.",
          bins: [
            { id: "pn", label: "Renames the subject after a linking verb" },
            { id: "pa", label: "Describes the subject after a linking verb" },
            { id: "do", label: "Receives an action" }
          ],
          cards: [
            card("h", "The dog is a hunter. (hunter)", "pn", "hunter is another name for the dog."),
            card("s", "The dog is sleepy. (sleepy)", "pa", "sleepy describes the dog."),
            card("c", "The dog chased a hunter. (hunter)", "do", "The dog is not the hunter. The hunter receives chased."),
            card("w", "The soup smelled wonderful. (wonderful)", "pa", "smelled links. wonderful describes the soup.")
          ]
        },
        {
          id: "sc-front",
          type: "choose",
          prompt: "In “The sleepy dog barked,” what is sleepy?",
          options: [
            opt("a", "A predicate adjective", false, "It sits before dog, and barked is not a linking verb. sleepy does not follow a link."),
            opt("b", "An adjective modifying dog, not a complement", true, "It tells which kind of dog. The complement slot is empty."),
            opt("c", "A direct object", false, "barked what? Nothing. sleepy is not a receiver.")
          ]
        },
        {
          id: "sc-place",
          type: "choose",
          prompt: "In “The dog is under the table,” what is under the table?",
          options: [
            opt("a", "A predicate adjective, because it comes after is", false, "A predicate adjective describes the subject. under the table tells where the dog is. It does not say the dog is “under” as a quality."),
            opt("b", "A predicate nominative", false, "It does not give the dog another name."),
            opt("c", "A place phrase after a state-of-being verb, not a subject complement", true, "is is the main verb. Nothing after it renames or describes the dog.")
          ]
        }
      ],
      rule: "After a linking verb, a predicate nominative is a noun or pronoun that renames the subject. A predicate adjective describes the subject. Both are subject complements. They are not direct objects, because the verb is not landing an action on them. An adjective placed before a noun is a modifier, not a predicate adjective. A place phrase after a form of be, as in “is under the table,” is not either complement: the verb is state of being, and the phrase tells where.",
      terms: [
        { en: "predicate nominative", zh: "表语名词" },
        { en: "predicate adjective", zh: "表语形容词" },
        { en: "subject complement", zh: "主语补语" }
      ],
      transfer: {
        id: "sc-transfer",
        type: "choose",
        prompt: "A classroom. In “Mr. Okada is the coach,” what is coach?",
        options: [
          opt("a", "A direct object", false, "is does not pass an action to the coach. Mr. Okada is the coach."),
          opt("b", "A predicate nominative", true, "coach renames Mr. Okada after a linking verb."),
          opt("c", "A predicate adjective", false, "coach is a noun, not a describing word.")
        ]
      },
      reviewBank: {
        id: "sc-review",
        type: "choose",
        prompt: "In “The creek felt cold,” what is cold?",
        options: [
          opt("a", "A direct object", false, "The creek is not feeling an object named cold. cold describes the creek."),
          opt("b", "A predicate adjective", true, "felt links the creek to a description."),
          opt("c", "An indirect object", false, "There is no direct object beside it, and no receiver of an action.")
        ]
      }
    },
    {
      id: "appositives",
      stage: 3,
      objectives: ["noun.appositive"],
      need: {
        already: "You can recognize a predicate nominative: a noun that renames the subject after a linking verb.",
        stuck: "Nouns also rename from beside the noun, not after a linking verb. In “Ms. Patel, our science teacher, brought the seeds,” our science teacher is another name for Ms. Patel. The verb is brought, an action. If you call the teacher a predicate nominative, you invent a linking verb that is not there.",
        forces: "You need the appositive: a noun that renames the noun beside it."
      },
      question: "Which noun is a second name sitting beside the first name?",
      phenomenon: "Ms. Patel, our science teacher, brought the seeds.",
      lines: ["Ms. Patel, our science teacher, brought the seeds.", "Ms. Patel is our science teacher."],
      contrasts: [
        { text: "Ms. Patel, our science teacher, brought the seeds.", note: "The second name sits beside the first. The verb is an action." },
        { text: "Ms. Patel is our science teacher.", note: "The second name follows a linking verb. That one is a predicate nominative." }
      ],
      counter: "Not every noun in commas is an appositive. “Ms. Patel, however, brought the seeds” uses however as a transitional word, not a second name. An appositive is a noun phrase that means the same being or thing as the noun it sits beside.",
      before: [
        {
          id: "app-mark",
          type: "mark",
          prompt: "Mark the appositive, the second name.",
          tokens: ["Ms.", "Patel,", "our", "science", "teacher,", "brought", "the", "seeds."],
          tasks: [
            {
              prompt: "Which words rename Ms. Patel from beside her?",
              indexes: [2, 3, 4],
              okWhy: "our science teacher is another name for Ms. Patel. brought is the action, so this is not a predicate nominative.",
              missWhy: "The second name is our science teacher.",
              extraWhy: "Ms. Patel is the noun being renamed. brought the seeds is the predicate."
            }
          ]
        },
        {
          id: "app-choose",
          type: "choose",
          prompt: "Which sentence contains an appositive?",
          options: [
            opt("a", "Ms. Patel is our science teacher.", false, "The rename follows is. That is a predicate nominative."),
            opt("b", "Ms. Patel, our science teacher, brought the seeds.", true, "The second name sits next to Ms. Patel, and the verb is an action."),
            opt("c", "Ms. Patel brought our science teacher the seeds.", false, "our science teacher is who received the seeds, an indirect object, not a second name for Ms. Patel.")
          ]
        }
      ],
      rule: "An appositive is a noun or noun phrase that renames the noun beside it. It is not a predicate nominative, because it does not follow a linking verb. When the appositive adds a name the sentence can live without, commas set it off.",
      terms: [
        { en: "appositive", zh: "同位语" }
      ],
      transfer: {
        id: "app-transfer",
        type: "choose",
        prompt: "A park. Which words are the appositive in “Cedar Park, our nearest green space, closes at dusk”?",
        options: [
          opt("a", "Cedar Park", false, "That is the noun being renamed."),
          opt("b", "our nearest green space", true, "It is another name for Cedar Park, set beside it."),
          opt("c", "closes at dusk", false, "That is the predicate.")
        ]
      },
      reviewBank: {
        id: "app-review",
        type: "choose",
        prompt: "“My brother Mateo carried the tent.” What is Mateo?",
        options: [
          opt("a", "An appositive renaming brother", true, "Mateo is another name set beside brother. No linking verb."),
          opt("b", "A predicate nominative", false, "carried is an action verb."),
          opt("c", "The direct object", false, "The thing carried is the tent.")
        ]
      }
    },
    {
      id: "prepositions",
      stage: 3,
      objectives: ["pos.preposition", "comp.op", "prep.phrase", "prep.object", "prep.adj-adv", "prep.vs-adverb", "prep.diagram"],
      need: {
        already: "You can tell a direct object from a predicate nominative, and you saw that “to the cat” blocked the indirect-object job.",
        stuck: "“The dog slept under the table” still looks as if table might be a complement of slept. It is not. under needs table. The whole phrase under the table only tells where. And the same phrase, moved in front of the noun, tells which dog instead of where the dog slept.",
        forces: "You need the prepositional phrase as its own relation: a preposition, its object, and the word the phrase modifies."
      },
      question: "What does the phrase modify, and is the word even a preposition?",
      phenomenon: "The dog under the table is sleeping. The dog is sleeping under the table. The dog looked around. The dog looked around the yard.",
      lines: [
        "The dog under the table is sleeping.",
        "The dog is sleeping under the table.",
        "The dog looked around the yard."
      ],
      contrasts: [
        { text: "The dog under the table", note: "The phrase tells which dog. It works like an adjective." },
        { text: "sleeping under the table", note: "The phrase tells where the sleeping happens. It works like an adverb." }
      ],
      counter: "The object of the preposition is not a direct object of the verb. table completes under, not slept. And around is a preposition only when an object follows. In “The dog looked around,” around is an adverb. Nothing completes it.",
      before: [
        {
          id: "prep-sort",
          type: "classify",
          prompt: "What is the phrase doing?",
          bins: [
            { id: "adj", label: "Tells which noun" },
            { id: "adv", label: "Tells where, when, or how about the verb" },
            { id: "not", label: "The word has no object, so it is not a preposition here" }
          ],
          cards: [
            card("which", "The dog under the table is sleeping.", "adj", "under the table tells which dog."),
            card("where", "The dog is sleeping under the table.", "adv", "under the table tells where the dog is sleeping."),
            card("around", "The dog looked around.", "not", "No object follows around. It is an adverb."),
            card("yard", "The dog looked around the yard.", "adv", "the yard completes around, and the phrase tells where the dog looked.")
          ]
        },
        {
          id: "prep-diagram",
          type: "diagram",
          layout: "prep",
          prompt: "Diagram “slept under the table.” The phrase hangs off the verb. table completes under, not slept.",
          bank: ["slept", "under", "table"],
          slots: [
            { id: "v", label: "Verb on the baseline", accept: ["slept"] },
            { id: "p", label: "Preposition on the slant under the verb", accept: ["under"] },
            { id: "o", label: "Object of the preposition, on the little horizontal line", accept: ["table"] }
          ],
          why: "under relates slept to table. table is not a direct object of slept."
        },
        {
          id: "prep-pairs",
          type: "classify",
          prompt: "Sort the relation the preposition is marking. The word is already in the sentence.",
          bins: [
            { id: "into", label: "Movement into an interior" },
            { id: "in", label: "Already inside, or inside a space" },
            { id: "onto", label: "Movement onto a surface" },
            { id: "on", label: "Already on a surface" },
            { id: "at", label: "A point on a route or a meeting point" },
            { id: "to", label: "The path toward a receiver" },
            { id: "for", label: "Who it was intended for" }
          ],
          cards: [
            card("jump", "The frog jumped into the pond.", "into", "The jump crosses from outside to inside."),
            card("sat", "The frog sat in the pond.", "in", "The frog is already in the water. People also say “The frog jumped in.” That spoken sentence is ordinary English. This course uses into when the crossing itself is what you need to show."),
            card("climb", "She climbed onto the roof.", "onto", "The climb arrives on the roof. Speech often says “climbed on.” onto is the school form when you need the arrival."),
            card("ball", "The ball is on the roof.", "on", "The ball is already touching the roof. Nothing is arriving."),
            card("bus", "The bus stops at the library.", "at", "The library is a point on the route. at the corner of a street is the same kind of point. in the corner would be the inside angle of a room."),
            card("keys", "The keys are in the library.", "in", "The keys are inside the building. at the library would place a person or a stop at that point. It would not say the keys are indoors."),
            card("hand", "She handed the map to Luis.", "to", "to traces the map toward Luis. This to is not the same job as the to that blocks an indirect object, but it is the same word: a preposition with an object."),
            card("buy", "She bought the map for Luis.", "for", "Luis is who the map is for. for does not mean “buy,” and to does not mean “give.” She bought the map to Luis does not trace a purchase to a person.")
          ]
        }
      ],
      rule: "A prepositional phrase begins with a preposition and ends with its object, a noun or pronoun. The object completes the preposition, not the verb. If the phrase modifies a noun, it is an adjective phrase. If it modifies a verb, an adjective, or an adverb, it is an adverb phrase. A word such as around, in, or over is an adverb when no object follows it. into and onto mark a crossing into an interior or onto a surface. in and on can mark where something already is. Speech often uses in and on for the crossing too. That is ordinary English, and this course still uses into and onto when the crossing is the point you need to show. at marks a point, including a stop on a route. in can mark the inside of the same building. to can mark the path toward a receiver. for can mark the person something is intended for. Neither word is a label for one verb. On a diagram the preposition sits on a slant under the word the phrase modifies, and the object sits on a horizontal line.",
      terms: [
        { en: "prepositional phrase", zh: "介词短语" },
        { en: "object of the preposition", zh: "介词宾语" },
        { en: "adjective phrase", zh: "形容词性短语" },
        { en: "adverb phrase", zh: "副词性短语" }
      ],
      transfer: {
        id: "prep-transfer",
        type: "choose",
        prompt: "In “The jars on the rack cooled,” what does on the rack modify?",
        options: [
          opt("a", "cooled — it tells where they cooled", false, "The phrase sits on jars, telling which jars. The cooling’s place is not what the phrase is attached to."),
          opt("b", "jars — it tells which jars", true, "An adjective phrase. The jars that are on the rack cooled."),
          opt("c", "It is the direct object of cooled.", false, "cooled does not land on the rack. on needs rack.")
        ]
      },
      reviewBank: {
        id: "prep-review",
        type: "choose",
        prompt: "In “The guests walked in,” what is in?",
        options: [
          opt("a", "A preposition", false, "No object follows in."),
          opt("b", "An adverb", true, "in tells where they walked, and nothing completes it."),
          opt("c", "The direct object", false, "in is not a noun receiving the action.")
        ]
      }
    },
    {
      id: "patterns",
      stage: 3,
      objectives: ["sent.patterns", "noun.jobs", "comp.diagram", "comp.vs-modifier"],
      extraReviews: ["direct-object", "subject-complement"],
      need: {
        already: "You can tell a direct object, an indirect object, a predicate nominative, a predicate adjective, an appositive, and an object of a preposition apart.",
        stuck: "In a live sentence those jobs sit next to modifiers, and the eye lumps them together. “The small dog under the porch gave the child a bone” has adjectives, a prepositional phrase, an indirect object, and a direct object. A complement completes the verb’s relation. A modifier only narrows a word that is already there.",
        forces: "You need the five patterns as skeletons, and a diagram that keeps complements on the baseline’s relations while modifiers hang off."
      },
      question: "Which words complete the verb’s relation, and which words only narrow something?",
      phenomenon: "Five skeletons. Then one sentence that wears modifiers on top of a skeleton.",
      lines: [
        "The dog slept.",
        "The dog chased the cat.",
        "The dog gave the cat a toy.",
        "The dog is a hunter.",
        "The dog is sleepy."
      ],
      contrasts: [
        { text: "gave the cat a toy", note: "cat and toy complete the giving. Take them away and gave has nowhere to land." },
        { text: "The small dog under the porch", note: "small and under the porch only tell which dog. The dog can stay in the sentence without them." }
      ],
      counter: "A modifier can often be lifted off and the skeleton still stands: “The small dog slept” still has a subject and a verb without small, and “The dog slept under the table” still stands without the place. A complement cannot: “The dog gave the cat” leaves the giving unfinished, and “The dog is sleepy” leaves the link unfinished if you delete sleepy. One limit: “The dog is under the table” uses is as a state-of-being verb and under the table as a place phrase, not as a predicate adjective. Deleting the place leaves “The dog is,” which ordinary speech does not leave hanging. The place is still not a subject complement. It tells where the dog is. It does not give the dog another name or describe a quality of the dog. The removal test is a clue, not a law that covers every be.",
      before: [
        {
          id: "pat-sort",
          type: "classify",
          prompt: "Sort the skeletons.",
          bins: [
            { id: "sv", label: "Subject–verb" },
            { id: "svo", label: "Subject–verb–direct object" },
            { id: "svio", label: "Subject–verb–indirect object–direct object" },
            { id: "spn", label: "Subject–linking verb–predicate nominative" },
            { id: "spa", label: "Subject–linking verb–predicate adjective" }
          ],
          cards: [
            card("sv", "The dog slept.", "sv", "No complement. under the table could be added and would still only modify."),
            card("svo", "The dog chased the cat.", "svo", "cat is the direct object."),
            card("io", "The dog gave the cat a toy.", "svio", "cat is the indirect object. toy is the direct object."),
            card("pn", "The dog is a hunter.", "spn", "hunter renames the dog."),
            card("pa", "The dog is sleepy.", "spa", "sleepy describes the dog.")
          ]
        },
        {
          id: "pat-diagram",
          type: "diagram",
          layout: "line",
          prompt: "Diagram the complements in “gave the child a bone.” Modifiers are not in the bank. The indirect object hangs under the verb. The direct object stays on the baseline.",
          bank: ["gave", "child", "bone"],
          slots: [
            { id: "v", label: "Verb on the baseline", accept: ["gave"] },
            { id: "io", label: "Indirect object, under the verb", accept: ["child"] },
            { id: "do", label: "Direct object, on the baseline after the verb", accept: ["bone"] }
          ],
          why: "child receives the bone. bone is what was given. Neither word is a modifier of gave."
        },
        {
          id: "pat-place",
          type: "choose",
          prompt: "Which pattern fits “The dog is under the table”?",
          options: [
            opt("a", "S–LV–PA, because the phrase sits where a description would sit", false, "A predicate adjective would describe a quality of the dog. under the table tells where the dog is."),
            opt("b", "S–V, with a place phrase after a state-of-being verb", true, "is is the main verb, not a helper. The phrase is not a subject complement, so it does not make a linking pattern."),
            opt("c", "S–V–DO, because the table receives an action", false, "is is not an action landing on the table. table is the object of the preposition under.")
          ]
        }
      ],
      rule: "The patterns are S–V, S–V–DO, S–V–IO–DO, S–LV–PN, and S–LV–PA. “The dog is under the table” stays S–V: is is a state-of-being verb, and the place phrase is not a sixth pattern and not a predicate adjective. A noun can be a subject, a direct object, an indirect object, a predicate nominative, an appositive, or an object of a preposition. Complements complete the verb’s relation and are diagrammed on that relation: direct object on the baseline, indirect object under the verb, predicate nominative or predicate adjective after a slanted line back toward the subject. Modifiers hang off the word they narrow. Many of them can be lifted off without breaking the pattern. A place after be is the case where lifting the phrase leaves ordinary speech unfinished, and the phrase is still not a complement.",
      terms: [
        { en: "sentence pattern", zh: "句型" }
      ],
      transfer: {
        id: "pat-transfer",
        type: "choose",
        prompt: "A lab sentence: “The cold water became ice.” What is the pattern?",
        options: [
          opt("a", "S–V–DO", false, "became is linking. ice renames the water. The water is not doing an action to the ice."),
          opt("b", "S–LV–PN", true, "water = ice. cold only modifies water. It is not part of the pattern."),
          opt("c", "S–LV–PA", false, "ice is a noun, not an adjective.")
        ]
      },
      reviewBank: {
        id: "pat-review",
        type: "choose",
        prompt: "In “The tired fox drank,” what is tired?",
        options: [
          opt("a", "A complement", false, "Remove tired and the skeleton still stands: The fox drank."),
          opt("b", "A modifier of fox", true, "It narrows which fox. It does not complete drank."),
          opt("c", "A direct object", false, "drank has no receiver in this sentence.")
        ]
      }
    }
  ];
});
