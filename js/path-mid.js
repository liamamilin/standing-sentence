(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else api.install(root.Standing);
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function install(S) {
    var q = S.q;
    function add(stage) { S.stages.push(stage); }

    add({
      id: "fronted",
      title: "The first word is not always what the claim is about.",
      forced: "“Back came the lights” and “There is a ferry in the lock” break the shortcut that the first word is the subject. Ordinary order was a convenience. These lines are still ordinary English.",
      already: [
        "You can find what a claim is about by asking what the act is saying something about, not by pointing at word one."
      ],
      rounds: [
        q("back", "“Back came the lights.” What came?",
          "The lights.", "“Back” moved up front for emphasis. It did not become the thing the claim is about. Inverted order.",
          "Back.", "“Back” is not a thing that came.",
          "The sentence fails because the subject is not first.", "The sentence stands. The order is unusual."),
        q("there", "“There is a ferry in the lock.” What is the claim about?",
          "A ferry. “There” lets the sentence start. It is not in the lock.", "Ask what is in the lock.",
          "There.", "“There” is a placeholder, not the ferry.",
          "The lock.", "The lock is inside the welded phrase. The thing that is in it is the ferry."),
        q("down", "“Down the canal drifted the barge.” What drifted?",
          "The barge.", "The opening phrase is the path. The barge is what the claim is about.",
          "The canal.", "The canal is where, not the drifter.",
          "Down.", "“Down” is not the subject."),
        q("draw", "Which drawing fits “There is a ferry in the lock”?",
          "There ——— is\n           \\ a ferry", "“There” stays on the line as the placeholder. The real subject, the ferry, is what completes the claim. The phrase “in the lock” hangs on the ferry or on the being-there, as extra place.",
          "There ——— is\n           \\ the lock", "The lock is not what “is” introduces as the thing.",
          "ferry ——— there", "That swaps the placeholder with the thing.")
      ],
      test: [
        "When the line opens with a direction or with “there,” ask the old question again: what did the act? What is actually in the place? If that answer and the first word disagree, keep the answer.",
        "“There” is not the subject. The subject is the thing whose existence or presence is claimed."
      ],
      names: [
        "Inverted order: a word or phrase that usually follows the verb is placed before it, for emphasis. The subject is still the thing the verb is about.",
        "A sentence beginning with there: “there” holds the opening. The subject follows the verb."
      ],
      transfer: [
        q("out", "“Out of the fog came a horn.” What came?",
          "A horn.", "“Out of the fog” is the path, moved forward.",
          "The fog.", "The fog is the place the horn came out of.",
          "Out.", "“Out” is not the subject."),
        q("there2", "“There were two locks ahead.” What is the subject?",
          "Two locks.", "More than one, which is why the verb is “were.”",
          "There.", "Placeholder.",
          "Ahead.", "“Ahead” says where.")
      ],
      spiral: [
        q("because", "“Because the fog was thick.”",
          "It leans. It needs a claim that can stand.", "Lean bench.",
          "It stands.", "The listener asks: and so what?",
          "A run-on.", "One half only.")
      ],
      limit: "“we crossed the hudson.” The package can stand in the air. On the page the reader cannot see that Hudson is one particular river, or where the package starts, unless capitals do that work. The end mark does not name a particular thing.",
      next: "capitals"
    });

    add({
      id: "capitals",
      title: "Capitals show the start of a package, and they mark a particular name.",
      forced: "“we crossed the hudson” can be heard as news. On the page the start is unmarked, and Hudson looks like a common noun. The reader cannot see which river, or where the handoff starts.",
      already: [
        "You already capitalize the first word often. The new pressure is the particular name: one river, one person, a title that is part of that person’s name, a description built from a proper name."
      ],
      rounds: [
        q("start", "Which package shows its start?",
          "The ferry left at dusk.", "The first word carries the capital. That is capitalization (大写) of the opening.",
          "the ferry left at dusk.", "The reader cannot see the edge.",
          "The Ferry Left At Dusk.", "Capitalizing every word is not the rule. It hides the one capital that marked the start."),
        q("river", "You mean one particular river, the Hudson.",
          "We crossed the Hudson.", "A proper name takes a capital. “A river” does not.",
          "We crossed the hudson.", "The particular name is disguised as a common noun.",
          "We crossed the river.", "True, and it drops the particular name. If you meant the Hudson, the capital is how the name shows."),
        q("title", "You are naming Captain Ruiz, using the title as part of the name.",
          "Captain Ruiz closed the lock.", "The title is part of the name, so it is capitalized.",
          "The captain closed the lock.", "Here “captain” names a job, not one person’s name. No capital.",
          "captain Ruiz closed the lock.", "The name is broken in half. Ruiz is capitalized and the title that belongs to it is not."),
        q("adj", "“french bread” on a menu, meaning bread in the French style.",
          "French bread.", "French is drawn from a proper name, so the adjective keeps the capital. A proper adjective (专有形容词).",
          "french bread.", "The proper name inside the description disappeared.",
          "French Bread.", "“Bread” is the common noun. It does not take the capital.")
      ],
      test: [
        "Two jobs for capitals. The first word of a package marks the start. A particular name marks one person, place, or thing, and a title only when it is part of that name. A proper adjective is that same particular name being used to describe.",
        "Some frozen cases are custom. A dictionary settles those. Do not invent a story for each one."
      ],
      names: [
        "Capitalization (大写): opening edge, proper name, title-in-the-name, proper adjective (专有形容词).",
        "“The captain” as a job description is not a proper noun. “Captain Ruiz” is."
      ],
      transfer: [
        q("park", "A park that has a name, Mesa Verde.",
          "We camped at Mesa Verde.", "Both words of the particular name take capitals.",
          "We camped at mesa verde.", "The name is unmarked.",
          "We camped at a park.", "Grammatical, and it is not the particular park."),
        q("job", "“The ranger closed the gate.” “ranger” is:",
          "A common noun for the job. No capital.", "You are not using it as this one person’s name.",
          "Always capitalized, because rangers are officials.", "The office is not automatically a proper name.",
          "A proper adjective.", "It is not describing by means of a place-name.")
      ],
      spiral: [
        q("there3", "“There is a lamp on the pier.” What is the subject?",
          "A lamp.", "Fronted bench.",
          "There.", "Placeholder.",
          "The pier.", "The pier is the place.")
      ],
      limit: "“The ferry carried mail maps and a lamp.” The end mark is right and the capitals are right, and the reader still cannot see the joints inside the list. Commas are the inside edges.",
      next: "commas"
    });

    add({
      id: "commas",
      title: "Commas are inside edges: lists, equal claims, and a leaner that comes first.",
      forced: "“The ferry carried mail maps and a lamp” makes the reader invent the boundaries of the list. End punctuation never marked those boundaries.",
      already: [
        "You can see the outside of a package. A comma is a smaller edge. It does not, by itself, make a fragment stand or repair a run-on that has no conjunction."
      ],
      rounds: [
        q("series", "Three things in the hold.",
          "The ferry carried mail, maps, and a lamp.", "A comma (逗号) separates items in a series.",
          "The ferry carried mail maps and a lamp.", "The items run together.",
          "The ferry carried, mail, maps, and a lamp.", "The comma after “carried” cuts the verb from its objects."),
        q("compound", "Two claims joined by and.",
          "The lock opened, and the ferry left.", "Comma before the equal joiner, when each half could stand.",
          "The lock opened and the ferry left.", "Careful writing marks that joint. Without the comma the edge is faint. This bench treats the comma as the visible joint.",
          "The lock opened, the ferry left.", "A comma alone is not a joiner. That is still a run-on, the comma-splice kind."),
        q("intro", "The leaning half comes first.",
          "After the storm, the ferry left.", "The comma shows where the leaner stops and the standing claim starts.",
          "After the storm the ferry left.", "The reader has to find the joint by guessing.",
          "After the storm, the ferry, left.", "The second comma cuts the subject from its verb."),
        q("nocomma", "Which comma is doing damage?",
          "The soup is, hot.", "It splits a complement from the verb that owed it.",
          "Mail, maps, and a lamp were missing.", "Series commas. They belong.",
          "When the fog lifted, we left.", "Introductory leaner. The comma belongs.")
      ],
      test: [
        "Three inside edges: between items in a series; before and, but, or when both halves stand; after a leaning half that opens the package.",
        "A comma does not replace a conjunction between two claims, and it does not belong between a verb and the completer that pays it."
      ],
      names: [
        "Comma (逗号): an inside edge, not a sentence maker.",
        "A comma splice is a run-on that used a comma as if it were a period or a conjunction."
      ],
      transfer: [
        q("parks", "Three parks: Zion, Acadia, and Denali.",
          "They visited Zion, Acadia, and Denali.", "Series.",
          "They visited Zion Acadia and Denali.", "The names collide.",
          "They visited, Zion, Acadia, and Denali.", "The comma after visited is the damaging kind."),
        q("splice", "“The canal froze, the barges stopped.”",
          "Comma splice. Use a period, or a comma plus and, or a semicolon later if you meet that custom.", "Two claims, comma only.",
          "A correct compound sentence.", "The joiner is missing.",
          "A complex sentence.", "Nothing is leaning. Both halves stand.")
      ],
      spiral: [
        q("hudson", "You mean the river called the Hudson.",
          "We crossed the Hudson.", "Capitals bench.",
          "We crossed the hudson.", "The particular name is hidden.",
          "We crossed the River.", "“River” is the common noun.")
      ],
      limit: "“The dogs bowl fell.” “The dog’s bowl fell.” “The dogs’ bowl fell.” The end mark and the commas are silent here. A small mark says whose bowl it was, and a different spelling says “it is.” That mark is an apostrophe, and part of it is pure custom.",
      next: "marks"
    });

    add({
      id: "marks",
      title: "Apostrophes say whose, or they fold two words. Quotes fence someone else’s package.",
      forced: "“The dogs bowl fell” can be read three ways. Nothing you know about commas decides whose bowl, or whether the writer meant “it is.”",
      already: [
        "You can hear possession and contraction in speech. On the page they need a mark. One of those spellings, its and it's, will not be derived. It is a custom you unfold."
      ],
      rounds: [
        q("one", "One dog owns the bowl.",
          "The dog's bowl fell.", "The apostrophe (撇号) plus s marks one owner.",
          "The dogs bowl fell.", "Whose bowl is invisible.",
          "The dog,s bowl fell.", "A comma is the wrong mark."),
        q("many", "More than one dog, and the bowl is theirs together. The plural “dogs” already ends in s.",
          "The dogs' bowl fell.", "Plural ending in s: apostrophe after the s.",
          "The dog's bowl fell.", "That is one owner.",
          "The dogs's bowl fell.", "You do not stack another s on after the plural s in this pattern."),
        q("its", "The dog wagged ___ tail. Custom, not a riddle.",
          "its", "Belonging. No apostrophe. it's always unfolds to it is or it has.",
          "it's", "You wrote “it is tail.” Unfold the spelling every time.",
          "its'", "That is not the belonging form."),
        q("said", "Nia said the words “The gate is open,” and you are reporting that.",
          "Nia said, “The gate is open.”", "Quotation marks (引号) fence her package off from yours.",
          "Nia said the gate is open.", "A reader can guess, and cannot see where her words stop.",
          "“Nia said the gate is open.”", "The marks swallowed your words and hers into one package.")
      ],
      test: [
        "Possession: the owner, then an apostrophe, then s if the owner-word did not already end in the plural s. Contraction: the apostrophe marks missing letters, as in don't.",
        "it's unfolds to it is or it has. its means belonging. Memorize the unfold. There is no picture that makes the apostrophe logically necessary.",
        "Quotation marks show whose words are inside yours. In American custom, the period or comma that ends the quoted package sits inside the marks. That placement is a custom."
      ],
      names: [
        "Apostrophe (撇号): possession, or a contraction.",
        "Quotation marks (引号): a nested package, someone else’s words."
      ],
      transfer: [
        q("rangers", "The boots belong to more than one ranger. “Rangers” already ends in s.",
          "the rangers' boots", "Apostrophe after the plural s.",
          "the ranger's boots", "One ranger.",
          "the rangers boots", "Possession is unmarked."),
        q("quote2", "He said the lamp was out. You want his words fenced.",
          "He said, “The lamp was out.”", "His package is inside the marks.",
          "He said, the lamp was out.", "No fence.",
          "“He said,” the lamp was out.", "The marks caught the wrong half.")
      ],
      spiral: [
        q("series2", "List a rope, a lamp, and a map.",
          "a rope, a lamp, and a map", "Commas bench.",
          "a rope a lamp and a map", "No inside edges.",
          "a rope, a lamp and, a map", "The comma wandered into the joiner.")
      ],
      limit: "“The gate was open the dog left” can be repaired with a period or with comma-and. Writers also park both claims in one package with a mark that is not a period and not a conjunction. And a business greeting uses a mark the friendly note does not. Those are customs. They will not be derived from the last bench.",
      next: "stops"
    });

    add({
      id: "stops",
      title: "A semicolon and a colon are customs. Learn the job. Do not invent a cause.",
      forced: "Two standing claims can already be two packages, or one package with and. A semicolon does not add a new relation. A colon does not appear because a sentence “feels formal.” Each has a job you can state, and the job is a written custom.",
      already: [
        "You can put a period between two claims, and you can join equals with a comma and a conjunction. Anything further is a convention with a describable use."
      ],
      rounds: [
        q("semi", "Two standing claims, one package, no joining word. Which custom?",
          "The gate was open; the dog left.", "A semicolon (分号) holds them. A period would make two packages. Same relation, different custom.",
          "The gate was open, the dog left.", "Comma splice. A comma is not this custom.",
          "Because the gate was open, the dog left.", "The first half leans. That is a different relation."),
        q("list", "She packed three things, and the words before the list already stand.",
          "She packed three things: a map, a lamp, and a rope.", "A colon (冒号) introduces the list. The words before it can stand alone.",
          "She packed: a map, a lamp, and a rope.", "“She packed” does not stand. The colon was asked to finish a verb. It cannot.",
          "She packed three things; a map, a lamp, and a rope.", "The semicolon is for two claims, not for introducing a list."),
        q("dear", "A business letter to Ms. Okonkwo. The greeting.",
          "Dear Ms. Okonkwo:", "Business-letter custom: the greeting ends with a colon.",
          "Dear Ms. Okonkwo,", "That comma is the friendly-letter custom. Different house.",
          "Dear Ms. Okonkwo;", "A semicolon does not greet."),
        q("nostory", "Why does it's contain an apostrophe and its does not?",
          "Custom. Unfold it's to it is. There is no deeper cause to invent.", "You already met this. It belongs with the other memorized marks.",
          "Because possession always avoids apostrophes.", "The dog's bowl uses an apostrophe for possession. its is the exception you memorize.",
          "Because “it” is not a noun.", "That story does not predict the spelling. Unfold it instead.")
      ],
      test: [
        "Semicolon: two independent clauses, no coordinating conjunction. A period is the alternative. Do not use a semicolon to lean.",
        "Colon: after a package that can stand, to introduce a list, or after the greeting of a business letter. The words before a list-colon must stand alone."
      ],
      names: [
        "Semicolon (分号): a custom joint between two standing claims.",
        "Colon (冒号): a custom introducer, and the business greeting’s mark. A friendly letter uses a comma there instead. The full letter comes later. The mark’s job is settled here."
      ],
      transfer: [
        q("canal", "“The canal froze. The barges stopped.” You want one package and no conjunction.",
          "The canal froze; the barges stopped.", "Semicolon.",
          "The canal froze, the barges stopped.", "Comma splice.",
          "The canal froze: the barges stopped.", "A colon is not the joint for two ordinary claims. It would pretend the second explains a list or a formal expansion the line did not set up."),
        q("tools", "“Bring” is not a standing package. Which line misuses the colon?",
          "Bring: a rope, a lamp, a map.", "“Bring” cannot stand before the colon.",
          "Bring a rope, a lamp, and a map.", "A series, no colon needed. It stands.",
          "She named the tools: a rope, a lamp, and a map.", "The words before the colon stand.")
      ],
      spiral: [
        q("own", "One ferry owns the lamp.",
          "the ferry's lamp", "Apostrophe bench.",
          "the ferrys lamp", "Unmarked.",
          "the ferries lamp, though there is one ferry.", "The plural is the wrong owner.")
      ],
      limit: "“Sam and me crossed the lock” and “Who did the ferry carry” can stand in casual speech and still hand a careful listener the wrong case. Pointers have kinds now: a compound pointer, a question pointer, a pointing-at-this pointer. Agreement with the verb is still in force, and it is not the only match.",
      next: "pronouns"
    });

    add({
      id: "pronouns",
      title: "Pointers come in kinds, and each kind still has to match.",
      forced: "“Sam and me crossed the lock” survives in speech. Drop Sam and you hear “Me crossed,” which fails. Compound pointers, question pointers, and this/that pointers are the cases the single word “they” did not force.",
      already: [
        "A pronoun points at a name already in play and matches its number. The new problem is which form points from which place: subject place, object place, a question, or a distance."
      ],
      rounds: [
        q("drop", "“Sam and ___ crossed the lock.” Test it by dropping Sam.",
          "I", "“I crossed” stands. “Me crossed” does not. A compound pronoun keeps the form the place demands.",
          "me", "Drop Sam. “Me crossed” fails.",
          "me's", "Not a form."),
        q("object", "“The lock stranded Sam and ___.” Drop Sam.",
          "me", "“Stranded me” is object place. “Stranded I” fails.",
          "I", "Subject form in an object place.",
          "myself, because it sounds careful.", "“Myself” is not the fix for a place you can test by dropping the other person."),
        q("who", "“___ did the ferry carry?” Answer the question with he or him, then pick.",
          "Whom", "The answer is “The ferry carried him.” Him matches whom. Careful writing keeps that match. Everyday speech often uses who for both. Know which one you handed over.",
          "Who", "“The ferry carried he” fails. Who matches he, the subject form.",
          "Whose", "Whose asks about possession. Nothing here is owned."),
        q("this", "One nearby lamp, then several nearby lamps.",
          "this lamp, these lamps", "Demonstratives match number. This and that are one. These and those are more than one. This and these are the nearer pair.",
          "this lamps", "Number mismatch.",
          "these lamp", "Number mismatch the other way.")
      ],
      test: [
        "Compound: drop the other person and listen. Subject place wants I, she, he, we, they. Object place wants me, her, him, us, them.",
        "Interrogative who and whom: answer with he or him. He goes with who. Him goes with whom. Whose is possession. Everyday who-for-both is a speech custom. The careful test is still the he/him test.",
        "Demonstrative this, that, these, those: match number, and use this/these for the nearer ones."
      ],
      names: [
        "Compound pronoun: two pointers, or a noun plus a pronoun, sharing a place. “Sam and I.”",
        "Interrogative pronoun (疑问代词): who, whom, whose, which, what, when they ask.",
        "Demonstrative pronoun (指示代词): this, that, these, those.",
        "They still agree with the verb when they are the subject. “These are ready.” “This is ready.” Agreement (一致) did not retire."
      ],
      transfer: [
        q("we", "“The ranger showed the map to Lin and ___.”",
          "me", "Object of “to.” Drop Lin: “to me.”",
          "I", "“To I” fails.",
          "myself", "The drop test already has an answer. “Myself” is a different job."),
        q("those", "“Those lock is stuck.”",
          "Number mismatch. One lock wants “that,” or the noun should be “locks.”", "Demonstrative agreement.",
          "Correct, because “those” is polite.", "Politeness is not number.",
          "A fragment.", "The claim is there. The pointer snags.")
      ],
      spiral: [
        q("semi2", "Two claims, no conjunction, one package.",
          "The lamp failed; the lock stayed shut.", "Semicolon custom.",
          "The lamp failed, the lock stayed shut.", "Comma splice.",
          "The lamp failed: the lock stayed shut.", "Colon is the wrong custom here.")
      ],
      limit: "“The ferry has went” and “She lay the map on the bench” are the right kind of word in the right place, and the form is the wrong one. Principal parts, irregular forms, and a few pairs that look like twins are the next debt. Some of those forms are memorized. The test, where there is one, is whether the verb takes an object.",
      next: "verbs"
    });

    add({
      id: "verbs",
      title: "Verb forms are a set. Some sets are regular. Some you memorize. A few twins split on whether they take an object.",
      forced: "“The ferry has went” uses an act-word, and the form does not belong after has. “She lay the map down” looks like the past of lie, and it takes an object lie does not take. Agreement did not catch either snag.",
      already: [
        "You can spot a verb and match its number. A verb also has a small set of forms: the plain present, the -ing form, the past, and the form that goes with have, has, or had."
      ],
      rounds: [
        q("parts", "“The ferry has ___ the lock.” Which form belongs with has?",
          "left", "Has wants the past participle. Leave, leaving, left, left. Here the last of those.",
          "went, if the verb were go. “Has went.”", "Has wants gone, not went. Go, going, went, gone. The past and the participle differ. That pair is irregular. Memorize it.",
          "leaving", "The -ing form wants a helper such as is, not has, in this line."),
        q("regular", "Yesterday the crew locked the gate. Which form is the past?",
          "locked", "Regular past: add -ed. Principal parts: lock, locking, locked, locked.",
          "lock", "That is the present.",
          "locks", "Present, one doer. Not yesterday."),
        q("lie", "The captain reclined on the bench. No object. Yesterday.",
          "The captain lay on the bench.", "Lie, lying, lay, lain. No object. The past of lie is lay. Memorize that collision. Do not invent a story for it.",
          "The captain laid on the bench.", "Laid is the past of lay, which takes an object: she laid the map down.",
          "The captain has lied on the bench, meaning reclined.", "Lied is the past of the verb that means “said something false.” Wrong twin."),
        q("raise", "Which verb takes an object?",
          "Raise. “Raise the lamp.” Rise does not: “The lamp rose.”", "Same split as sit/set and lie/lay. If the verb takes an object right now, it is set, lay, or raise. If it does not, it is sit, lie, or rise.",
          "Rise. “Rise the lamp.”", "“Rise” does not take that object.",
          "Both, always.", "The object test splits them.")
      ],
      test: [
        "Principal parts are four: present, present participle, past, past participle. Regular verbs add -ed for the past and the participle. Irregular sets, go/went/gone and run/ran/run, are lists. Learn the list. Do not derive it.",
        "Lie/lay, sit/set, rise/raise: the one that takes an object is lay, set, raise. The one that does not is lie, sit, rise. The past of lie is lay, which is why the pair is easy to confuse. The forms are a chart. The object is the test."
      ],
      names: [
        "Principal parts (动词的主要变化形式): present, present participle, past, past participle.",
        "Irregular verb (不规则动词): a set you memorize.",
        "Easily confused pairs: lie/lay, sit/set, rise/raise. Object, or no object."
      ],
      transfer: [
        q("seen", "“We have ___ the canyon.”",
          "seen", "See, seeing, saw, seen. Have wants seen.",
          "saw", "Saw is the plain past: “We saw.” Not after have.",
          "seeing", "Wrong helper."),
        q("set", "“Please ___ the lamp on the hook.” The lamp is the object.",
          "set", "Set takes an object.",
          "sit", "Sit does not take the lamp as an object.",
          "sat the lamp", "Sat is the past of sit, and sit still does not take this object.")
      ],
      spiral: [
        q("whom2", "“___ closed the lock?” The answer is “She closed it.”",
          "Who", "She matches who.",
          "Whom", "Whom matches him, object place. This place is the subject.",
          "Whose", "Not possession.")
      ],
      limit: "“The canyon is more deeper than the lock.” The comparison is doing a job adjectives and adverbs really have, and the form stacked two comparisons. Regular comparison is a pattern. A few adjectives refuse the pattern. Those refusals are a list.",
      next: "compare"
    });

    add({
      id: "compare",
      title: "Comparison has a pattern, and a short list of refusals.",
      forced: "“More deeper” stacks the two ways English compares. You already know “deeper” and “more useful” from speech. The pattern, and the adjectives that will not take -er, are the part the last bench did not give you.",
      already: [
        "Adjectives say which kind. Adverbs say how. Both can say “to what degree,” compared with one other thing, or with a whole group."
      ],
      rounds: [
        q("two", "One canyon against one other canyon. The adjective is deep.",
          "deeper", "Two things: -er, or more, not both. Deep takes -er.",
          "more deeper", "Do not stack more and -er.",
          "deepest", "Deepest is for more than two, the extreme of a group."),
        q("long", "The route is complicated. Compare it with one other route.",
          "more complicated", "Longer adjectives take more, not -er. “Complicateder” is not the pattern.",
          "complicateer", "Not the form.",
          "more complicate", "The adjective is complicated, not complicate."),
        q("good", "This map is the best of the three. Which set is the irregular one?",
          "good, better, best", "Good refuses -er. Memorize better and best. Bad, worse, worst is the same kind of list.",
          "good, gooder, goodest", "Not the language’s list.",
          "good, more good, most good", "The irregular set replaces that pattern."),
        q("adv", "She steered carefully. Compare two days.",
          "more carefully", "Adverbs ending in -ly take more and most.",
          "carefullier", "Not the pattern.",
          "most carefully, when only two days are compared.", "Most is the group extreme. Two days want more.")
      ],
      test: [
        "Two things: -er or more. A group: -est or most. Never both -er and more on the same word.",
        "Short adjectives usually take -er and -est. Longer ones take more and most. Adverbs in -ly take more and most.",
        "Good/better/best, bad/worse/worst, far/farther/farthest are irregular. Learn them. Do not force -er onto good."
      ],
      names: [
        "Comparison (比较): the forms that place one thing against another, or against a group.",
        "Irregular adjective (不规则形容词): good, bad, far, and their sets."
      ],
      transfer: [
        q("worse", "Today’s fog is bad. Yesterday’s was worse than today’s, and last week’s was the extreme of the month.",
          "bad, worse, worst", "Irregular set.",
          "bad, badder, baddest", "Not the set.",
          "bad, more bad, most bad", "The irregular set replaces it."),
        q("stack", "“This lock is more taller than that one.”",
          "Stacked. Use taller.", "One comparison, not two.",
          "Correct, because more adds politeness.", "It doubles the form.",
          "A fragment.", "The snag is the form, not the claim.")
      ],
      spiral: [
        q("laid", "She ___ the chart on the table. The chart is the object. Present.",
          "lays", "Lay takes an object. One doer: lays.",
          "lies", "Lie does not take the chart.",
          "lain", "Lain is a participle, and it belongs to lie.")
      ],
      limit: "“Either the ferry or the barges is late.” Two joiners are working as a team, and the verb followed the nearer subject or the farther one. You have and, but, or, and the leaning joiners. You do not yet have the pairs that come in twos. And the burst “Wow!” was named, and not yet drawn beside a full frame in a sentence that also has a claim.",
      next: "pairs"
    });

    add({
      id: "pairs",
      title: "Some joiners work in pairs, and a burst still sits off the frame.",
      forced: "“Either the ferry or the barges is late” asks which subject the verb should match, and “either” without “or” is only half a tool. Correlative joiners arrive as pairs. The interjection, already named, still needs its place on a diagram when a real claim is also present.",
      already: [
        "Equal joiners and leaning joiners are in your hands. A burst is not a claim. The new tools are the pair, and the drawing of the burst next to a finished frame."
      ],
      rounds: [
        q("either", "Finish the pair: “Either the ferry ___ the barge will leave.”",
          "or", "Either…or, neither…nor, both…and, not only…but also. The pair is one conjunction spread across two places.",
          "and", "“And” is a single equal joiner. It does not complete either.",
          "because", "“Because” leans. It does not complete either."),
        q("near", "“Either the ferry or the barges ___ late.” The verb agrees with the subject nearer the verb.",
          "are", "“Barges” is nearer, and it is more than one.",
          "is", "That matches “ferry,” which is farther from the verb.",
          "be", "The line wants a present claim, matched in number."),
        q("both", "“Both the lamp and the horn ___ working.”",
          "are", "Both…and joins two things into a plural subject.",
          "is", "Both…and is not singular.",
          "was being, with no number.", "Number still matters."),
        q("draw", "“Wow! The ferry left.” Which drawing is honest?",
          "Wow!\n      ferry ——— left", "The interjection (感叹词) is off the baseline. The claim keeps the frame. Diagram the burst beside the sentence, not as its subject or its object.",
          "Wow ——— left\n         \\ ferry", "That makes the burst the subject.",
          "ferry ——— left ——— wow", "That makes the burst a completer of left.")
      ],
      test: [
        "Correlative conjunctions (关联连词) are pairs: either/or, neither/nor, both/and, not only/but also. With either/or and neither/nor, the verb agrees with the nearer subject. With both/and, the subject is plural.",
        "An interjection is diagrammed off the frame. It still does not become a claim."
      ],
      names: [
        "Correlative conjunction (关联连词): a joiner that comes as a pair.",
        "Interjection (感叹词), diagrammed beside the independent clause, not on its baseline."
      ],
      transfer: [
        q("neither", "“Neither the map nor the lamps ___ useful.”",
          "are", "“Lamps” is nearer.",
          "is", "That matches “map,” the farther one.",
          "be", "Number is the question."),
        q("burst", "“Ouch.” after you drop a lamp. What is on the baseline?",
          "Nothing from “ouch.” If the claim is “I dropped the lamp,” that claim is the baseline. “Ouch” sits beside it.", "The burst is not the verb.",
          "Ouch is the verb.", "It is not an act with a subject.",
          "Ouch is the direct object.", "Nothing acted on ouch.")
      ],
      spiral: [
        q("best", "Of the four trails, this one is the extreme of “good.”",
          "best", "Good, better, best.",
          "goodest", "Not the set.",
          "most good", "The irregular set replaces it.")
      ],
      limit: "“The dog went down the street” and “The dog bolted down the street” both stand, fit, and show their edges. The listener does not receive the same event. Grammar held each package. The word that names the act decided how much of the event arrived. A sharper word can also be the wrong event. That is the next test, and it is still grammar: the handoff of the event you meant.",
      next: "sharper"
    });
  }
  return { install: install };
});
