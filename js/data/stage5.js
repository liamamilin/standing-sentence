export const stage5 = {
  id: 5,
  title: "Building Real Writing",
  zh: "从句子到篇章",
  summary: "Put standing sentences to work: build unified paragraphs, format real correspondence, and organize outlines and research.",
  lessons: [
    {
      id: "paragraph-architecture",
      num: 16,
      title: "Paragraph Unity, Transitions, Persuasion & Alliteration",
      question: "How does one off-topic sentence break an entire paragraph — and how do transitions glue ideas together?",
      probe: {
        prompt: "Say “cat, city, cake” out loud. Do all three words share the same beginning SOUND?",
        options: [
          { text: "Yes — they all start with the letter 'c'.", ok: false, why: "Listen closely! 'cat' and 'cake' start with /k/, while 'city' starts with /s/. Alliteration is about SOUND, not spelling." },
          { text: "No — 'city' starts with /s/, not /k/.", ok: true, why: "Sharp ear! Just like paragraph unity checks real meaning rather than surface keywords, alliteration checks real sound rather than surface letters." }
        ]
      },
      tension: {
        already: "You can craft sharp, error-free sentences.",
        stuck: "Stringing five good sentences together still collapses if one wanders off-topic, if transitions are missing, or if an opinion pretends to be a checkable fact.",
        growth: "Anchor every paragraph to ONE topic sentence, eject intruders for unity, connect details with transitions, and back persuasive opinions with facts."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Fact (Checkable) vs. Opinion (Judgment)",
          sentence: "Fact: “The library opens at 9:00 a.m.”  |  Opinion: “Morning is the best time to read.”",
          note: "Strong persuasive paragraphs state a clear opinion AND back it up with checkable facts."
        },
        {
          kind: "warn",
          tag: "Alliteration = Repeated Beginning SOUND",
          sentence: "“Phone, photo, and fun” (/f/) ✓   vs.   “Cat and city” (/k/ vs /s/) ✗",
          note: "Alliteration is about what your EAR hears at the start of words, not just matching letters."
        }
      ],
      toy: {
        type: "builder",
        mode: "intruder",
        title: "Eject the Off-Topic Intruder",
        prompt: "Read the topic sentence first, then eject the ONE sentence that breaks paragraph unity.",
        sentences: [
          {
            text: "Topic: Sea otters use clever tools to open tough shells in cold coastal waters.",
            intruder: false,
            why: "Keep this! It is the topic sentence that sets the paragraph's single focus."
          },
          {
            text: "First, an otter dives to the seabed to gather both a clam and a flat stone.",
            intruder: false,
            why: "Keep this! It gives a concrete detail using the transition 'First'."
          },
          {
            text: "Next, floating on its back, it balances the stone on its chest like a tiny anvil and cracks the shell.",
            intruder: false,
            why: "Keep this! Directly develops how the otter uses tools, bridged by 'Next'."
          },
          {
            text: "Last summer my cousin bought a bright yellow kayak at a harbor shop.",
            intruder: true,
            why: "Ejected! Even though it mentions a harbor, it hijacks the focus away from sea otter tool use."
          },
          {
            text: "Thanks to this simple stone-and-chest trick, sea otters reach meals few other swimmers can open.",
            intruder: false,
            why: "Keep this! A strong concluding sentence that wraps up the main point."
          }
        ]
      },
      rule: "A unified paragraph centers on one topic sentence, develops it with specific supporting details linked by transitional words (first, next, however, therefore, finally), and closes with a concluding sentence. Persuasive paragraphs back an opinion with checkable facts. Alliteration repeats the same beginning SOUND across nearby words.",
      anchor: "Paragraph Formula: 1 Promise (Topic Sentence) + Proof with Bridges (Details + Transitions) + 1 Landing (Concluding Sentence). Zero intruders.",
      terms: [
        { en: "topic sentence / unity", zh: "主题句 / 段落统一性", def: "The main-idea sentence and the rule that every detail must serve it." },
        { en: "transitional words", zh: "过渡词", def: "Bridges showing order, contrast, or cause (first, meanwhile, however, therefore)." },
        { en: "alliteration", zh: "头韵（按读音）", def: "Repeating the same starting consonant sound in nearby words." }
      ],
      transfer: {
        prompt: "Which phrase is true alliteration by SOUND?",
        options: [
          { text: "cool city cellar", ok: false, why: "'cool' starts with /k/, while 'city' and 'cellar' start with /s/." },
          { text: "fresh photos flicker", ok: true, why: "All three start with the /f/ sound even though 'photos' uses 'ph'." },
          { text: "giant green goat", ok: false, why: "'giant' starts with /j/, while 'green' and 'goat' start with /g/." }
        ],
        repair: "Say each option aloud and ignore the letters: listen ONLY to the first consonant sound of all three words."
      },
      recall: [
        {
          id: "rec-allit-sound",
          front: "Does “cat, city, cake” have alliteration on all three words?",
          q: "Yes or No?",
          back: "No. Alliteration (头韵) follows SOUND, not letter: cat (/k/) and cake (/k/) match, but city starts with /s/."
        }
      ]
    },
    {
      id: "correspondence-formats",
      num: 17,
      title: "Friendly Letters, Business Letters, Notes & Emails",
      question: "What single punctuation mark instantly tells a reader 'this is a business letter, not a note to a friend'?",
      probe: {
        prompt: "You are writing to a museum director you have never met. Why does a business letter add an 'Inside Address' (the museum's address) on the letter itself, not just on the envelope?",
        options: [
          { text: "So once the envelope is thrown away, the filed letter still shows exactly who it was sent to.", ok: true, why: "Spot on! That practical filing constraint is why business letters have 6 parts instead of 5." },
          { text: "Just to make the letter look longer.", ok: false, why: "Business format solves a real record-keeping problem: envelopes get discarded, so the letter itself must record both sender and recipient." }
        ]
      },
      tension: {
        already: "You can build clear, unified paragraphs.",
        stuck: "Real-world correspondence fails when essential header/contact parts go missing or when informal and formal formats get mixed.",
        growth: "Lock in the structural blueprint of friendly letters (5 parts), business letters (6 parts), emails, postcards, and thank-you notes."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Friendly Letter (5 Parts · Comma)",
          sentence: "Heading → Greeting (Dear Aunt Mei,) → Body → Closing (Your nephew,) → Signature",
          note: "A friendly greeting ends with a COMMA. Thank-you notes follow the same warm shape; postcards drop the heading/closing to fit a short card."
        },
        {
          kind: "warn",
          tag: "Business Letter (6 Parts · Colon)",
          sentence: "Heading → Inside Address → Greeting (Dear Park Director:) → Body → Closing (Sincerely,) → Signature",
          note: "Adds the recipient's Inside Address before the greeting, and uses a COLON (:) after the greeting!"
        }
      ],
      toy: {
        type: "builder",
        mode: "sequence",
        badge: "Letter Blueprint Assembler",
        title: "Assemble a Business Letter in Exact Order",
        prompt: "Use the ↑ and ↓ buttons to stack the 6 parts of a formal business letter from top to bottom.",
        items: [
          { id: "greeting", label: "Greeting (with colon)", sample: "Dear Museum Curator:" },
          { id: "heading", label: "Heading (your address & date)", sample: "412 Cedar St., Boise, ID 83702 · May 6, 2026" },
          { id: "body", label: "Body (clear, polite purpose)", sample: "Our fifth-grade class would like to book a guided fossil tour..." },
          { id: "inside", label: "Inside Address (recipient's address)", sample: "Idaho Discovery Museum, 800 River Ave., Boise, ID 83702" },
          { id: "sig", label: "Signature", sample: "Maya Chen" },
          { id: "closing", label: "Closing (only 1st word capitalized, comma)", sample: "Sincerely yours," }
        ],
        correctOrder: ["heading", "inside", "greeting", "body", "closing", "sig"],
        okWhy: "Perfect 6-part business letter! Heading → Inside Address → Greeting (:) → Body → Closing (,) → Signature.",
        missWhy: "Not quite in order. Remember: your Heading goes at the very top, followed by the recipient's Inside Address, then Greeting (:), Body, Closing (,), and Signature."
      },
      rule: "Friendly letters have 5 parts (heading, greeting, body, closing, signature). Business letters add the recipient's inside address (6 parts) so the filed letter preserves who received it. Emails replace postal addresses with To, Subject line, Greeting, Body, Closing, and Name.",
      convention: "Punctuation & capitalization conventions (memorize directly): friendly greeting uses a comma (Dear Sam,), business greeting uses a colon (Dear Ms. Park:), and closings capitalize ONLY the first word followed by a comma ('Sincerely yours,').",
      anchor: "Friendly = 5 parts + comma (Dear Sam,). Business = 6 parts (+ Inside Address) + colon (Dear Ms. Park:).",
      terms: [
        { en: "inside address", zh: "收信人地址（商务信函）", def: "The recipient's name and address placed right above a business letter's greeting." },
        { en: "closing / salutation", zh: "结尾敬语 / 称呼语", def: "Capitalize only the first word of the closing ('Your friend,') and end with a comma." }
      ],
      transfer: {
        prompt: "Which closing is capitalized and punctuated correctly?",
        options: [
          { text: "Your Good Friend,", ok: false, why: "Capitalize ONLY the first word of a closing: 'Your good friend,'." },
          { text: "Sincerely yours,", ok: true, why: "First word capitalized, remaining words lowercase, comma at the end." },
          { text: "Sincerely yours:", ok: false, why: "A colon goes after a business GREETING, never after a closing." }
        ],
        repair: "Separate the two conventions: (1) Colon belongs ONLY on a business GREETING; (2) Closings always take a comma and capitalize ONLY the very first word."
      },
      recall: [
        {
          id: "rec-biz-letter",
          front: "What TWO things does a business letter have that a friendly letter does not?",
          q: "Name both differences.",
          back: "1) An Inside Address (收信人地址) before the greeting; 2) A colon (:) instead of a comma after the greeting."
        }
      ]
    },
    {
      id: "outlines-reports-research",
      num: 18,
      title: "Outlines, Book Reports & Research Essays",
      question: "How do you turn three different books into one clear, honest five-paragraph essay in your own words?",
      probe: {
        prompt: "Why do experienced researchers write a quick 'Preliminary Outline' BEFORE taking detailed notes from library books?",
        options: [
          { text: "So they know which 3–4 questions they are hunting for instead of copying random paragraphs.", ok: true, why: "Exactly! Without a preliminary map, note-taking turns into aimless copying." },
          { text: "So they never have to change their outline later.", ok: false, why: "A preliminary outline is meant to evolve — you reshape it into a Final Outline once your real notes are in." }
        ]
      },
      tension: {
        already: "You can write strong paragraphs and format correspondence.",
        stuck: "Jumping straight into a 5-paragraph research essay or book report creates repetitive pages — or accidental plagiarism when sources aren't tracked.",
        growth: "Separate planning, gathering, structuring, drafting, revising, and polishing into a clean pipeline."
      },
      contrasts: [
        {
          kind: "good",
          tag: "Topical Outline vs. Sentence Outline",
          sentence: "Topical: I. Early inventions (phrases)  |  Sentence: I. Early inventions changed sea travel. (full sentences)",
          note: "Never mix styles! In an outline, Roman numerals (I, II) hold main points; capital letters (A, B) hold subpoints."
        },
        {
          kind: "warn",
          tag: "Book Report Essentials",
          sentence: "Title & Author → Setting & Character Sketch → Plot Summary (no spoilers!) → Honest Recommendation",
          note: "Use the Writing Process and a self-check list — show a character through specific actions, not vague labels like 'he was nice'."
        }
      ],
      toy: {
        type: "builder",
        mode: "sequence",
        badge: "Research Pipeline Builder",
        title: "Order the Library Research Essay Process",
        prompt: "Arrange the 6 stages of writing a 5-paragraph library research essay in the right sequence.",
        items: [
          { id: "notes", label: "Take Notes & Write Bibliography Cards", sample: "Paraphrase facts in your own words; record author, title, publisher, year." },
          { id: "prelim", label: "Make a Preliminary Outline", sample: "Sketch 3 rough main points (I, II, III) to guide your reading." },
          { id: "d1", label: "Write the First Rough Draft", sample: "Expand your final outline into intro, 3 body paragraphs, and conclusion." },
          { id: "finalout", label: "Build the Final Outline", sample: "Sort your note cards under I, II, III and A, B, C; cut weak points." },
          { id: "final", label: "Polish the Final Draft", sample: "Check mechanics, citations, and neat copy." },
          { id: "d2", label: "Revise into a Second Rough Draft", sample: "Improve clarity, transitions, unity, and word choice." }
        ],
        correctOrder: ["prelim", "notes", "finalout", "d1", "d2", "final"],
        okWhy: "Solid research workflow! Plan first (preliminary outline) → gather & credit sources → lock final outline → draft → revise → polish.",
        missWhy: "Check the logic: you need a preliminary outline before taking targeted notes, a final outline before drafting, and a revised second draft before the final copy."
      },
      rule: "A library research essay separates discovery from writing: preliminary outline → paraphrased notes + bibliography cards → final outline → 1st rough draft → 2nd rough draft (revising ideas) → final draft (polishing mechanics). Book reports pair a concrete character sketch with a spoiler-free summary and checklist review.",
      convention: "Outline numbering convention (memorize directly): Roman numerals (I, II, III) for main points, capital letters (A, B, C) for subpoints, and never list a lone 'A' without a 'B' — keep every line either all phrases (topical) or all complete sentences (sentence).",
      anchor: "Research Rule: Outline before you read; credit every source on a bibliography card; revise ideas (Draft 2) before polishing spelling (Final).",
      terms: [
        { en: "topical / sentence outline", zh: "主题提纲 / 句子提纲", def: "An outline written entirely in short phrases vs. entirely in complete sentences." },
        { en: "bibliography card", zh: "书目资料卡", def: "A record of author, title, and publication details for every source you cite." },
        { en: "character sketch", zh: "人物速写", def: "A vivid portrait of a character supported by specific actions from the book." }
      ],
      transfer: {
        prompt: "Which rule MUST hold in every properly structured outline?",
        options: [
          { text: "Mix phrases under I and full sentences under II for variety.", ok: false, why: "Never mix topical phrases and full sentences in the same outline." },
          { text: "Every main point (I, II, III) groups matching subpoints (A, B) in one consistent style.", ok: true, why: "Consistent hierarchy and parallel style make outlines effortless to draft from." },
          { text: "Write the final outline only after finishing the final draft.", ok: false, why: "The final outline guides your first rough draft!" }
        ],
        repair: "Re-check the contrast card above: an outline is either 100% phrases (Topical) or 100% sentences (Sentence), and the Final Outline always precedes the First Rough Draft."
      },
      recall: [
        {
          id: "rec-outline-styles",
          front: "What is the difference between a topical outline and a sentence outline?",
          q: "Explain in one line.",
          back: "Topical outline (主题提纲) uses short words/phrases; Sentence outline (句子提纲) uses complete sentences — never mix both in one outline."
        }
      ]
    }
  ]
};
