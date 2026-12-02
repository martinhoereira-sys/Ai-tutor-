// ===== LITERATURE: stand-out ideas + method blocks =====
// Block types: {h}, {h3}, {p}, {ul}, {ol}, {table}, {ex}, {warn}. **bold** is supported in text.

const POEM_IDEAS = {
  blake: [
    "**Read it as a pair.** The Innocence version of this poem offers comfort (a dream of release and the idea that doing your duty keeps you safe). The Experience version removes the comfort and exposes that “duty” as an excuse used by the adults.",
    "**The speaker stays silent.** The poet asks questions but never responds, so the reader is left to answer. This makes us feel guilty and implicated too.",
    "**The child’s happiness is used against him.** The adults take his cheerfulness as proof that nothing is wrong, so even his joy is exploited. That is more bitter than showing a miserable child.",
    "**“Weep!” is both a cry and a trade.** The street cry for sweeping sounds like weeping, so the child’s job and his sorrow are the same sound.",
    "**You can argue** that the black soot links the sweep to the black-clothed priest, so the people claiming to care about souls are connected to the harm. Present this as “this could suggest”, not as a fact.",
    "**Form:** a simple, song-like pattern (like a nursery rhyme) set against a shocking message makes the injustice feel even sharper."
  ],
  behn: [
    "**The conceit is the idea.** Behn builds a long metaphor in which Love is a conqueror, and the lovers are both his weapons and his prisoners. Say “extended metaphor” or “conceit” and follow it through the poem.",
    "**The lovers created the god.** “Thus thou and I the god have armed” means the tyrant has only the power they gave him. Love is a self-made idol.",
    "**She claims desire for herself.** “From mine he took desires” is bold for a woman writing in the 1600s. She is not a passive victim; her wanting is a source of Love’s power.",
    "**The syntax mirrors the imbalance.** The perfectly balanced “From me… / From thee…” falls apart at “But my poor heart alone is harmed”. Equal on the page, unequal in life.",
    "**Song form, bitter content.** The light, musical rhythm and witty tone hide a genuine complaint, which makes the ending sting.",
    "**Context point:** Behn was one of the first women to earn a living as a writer, and she writes about desire and double standards directly."
  ],
  mungoshi: [
    "**The boy is the host.** The sun is a late guest at his “feast”, so the usual power between child and nature is reversed. He is confident, not afraid.",
    "**All five senses appear.** Colour, sound, touch, taste and smell all appear, so the reader physically feels the dawn. Say “sensory imagery” and name two senses.",
    "**The opening has no verbs.** It reads like a still painting before the action starts, which is why the first lines feel calm and full of promise.",
    "**“One for the sun, one for me” is a ritual.** The balance and the colons suggest giving thanks, so the meal is nearly a religious act. It also shows reciprocity: nature gives, the boy gives back.",
    "**The last image has two readings.** “Skeletons” is playful (just cobs) but also suggests death. You can argue the poem is a quiet reminder that the morning, like life, is consumed. Offer both.",
    "**He is fourteen.** Your teacher’s sheet marks this as significant: the boy is on the edge of adulthood and wants “big logs” to prove himself, so the poem is also about coming of age through work. Pair it with the hyperbole of “eternities later”, which slows time so the boy’s world feels timeless."
  ],
  lochhead: [
    "**The poem is about storytelling and is itself a story.** It uses the same techniques it praises (a magical image at the end), so you can argue it proves its own point.",
    "**Text and textile share a root.** Spinning thread is the image for storytelling, and the words “text” and “textile” both come from weaving. This is a strong, original point if you phrase it carefully.",
    "**Work vs art.** The kitchen is cleaned and organised; the storyteller’s work looks like idleness, yet the poem argues it is just as valuable. It values women’s unseen labour.",
    "**The “we” voice** makes the audience part of the poem. The speaker belongs to the community that needs the stories.",
    "**Day and night.** The day is practical and physical; the night is imaginative and free. The stories “fly” when the work is over, so imagination takes over when the body rests.",
    "**Tone:** defensive and proud. The understatement about the stories not being useless implies someone has criticised them."
  ],
  heaney: [
    "**Two meanings of the title.** “Follower” is the boy following his father and, in the end, the old man following his son. Say that the title is cyclical.",
    "**The ship image is carried through.** Sail, wake and the father as a grand vessel turn farm work into something epic. Zoom in on one word, such as “globed”, to show the sail shape.",
    "**Technical vocabulary is a form of love.** Naming the parts of the plough shows the son admires the father’s skill and paid close attention.",
    "**The structure is the ploughing.** Regular quatrains with run-on lines mimic furrows, so the form matches the subject.",
    "**The tense shift is the whole poem.** “But today” changes past to present and reverses the roles. The last line “will not go away” carries guilt, irritation and love together.",
    "**Context point:** Heaney came from a farming family and became a writer, so you can argue the poem hints at guilt for leaving the land and the plough for the pen."
  ],
  clarke: [
    "**The list is the structure.** Each “For the…” gives one casualty, and the repetition turns the poem into a prayer or litany for the dead.",
    "**Animals and people suffer together.** The stanzas alternate between creatures (turtle, cormorant, dolphins, birds) and people (a refugee, a soldier, an armourer, farmers’ sons), then end on abstract losses (“vengeance” and language). So the damage reaches nature, people and meaning itself.",
    "**A paradox in the last line.** Clarke uses language to mourn the “ashes of language”. Say it is bleak but also an act of resistance, because the poem keeps the grief alive.",
    "**The animals come first.** They are innocent and have no part in the war, so the reader feels outrage before we reach the soldiers.",
    "**A lament is a musical form.** The title links the poem to a bugle’s sad tune (the Last Post), so it works as both a song and an elegy.",
    "**Media point:** the Gulf War was shown on television, so the images were seen from a distance. The poem restores feeling and makes us look closely."
  ],
  boey: [
    "**It answers Wordsworth directly.** The opening echoes Wordsworth’s call for Milton to return to a failing England, so Boey’s speaker asks for Wordsworth to return to a failing world. It is a poem about a poem.",
    "**The roles are reversed.** For Wordsworth, nature was a teacher. Here nature is the patient, and it needs help from humans. Use the word “reversal”.",
    "**The length echoes Wordsworth’s sonnets.** At 14 lines it is sonnet-length, but it does not keep a strict rhyme scheme, so the old order seems to be breaking down. Its one clear rhyme (“sky” / “cry”) comes in the final couplet.",
    "**“Report” is ironic.** A report is formal and factual, yet the poem is emotional and desperate. It sounds like an official document in which the writer cannot stay calm.",
    "**Silence is the key image.** Mute flowers and few birds mean nature’s voice is disappearing. Compare with the lively nature Wordsworth wrote about.",
    "**The last line is apocalyptic.** If God is dying, then nature’s spiritual meaning is dying too. It ends without hope, leaving the reader to act."
  ]
};

const TFA_IDEAS = [
  "**Okonkwo is a tragic hero.** He is great and admired, but his fatal flaw is his fear of weakness. That fear leads him to kill Ikemefuna, to hate Nwoye’s gentleness and, finally, to destroy himself. Use the word “tragic hero” and name the flaw.",
  "**Achebe gives a balanced picture.** Igbo society is organised and rich (courts, festivals, proverbs), but it is not perfect. Twins are abandoned, the outcast osu are excluded and Ikemefuna is killed. This is why the church appeals to some people.",
  "**Colonialism works from the inside.** First religion, then the court, then trade. The missionaries do not need a war: they divide the clan. Use Obierika’s idea that the white man has broken what held the clan together.",
  "**Masculinity vs femininity.** Okonkwo scorns anything “female”, yet his exile in his mother’s land and Uchendu’s speech teach that a mother is supreme. Achebe suggests rigid masculinity is a weakness.",
  "**Proverbs and storytelling.** Achebe’s style uses Igbo proverbs and folktales, which makes the narrative voice sound like the community itself. Say that this gives the novel authenticity and shows Igbo culture has its own art.",
  "**Structure.** Part One builds the world, Part Two shows the first cracks, Part Three shows the collapse. The three parts mirror rise, fall and destruction of both Okonkwo and the clan.",
  "**The ending is a critique.** The District Commissioner reduces Okonkwo to a paragraph in a book. Achebe is answering colonial writing that treated Africans as subjects instead of people. Point out the contrast between the hero’s life and the “paragraph”.",
  "**Context to use briefly:** published 1958 (before Nigerian independence in 1960), set in the 1890s among the Igbo of south-eastern Nigeria. The title comes from W. B. Yeats’s poem “The Second Coming”. Keep context to one sentence, tied to the argument."
];

const LIT_METHOD = [
  { h: "The paper in one look" },
  { table: [
    ["Length", "1 hour 30 minutes, closed text (no books)"],
    ["Section A: Poetry (25)", "Two poems are printed. Two questions. Read both and answer one question only."],
    ["Section B: Prose (25)", "Two questions: one on an extract, one on the whole text. Answer one."],
    ["Timing guide", "About 5 minutes to read and choose, then about 40 minutes per section, with 3 to 5 minutes at the end to check."],
    ["What is marked", "AO1 knowledge of the text · AO2 understanding meaning and themes · AO3 how the writer uses language, structure and form · AO4 your own informed response"]
  ]},
  { warn: "Your pasted outline says “the play as a whole” for Section B. Things Fall Apart is a novel, so this guide treats Section B as prose (extract or whole novel). Confirm with your teacher." },

  { h: "PEMAZL: one analytical paragraph" },
  { p: "PEMAZL = **P**oint, **E**vidence, **M**ethod, **A**nalysis, **Z**oom, **L**ink. Write 6 to 8 sentences. This is the same as the TEEAL from your teacher’s slides." },
  { table: [
    ["P: Point", "One clear sentence that answers the question and names the poet. Frame: “[Writer] presents [idea] as [description]…”"],
    ["E: Evidence", "A short quote (1 to 6 words) built into your sentence. Frame: “…when/through the phrase “…”.”"],
    ["M: Method", "Name the technique: simile, metaphor, personification, contrast, repetition, structure, tone…"],
    ["A: Analysis", "What it suggests, then how the reader feels, then the bigger meaning. Frame: “This suggests… which makes the reader feel… showing that…”"],
    ["Z: Zoom", "Pick ONE word from the quote and unpack it. Frame: “The word “…” connotes… because…”"],
    ["L: Link", "Tie back to the question’s key word, the writer’s message or the whole poem. Frame: “This is significant because…”"]
  ]},
  { h3: "Worked example: Blake (full paragraph)" },
  { ex: "**Question:** How does Blake present the suffering of the child? **P:** Blake presents the child as an object that society has stripped of humanity. **E:** He is introduced as a “little black thing”. **M:** The dehumanising noun and the contrast with the snow show how the speaker, and society, see him. **A:** “Thing” suggests he is treated as a possession, which makes the reader feel pity and discomfort, as it shows how little the adults value him. **Z:** The word “black” connotes the soot of his trade but also death and dirt, set against the pure white “snow”, so he looks out of place even in nature. **L:** This opening therefore prepares for Blake’s criticism of a society that treats children as tools." },

  { h: "Topic sentences that work" },
  { ul: [
    "**Answer the question’s key word:** “Blake presents the child’s suffering as **a direct result of adult hypocrisy**.”",
    "**Poetry (beginning, middle, end):** “In the opening stanza, Clarke establishes…” / “The shift in the final stanza reveals…”",
    "**Extract:** “At this point in the novel, Achebe makes the moment significant by…”",
    "**Whole novel:** “Early in the novel (Chapter 1), Achebe introduces Okonkwo’s fear of… as…”",
    "**Strong verbs:** presents, portrays, exposes, emphasises, critiques, conveys, evokes, contrasts, builds, reveals."
  ]},
  { p: "Avoid starting with “In this quote…” or “The poem is about…”. Start with the writer’s name and an idea." },

  { h: "Intro and conclusion (3 sentences each)" },
  { h3: "Introduction" },
  { ol: [
    "**What it is about, and the big idea.** “In [title], [poet] explores the idea of [theme].”",
    "**What the poet does and feels.** “[Poet] presents/criticises/celebrates [x], suggesting that…”",
    "**How (your methods) and why.** “This is achieved through [technique 1], [technique 2] and [structure], to show/warn/challenge…”"
  ]},
  { ex: "**Blake example:** In The Chimney Sweeper, Blake explores the exploitation of children and the hypocrisy of those who profit from it. He presents a sweep whose misery is ignored, suggesting that Church and State care more about their own comfort than the people below them. This is achieved through dehumanising language, bitter irony and a simple, song-like structure, to expose and protest against injustice." },
  { h3: "Conclusion" },
  { ol: [
    "**Sum up** in new words: “Overall, [poet] presents… as…”",
    "**Link to the poet’s message:** “[Poet] ultimately suggests/warns that…”",
    "**Final thought on the poem or character:** “The poem therefore leaves the reader with…”"
  ]},

  { h: "Full poetry answer: the shape" },
  { ol: [
    "**Choose (2 min):** pick the poem where you can say the shift and three techniques straight away. Underline the key words in the question.",
    "**Plan (3 min):** note 3 points, each with a quote and a technique. Use the order of the poem: beginning, middle, end.",
    "**Introduction (3 sentences).**",
    "**Paragraph 1:** the opening: the situation, imagery and tone (PEMAZL).",
    "**Paragraph 2:** the middle or the turning point (the shift in tense, tone or voice) (PEMAZL).",
    "**Paragraph 3:** the ending: the final image and what it leaves us feeling (PEMAZL).",
    "**Conclusion (3 sentences).**",
    "**Check (3 min):** quotes copied correctly? Did every paragraph link back to the question?"
  ]},
  { p: "**Two good ways to boost marks:** (1) write about structure in at least one paragraph (stanza, shift, last line); (2) offer an alternative reading, e.g. “This could also suggest…”. This is the personal response (AO4)." },

  { h: "Extract question (Things Fall Apart)" },
  { p: "Your teacher’s process, in short:" },
  { ol: [
    "**Deconstruct the question:** underline key words, then think of synonyms. (“Significant” = important because something changes.)",
    "**Read the extract:** where is it in the novel? What happens before and after? Why does it matter?",
    "**Big ideas:** which of the seven themes appear?",
    "**Highlight 4 to 6 quotes** that fit the question. Look for patterns and clusters of similar words.",
    "**Make connections** to other parts of the novel (a sentence is enough).",
    "**Plan:** number the quotes in the order you will use them, one per paragraph."
  ]},
  { table: [
    ["Theme question", "Name the theme, show how the extract builds it, link to the novel’s message."],
    ["Atmosphere question", "Name the mood (tense, sinister, peaceful), then show the words and sounds that create it."],
    ["Character question", "What does the character say, do and how do others react? Then what it shows about their flaw or strength."],
    ["Effect on the reader", "Use feeling words (shocked, sympathetic, uneasy) and explain what Achebe makes you think about."]
  ]},

  { h: "Whole-novel question" },
  { ol: [
    "**Decode the question:** find the theme word. It will usually be one of the seven themes.",
    "**Choose 3 moments, one from each part:** Part One (the clan before change), Part Two (first cracks), Part Three (collapse).",
    "**Write a PEMAZL paragraph for each,** with a short, checked quote.",
    "**Link the three moments** in the conclusion and say what Achebe wants us to think."
  ]},
  { p: "Quick check on your Chapter 17 answer from today: you used a topic sentence, a short quote, a method, analysis, a link and a conclusion. Copy that pattern for every answer." },

  { h: "Common mistakes (avoid these)" },
  { ul: [
    "Retelling the story instead of analysing. After every quote, ask “so what does this make us feel or think?”",
    "Listing techniques without effect (“there is a simile”). Always say the effect.",
    "Quotes that are too long. 1 to 6 words is enough.",
    "Never mentioning the poet or Achebe by name.",
    "Ignoring structure. Always mention shift, stanza, tense or the last line.",
    "No link to the question. End each paragraph with the question’s key word.",
    "Writing about only one stanza or one part of the extract."
  ]}
];
