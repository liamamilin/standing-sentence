export const diagnostic = {
  title: "Sentence Checkup",
  subtitle: "8 boundary traps. Zero trick definitions. Earn your shareable Sentence License.",
  questions: [
    {
      id: "d1",
      prompt: "“Because the raccoon figured out the cooler latch.” — Can this stand alone?",
      options: [
        { text: "Yes, it has 8 words and a period.", ok: false, why: "Length and a period never rescue a dangling 'Because' clause." },
        { text: "No — it's a fragment waiting for what happened next.", ok: true, why: "The listener is still asking: 'Because it opened the latch... THEN what?'" }
      ]
    },
    {
      id: "d2",
      prompt: "“Drop the marshmallow!” — Is this missing a subject?",
      options: [
        { text: "Yes, it's a fragment.", ok: false, why: "Commands are complete sentences!" },
        { text: "No — the subject is the invisible 'you'.", ok: true, why: "Imperative sentences aim straight at the listener: (You) drop the marshmallow!" }
      ]
    },
    {
      id: "d3",
      prompt: "“The kettle whistled, the cat vanished.” — What's the diagnosis?",
      options: [
        { text: "Comma splice — a comma can't hold two full sentences.", ok: true, why: "Upgrade it to ', and', a semicolon (;), or a period (.)." },
        { text: "Clean compound sentence.", ok: false, why: "A bare comma between two independent clauses is a crash." }
      ]
    },
    {
      id: "d4",
      prompt: "“The soup smelled suspicious.” — What job is 'smelled' doing?",
      options: [
        { text: "Action verb (the soup has a tiny nose).", ok: false, why: "Unless your soup is sniffing the table, it isn't doing an action!" },
        { text: "Linking verb (soup = suspicious).", ok: true, why: "Swap for '=': 'The soup was suspicious.' Linking verb + predicate adjective." }
      ]
    },
    {
      id: "d5",
      prompt: "“The captain handed Leo and (I / me) the binoculars.”",
      options: [
        { text: "I — sounds fancier.", ok: false, why: "Drop Leo: 'handed I the binoculars'? Ouch." },
        { text: "me — indirect object takes objective case.", ok: true, why: "Drop Leo → 'handed me'. Trust the Drop-the-Friend test." }
      ]
    },
    {
      id: "d6",
      prompt: "“She tossed the map to Mateo.” — What is 'Mateo'?",
      options: [
        { text: "Indirect object.", ok: false, why: "The word 'to' stole the indirect object job!" },
        { text: "Object of the preposition 'to'.", ok: true, why: "An indirect object never wears a preposition ('tossed Mateo the map')." }
      ]
    },
    {
      id: "d7",
      prompt: "Which sentence has ZERO capitalization or usage errors?",
      options: [
        { text: "Last Summer, fewer birds visited my Aunt.", ok: false, why: "'summer' and 'my aunt' should both stay lowercase." },
        { text: "Last summer, fewer birds visited Aunt Mei.", ok: true, why: "Lowercase season, countable 'fewer birds', capitalized title + name." }
      ]
    },
    {
      id: "d8",
      prompt: "A formal business letter greeting to Dr. Patel should end with:",
      options: [
        { text: "Dear Dr. Patel: (colon)", ok: true, why: "Friendly letters take a comma; business letters announce with a colon." },
        { text: "Dear Dr. Patel, (comma)", ok: false, why: "Save the comma for friendly letters and thank-you notes." }
      ]
    }
  ],
  rank(score, total) {
    if (score === total) {
      return {
        title: "CERTIFIED SENTENCE ARCHITECT",
        tagline: "Zero comma splices escaped your radar. Even the raccoon's fragment couldn't fool you."
      };
    }
    if (score >= 6) {
      return {
        title: "JUNIOR GRAMMAR SURGEON",
        tagline: "Sharp eye for sentence skeletons — just 1 or 2 sneaky traps left to patch."
      };
    }
    if (score >= 4) {
      return {
        title: "APPRENTICE CLAUSE WRANGLER",
        tagline: "Good instincts! A quick spin through the Balance Lab and Diagrammer will lock it in."
      };
    }
    return {
      title: "BRAVE EXPLORER OF WILD FRAGMENTS",
      tagline: "Great starting point — Stage 1 takes 5 minutes and flips the whole picture into focus."
    };
  }
};
