// ===== LANGUAGE PAPER 1 READING =====
const LANG_METHOD = [
  { h: "The paper in one look (your trial)" },
  { table: [
    ["Length", "2 hours in the real exam. For the trial you have 1 hour and answer Questions 1 and 2 only."],
    ["Q1a to e (15)", "Comprehension on Text A: explicit meaning, implicit meaning (attitudes and opinions), selecting information."],
    ["Q1f (15)", "Summary on Text B: 120 words maximum, 10 marks for reading and 5 for writing."],
    ["Q2 short answers (10)", "On Text C: explicit and implicit meaning, and how writers create effects."],
    ["Q2 language task (15)", "On Text C: 200 to 300 words showing you understand the text and the writer’s methods and style."],
    ["Skills", "R1 explicit · R2 implicit/attitudes · R4 writer’s effects · R5 select information · W2 organise ideas · W3 vary vocabulary and sentences"]
  ]},
  { warn: "The marks and word counts above are from your school’s outline. Cambridge changed the paper for 2027 (for example, the language task is shorter there), so follow your school’s numbers for the trial and ask your teacher if the question wording looks different." },
  { h3: "Suggested timing for the 60 minutes" },
  { table: [
    ["Q1a to e", "About 12 minutes (including reading Text A)"],
    ["Q1f summary", "About 15 minutes (including reading Text B and planning)"],
    ["Q2 short answers", "About 8 minutes"],
    ["Q2 language task", "About 20 minutes"],
    ["Check", "About 5 minutes: word count, spelling, own words"]
  ]},
  { p: "Do the questions in the order they are set." },

  { h: "Q1a to e: Comprehension" },
  { ul: [
    "**Read the marks.** One mark usually needs one clear point. A 3-mark question needs three separate points, not one long sentence.",
    "**Use only the lines named** in the question.",
    "**Explicit** = clearly stated: find it and put it in a short answer. **Implicit** = hinted: ask “what does this suggest about the person’s feelings or attitude?”",
    "**“Own words” questions:** do not copy the text. Change the words but keep the meaning.",
    "**Do not repeat the wording of the question** in your answer, because examiners call that circular.",
    "**Keep answers short** and match the length to the marks."
  ]},
  { ex: "**Explicit vs implicit:** “She slammed the door and refused to answer.” Explicit: she closed the door loudly and would not reply. Implicit: she is angry or upset, and she does not want to talk." },

  { h: "Q1f: The summary (15 marks)" },
  { ol: [
    "**Read the question and highlight the focus** (for example “the advantages” or “why he took part”). Only points on this focus earn marks.",
    "**Underline the relevant points** in Text B and ignore the rest (examples, anecdotes and decoration).",
    "**Number your points**, then choose the best 10 to 12. Cut repeated or minor ones.",
    "**Group them** into 2 or 3 ideas so the answer flows.",
    "**Rewrite each point in your own words.** Short quotes are not enough: examiners want your wording.",
    "**Write continuous prose** (not bullet points) and **stay under 120 words**. Count the words.",
    "**Start straight away.** No introduction, no conclusion, no opinions."
  ]},
  { table: [
    ["Do", "Own words; one idea per sentence; linking words (also, as a result, whereas, because); vary sentence length."],
    ["Don’t", "Copy phrases; give examples or quotes; write notes; add your opinion; exceed 120 words."]
  ]},
  { ex: "**Frame (not content):** The text explains that [point 1], and [point 2]. As a result, [point 3]. In addition, [point 4], whereas [point 5]. Finally, [point 6]." },
  { p: "**Linking words for summaries:** also · in addition · as a result · therefore · however · whereas · although · for example (avoid examples) · consequently · moreover · meanwhile · finally." },
  { p: "**Writing marks (5):** a clear order, accurate spelling and punctuation, and varied vocabulary and sentences." },

  { h: "Q2 short answers (10 marks)" },
  { ul: [
    "**Meaning in your own words:** replace the word with a simple synonym that fits the context, not a dictionary guess.",
    "**“How does the writer suggest…”:** quote one or two words, name what they suggest, then link to the feeling or atmosphere.",
    "**Explicit and implicit points:** find what is stated, then what is hinted.",
    "**Match the answer to the marks.** 1 mark = one short point; 3 or more marks = develop the point."
  ]},
  { ex: "**Frame:** The word “[word]” suggests [meaning/feeling], which creates a sense of [atmosphere] because [reason]." },

  { h: "Q2 language task: writer’s effects (200 to 300 words)" },
  { p: "This task tests how the writer uses language. Cambridge’s advice is to **analyse, not describe**, and to focus on associations and imagery." },
  { ol: [
    "**Read the question** for the focus (for example how the writer creates a sense of danger) and the lines to use.",
    "**Choose words and phrases** that fit the focus. Pick a mix: strong verbs, adjectives, images (simile, metaphor, personification) and sound. Choose at least 5 or 6 for 200 to 300 words.",
    "**For each choice write three things:** (1) what it literally means, (2) what it **suggests** (connotation or association), (3) the **effect on the reader**.",
    "**Group by idea** (for example, danger, then silence) so each paragraph has a clear point.",
    "**No long introduction.** Start with your first choice and finish with a short sentence about the overall effect.",
    "**Check your word count** and that you analysed rather than described."
  ]},
  { h3: "Worked example (invented text, not from an exam)" },
  { ex: "**Text:** “The storm swallowed the village whole, and the silence that followed felt heavy and watchful.” **Answer:** The verb “swallowed” personifies the storm as a hungry creature, which suggests it is huge, unstoppable and consumes everything in its path, so the reader feels the villagers’ helplessness. The adjective “heavy” gives the silence weight, as if it presses down on the village, creating a sense of dread after the noise. “Watchful” personifies the silence again, suggesting something unseen is waiting, which leaves the reader uneasy about what comes next." },
  { p: "Notice the pattern in each sentence: word → what it suggests → feeling. Your teacher’s poem method works here too." },
  { warn: "If the question asks you to write in a given form (for example a diary or a speech), follow it: copy the text’s tone and methods in your own writing, and keep to the word count." },

  { h: "Writer’s methods toolkit" },
  { table: [
    ["Short sentence", "Sudden, tense, dramatic, makes a point stand out"],
    ["Long sentence", "Overwhelming, flowing, shows confusion or a long process"],
    ["List of three", "Builds emphasis and rhythm"],
    ["Rhetorical question", "Draws the reader in, makes them think"],
    ["Direct address (“you”)", "Involves the reader, creates intimacy or pressure"],
    ["Imperative (commands)", "Authority, urgency, persuasion"],
    ["Simile / metaphor", "Makes an idea vivid by comparing it to something else"],
    ["Personification", "Gives human qualities to things so they seem alive or threatening"],
    ["Sensory imagery", "Sight, sound, touch, smell, taste: puts the reader in the scene"],
    ["Alliteration / sibilance", "Sound patterns: soft (gentle, quiet) or harsh (aggressive)"],
    ["Onomatopoeia", "Words that sound like the noise, which makes the scene lively"],
    ["Contrast", "Highlights differences, creates surprise or irony"],
    ["Hyperbole", "Exaggeration for humour or impact"],
    ["Punctuation", "Dash = interruption; ellipsis = pause or uncertainty; colon = reveal; exclamation = emotion"],
    ["Semantic field", "A group of related words (danger, nature, war) that builds one mood"]
  ]},
  { h3: "Tone and attitude words" },
  { p: "**Positive:** admiring · enthusiastic · hopeful · proud · affectionate · amused · optimistic · nostalgic." },
  { p: "**Negative:** critical · bitter · sarcastic · angry · anxious · resentful · dismissive · regretful." },
  { p: "**Neutral or mixed:** matter-of-fact · reflective · cautious · curious · thoughtful · ironic · detached." },
  { h3: "Connotations to remember" },
  { table: [
    ["Dark / black / shadow", "danger, mystery, death, evil"],
    ["Red", "anger, danger, passion, blood"],
    ["White / light", "purity, hope, emptiness, truth"],
    ["Cold / ice", "isolation, hardness, death, unfriendliness"],
    ["Storm / thunder", "conflict, anger, trouble coming"],
    ["Water / flood", "cleansing, overwhelming force, loss of control"],
    ["Fire / burning", "destruction, passion, energy, danger"]
  ]},

  { h: "Common mistakes" },
  { ul: [
    "Copying from the text when it says “own words”.",
    "Exceeding 120 words in the summary, or writing in notes.",
    "Describing a word instead of explaining its effect.",
    "Choosing long quotes. Pick single words and short phrases.",
    "Saying a word is “good” or “descriptive”. Say what it suggests and how it feels.",
    "Using the question’s words in your answer without adding anything.",
    "Spending too long on Q1 and rushing the language task."
  ]}
];
