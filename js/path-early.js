(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else api.install(root.Standing);
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function install(S) {
    var q = S.q;
    function add(stage) { S.stages.push(stage); }

    add({
      id: "stand",
      title: "A pile of words can mention everything and still deliver nothing.",
      forced: "A handful of words can name a ferry, a lock, and a night, and the listener still cannot repeat any news. The seed needs a test for when a package actually arrives.",
      already: [
        "You already know the difference between news you can pass on and a label that stops. This bench makes the test explicit, because every later bench hangs on it."
      ],
      toy: "handoff",
      rounds: [
        q("bridge", "Which package can the listener repeat as news?",
          "The bridge closed.", "There is a thing this is about, and a claim that landed.",
          "The old bridge", "You can point at a bridge. Nothing was claimed about it.",
          "Closed the old", "An act is mentioned and nobody has been given as the one it happened to."),
        q("midnight", "What arrived with “After midnight”?",
          "A time, and no claim. The listener is still waiting.", "A fragment (碎句) can wear a capital later and still not stand. The test is the missing claim.",
          "News that something happened after midnight.", "You supplied the event. The words did not.",
          "A command to wait until midnight.", "Nobody was told to do an act."),
        q("running", "“Running down the hill.” What is missing?",
          "Who is running. The act is in the air.", "Ask who. If you cannot answer from the words, it does not stand.",
          "Nothing. Short lines are sentences.", "Length is not the test.",
          "A place to stand, because “down” is a direction.", "The direction is extra. The doer is missing."),
        q("lights", "“The lights came back.” Why can the listener stop?",
          "The lights are what this is about, and “came back” landed.", "Two questions: what is this about, and has a claim about it landed?",
          "Because the words are in alphabetical order.", "Order is not yet the lesson. The claim landed.",
          "Because it has four words.", "Four words can still be a pile."),
        q("both", "“The dog bit the man.” “The man bit the dog.” What is true?",
          "Both stand, and the news is different.", "Completeness does not decide which event arrived. Hold that. The next bench is about places.",
          "Only the first stands, because dogs bite.", "Your knowledge of dogs edited the package.",
          "Neither stands, because both are violent.", "Standing is not the same as being pleasant."),
        q("kettle", "A lock keeper says “The kettle whistled.” Did news arrive?",
          "Yes. The kettle is the thing, and it whistled.", "You could tell someone else.",
          "No. A kettle is not news.", "The thing can be ordinary. The claim still landed.",
          "Only if you add “loudly.”", "“Loudly” would be extra. The whistle already landed.")
      ],
      test: [
        "A package stands when there is something it is about and a claim about it has landed, so a listener can stop and repeat the news. “The old bridge” fails the second question. “The bridge closed” passes both.",
        "A one-word order such as “Stop,” aimed at the person listening, can stand for a reason this bench has not met. Leave it."
      ],
      names: [
        "When the two questions pass, the package is a sentence (句子). When they fail, it is a fragment (碎句). One claim that stands, with no second claim glued on, is a simple sentence (简单句). You have been making those on this bench. The name is the handle."
      ],
      transfer: [
        q("storm", "“Before the storm.”",
          "Fragment. A time, no claim.", "The listener asks: before the storm, what?",
          "A sentence about weather.", "You added the weather event.",
          "A question.", "Nothing asked."),
        q("ended", "“The storm ended.”",
          "Sentence. The storm ended, and the listener can stop.", "Thing, plus a claim that landed.",
          "Fragment, because storms are vague.", "Vague things can still be what a claim is about.",
          "Two sentences.", "One claim.")
      ],
      spiral: [
        q("pier", "“The wooden pier.”",
          "Fragment. A thing, no news.", "You can point. You cannot pass it on as news.",
          "Sentence.", "Nothing was claimed.",
          "A command to build a pier.", "Nobody was told to build.")
      ],
      limit: "Both “The ferry struck the pier” and “The pier struck the ferry” stand. The listener walks away with different news. Completeness cannot tell those receipts apart.",
      next: "places"
    });

    add({
      id: "places",
      title: "The same words can hand over the opposite event.",
      forced: "“The ferry struck the pier” and “The pier struck the ferry” both stand. The last bench cannot tell those receipts apart. Places inside the package can.",
      already: [
        "You can already refuse a pile and accept a claim that has landed. In “The ferry struck the pier,” the ferry is not merely mentioned. It is the one doing the striking. The pier is the one it happens to."
      ],
      toy: "slots",
      rounds: [
        q("who", "“The mailman chased the dog.” Who did the chasing?",
          "The mailman.", "The place before the act is the one the claim is about.",
          "The dog. That is how mail usually goes.", "Habit edited the package.",
          "The letter.", "No letter is in the line."),
        q("draw", "Which drawing is “The ferry struck the pier”?",
          "ferry ——— struck\n              \\ pier", "What the claim is about, the act, and the target hanging off the act. A diagram (图解) is a drawing of places you already filled.",
          "pier ——— struck\n             \\ ferry", "That is the other event.",
          "ferry   struck   pier", "A list still has no places."),
        q("target", "“The crew painted the lock.” What is the target of the painting?",
          "The lock.", "The act was done to the lock.",
          "The crew.", "The crew did the painting. They are not the target.",
          "The paint, which is not in the sentence.", "Do not add a noun the line never handed over."),
        q("swap", "Swap the crew and the lock: “The lock painted the crew.” What arrived?",
          "A strange event that still stands: the lock did the painting.", "Places decide the news. The world does not get a vote.",
          "Nothing. Locks cannot paint, so the sentence fails.", "Standing is not the same as being likely.",
          "The same news as “The crew painted the lock.”", "The receipts are opposites.")
      ],
      test: [
        "In an ordinary statement, the part before the act is what the claim is about. The act is the claim. The part after the act, when the act is done to something, is the target. Build the line, then say the event in other words.",
        "The first word is not magically the doer. This bench uses the ordinary order. A later bench meets lines that move a word forward on purpose. Do not invent that rule yet."
      ],
      names: [
        "Subject (主语): the part the claim is about.",
        "Predicate (谓语): what is claimed about it. In “The ferry struck the pier,” the predicate is “struck the pier.”",
        "Direct object (直接宾语): the target an act is done to.",
        "No comma belongs between the act and that target. “The crew painted the lock” is the package. “The crew painted, the lock” splits a debt that had not been paid in two."
      ],
      transfer: [
        q("whale", "“The whale nudged the boat.” What did the nudging?",
          "The whale.", "It is what the claim is about.",
          "The boat.", "The boat received the nudge.",
          "The water.", "The water is not in the line."),
        q("comma", "“The whale nudged, the boat.” What happened to the handoff?",
          "The comma split the act from its target. The package snags.", "A complement of the verb is not set off with a comma from that verb.",
          "The comma makes it polite.", "Politeness is not the test.",
          "It becomes a question.", "Nothing asked.")
      ],
      spiral: [
        q("oldnews", "“Painted the lock yesterday.” Stand, or not?",
          "Not, in the ordinary case. Who painted?", "This is the previous bench’s test, still in force.",
          "It stands because there is an act.", "An act with nobody attached does not land.",
          "It stands because “yesterday” is a time.", "The time is extra.")
      ],
      limit: "“The soup is” does not stand. “The night became” does not stand. The places for a doer and an act are filled, and the act still owes a payment. Striking a pier did not prepare you for that debt.",
      next: "debt"
    });

    add({
      id: "debt",
      title: "Some acts stay open until a name or a description pays them.",
      forced: "“The soup is” and “The night became” have something they are about, and still do not stand. The act is not done to a target. It owes a payment.",
      already: [
        "You can assign who did what to whom when the act takes a target. “Is” and “became” do not work that way. They open a question: what is it, or what is it like?"
      ],
      rounds: [
        q("hot", "“The soup is ___.” Which word pays the debt?",
          "hot", "The listener can repeat: the soup is hot. “Hot” describes the soup. It is not something the soup did.",
          "loudly", "“Loudly” is built to say how an act was done. “Is” left “what is the soup?” unpaid.",
          "bit", "“Bit” tries to start another act. The debt is still open."),
        q("meal", "“The soup is a meal.” What kind of payment is “a meal”?",
          "It renames the soup.", "A new name for the same thing. Different payment from “hot,” same debt.",
          "It is the target the soup acted on.", "The soup did not act on a meal. The soup is a meal.",
          "It is a fragment.", "The claim landed."),
        q("bothpay", "Which line fails to pay “became”?",
          "The night became loudly.", "The debt wants a name or a description of the night.",
          "The night became cold.", "“Cold” describes. The debt is paid.",
          "The night became a warning.", "“A warning” renames. The debt is paid."),
        q("draw", "Which drawing is “The soup is hot”?",
          "soup ——— is\n           \\ hot", "The payment hangs on the claim. It is not a second thing acted on.",
          "soup ——— is\n           \\ spoon", "“Spoon” was not the payment, and it is not in the sentence.",
          "hot ——— is\n          \\ soup", "That drawing makes “hot” the thing the claim is about.")
      ],
      test: [
        "A linking verb (连系动词) such as is, became, or seems does not act on a target. It connects what the claim is about to a payment. If the payment describes, one label applies. If it renames, another does. The test is the debt, not the label.",
        "Words such as is are still verbs (动词). They are the claim. They are a kind of claim that stays open until it is paid."
      ],
      names: [
        "Complement (补足语), in the narrow sense: the word that pays by renaming or describing, rather than by being a target.",
        "Predicate adjective (表语形容词): the describing payment. “Hot.” “Cold.”",
        "Predicate noun (表语名词): the renaming payment. “A meal.” “A warning.” Books also say predicate nominative for this one.",
        "In a wider school use, “complement” also covers the direct object and the indirect object, because those also finish a verb. Ask which debt is unpaid, and you can translate the label."
      ],
      transfer: [
        q("fog", "“The fog grew thick.” What is “thick”?",
          "A description that pays “grew.” The fog became thick.", "Take “thick” off and “The fog grew” may mean it increased. With “thick,” the debt is what the fog came to be like.",
          "The target of growing.", "Nothing was grown as an object. The fog grew thick.",
          "A fragment.", "The claim landed."),
        q("split", "“The fog grew, thick.”",
          "The comma split the payment from the verb that owed it.", "Same punctuation fact as the object: do not fence the completer off with a comma.",
          "A correct pause.", "The pause breaks the debt.",
          "A question about fog.", "Nothing asked.")
      ],
      spiral: [
        q("again", "“The pier the ferry.”",
          "Fragment. Two things, no claim.", "The first bench is still in force.",
          "A sentence, because both nouns are present.", "Presence is not a claim.",
          "A direct object with no verb, which is fine.", "An object is a target of an act. There is no act.")
      ],
      limit: "“She gave the dog a bone” stands, and “She gave a bone” does not say enough if a receiver is owed. You can name a target and still not know who received it. Description-payments do not explain that split.",
      next: "receiver"
    });

    add({
      id: "receiver",
      title: "Some acts owe a thing and a receiver, and those are different debts.",
      forced: "“She gave a bone” can sound finished until you ask who received it. “She gave the dog a bone” and “She gave the dog to a bone” do not hand over the same event. The describing-payment from the last bench does not sort these.",
      already: [
        "You can tell a target from a description. Giving has two debts that are easy to swap because both are nouns."
      ],
      rounds: [
        q("bone", "“She gave a bone to the dog.” What changed hands?",
          "A bone.", "The dog received it. The place after “to” is the receiver.",
          "The dog.", "That is who received the bone.",
          "She.", "She did the giving."),
        q("order", "“She gave the dog a bone.” Which rewrite keeps the same news?",
          "She gave a bone to the dog.", "The noun before the thing-given, in this pattern, is the receiver. The “to” test shows it.",
          "She gave the dog to a bone.", "That hands the dog over to a bone.",
          "The dog gave her a bone.", "That changes who acted."),
        q("strange", "“She gave the dog to a bone.” What arrived?",
          "The dog was handed to a bone. Strange, and intact.", "Follow the places.",
          "Nothing, because it is nonsense.", "Nonsense can stand.",
          "A bone was handed to the dog.", "That is the other line."),
        q("comma", "“She gave the dog, a bone.”",
          "The comma pretends the bone is a rename of the dog, or a pause the verb did not ask for. The two debts get muddled.", "Do not put a comma between the verb and the completers it still needs, and do not put one between the receiver and the thing given.",
          "A correct list.", "Two nouns here are not a list of the same kind of debt.",
          "A predicate noun.", "“A bone” is what was given, not a new name for the dog.")
      ],
      test: [
        "When an act hands something to someone, ask two questions: what changed hands, and who received it? Rewrite with to or for. The word after to or for is the receiver. Swap those places and you swap the news."
      ],
      names: [
        "Indirect object (间接宾语): the receiver. In “She gave the dog a bone,” the dog is the indirect object and the bone is the direct object (直接宾语).",
        "The four completers you can now tell apart are the direct object, the indirect object, the predicate noun (表语名词), and the predicate adjective (表语形容词). Punctuation they share: the verb is not cut off from them by a comma."
      ],
      transfer: [
        q("map", "“The ranger handed the hikers a map.” What changed hands?",
          "A map.", "The hikers received it.",
          "The hikers.", "They are the receivers.",
          "The ranger.", "The ranger did the handing."),
        q("for", "Which line makes the hikers the receivers, with “for” showing it?",
          "The ranger bought a map for the hikers.", "“For” puts the receiver in the open.",
          "The ranger bought the hikers.", "Then the hikers are what was bought.",
          "The hikers bought a map for the ranger.", "The receivers flipped.")
      ],
      spiral: [
        q("is", "“The map is useful.” What is “useful”?",
          "A describing payment after a linking verb.", "Last bench. Not a target.",
          "The direct object.", "Nothing was acted on. The map is useful.",
          "The receiver.", "Nobody received “useful.”")
      ],
      limit: "“The beautifully ferry quick docks.” You can almost see places. They are filled by pieces that will not sit. Places do not tell you what job a word can do.",
      next: "jobs"
    });

    add({
      id: "jobs",
      title: "Right places still snag when the piece has the wrong job.",
      forced: "“The beautifully ferry quick docks” aims at an event and the pieces will not sit. A place is a demand for a kind of work.",
      already: [
        "You can fill who, the act, the target, the receiver, and the payment. You still need a way to test a word that is not “it sounds wrong.”"
      ],
      rounds: [
        q("act", "The ferry ___ across the lock.",
          "moved", "The slot is the claim itself. Another act-word would sit here too.",
          "blue", "“Blue” answers which kind of ferry. It can sit against the noun: a blue ferry.",
          "slowly", "“Slowly” answers how, and it needs an act to lean on."),
        q("kind", "A ___ ferry waited.",
          "blue", "It answers “which kind?” Take it out and “A ferry waited” still stands.",
          "waited", "The act slot is already filled.",
          "slowly", "“Slowly” does not tell which kind of ferry."),
        q("how", "The ferry waited ___.",
          "quietly", "It answers how. Swap in “patiently” and the slot still works.",
          "blue", "“Blue” describes the ferry, not the waiting.",
          "pier", "“Pier” names a thing. The claim already has its thing."),
        q("jobchange", "In “a long run,” what job is “run” doing?",
          "It names a thing. The slot is a naming slot.", "The same spelling is an act in “they run.” The slot decides, not the dictionary entry you remember first.",
          "It is an act, because “run” is always an act.", "Not in this line.",
          "It answers how.", "“Long” is doing that kind of work here, not “run.”"),
        q("match", "“The ferries runs at dawn.” What snagged?",
          "The act-word is the right job and the wrong number.", "The -s on a present-tense act marks one doer. “Ferries” is more than one. Meaning may leak. The fit still snags. That match is agreement (一致).",
          "Nothing. We know what you mean.", "Leakage is not a clean fit.",
          "It is a fragment, because dawn is a time.", "Dawn is extra. The snag is the match."),
        q("the", "In “the ferry,” what is “the” doing?",
          "It points at which ferry. It is not the act, and it is not how.", "Some books file it as an adjective. Some call it a determiner (限定词). The test you need is the smaller one.",
          "It is the subject.", "“Ferry” is the naming word. “The” only points.",
          "It is a verb.", "Nothing was claimed by “the.”")
      ],
      test: [
        "Substitution: if “quickly” and “quietly” both sit in the slot, the slot was asking how. If “ferry” and “Sam” both sit there, it was asking for a name. A word’s job is the work it does in this sentence.",
        "Match: the doer and the act must agree in number. The -s on a present-tense act marks one doer."
      ],
      names: [
        "These jobs are parts of speech (词类). The phrase means “which job.”",
        "Noun (名词): fills a naming place.",
        "Verb (动词): the act, or the linking verb that opens a debt.",
        "Adjective (形容词): answers “which kind?” about a noun.",
        "Adverb (副词): answers “how,” “when,” or “where” about the act.",
        "Two jobs are still missing. You have not met the problem that forces a pointer-word’s special cases, or a welder. Naming them here would be a souvenir."
      ],
      transfer: [
        q("solid", "“The river froze solid.” What job is “solid” doing?",
          "It says what the river became. Swap it for “hard.” You cannot swap it for “dog.”", "An adjective completing the act.",
          "It is a second event.", "There is one claim: the freezing, completed.",
          "It is a noun, because it comes last.", "Position is not the job test. Substitution is."),
        q("were", "“The rivers was high.”",
          "Right kind of word, wrong number. “Rivers” is more than one, so the act is “were.”", "Agreement again.",
          "Clean, because we understand it.", "Understanding is not the fit.",
          "A fragment.", "The claim is there. The form snags.")
      ],
      spiral: [
        q("gave", "“The ranger gave the hikers a map.” What changed hands?",
          "A map.", "Receiver bench, still true.",
          "The hikers.", "They received the map.",
          "A hike.", "Not in the line.")
      ],
      limit: "“The ferries waited. They left.” “They” only works if the listener can tell who it points at, and it has to match. And “in the lock” sometimes comes off without killing the claim, and sometimes is the payment itself. The job list does not yet say which.",
      next: "weld"
    });

    add({
      id: "weld",
      title: "A pointer has to match, and a welded phrase is either spare or the payment.",
      forced: "“They” fails when it points at the wrong number, and “under the mat” cannot come off “The key is under the mat,” while “in the park” can come off a bite that already stands. Jobs alone did not sort those.",
      already: [
        "You can test a slot by substitution and a form by number. A small word can tie a naming word onto a package. Removal tells you whether that tie was spare or essential."
      ],
      rounds: [
        q("their", "The ferries sounded ___ horns.",
          "their", "“Their” points back at the ferries, more than one.",
          "its", "“Its” points at one thing.",
          "his", "“His” points at one. Nothing here is one person."),
        q("park", "Take “in the park” off “The dog bit the man in the park.”",
          "The bite still stands. The phrase was extra: where.", "It was welded on, and it was spare.",
          "The claim falls.", "Try the removal. The bite remains.",
          "It becomes a question.", "Nothing asked."),
        q("mat", "Take “under the mat” off “The key is under the mat.”",
          "The claim falls. “The key is” does not stand.", "That phrase was the payment, not decoration.",
          "The keys’ existence remains as news.", "You added existence. The package only said where.",
          "It was an adjective.", "“Under” welds “the mat” on. It does not by itself answer “which kind of key?”"),
        q("cling", "In “the lamp on the pier,” what does “on the pier” make more specific?",
          "The lamp. Which lamp.", "The phrase hangs on the noun. A diagram hangs it under “lamp.”",
          "An act. There is no act in the line.", "There is nothing verbal for it to modify.",
          "The whole paragraph.", "There is no paragraph yet."),
        q("clingv", "In “The lamp fell on the pier,” what does “on the pier” make more specific?",
          "Where it fell. The act.", "Take the phrase off and “The lamp fell” still stands. The phrase was extra, and it hangs on the verb.",
          "Which lamp, the way “on the pier” did in “the lamp on the pier.”", "Here the lamp is already identified. The phrase locates the fall.",
          "It is the direct object.", "“Fell” did not take the pier as a target. The pier is inside the welded phrase.")
      ],
      test: [
        "A pronoun (代词) points at a name already in play, and it has to match that name in number. That is agreement again, on a pointer.",
        "A preposition (介词) welds a noun into the package. The whole tie is a prepositional phrase (介词短语). Ask what the phrase makes more specific, the thing or the act. Removal asks a second question: was it spare, or was it the payment the verb still owed?"
      ],
      names: [
        "Diagram the spare phrase under the word it modifies. Under the noun if it says which one. Under the verb if it says where, when, or how the act happened.",
        "If removal kills the claim, the phrase is not spare. It is the complement the linking verb owed, even though it is shaped like a prepositional phrase. “The key is under the mat.”"
      ],
      transfer: [
        q("trail", "“The ranger on the trail waved.” What does “on the trail” modify?",
          "Ranger. Which ranger.", "Hang it under the noun.",
          "Waved. Where the waving happened.", "The waving is not what it identifies. It identifies the ranger. She could have waved from a boat. The line says the ranger who was on the trail.",
          "It is the direct object of waved.", "“Waved” has no object here."),
        q("point", "“The sisters lost her tickets.”",
          "“Her” points at one. “Sisters” is more than one. The match fails.", "Use “their.”",
          "Clean.", "The pointer does not match.",
          "A fragment.", "The claim is there. The pointer snags.")
      ],
      spiral: [
        q("blue", "A ___ lock opened. Which word fits the blank?",
          "rusty", "The blank asks which kind of lock.",
          "opened", "The act is already at the end of the line. The blank is not a second act.",
          "slowly", "“Slowly” does not say which kind of lock.")
      ],
      limit: "Say “The lamp fell on the pier” aloud and the listener hears where you started, where you stopped, and that you were telling them. On paper the same words can be a question, a command, or a shout, and the reader has no voice to settle which.",
      next: "uses"
    });

    add({
      id: "uses",
      title: "On paper, the end mark has to do the work your voice did.",
      forced: "A spoken line carries its own tune: news, a question, a command, a shout. Writing has no tune. The same words with a different end mark hand over a different move.",
      already: [
        "You can build a package that stands and whose pieces fit. The reader still needs to see the start, the stop, and what they are supposed to do with it."
      ],
      rounds: [
        q("cookie", "You want an answer, not a nod at settled news. Which package?",
          "You ate the last ration?", "They answer, or they confess. A question (疑问句) asks for something back.",
          "You ate the last ration.", "You told them. A statement (陈述句) stops.",
          "You ate the last ration!", "Force arrived. The question did not."),
        q("door", "Tell them to do it. The listener is the one who should act, even though the line may not name them.",
          "Leave the hatch open.", "A command (祈使句). The listener is the unnamed subject.",
          "Leave the hatch open?", "You asked instead of telling.",
          "The hatch open leave.", "The places never formed the command."),
        q("hot", "“The soup is hot!” What arrived?",
          "A claim that already stood, delivered with force. An exclamation (感叹句).", "Force does not replace the claim. The soup is hot, and the mark turns the volume up.",
          "A burst with no news.", "There is news. Compare the next round.",
          "A command to heat the soup.", "Nobody was told to heat it."),
        q("wow", "“Wow!” What arrived?",
          "A burst. Attention, and no news to repeat.", "An interjection (感叹词) can wear an exclamation mark and still fail the first bench’s test. It is not an exclamatory sentence.",
          "News that something is wow.", "There is no something.",
          "A command to be impressed.", "There is no act."),
        q("draw", "Which drawing treats “Wow!” as a burst beside a real claim, not as the claim?",
          "Wow!\n      ferry ——— left", "The burst sits off the frame. The frame is still “the ferry left.”",
          "Wow ——— left\n         \\ ferry", "That makes “Wow” the thing the claim is about.",
          "ferry ——— left ——— wow", "That glues the burst on as if it were a target.")
      ],
      test: [
        "The end mark tells the reader what to do with a package that already stands. A period hands over news. A question mark asks for something back. An exclamation mark adds force to a claim that can stand. A command aims the act at the listener and often leaves their name out.",
        "Capitalization (大写) of the first word shows where the package starts, once packages sit in a row. Particular names get capitals too. That problem is not this bench’s yet."
      ],
      names: [
        "Statement (陈述句), also called declarative: news, then a period.",
        "Question (疑问句), interrogative: the writer wants something back.",
        "Command (祈使句), imperative: the act is aimed at the listener.",
        "Exclamation (感叹句), exclamatory: a standing claim with force.",
        "Interjection (感叹词): the burst. Diagram it off the baseline. It does not take a subject or an object."
      ],
      transfer: [
        q("hatch", "The line is “The hatch is stuck.” The reader should:",
          "Take it as news and stop.", "Period. Statement.",
          "Answer it.", "That would be the question mark.",
          "Open it, because hatches are doors.", "The line did not command anyone."),
        q("hey", "“Hey.” with a period, still only “Hey.”",
          "Still a burst, or a greeting, and still no news.", "The period did not invent a claim.",
          "Now it is a statement that someone is hay.", "Nothing was claimed.",
          "A command to look.", "There is no act.")
      ],
      spiral: [
        q("under", "“The key is under the mat.” Remove the phrase.",
          "The claim falls.", "Weld bench.",
          "The key’s existence remains.", "You added that.",
          "It becomes a command.", "No.")
      ],
      limit: "“The gate was open the dog left.” Each half can stand, and the reader cannot see the joint. End marks on a single claim do not settle two claims smashed together.",
      next: "joints"
    });

    add({
      id: "joints",
      title: "Two claims need an edge or an equal joiner, or the reader invents one.",
      forced: "“The gate was open the dog left.” Each half can stand alone. Together, with no edge, the reader has to guess where one claim stopped.",
      already: [
        "You can mark one package’s start, stop, and move. Two packages sitting in one breath are a new problem."
      ],
      rounds: [
        q("two", "How can both events arrive as two packages?",
          "The gate was open. The dog left.", "Each stands. The reader can see both edges.",
          "The gate was open the dog left.", "The edge is missing. That blur is a run-on (黏连句).",
          "Because the gate was open.", "The dog’s leaving disappeared, and the half that remains leans. You have not been given that tool as a fix yet. It does not stand alone."),
        q("and", "Which one package keeps the two claims equal?",
          "The gate was open, and the dog left.", "Take “and” off and each half still stands. The comma-and is the joint.",
          "The gate was open and.", "The joiner has nothing after it.",
          "The gate, was open, and the dog, left.", "Those commas cut debts that were not asking to be cut."),
        q("fixrun", "Repair “The lock jammed the ferry waited.”",
          "The lock jammed. The ferry waited.", "Give each claim its edge.",
          "The lock jammed the ferry waited.", "That is the broken package again.",
          "Jammed waited.", "Both claims were thrown away."),
        q("draw", "Which drawing is a compound sentence, two claims joined as equals?",
          "lock ——— jammed   and   ferry ——— waited", "Two frames. The joiner sits between them. That is how you diagram a compound sentence (并列句).",
          "lock ——— jammed\n              \\ ferry", "That makes the ferry a target of jammed.",
          "because ——— jammed", "One word is not two claims."),
        q("fragfix", "“After the lock.” The writer adds a period. What is still true?",
          "It is dressed as a sentence and still does not stand.", "Fix a fragment (碎句) by supplying the missing claim, not by a costume period.",
          "The period repairs it.", "The period shows a stop. It does not invent news.",
          "It is a run-on.", "A run-on has two claims. This has none.")
      ],
      test: [
        "Remove the joiner. If both halves stand, they are equals, and the word that joined them is a coordinating conjunction: and, but, or. A comma before that joiner is the usual written joint when each half could be its own sentence.",
        "A run-on is two claims with the edge missing. A fragment is a package that never stood. They are opposite failures. Do not fix one with the costume of the other."
      ],
      names: [
        "Compound sentence (并列句): one package, two claims that can each stand, joined as equals.",
        "Conjunction (连词), the equal kind: and, but, or. The leaning kind has not been forced yet.",
        "Run-on (黏连句): two claims, no edge.",
        "Diagram compound sentences as two baselines with the conjunction between them."
      ],
      transfer: [
        q("but", "“The trail was open, but the bridge was not.” Take “but” off.",
          "Each half still stands. They are equals.", "“But” marks the contrast. It does not make either half lean.",
          "Only the second half stands.", "Test it. “The trail was open.” stands. “The bridge was not.” stands.",
          "Neither stands.", "Both are claims."),
        q("jam2", "“The ranger waved the hikers stopped.”",
          "Run-on. Give them a period or a comma-and.", "Two claims, no joint.",
          "A correct command.", "Two events are fused.",
          "A fragment.", "There are two claims, not zero.")
      ],
      spiral: [
        q("qmark", "“The bridge was out?” The listener should:",
          "Answer, or go look.", "Question mark. Uses bench.",
          "Treat it as settled and stay quiet.", "That is the period.",
          "Salute.", "No.")
      ],
      limit: "“Because the gate was open” still leans after you add a capital and a period. The equal joiner does not explain a half that cannot stand alone. Something about “because” makes the half borrow its stand from a claim that is not there.",
      next: "lean"
    });

    add({
      id: "lean",
      title: "A half that begins by leaning cannot be repaired with a costume period.",
      forced: "“Because the gate was open.” Capital, period, and the listener still asks: and therefore what? The equal joiners did not make this half able to stand.",
      already: [
        "You can join two claims that each stand. Take “because” off “Because the gate was open” and the remainder stands. The word “because” is what made it lean."
      ],
      rounds: [
        q("costume", "What makes “Because the gate was open” stand?",
          "Give it a claim that can stand alone: “Because the gate was open, the dog left.”", "The leaning half borrows a stand.",
          "Add only a capital and a period.", "The costume does not supply the missing claim.",
          "Add a comma after because.", "A comma is not a claim."),
        q("remove", "Take the joiner off “When the lock opened, the ferry left.” Which half leans?",
          "“When the lock opened” leans. “The ferry left” stands alone.", "“When” is the lean-maker. Without it, “The lock opened” would stand too.",
          "Both lean.", "“The ferry left” can stand alone.",
          "Neither leans. “When” is just an extra adverb.", "Remove “when” and look again. With “when,” that half cannot be the whole package."),
        q("although", "“Although the trail was steep.”",
          "It leans. Steep trails are not yet news about what someone did.", "The listener waits for the claim that can stand.",
          "It stands, because it has a subject and a linking verb.", "The leaning word cancels that independence. That is the new fact.",
          "It is a run-on.", "There is only one half."),
        q("choose", "Which package is one standing claim with a leaning half attached?",
          "Although the trail was steep, the ranger kept on.", "Leaning half plus a claim that stands.",
          "Although the trail was steep.", "Only the lean.",
          "The trail was steep, but the ranger kept on.", "Both halves stand. That is the compound pattern, not this one.")
      ],
      test: [
        "Remove the joiner. If one half falls, that half was leaning, and the joiner is the subordinating kind: because, when, although, if, after. You do not need the full list. You need the removal test.",
        "The half that can stand alone is the independent one. The half that leans is the subordinate one. A package with both is not two equal claims."
      ],
      names: [
        "Independent clause (独立子句): a half that can stand alone.",
        "Subordinate clause (从属子句): a half that leans.",
        "Complex sentence (复合句): a leaning half plus a standing half.",
        "The joiner that makes a half lean is a subordinating conjunction (连词). The equal kind from the last bench does not do this. A correlative pair, two joiners that work as a team, has not been forced yet."
      ],
      transfer: [
        q("if", "“If the fog thickened, the ferry stayed.” Remove “if.”",
          "“The fog thickened” stands. “The ferry stayed” stands. With “if,” the first half leans.", "The word is the lean-maker, not the meaning of fog.",
          "Both halves lean even after you remove “if.”", "Test the halves bare.",
          "The sentence is a fragment either way.", "“The ferry stayed” stands."),
        q("badfix", "A friend writes only “After the pipes froze.”",
          "It leans. Add a standing claim, or drop “after” if the freezing itself is the news.", "“The pipes froze” would stand. “After the pipes froze” does not.",
          "Add a question mark.", "The mark does not supply the claim.",
          "Call it a compound sentence.", "There is only one half.")
      ],
      spiral: [
        q("runon", "“The fog thickened the ferry stayed.”",
          "Run-on. Two claims, no edge.", "Joints bench.",
          "A complex sentence, because it is long.", "Length is not a lean.",
          "A fragment.", "Two claims are present. The joint is missing.")
      ],
      limit: "“Back came the lights.” “There is a ferry in the lock.” The first-word shortcut you have been using says “back” and “there” are what the claims are about. They are not. Ordinary order was a convenience, and these lines break it.",
      next: "fronted"
    });
  }
  return { install: install };
});
