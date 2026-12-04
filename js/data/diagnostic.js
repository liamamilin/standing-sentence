(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else {
    root.SS = root.SS || {};
    root.SS.diagnostic = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function opt(id, text, ok, why) { return { id: id, text: text, ok: ok, why: why }; }

  return {
    title: "Did the other person get the message?",
    intro: "Ten short problems. The other person is waiting at the end of each one. Your first response is the one that counts; you can still read why and try a different line before Next. Nothing here is stored on a server. When you finish, you can copy a result card.",
    reviewsLessons: ["capstone"],
    items: [
      {
        id: "d-sentence",
        question: "Which line has finished a thought?",
        objectives: ["sent.definition"],
        play: {
          id: "d-sentence",
          type: "choose",
          prompt: "A kitchen timer. Which line can the listener hold?",
          options: [
            opt("a", "After the timer rang.", false, "After leans. The listener is still asking what happened."),
            opt("b", "The timer rang.", true, "Focus and news. The thought is finished."),
            opt("c", "Ringing on the counter.", false, "A piece of news with no focus.")
          ]
        }
      },
      {
        id: "d-you",
        question: "Who is the subject of a command?",
        objectives: ["sent.imperative-you"],
        play: {
          id: "d-you",
          type: "choose",
          prompt: "What is the subject of “Pass the beaker”?",
          options: [
            opt("a", "The beaker", false, "The beaker is what gets passed."),
            opt("b", "You, usually unwritten", true, "A command is aimed at the listener. The sentence is complete."),
            opt("c", "Nobody. It is a fragment.", false, "An omitted you is still a subject.")
          ]
        }
      },
      {
        id: "d-invert",
        question: "Where is the subject when the verb comes first?",
        objectives: ["sent.inverted"],
        play: {
          id: "d-invert",
          type: "mark",
          prompt: "Mark the simple subject.",
          tokens: ["Did", "the", "bus", "wait?"],
          tasks: [
            { prompt: "Who or what might have waited?", indexes: [2], okWhy: "bus is the subject. Did and wait are the verb, split around it.", missWhy: "The bus is the one that might have waited.", extraWhy: "Did and wait are verbs." }
          ]
        }
      },
      {
        id: "d-there",
        question: "What is the subject after there?",
        objectives: ["sent.there"],
        play: {
          id: "d-there",
          type: "choose",
          prompt: "What is the subject of “There were two cracks in the jar”?",
          options: [
            opt("a", "There", false, "There holds the opening. It is not what the sentence is about."),
            opt("b", "cracks", true, "The cracks were in the jar. The verb were matches that plural subject."),
            opt("c", "jar", false, "jar is the object of in.")
          ]
        }
      },
      {
        id: "d-runon",
        question: "Which repair separates two thoughts?",
        objectives: ["sent.fragment-runon"],
        play: {
          id: "d-runon",
          type: "choose",
          prompt: "Repair “The lid stuck the jam stayed in.”",
          options: [
            opt("a", "The lid stuck the jam stayed in.", false, "Still no boundary."),
            opt("b", "The lid stuck, the jam stayed in.", false, "A comma alone is a comma splice."),
            opt("c", "The lid stuck, but the jam stayed in.", true, "A comma plus but joins two independent clauses.")
          ]
        }
      },
      {
        id: "d-object",
        question: "Does the noun receive the verb or the preposition?",
        objectives: ["comp.do", "comp.op"],
        play: {
          id: "d-object",
          type: "choose",
          prompt: "In “The fox slept under the porch,” what is porch?",
          options: [
            opt("a", "A direct object", false, "slept does not land on the porch."),
            opt("b", "The object of the preposition under", true, "under needs porch. The phrase tells where."),
            opt("c", "The subject", false, "The fox slept. The fox is the subject.")
          ]
        }
      },
      {
        id: "d-well",
        question: "Good or well?",
        objectives: ["adv.good-well"],
        play: {
          id: "d-well",
          type: "choose",
          prompt: "The speaker is describing health. Which fits formal writing?",
          options: [
            opt("a", "I do not feel good.", false, "Common in speech for a mood. For health, formal writing uses well."),
            opt("b", "I do not feel well.", true, "well is the adjective meaning healthy here. It describes I."),
            opt("c", "I do not feel goodly.", false, "Not a form this sentence wants.")
          ]
        }
      },
      {
        id: "d-comma",
        question: "Where does the compound-sentence comma go?",
        objectives: ["punct.comma-compound"],
        play: {
          id: "d-comma",
          type: "edit",
          prompt: "Add the comma this compound sentence needs.",
          start: "The frost came and the basil blackened.",
          answer: "The frost came, and the basil blackened.",
          why: "Two independent clauses. The comma sits before and.",
          miss: "Comma before and. Do not split came from the frost."
        }
      },
      {
        id: "d-unity",
        question: "Which sentence breaks the paragraph?",
        objectives: ["write.unity"],
        play: {
          id: "d-unity",
          type: "choose",
          prompt: "The paragraph is about a cracked jar. Which sentence walks away?",
          options: [
            opt("a", "The crack started at the rim.", false, "That develops the jar."),
            opt("b", "Our bus route changed in March.", true, "A different topic. Unity does not care that the sentence may be true."),
            opt("c", "Jam dried along the crack.", false, "Still the jar.")
          ]
        }
      },
      {
        id: "d-infer",
        question: "What was stated, and what was added?",
        objectives: ["word.inference"],
        play: {
          id: "d-infer",
          type: "choose",
          prompt: "The only stated fact: the classroom lights are off. Which claim is a fair inference, not a fact and not a leap?",
          options: [
            opt("a", "The lights are off.", false, "That is the stated fact itself."),
            opt("b", "Class may be over.", true, "Possible, and not proven."),
            opt("c", "The teacher is angry.", false, "The lights do not carry a feeling.")
          ]
        }
      }
    ]
  };
});
