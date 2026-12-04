(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.stage3b = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function opt(id, text, ok, why) { return { id: id, text: text, ok: ok, why: why }; }
  function card(id, text, bin, why) { return { id: id, text: text, bin: bin, why: why }; }

  return [
    {
      id: "verb-forms",
      stage: 3,
      objectives: ["verb.principal", "verb.spelling", "verb.irregular"],
      need: {
        already: "You can sort present, past, and future, and you can see a verb phrase such as is sleeping.",
        stuck: "The past of walk is walked, but the past of go is not goed. The form after has is not always the simple past: “she has gone,” not “she has went.” And she carry is missing a change that they carry does not need.",
        forces: "You need the principal parts — the forms the other parts are built from — plus the spelling changes and the third-person singular -s."
      },
      question: "Which form of the verb does this spot in the sentence actually want?",
      phenomenon: "Regular verbs can be built. Irregular verbs have to be known. The subject decides whether present tense adds -s.",
      lines: ["walk, walked, (has) walked, walking", "go, went, (has) gone, going", "she carries / they carry"],
      contrasts: [
        { text: "she walked / she has walked", note: "For walk, the simple past and the form after has match." },
        { text: "she went / she has gone", note: "For go, they do not match. went cannot follow has." },
        { text: "hope, hoped, hoping", note: "The silent e drops before -ed and before -ing." },
        { text: "carry, carried, carrying", note: "y becomes i before -ed. y stays before -ing. carrying is not carriing." }
      ],
      counter: "The scope list you may see in a printed outline spells this idea “principle parts.” The word you want is principal: the main forms. A principle is a rule. Do not add -s for I, you, we, they, or a plural subject. she goes, not she go. they go, not they goes. The -ing line on the chart is a form, not a job. In “the sleeping dog,” sleeping tells which dog. The group is not a sentence yet, because no verb is at work.",
      before: [
        {
          id: "vf-parts",
          type: "drill",
          prompt: "Write the form the sentence wants.",
          items: [
            { id: "walked", prompt: "Yesterday she ____ (walk).", answer: "walked", why: "Regular past: add -ed.", miss: "walked" },
            { id: "gone", prompt: "She has ____ (go).", answer: "gone", why: "After has, go uses its past participle, gone, not went.", miss: "After has, the form is gone." },
            { id: "went", prompt: "Yesterday she ____ (go).", answer: "went", why: "The simple past of go is went. It is irregular.", miss: "went, not goed." },
            { id: "hoping", prompt: "She is ____ (hope).", answer: "hoping", why: "Drop the silent e before -ing.", miss: "hoping, with no e." },
            { id: "hoped", prompt: "Yesterday she ____ (hope).", answer: "hoped", why: "Drop the same silent e before -ed.", miss: "hoped, with no e." },
            { id: "carrying", prompt: "She is ____ (carry).", answer: "carrying", why: "Before -ing, keep the y. carried changes y to i because -ed is not -ing. carrying does not.", miss: "carrying, with the y. Not carriing." },
            { id: "stopping", prompt: "The bus is ____ (stop).", answer: "stopping", why: "Double the final consonant before -ing for the same reason you double it before -ed: one syllable, consonant-vowel-consonant.", miss: "stopping, with two p’s." },
            { id: "playing", prompt: "They are ____ (play).", answer: "playing", why: "A vowel before y keeps the y, before -ed and before -ing.", miss: "playing" },
            { id: "stopped", prompt: "Yesterday the bus ____ (stop).", answer: "stopped", why: "One-syllable word ending in consonant-vowel-consonant: double the final consonant before -ed.", miss: "stopped, with two p’s." },
            { id: "preferred", prompt: "Yesterday she ____ (prefer). The stress is on the last syllable: pre-FER.", answer: "preferred", why: "The last syllable is stressed and ends in consonant-vowel-consonant, so the r doubles: preferred.", miss: "preferred, with two r’s. The stress is on fer." },
            { id: "visited", prompt: "Yesterday they ____ (visit). The stress is on the first syllable: VIS-it.", answer: "visited", why: "The stress is not on the last syllable, so the t does not double: visited.", miss: "visited, with one t. The stress is on vis." },
            { id: "carried", prompt: "Yesterday he ____ (carry).", answer: "carried", why: "Consonant + y becomes i before -ed.", miss: "carried" },
            { id: "played", prompt: "Yesterday they ____ (play).", answer: "played", why: "Vowel + y keeps the y.", miss: "played" },
            { id: "carries", prompt: "Today she ____ (carry).", answer: "carries", why: "Third person singular: consonant + y becomes ies.", miss: "carries" },
            { id: "carry", prompt: "Today they ____ (carry).", answer: "carry", why: "they does not take the third-person -s.", miss: "carry, with no -s. The subject is they." },
            { id: "passes", prompt: "Today the bus ____ (pass).", answer: "passes", why: "After s, x, z, ch, or sh, third person adds -es.", miss: "passes" },
            { id: "goes", prompt: "Today he ____ (go).", answer: "goes", why: "go adds -es. It is also irregular in the past, but this spot is present.", miss: "goes" },
            { id: "has", prompt: "Today she ____ (have).", answer: "has", why: "have is irregular in the third person: has, not haves.", miss: "has" }
          ]
        }
      ],
      rule: "The principal parts in this course are the present, the past, the past participle (the form after has, have, or had), and the present participle (-ing). Some books count three principal parts and build the -ing form from the present. You are using the four-part list. That -ing form is not automatically the verb of a sentence: in “the sleeping dog” it tells which dog; in “The dog is sleeping” it is the main verb, and is only helps it. Regular verbs add -ed for the past and the past participle. The spelling changes depend on the ending you are adding, not on a memorized verb. Drop a silent e before a vowel ending: hope, hoped, hoping. Change a consonant plus y to i before -ed or -es: carry, carried, carries. Keep that y before -ing: carrying, not carriing. Keep y when a vowel comes before it: play, played, playing. Double the final consonant before -ed or -ing when a one-syllable word ends in consonant-vowel-consonant (stop, stopped, stopping), and when a longer word is stressed on that same kind of last syllable (prefer, preferred). Do not double when the stress is earlier (visit, visited). You have to hear the stress. The letters alone do not show it. Irregular verbs break the -ed pattern and must be learned. In the present, a third-person singular subject (he, she, it, or a singular noun) adds -s or -es. I, you, we, they, and plural nouns do not.",
      terms: [
        { en: "principal parts", zh: "动词主要形式" },
        { en: "past participle", zh: "过去分词" },
        { en: "third-person singular", zh: "第三人称单数" }
      ],
      transfer: {
        id: "vf-transfer",
        type: "drill",
        prompt: "A garden, same rules.",
        items: [
          { id: "tries", prompt: "Today the vine ____ (try).", answer: "tries", why: "A singular noun takes the third-person form. try becomes tries.", miss: "tries" },
          { id: "try", prompt: "Today the vines ____ (try).", answer: "try", why: "A plural subject does not add -s.", miss: "try" },
          { id: "grown", prompt: "The vine has ____ (grow).", answer: "grown", why: "The past participle of grow is grown, not growed.", miss: "grown" }
        ]
      },
      reviewBank: {
        id: "vf-review",
        type: "choose",
        prompt: "Which sentence uses the principal part that belongs after has?",
        options: [
          opt("a", "She has went home.", false, "went is the simple past. It does not follow has."),
          opt("b", "She has gone home.", true, "gone is the past participle of go."),
          opt("c", "She has going home.", false, "going needs a helping verb such as is, not has, in this meaning.")
        ]
      }
    },
    {
      id: "troublesome-verbs",
      stage: 3,
      objectives: ["verb.troublesome", "verb.effective"],
      need: {
        already: "You can build regular principal parts and you know that some verbs, like go, are irregular.",
        stuck: "A few forms show up in speech and are still the wrong tool for school writing: brung, clumb, growed. One pair is different. snuck is common in American English, and sneaked is the older formal past. Calling every non-textbook form “not English” would be false.",
        forces: "You need to sort standard school forms from forms that do not belong in formal writing, and you need a verb specific enough for the listener to see the action."
      },
      question: "Which form can do this job in formal school writing, and which verb actually shows what happened?",
      phenomenon: "Some look-alike forms are not principal parts at all. Some are a register choice. Vague verbs hide the picture.",
      lines: ["brought / brung", "sneaked / snuck", "The fox went into the pines. / The fox trotted into the pines."],
      contrasts: [
        { text: "She brought the jar.", note: "Standard past of bring." },
        { text: "She sneaked past the door. / She snuck past the door.", note: "Both occur. Sneaked is the form this course wants in formal writing. Snuck is common in speech and in a lot of published American English." }
      ],
      counter: "attackted, drownded, throwed, and thunk are not standard forms. burst does not become busted in formal writing; busted is informal. Do not treat snuck the way you treat brung. One is a living variant. The other is not a standard past form.",
      before: [
        {
          id: "tv-sort",
          type: "classify",
          prompt: "Sort the forms for formal school writing.",
          bins: [
            { id: "std", label: "Use this in formal school writing" },
            { id: "no", label: "Not a standard written form" },
            { id: "reg", label: "Common in speech; this course still prefers the other form on school papers" }
          ],
          cards: [
            card("brought", "brought", "std", "Past of bring."),
            card("brung", "brung", "no", "Not a standard past of bring."),
            card("attacked", "attacked", "std", "One attack, then -ed. No extra syllable spelled -ted."),
            card("attackted", "attackted", "no", "Not a form of attack."),
            card("burst", "burst", "std", "Past and past participle stay burst."),
            card("busted", "busted", "no", "Informal. Formal writing uses burst."),
            card("climbed", "climbed", "std", "Regular past of climb."),
            card("clumb", "clumb", "no", "Not standard."),
            card("ate", "ate", "std", "Simple past of eat."),
            card("et", "et", "no", "Not the standard written past."),
            card("eaten", "eaten", "std", "Past participle: has eaten."),
            card("aten", "aten", "no", "Not a form."),
            card("grew", "grew", "std", "Past of grow."),
            card("growed", "growed", "no", "grow is irregular: grew, grown."),
            card("sneaked", "sneaked", "std", "The formal past this course asks for."),
            card("snuck", "snuck", "reg", "Widely used, including in edited American prose. For this course’s formal papers, choose sneaked. Do not call snuck nonsense."),
            card("stole", "stole", "std", "Past of steal."),
            card("stoled", "stoled", "no", "Not a form."),
            card("threw", "threw", "std", "Past of throw."),
            card("throwed", "throwed", "no", "throw is irregular."),
            card("thought", "thought", "std", "Past of think."),
            card("thunk", "thunk", "no", "Not standard."),
            card("drowned", "drowned", "std", "Regular past."),
            card("drownded", "drownded", "no", "The extra -ed does not belong.")
          ]
        },
        {
          id: "tv-edit",
          type: "edit",
          prompt: "Replace the vague verb so the listener can see the motion. Keep the fox and the pines.",
          start: "The fox went into the pines.",
          answers: [
            "The fox trotted into the pines.",
            "The fox slipped into the pines.",
            "The fox crept into the pines.",
            "The fox ran into the pines."
          ],
          why: "went only says movement. trotted, slipped, crept, or ran lets the listener see it.",
          miss: "Use trotted, slipped, crept, or ran, and keep a finished sentence about the fox and the pines."
        }
      ],
      rule: "Use the standard principal part in formal school writing. burst, brought, attacked, climbed, drowned, ate, eaten, grew, stole, threw, and thought are the forms this course expects. brung, attackted, clumb, drownded, et, aten, growed, stoled, throwed, and thunk are not standard written forms. sneaked is the formal choice here; snuck is a common variant, not a non-word. An effective verb shows the action. went, got, and did often hide it.",
      terms: [
        { en: "standard form", zh: "规范形式" },
        { en: "register", zh: "语体" }
      ],
      transfer: {
        id: "tv-transfer",
        type: "choose",
        prompt: "A hike. Which sentence uses a standard form and a specific verb?",
        options: [
          opt("a", "The kid clumb the rock and got to the top.", false, "clumb is not standard, and got hides how the kid finished the climb."),
          opt("b", "The kid climbed the rock and scrambled to the top.", true, "climbed is the standard past. scrambled shows the motion."),
          opt("c", "The kid climbed the rock and snuck to the top, which is not English.", false, "climbed is right. snuck is informal-to-common, not “not English.” The sentence’s claim about snuck is the part that fails.")
        ]
      },
      reviewBank: {
        id: "tv-review",
        type: "choose",
        prompt: "Which past form belongs in a formal school sentence about thinking?",
        options: [
          opt("a", "thunk", false, "Not a standard form."),
          opt("b", "thought", true, "Past of think."),
          opt("c", "thinked", false, "think is irregular.")
        ]
      }
    },
    {
      id: "agreement",
      stage: 3,
      objectives: ["verb.agreement"],
      extraReviews: ["there-here"],
      need: {
        already: "You know that she carries takes -s and they carry does not, and that there is not the subject in “There are two frogs.”",
        stuck: "Agreement breaks in the spots that look plural and are not. “The list of names is long” has a plural word beside the verb, and the subject is list. “He don’t” uses the wrong contraction for he. And don’t is not simply a plural form: I don’t and you don’t are singular subjects with don’t.",
        forces: "The verb has to match the real subject, including inside contractions."
      },
      question: "Which word is the subject the verb must match?",
      phenomenon: "The nearest noun is not always the subject. A contraction hides a verb that still has to agree.",
      lines: ["The dog runs.", "The dogs run.", "I don’t. You don’t. He doesn’t.", "The list of names is long."],
      contrasts: [
        { text: "The dog runs. / The dogs run.", note: "The simple subject’s number decides the verb." },
        { text: "The list of names is long.", note: "names is only the object of of. list is the subject, and it is singular." }
      ],
      counter: "don’t is not the plural contraction. I is singular and takes don’t: “I don’t want the leash.” You takes don’t even when you means one person: “You don’t need a coat.” He, she, and it take doesn’t. Calling don’t “plural” would make those two true sentences look wrong. With either/or and neither/nor, this course matches the verb to the nearer subject: “Neither the dogs nor the cat is awake.” That nearer-subject habit is a school convention editors still argue about when the subjects differ in number. A compound subject with and is plural: “The dog and the cat run,” unless the two words name one thing.",
      before: [
        {
          id: "ag-choose",
          type: "choose",
          prompt: "Choose the verb that matches the real subject.",
          options: [
            opt("a", "The list of names are long.", false, "names is not the subject. of names modifies list."),
            opt("b", "The list of names is long.", true, "list is singular. is matches it."),
            opt("c", "The list of names were long.", false, "were is plural, and it is past. The subject is still singular list.")
          ]
        },
        {
          id: "ag-sort",
          type: "classify",
          prompt: "Which sentences agree?",
          bins: [
            { id: "ok", label: "The verb matches the real subject" },
            { id: "bad", label: "The verb matches the wrong word" }
          ],
          cards: [
            card("s", "The dog runs.", "ok", "Singular subject, third-person verb."),
            card("p", "The dogs run.", "ok", "Plural subject, no -s."),
            card("and", "The dog and the cat run.", "ok", "and makes a plural subject."),
            card("nor", "Neither the dogs nor the cat is awake.", "ok", "The nearer subject, cat, is singular. This is the convention you are practicing."),
            card("dont", "He doesn’t want the leash.", "ok", "He takes doesn’t. She and it do too."),
            card("idont", "I don’t want the leash.", "ok", "I is singular and still takes don’t. don’t is not a plural marker."),
            card("udont", "You don’t want the leash.", "ok", "You takes don’t, including when you means one person."),
            card("dont2", "He don’t want the leash.", "bad", "He takes doesn’t. The problem is the subject he, not that don’t is “the plural form.”"),
            card("there", "There were two cracks.", "ok", "cracks is the subject, not There."),
            card("near", "Either the jars or the lid are cracked.", "bad", "The nearer subject is lid, singular. This course wants is.")
          ]
        }
      ],
      rule: "The verb agrees with the simple subject, not with a noun inside a prepositional phrase. A compound subject joined by and is usually plural. With either/or or neither/nor, match the verb to the nearer subject in this course’s formal writing. Contractions: I don’t, you don’t, we don’t, they don’t; he doesn’t, she doesn’t, it doesn’t. don’t is not defined as the plural form.",
      terms: [
        { en: "subject-verb agreement", zh: "主谓一致" }
      ],
      transfer: {
        id: "ag-transfer",
        type: "choose",
        prompt: "A bus. Which sentence agrees?",
        options: [
          opt("a", "The box of maps are on the seat.", false, "box is the subject. maps is the object of of."),
          opt("b", "The box of maps is on the seat.", true, "box is singular."),
          opt("c", "The box of maps don’t belong here.", false, "don’t does not match box. doesn’t would.")
        ]
      },
      reviewBank: {
        id: "ag-review",
        type: "choose",
        prompt: "Which sentence uses the contraction that matches its subject?",
        options: [
          opt("a", "I doesn’t want the leash.", false, "I takes don’t. doesn’t belongs with he, she, and it."),
          opt("b", "I don’t want the leash.", true, "I is one person and still takes don’t. You don’t works the same way."),
          opt("c", "You doesn’t want the leash.", false, "You takes don’t, whether you means one person or more than one.")
        ]
      }
    },
    {
      id: "pronouns",
      stage: 3,
      objectives: ["pos.pronoun", "pron.case", "pron.compound", "pron.interrogative", "pron.demonstrative", "pron.agreement", "noun.antecedent"],
      need: {
        already: "You can match a verb to its subject, and you know a pronoun stands in for a noun.",
        stuck: "A pronoun changes shape for its job. “Me and her saw the dog” uses object shapes in the subject’s place. “between you and I” does the reverse, because between is a preposition and wants the object form. And this can stand alone or sit on a noun. Those are different jobs.",
        forces: "Case, the -self forms, interrogatives, demonstratives, and agreement each repair a different mix-up."
      },
      question: "Which shape of the pronoun matches the job, and which noun is it standing for?",
      phenomenon: "She and I saw the dog. The dog saw her and me. This boot is muddy. This is muddy.",
      lines: ["She and I saw the dog.", "Give the leash to her and me.", "The dog hurt itself.", "I carried the tent myself.", "This is muddy. This boot is muddy."],
      contrasts: [
        { text: "She and I saw the dog.", note: "Subject spot: she, I. Drop the other person and test: I saw the dog, not me saw the dog." },
        { text: "The dog saw her and me.", note: "Object spot: her, me. The dog saw me, not the dog saw I." },
        { text: "The dog hurt itself.", note: "itself points back to the dog. The dog did the hurting and received it. Many grammars call this reflexive. This course still calls itself a compound pronoun." },
        { text: "I carried the tent myself.", note: "I is already the subject. myself only emphasizes that subject. Many grammars call this intensive." }
      ],
      counter: "A compound pronoun in this course is a -self form: myself, ourselves. It is not the same thing as a compound subject (She and I). “Myself saw the dog” fails because a -self form does not take the subject’s place. Who and whom: formal writing uses who for subjects and whom for objects. In a lot of speech, who covers both. You are learning the formal distinction, not policing conversation. This, that, these, and those are pronouns when they stand alone and adjectives in this course when they modify a noun. Singular they is common and accepted by some current style guides; the formal exercises here use a clearly singular or plural pronoun, or a rewrite.",
      before: [
        {
          id: "pr-case",
          type: "classify",
          prompt: "Sort the pronoun shapes.",
          bins: [
            { id: "sub", label: "Subject form" },
            { id: "obj", label: "Object form" },
            { id: "pos", label: "Possessive form that stands alone" }
          ],
          cards: [
            card("i", "I saw the dog. (I)", "sub", "Subject of saw."),
            card("she", "She and I waited. (She)", "sub", "Part of the compound subject. Test it alone: She waited."),
            card("me", "The dog saw me.", "obj", "Object of saw."),
            card("her", "between you and her", "obj", "Object of the preposition between. Not between you and she."),
            card("mine", "The leash is mine.", "pos", "Shows possession and stands in for the noun. It is not an adjective here.")
          ]
        },
        {
          id: "pr-same",
          type: "choose",
          prompt: "Why do you and it look the same in “You called” and “Mina called you,” and in “It fell” and “Mina caught it”?",
          options: [
            opt("a", "Those pronouns have no case at all.", false, "They still have a job. The subject you and the object you are different jobs with one spelling."),
            opt("b", "you and it keep one form for the subject job and the object job. I/me and he/him are pronouns that change.", true, "The missing second spelling is a fact about these two pronouns, not a sign that the sentence has no object."),
            opt("c", "you is always the object, so the subject form is optional.", false, "You called uses you as the subject.")
          ]
        },
        {
          id: "pr-poss",
          type: "classify",
          prompt: "Does this possessive sit on a noun, stand alone, or use one spelling for both jobs?",
          bins: [
            { id: "mod", label: "Sits on a noun. In this course that job is an adjective." },
            { id: "alone", label: "Stands in for the noun. A possessive pronoun." },
            { id: "same", label: "One spelling does both jobs" }
          ],
          cards: [
            card("my", "my boot", "mod", "my cannot stand alone. The boot is my is not a sentence."),
            card("mine2", "The boot is mine.", "alone", "mine stands in for the boot. It does not sit on a noun."),
            card("your", "your desk", "mod", "your modifies desk."),
            card("yours", "The desk is yours.", "alone", "yours replaces the noun."),
            card("heradj", "her jar", "mod", "her on a noun is the possessive adjective. The object form her, as in saw her, is a different job with the same spelling."),
            card("hers", "The jar is hers.", "alone", "hers is the form that stands alone. her does not."),
            card("his", "his bowl / The bowl is his.", "same", "his does not change. On a noun it modifies. Alone it stands for the noun."),
            card("its", "its leash", "mod", "its modifies leash. In ordinary sentences that is its job. It is not a stand-alone possessive the way mine and hers are. “The leash is its” is not a normal sentence. its has no apostrophe. it's is a different word, it is."),
            card("our", "our jars", "mod", "our sits on the noun."),
            card("ours", "The jars are ours.", "alone", "ours stands alone."),
            card("their", "their map", "mod", "their sits on the noun and agrees with a plural owner."),
            card("theirs", "The map is theirs.", "alone", "theirs stands alone. No apostrophe.")
          ]
        },
        {
          id: "pr-rest",
          type: "choose",
          prompt: "Which sentence uses a compound (-self) pronoun correctly?",
          options: [
            opt("a", "Myself carried the tent.", false, "The -self form cannot take the subject’s chair. I carried the tent."),
            opt("b", "I carried the tent myself.", true, "myself emphasizes I. The subject is still I, and myself is not the one who received the carrying. This course calls myself a compound pronoun. Many grammars call this use intensive."),
            opt("c", "I carried the tent me.", false, "me does not emphasize the subject, and it does not point back in the -self form.")
          ]
        },
        {
          id: "pr-reflex",
          type: "choose",
          prompt: "In “The dog hurt itself,” what is itself doing?",
          options: [
            opt("a", "Emphasizing the dog, the way myself emphasizes I in “I carried the tent myself.”", false, "Nothing is being stressed as “the dog and nobody else.” The dog is the one who got hurt."),
            opt("b", "Pointing back to the subject. The dog did the hurting, and the dog received it.", true, "itself refers to the dog. This course still calls it a compound pronoun. Many grammars call this use reflexive."),
            opt("c", "Replacing the subject, as if the sentence were “Itself hurt the dog.”", false, "The subject is the dog. itself does not take that place.")
          ]
        },
        {
          id: "pr-demo",
          type: "classify",
          prompt: "What job is this doing?",
          bins: [
            { id: "pro", label: "Demonstrative pronoun: it stands alone" },
            { id: "adj", label: "Demonstrative adjective: it modifies a noun" },
            { id: "who", label: "Interrogative pronoun: it asks" }
          ],
          cards: [
            card("this", "This is muddy.", "pro", "This stands for a thing already in view. No noun follows it."),
            card("boot", "This boot is muddy.", "adj", "This modifies boot. In this course that job is an adjective, not a separate determiner class."),
            card("whom", "Whom did you call?", "who", "whom asks, and in formal writing it is the object of call.")
          ]
        },
        {
          id: "pr-num",
          type: "choose",
          prompt: "In this story Mara has already been she and her. Which pronoun continues that reference, and which one matches the students?",
          options: [
            opt("a", "Mara lost their notebook.", false, "This story has already called Mara she and her, so her continues that reference. Singular they and their can be correct in other sentences. This item does not define their as only plural."),
            opt("b", "Mara lost her notebook.", true, "her continues the she/her already used for Mara. The students, more than one, take their: the students lost their notebooks."),
            opt("c", "The students lost her notebooks.", false, "students names more than one person. her is the form this story already uses for Mara alone. their matches the students.")
          ]
        }
      ],
      rule: "Personal pronouns change case when the language gives them a second shape. Subject forms: I, you, he, she, it, we, they. Object forms: me, you, him, her, it, us, them. you and it do not change, because those two pronouns have one form for both jobs, not because they have no case. Possessive forms that sit on a noun, adjectives in this course, are my, your, his, her, its, our, their. Possessive forms that stand alone are mine, yours, his, hers, ours, theirs. his uses one spelling for both jobs: his bowl, and The bowl is his. its does not. In ordinary sentences its modifies a noun: its leash. “The leash is its” is not a normal sentence, so its is not listed with mine and hers. In a phrase such as its own, its still modifies own. its has no apostrophe. her on a noun (her dog) is not the same job as her standing alone as an object (saw her). hers is the one that stands alone. Test a compound by dropping the other person. This course’s compound pronouns are the -self/-selves forms. They do not replace the subject. A reflexive use points back to the subject: “The dog hurt itself.” An intensive use emphasizes a subject that is already there: “I carried the tent myself.” Many grammars use those two names instead of compound pronoun. Interrogative pronouns ask: who, whom, whose, which, what. In formal writing, who is subjective and whom is objective. Demonstratives are pronouns when they stand alone and adjectives when they modify a noun. A pronoun agrees with its antecedent, the noun it stands for. In this story Mara has already been she and her, so Mara lost her notebook continues that reference. The students are more than one, so the students lost their notebooks. Singular they and their can be the right choice in other sentences. This course is not defining their as only plural.",
      terms: [
        { en: "case", zh: "格" },
        { en: "antecedent", zh: "先行词" },
        { en: "compound pronoun", zh: "复合代词（-self）" },
        { en: "demonstrative", zh: "指示词" }
      ],
      transfer: {
        id: "pr-transfer",
        type: "choose",
        prompt: "A lab partner. Which sentence fits formal writing?",
        options: [
          opt("a", "Mateo and me measured the water.", false, "Drop Mateo: me measured fails. The subject form is I."),
          opt("b", "Mateo and I measured the water.", true, "I measured the water. Subject form."),
          opt("c", "Mateo and myself measured the water.", false, "myself is not the subject form. I is.")
        ]
      },
      reviewBank: {
        id: "pr-review",
        type: "choose",
        prompt: "The jars cracked. Which pronoun agrees?",
        options: [
          opt("a", "The jars cracked, and it leaked.", false, "jars is plural. it is singular."),
          opt("b", "The jars cracked, and they leaked.", true, "they matches jars."),
          opt("c", "The jars cracked, and themselves leaked.", false, "A -self form still needs a noun or pronoun to reflect. Themselves leaked has no subject beside it.")
        ]
      }
    },
    {
      id: "adjectives",
      stage: 3,
      objectives: ["pos.adjective", "adj.proper", "adj.possessive", "adj.verbal", "adj.vs-compound", "adj.degree", "adj.irregular"],
      need: {
        already: "You can spot a predicate adjective after a linking verb, and you know articles count as adjectives in this course.",
        stuck: "Adjectives also hide. “barking” can be part of a verb phrase or a word that tells which dog. “Maya’s” can look like a noun and still tell which dog. “a green house” and “a greenhouse” are not the same building. And good does not become gooder.",
        forces: "You need the adjective jobs that are easy to misfile, and the comparison forms, including the irregular ones."
      },
      question: "Is this word telling about a noun, or is it doing a different job that only looks similar?",
      phenomenon: "Adjectives narrow nouns. Some of them look like verbs, names, or possessives. Comparison has regular and irregular paths.",
      lines: ["the barking dog", "the dog was barking", "Maya’s dog", "a green house / a greenhouse", "good, better, best"],
      contrasts: [
        { text: "the barking dog", note: "barking tells which dog. The verb in the sentence is elsewhere, or missing if this is only a phrase." },
        { text: "The dog was barking.", note: "was barking is the verb phrase. barking is not an adjective here." }
      ],
      counter: "“a green house” is an adjective plus a noun: a house that is green. “a greenhouse” is a compound noun: a glass building for plants. The space is the difference. “hot dog” the food is a compound noun, not a dog that is hot. Proper adjectives come from proper nouns and stay capitalized: Spanish olives, not spanish olives. Comparison: use -er/-est or more/most, not both. good, better, best and bad, worse, worst are irregular. Do not build gooder or worstest.",
      before: [
        {
          id: "adj-sort",
          type: "classify",
          prompt: "What job is the highlighted word doing?",
          bins: [
            { id: "adj", label: "Adjective: it tells about a noun" },
            { id: "verb", label: "Part of the verb phrase" },
            { id: "comp", label: "Part of a compound noun, not a separate adjective" }
          ],
          cards: [
            card("bark", "the barking dog", "adj", "barking tells which dog."),
            card("was", "The dog was barking.", "verb", "was barking is the verb phrase, the simple predicate. A place such as at the gate would still belong to the complete predicate. barking is not an adjective here."),
            card("maya", "Maya’s dog", "adj", "Maya’s tells which dog. A possessive noun can work as an adjective."),
            card("her", "her dog", "adj", "her tells which dog. The possessive pronoun is an adjective here, not a pronoun standing alone."),
            card("green", "a green house", "adj", "green describes the house. Two words, two jobs."),
            card("gh", "a greenhouse", "comp", "One compound noun. green is not a free adjective in this word."),
            card("span", "Spanish olives", "adj", "Spanish is a proper adjective, capitalized, telling which kind of olives.")
          ]
        },
        {
          id: "adj-degree",
          type: "drill",
          prompt: "Write the form.",
          items: [
            { id: "taller", prompt: "comparative of tall (two things)", answer: "taller", why: "Short adjectives usually add -er.", miss: "taller" },
            { id: "tallest", prompt: "superlative of tall (three or more)", answer: "tallest", why: "Short adjectives usually add -est.", miss: "tallest" },
            { id: "more", prompt: "comparative of careful", answer: "more careful", why: "Longer adjectives use more, not carefuller.", miss: "more careful" },
            { id: "most", prompt: "superlative of careful", answer: "most careful", why: "Use most, not both most and -est.", miss: "most careful" },
            { id: "better", prompt: "comparative of good", answer: "better", why: "Irregular. Not gooder.", miss: "better" },
            { id: "best", prompt: "superlative of good", answer: "best", why: "Irregular.", miss: "best" },
            { id: "worse", prompt: "comparative of bad", answer: "worse", why: "Irregular. Not badder.", miss: "worse" },
            { id: "worst", prompt: "superlative of bad", answer: "worst", why: "Irregular.", miss: "worst" }
          ]
        }
      ],
      rule: "An adjective modifies a noun or pronoun. Proper adjectives come from proper nouns and are capitalized. Possessive nouns and pronouns can do the adjective job. Articles do it too, in this course. A word that looks like a verb is an adjective when it modifies a noun (the barking dog). When a helping verb joins it (was barking), that word is the main verb inside the verb phrase. The verb phrase is the simple predicate. It is not the whole predicate: at the gate can still belong to the news. An adjective plus a noun is not always a compound noun: the writing and the meaning decide. Comparison uses -er/-est or more/most, not both at once. good/better/best and bad/worse/worst are irregular.",
      terms: [
        { en: "proper adjective", zh: "专有形容词" },
        { en: "degrees of comparison", zh: "比较等级" }
      ],
      transfer: {
        id: "adj-transfer",
        type: "choose",
        prompt: "A kitchen. In “The broken bowl was ceramic,” what is broken?",
        options: [
          opt("a", "Part of the verb phrase", false, "was links to ceramic. broken is not helped by was. It tells which bowl."),
          opt("b", "An adjective modifying bowl", true, "It looks like a verb form and it describes the noun."),
          opt("c", "A predicate adjective", false, "A predicate adjective follows the linking verb. Here that word is ceramic, which describes the bowl. broken sits in front of the noun, so it is an ordinary modifier.")
        ]
      },
      reviewBank: {
        id: "adj-review",
        type: "choose",
        prompt: "Which comparison fits formal writing?",
        options: [
          opt("a", "This jar is gooder than that one.", false, "good is irregular: better."),
          opt("b", "This jar is better than that one.", true, "better is the comparative of good."),
          opt("c", "This jar is more better than that one.", false, "Do not stack more onto an irregular comparative.")
        ]
      }
    },
    {
      id: "adverbs",
      stage: 3,
      objectives: ["pos.adverb", "adv.modify", "adv.vs-adj", "adv.correct", "adv.good-well", "adv.negatives", "adv.compare"],
      need: {
        already: "You can tell an adjective that modifies a noun from a verb phrase, and you can compare adjectives.",
        stuck: "“She sang soft” and “She sang softly” are not the same tool. soft wants to modify a noun. softly tells how she sang. very can modify an adjective, and too can modify an adverb. good and well split by job, except when well means healthy. And “doesn’t have no food” stacks negatives in a way formal writing avoids.",
        forces: "You need to see what the modifier is attached to, or the comparison and the negative will attach to the wrong word."
      },
      question: "What word is this modifier attached to?",
      phenomenon: "Adverbs modify verbs, adjectives, or other adverbs. Adjectives modify nouns. The attachment is the whole test.",
      lines: ["She sang softly.", "The soft song ended.", "a very small dog", "too quickly", "The dog is good. The dog behaved well."],
      contrasts: [
        { text: "She sang softly.", note: "softly tells how she sang. It modifies the verb." },
        { text: "The soft song ended.", note: "soft tells what kind of song. It modifies the noun." }
      ],
      counter: "Flat adverbs such as “Drive slow” are common in speech. Formal school writing in this course uses slowly when the word modifies the verb. well can be an adjective meaning healthy: “I do not feel well.” That is standard, not a mistake for good. “I feel good” is common when the speaker means a general okay mood. For health, choose well. Double negatives such as “doesn’t want no food” intensify the negative in some dialects. In formal writing for this course, use one negative: “doesn’t want any food.” You are not being asked to call the dialect form meaningless.",
      before: [
        {
          id: "adv-sort",
          type: "classify",
          prompt: "What does the modifier attach to?",
          bins: [
            { id: "verb", label: "Modifies the verb" },
            { id: "adj", label: "Modifies an adjective" },
            { id: "adv", label: "Modifies another adverb" },
            { id: "noun", label: "Modifies a noun, so it is an adjective" }
          ],
          cards: [
            card("softly", "sang softly", "verb", "how she sang"),
            card("soft", "the soft song", "noun", "what kind of song"),
            card("very", "a very small dog", "adj", "very modifies small, not dog."),
            card("too", "too quickly", "adv", "too modifies quickly."),
            card("good", "The dog is good.", "noun", "good is a predicate adjective. It describes the dog, a noun."),
            card("well", "The dog behaved well.", "verb", "well tells how it behaved.")
          ]
        },
        {
          id: "adv-choose",
          type: "choose",
          prompt: "The speaker means “I am sick.” Which fits formal writing?",
          options: [
            opt("a", "I don’t feel good.", false, "People say this. For health, formal writing prefers well."),
            opt("b", "I don’t feel well.", true, "well is the adjective meaning healthy in this sentence. It is not an adverb here. It describes I."),
            opt("c", "I don’t feel no wellness.", false, "A stacked negative plus a noun the sentence does not need.")
          ]
        },
        {
          id: "adv-neg",
          type: "choose",
          prompt: "Which sentence uses one negative, the formal pattern in this course?",
          options: [
            opt("a", "The dog doesn’t want no food.", false, "doesn’t and no both negate. Some dialects use this on purpose. Formal school writing here uses one."),
            opt("b", "The dog doesn’t want any food.", true, "One negative, doesn’t. any stays positive so the negatives do not stack."),
            opt("c", "The dog doesn’t never eat.", false, "doesn’t and never stack. “The dog never eats” or “The dog doesn’t ever eat” keeps one negative.")
          ]
        },
        {
          id: "adv-compare",
          type: "drill",
          prompt: "Write the comparative or superlative adverb.",
          items: [
            { id: "fast", prompt: "comparative of fast (it modifies a verb)", answer: "faster", why: "fast, faster, fastest. The form does not add -ly.", miss: "faster" },
            { id: "care", prompt: "comparative of carefully", answer: "more carefully", why: "Adverbs in -ly usually take more or most.", miss: "more carefully" },
            { id: "well", prompt: "comparative of well", answer: "better", why: "Irregular, like good.", miss: "better" },
            { id: "badly", prompt: "superlative of badly, the form this course charts", answer: "worst", why: "This course compares badly on the irregular path: badly, worse, worst. most badly is also used. This blank wants worst.", miss: "worst. most badly is a real form, and it is not the one this course’s chart uses." }
          ]
        }
      ],
      rule: "An adverb modifies a verb, an adjective, or another adverb. An adjective modifies a noun or pronoun. If you are describing the action, formal writing wants the adverb (softly, well). If you are describing the subject after a linking verb, you want the adjective (soft, good), except that well is the usual adjective for health. Use one negative in formal writing. Compare short adverbs with -er/-est, adverbs in -ly with more/most, and irregular ones with better/best or worse/worst. In this course, badly compares as worse and worst. most badly is a real alternative, and it is not the form the drill asks for.",
      terms: [
        { en: "adverb", zh: "副词" }
      ],
      transfer: {
        id: "adv-transfer",
        type: "choose",
        prompt: "A choir. Which word modifies sang in formal writing?",
        options: [
          opt("a", "soft", false, "soft wants a noun: a soft note."),
          opt("b", "softly", true, "softly tells how the choir sang."),
          opt("c", "softest song", false, "That phrase modifies a noun, and it was not the choice that attaches to sang.")
        ]
      },
      reviewBank: {
        id: "adv-review",
        type: "choose",
        prompt: "What does very modify in “a very quiet room”?",
        options: [
          opt("a", "room", false, "quiet modifies room. very does not leap over quiet to the noun."),
          opt("b", "quiet", true, "very modifies the adjective quiet."),
          opt("c", "a", false, "a does not have a degree here.")
        ]
      }
    },
    {
      id: "conjunctions",
      stage: 3,
      objectives: ["pos.conjunction", "conj.coord", "conj.sub-corr"],
      need: {
        already: "You can tell a compound sentence from a complex sentence, so you have used and and because as joins.",
        stuck: "and is not the only coordinating conjunction, and because is not the only word that makes a clause lean. for can mean “because” and still be a coordinator in this course’s list. either/or is a pair, not two loose ors. Many other books add so to the coordinator list. This course’s list is six words.",
        forces: "You need the six coordinators, the subordinators, and the pairs, or the comma rules in the next stage will have nothing to hang on."
      },
      question: "What kind of join is this word making?",
      phenomenon: "Some joins hold equals. Some make one side lean. Some travel in pairs.",
      lines: [
        "The dog stayed, for the thunder was loud.",
        "Although the thunder was loud, the dog stayed.",
        "Either the dog stays, or the gate closes."
      ],
      contrasts: [
        { text: "The dog stayed, for the thunder was loud.", note: "for joins two independent clauses and means because. It is formal. Both clauses can stand." },
        { text: "Although the thunder was loud, the dog stayed.", note: "Although makes its clause dependent. That clause cannot stand alone." }
      ],
      counter: "so often works as a coordinator in other grammars: “The thunder was loud, so the dog stayed.” This course’s coordinating list is and, but, or, nor, for, yet. You may meet so elsewhere. Do not silently add it to this course’s list of six. Nor is the negative partner, not a synonym of or: “She did not call, nor did she write.”",
      before: [
        {
          id: "cj-sort",
          type: "classify",
          prompt: "Sort the join.",
          bins: [
            { id: "co", label: "Coordinating: the joined parts are grammatically equal" },
            { id: "sub", label: "Subordinating: one clause leans" },
            { id: "cor", label: "Correlative: a pair working together" }
          ],
          cards: [
            card("and", "bread and jam", "co", "and joins two equal nouns."),
            card("but", "The dog barked, but the cat slept.", "co", "but joins two independent clauses."),
            card("or", "tea or milk", "co", "or offers equal choices."),
            card("nor", "The dog did not bark, nor did the cat stir.", "co", "nor joins two negative independent clauses."),
            card("for", "The dog stayed, for the thunder was loud.", "co", "for joins equals and gives a reason. Both clauses can stand."),
            card("yet", "The path was icy, yet the bus moved.", "co", "yet joins equals and signals contrast."),
            card("because", "because the thunder was loud", "sub", "The clause cannot stand alone."),
            card("although", "Although the gate was open", "sub", "although makes the clause dependent."),
            card("when", "when the bell rang", "sub", "when introduces a dependent clause."),
            card("either", "Either the dog stays, or the gate closes.", "cor", "either and or work as a pair."),
            card("both", "Both Mina and her brother washed jars.", "cor", "both and and are a pair."),
            card("notonly", "Not only the lid but also the jar cracked.", "cor", "not only and but also are a pair.")
          ]
        }
      ],
      rule: "Coordinating conjunctions in this course are and, but, or, nor, for, and yet. They join equals: words, phrases, or independent clauses. Subordinating conjunctions such as because, although, when, if, after, before, since, while, and unless make a clause dependent. Correlative conjunctions travel in pairs: either/or, neither/nor, both/and, not only/but also. so is a coordinator in many other books and is not on this course’s list of six.",
      terms: [
        { en: "coordinating conjunction", zh: "并列连词" },
        { en: "subordinating conjunction", zh: "从属连词" },
        { en: "correlative conjunction", zh: "关联连词" }
      ],
      transfer: {
        id: "cj-transfer",
        type: "choose",
        prompt: "In “Neither the lid nor the jar cracked,” what kind of conjunction is at work?",
        options: [
          opt("a", "A single coordinating or", false, "or is not the word in the sentence, and neither needs its partner."),
          opt("b", "The correlative pair neither/nor", true, "neither and nor work as one join. They join two subjects, the lid and the jar, inside one clause. They do not make a clause lean."),
          opt("c", "A subordinating conjunction", false, "Neither clause is turned into a dependent clause. The pair joins two subjects.")
        ]
      },
      reviewBank: {
        id: "cj-review",
        type: "choose",
        prompt: "What is for in “We stayed in, for the path had flooded”?",
        options: [
          opt("a", "A preposition, as in for the path", false, "A preposition would not be followed by a whole clause with its own subject and verb in this job. Here for joins two independent clauses."),
          opt("b", "A coordinating conjunction meaning because", true, "Both clauses can stand. for gives the reason and is formal."),
          opt("c", "A subordinating conjunction", false, "The clause after for can stand alone: The path had flooded. A subordinator would have made it lean.")
        ]
      }
    },
    {
      id: "interjections",
      stage: 3,
      objectives: ["pos.interjection", "intj.punct", "intj.diagram"],
      need: {
        already: "You can place subjects, verbs, conjunctions, and complements. An interjection was only a burst you sorted once.",
        stuck: "“Oh the dog jumped” can be read as if Oh were a name or a broken subject. The burst is outside the clause. Its punctuation shows whether it is a small aside or a real shout, and the diagram keeps it off the baseline so it cannot be mistaken for the subject.",
        forces: "You need the punctuation and the off-baseline picture, or the burst will get parsed as part of the clause."
      },
      question: "Is this word inside the clause, or is it a burst standing next to the clause?",
      phenomenon: "Oh, the dog jumped. Wow! The dog jumped.",
      lines: ["Oh, the dog jumped.", "Wow! The dog jumped."],
      contrasts: [
        { text: "Oh, the dog jumped.", note: "A mild burst. A comma separates it. The sentence’s end mark still belongs to the clause." },
        { text: "Wow! The dog jumped.", note: "A strong burst. Its own exclamation point. Then a full sentence." }
      ],
      counter: "Wow is not the subject. The dog is. An interjection does not take a modifier’s place on the baseline and does not join clauses. If you diagram it on the subject’s side of the line, you have turned a burst into a noun.",
      before: [
        {
          id: "ij-choose",
          type: "choose",
          prompt: "Which punctuation matches a mild oh and then a calm fact?",
          options: [
            opt("a", "Oh the dog jumped.", false, "Nothing shows that Oh is outside the clause. It looks like a broken opening."),
            opt("b", "Oh, the dog jumped.", true, "Comma after a mild interjection. Period for the statement."),
            opt("c", "Oh! The dog jumped!", false, "Possible if both the burst and the fact are shouts. It is stronger than a mild oh plus a calm fact.")
          ]
        },
        {
          id: "ij-diagram",
          type: "diagram",
          layout: "interjection",
          prompt: "Place the burst off the baseline. The clause keeps the baseline.",
          bank: ["Wow", "dog", "jumped"],
          slots: [
            { id: "ij", label: "Interjection, above the baseline, not on it", accept: ["Wow"] },
            { id: "s", label: "Subject on the baseline", accept: ["dog"] },
            { id: "v", label: "Verb on the baseline", accept: ["jumped"] }
          ],
          why: "Wow is outside the clause. dog | jumped is the sentence."
        }
      ],
      rule: "An interjection shows feeling and is not grammatically part of the clause. A mild one is set off with a comma. A strong one can stand with an exclamation point, and the sentence that follows keeps its own end mark. On a diagram the interjection sits apart from the baseline.",
      terms: [
        { en: "interjection", zh: "感叹词" }
      ],
      transfer: {
        id: "ij-transfer",
        type: "edit",
        prompt: "A mild hey, then a calm request. Punctuate it.",
        start: "hey pass the beaker",
        answers: ["Hey, pass the beaker."],
        why: "Hey is a mild interjection, so a comma follows it. The request is an imperative and ends with a period.",
        miss: "Capital Hey, comma, then pass the beaker with a period."
      },
      reviewBank: {
        id: "ij-review",
        type: "choose",
        prompt: "On a diagram of “Wow! The creek rose,” where does Wow go?",
        options: [
          opt("a", "In the subject slot", false, "creek is the subject. Wow did not rise."),
          opt("b", "Off the baseline", true, "The interjection is outside the clause."),
          opt("c", "As the verb", false, "rose is the verb.")
        ]
      }
    },
    {
      id: "diagram-eight",
      stage: 3,
      objectives: ["pos.diagram-all"],
      extraReviews: ["word-jobs"],
      need: {
        already: "You have sorted the eight jobs and diagrammed compounds, prepositional phrases, complements, and interjections separately.",
        stuck: "In one sentence the jobs pile up. “Oh, the small dog quickly jumped over the gate, and it barked.” If the diagram collapses them onto one line, the adjective, the adverb, the phrase, the join, and the burst all pretend to be the same kind of piece.",
        forces: "You need one diagram that keeps each job on the relation you already found."
      },
      question: "Can you park every job on its own relation in one sentence?",
      phenomenon: "Oh, the small dog quickly jumped over the gate, and it barked.",
      lines: ["Oh, the small dog quickly jumped over the gate, and it barked."],
      contrasts: [
        { text: "small dog / quickly jumped", note: "small hangs off the noun. quickly hangs off the verb. They are not both “extra words.”" },
        { text: "over the gate / and it barked", note: "over the gate hangs off jumped. and joins a second baseline." }
      ],
      counter: "the would also hang under dog as an adjective in this course. It is left out of the bank so the eight jobs stay visible. Leaving it out does not make a determiner class. Oh still cannot sit on the baseline.",
      before: [
        {
          id: "d8",
          type: "diagram",
          layout: "compound",
          prompt: "Place each word on the relation it has. The picture is only a record of the jobs.",
          bank: ["Oh", "small", "dog", "quickly", "jumped", "over", "gate", "and", "it", "barked"],
          slots: [
            { id: "ij", label: "Interjection, off the baseline", accept: ["Oh"] },
            { id: "adj", label: "Adjective under the first subject", accept: ["small"] },
            { id: "s1", label: "First subject", accept: ["dog"] },
            { id: "adv", label: "Adverb under the first verb", accept: ["quickly"] },
            { id: "v1", label: "First verb", accept: ["jumped"] },
            { id: "prep", label: "Preposition on the slant under jumped", accept: ["over"] },
            { id: "op", label: "Object of that preposition", accept: ["gate"] },
            { id: "conj", label: "Conjunction on the join", accept: ["and"] },
            { id: "s2", label: "Second subject (pronoun)", accept: ["it"] },
            { id: "v2", label: "Second verb", accept: ["barked"] }
          ],
          why: "Each slot is a job you already named: burst, adjective, noun, adverb, verb, preposition, object, conjunction, pronoun, verb."
        }
      ],
      rule: "A full diagram records jobs you can already explain. Adjectives and adverbs hang under the words they modify. A prepositional phrase hangs under the word it modifies. A coordinating conjunction sits on the join between baselines. An interjection stays off the line. The pronoun it takes a subject slot because, in this sentence, that is its job.",
      terms: [
        { en: "diagram", zh: "图解" }
      ],
      transfer: {
        id: "d8-transfer",
        type: "diagram",
        layout: "prep",
        prompt: "A shorter sentence from a trail: “Hey, the cold wind howled.” Place the burst, the adjective, the subject, and the verb.",
        bank: ["Hey", "cold", "wind", "howled"],
        slots: [
          { id: "ij", label: "Interjection off the line", accept: ["Hey"] },
          { id: "adj", label: "Adjective under the subject", accept: ["cold"] },
          { id: "s", label: "Subject", accept: ["wind"] },
          { id: "v", label: "Verb", accept: ["howled"] }
        ],
        why: "Hey is outside. cold modifies wind. wind | howled is the clause."
      },
      reviewBank: {
        id: "d8-review",
        type: "choose",
        prompt: "In that long dog sentence, where does quickly belong?",
        options: [
          opt("a", "Under dog, with small", false, "quickly does not tell which dog. It tells how the dog jumped."),
          opt("b", "Under jumped", true, "It modifies the verb."),
          opt("c", "On the join, with and", false, "It does not join the clauses.")
        ]
      }
    }
  ];
});
