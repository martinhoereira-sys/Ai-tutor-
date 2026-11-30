// ===== DATA =====
const TYPES = {
  lang:   { label: "Language & imagery", css: "--lang" },
  struct: { label: "Structure & form",   css: "--struct" },
  idea:   { label: "Ideas & themes",     css: "--idea" },
  tone:   { label: "Tone & feeling",     css: "--tone" },
  sound:  { label: "Sound",              css: "--sound" },
  ctx:    { label: "Context",            css: "--ctx" }
};

// A(type, text, note) -> annotated phrase. Plain strings stay plain.
const POEMS = [
{
  id: "blake", short: "Blake", title: "The Chimney Sweeper", poet: "William Blake",
  meta: "Songs of Experience, 1794 · full text (public domain)",
  full: true,
  message: "Society, the Church and the monarchy use a child's suffering for their own comfort, and excuse it by pretending he is happy. Blake attacks the hypocrisy of the people who profit from child labour.",
  themes: ["Innocence vs experience", "Child labour & exploitation", "Hypocrisy of Church & state", "Injustice & power", "Loss of freedom"],
  recall: [
    "The speaker meets a sooty child sweep crying in the snow; the child explains his parents are at church while he is treated as a thing.",
    "Key image: “clothes of death”. Soot-black clothes and a shroud: the work kills him.",
    "Ironic last line: God, Priest and King build “a heaven of our misery”. The Church and State live comfortably off the poor.",
    "Pair poem: the Innocence version is hopeful; this Experience version is bitter, with no comfort at the end."
  ],
  form: "Three quatrains. Stanza 1 rhymes in couplets (AABB), stanzas 2 and 3 alternate (ABAB). Dialogue form: the speaker asks, the child answers. A simple, song-like “nursery” rhythm sits against a brutal message. The poem ends on the child's accusation and gives no hope.",
  tone: "Pitying, then bitter and accusing. The child sounds innocent but speaks with painful insight.",
  stanzas: [
    [
      ["A ", ["lang","little black thing","“Thing” strips him of humanity: he is treated as an object, not a child. Black = soot, but also death and the label society gives him. Contrast with the pure white snow."], " among the ", ["idea","snow,","Snow suggests purity and innocence, but also cold and neglect. The child is out in winter, unprotected."]],
      ["Crying ", ["sound","\"weep! weep!\"","A pun: it is the street cry “sweep! sweep!” but also the sound of weeping. Repetition and exclamation make it sound like a sad refrain."], " in ", ["sound","notes of woe!","Music imagery: his cry is a mournful song. The phrase returns in stanza 2, linking his job to his suffering."]],
      [["struct","\"Where are thy father & mother? say?\"","Dialogue begins: the speaker questions, the child will answer. The questions are short and urgent; the child's reply is the heart of the poem."]],
      ["\"They are both gone up to the ", ["idea","church to pray.","Irony: the parents are praying while their child freezes. Religion is shown as hypocritical and uncaring, more interested in worship than in a child's welfare."]]
    ],
    [
      ["\"Because I was ", ["tone","happy upon the heath,","The heath is open, free, natural. He was happy and free before; the tone is nostalgic. Contrast with the confined, dark chimney."]],
      ["And smil'd among the ", ["idea","winter's snow,","Even in winter he was happy. The same snow now means misery. His joy was the thing taken."]],
      ["They clothed me in the ", ["lang","clothes of death,","Powerful metaphor: soot-black clothes and a burial shroud. Many sweeps died young of disease and accidents. “They” (parents and society) dress him for death."]],
      ["And taught me to sing the ", ["sound","notes of woe.","Repeats “notes of woe”: they trained him into sadness and into the trade. He has been forced to sing in misery instead of joy."]]
    ],
    [
      ["\"And because I am happy & dance & sing,"],
      ["They think they have done me ", ["tone","no injury,","Bitter irony and understatement. The adults twist his courage and cheerfulness into an excuse. The child understands more than they do."]],
      ["And are gone to praise ", ["ctx","God & his Priest & King,","Church and State (the Establishment) are named together. The ampersands list them as one linked system of power that does nothing to help."]],
      ["Who make up a ", ["lang","heaven of our misery.\"","Oxymoron and irony: their comfortable “heaven” is built on the poor's suffering. A bitter, shocking conclusion, with no hope offered."]]
    ]
  ],
  how: [
    "Say what is happening in one line: a sweep tells a stranger why he is crying in the snow.",
    "Find the shift: stanza 1 is description and questions, stanzas 2–3 are the child's accusation, moving from the personal (“they clothed me”) to the political (“God, Priest & King”).",
    "Pick three techniques: metaphor (clothes of death), irony/oxymoron (heaven of our misery), repetition/sound (weep! weep!, notes of woe).",
    "Always finish with the point: Blake is criticising the Church and state for exploiting children, so the poem is a protest."
  ],
  q: "How does Blake powerfully convey the child's suffering and the adults' hypocrisy in The Chimney Sweeper?",
  model: [
    "Blake conveys the chimney sweeper's suffering through dehumanising language and then turns that suffering into an attack on those who profit from it. The poem opens by calling the child a “little black thing”. The noun “thing” strips him of his humanity, while “black” suggests both the soot of his trade and the way society sees him, and it is set against the pure “snow”. The effect is to make the reader pity a child who is treated as an object, and the speaker's cold first view makes the pity stronger.",
    "The child's own voice then reveals the cause of his pain. The metaphor “clothes of death” is powerful because it works on two levels: the soot-covered clothes of the sweep and the shroud of someone who will die young. The verb “taught” in “taught me to sing the notes of woe” shows that his misery has been trained into him by the adults, and the repeated “notes of woe” links his trade to constant grief.",
    "Blake's anger is clearest in the last stanza, where the child says the adults “think they have done me no injury”. The understatement is bitterly ironic, because they use his cheerfulness to excuse their cruelty. His parents have gone to “praise God & his Priest & King”, and the ampersands join Church, religion and monarchy into one system of power. The final oxymoron, “a heaven of our misery”, delivers the message: the comfort of the powerful is built on the suffering of the poor.",
    "Overall, Blake uses simple, song-like quatrains and a child's innocent voice to expose an uncaring society, and the poem ends without comfort, forcing the reader to feel the injustice."
  ]
},
{
  id: "behn", short: "Behn", title: "Song: Love Armed", poet: "Aphra Behn",
  meta: "From the play Abdelazer, c.1676–77 · full text (public domain)",
  full: true,
  message: "Love is a cruel god, but the couple created his power. Both lovers “armed” him, yet only the speaker is wounded, while her lover is free and unharmed. It is a witty complaint about the unfairness of love for women.",
  themes: ["Love as cruelty and power", "Unfairness / gender imbalance", "Pain of unrequited or unequal love", "Victory and defeat"],
  recall: [
    "Love is personified as a tyrant-king in a triumph: lovers are his bleeding victims.",
    "Parallelism: “From me… / From thee…”: she gives the sighs, tears and fears; he gives the pride, cruelty and killing darts.",
    "Title and turning point: “Thus thou and I the god have armed”; then “But” shifts to her alone being hurt.",
    "Last line: “thine the victor is, and free” — he wins and is free; she is the loser. Bitter, witty, resigned."
  ],
  form: "Two eight-line stanzas, each rhyming ABABCDCD, in regular iambic tetrameter (four beats a line). It is a song, so the rhythm is light and musical, which clashes ironically with the painful content. Stanza 1 describes Love's power; stanza 2 divides the blame and ends on the speaker's personal complaint.",
  tone: "Witty, bitter and resigned: playful on the surface, sad underneath.",
  stanzas: [
    [
      [["lang","Love in fantastic triumph sate,","Love is personified as a conquering king in a Roman-style triumph. “Fantastic” = extravagant, but also fantasy and cruel whim. Capital L makes Love a god."]],
      ["Whilst ", ["lang","bleeding hearts","Violent war imagery: lovers are battle victims. Hearts that “flowed” like blood."], " around him flowed,"],
      ["For whom fresh ", ["idea","pains he did create,","Love is a creator of suffering, not happiness: a cruel god who makes new pain."]],
      ["And strange ", ["lang","tyrannic power","Political language: Love is a tyrant. Behn lived in a world of monarchs and power struggles, so the metaphor feels natural."], " he showed;"],
      ["From thy bright eyes he took his ", ["lang","fires,","A conventional love-poem image (eyes as fire or sparks), used to build the conceit that Love's weapons come from the lovers."]],
      ["Which round about ", ["tone","in sport he hurled;","“In sport”: Love plays a cruel game with people's feelings."]],
      ["But 'twas from mine he took ", ["idea","desires","She supplies the desire; her lover supplies the power. Hints at the imbalance to come."]],
      ["Enough to ", ["lang","undo the amorous world.","Hyperbole: his weapons are enough to destroy every lover. “Undo” = ruin, unravel."]]
    ],
    [
      [["struct","From me he took his sighs and tears,","Anaphora and parallelism (“From me… / From thee…”). The structure is balanced and almost legal, dividing out responsibility."]],
      ["From thee his ", ["idea","pride and cruelty;","He gives Love the active, powerful qualities; she gives the passive, suffering ones. Gender imbalance."]],
      ["From me his ", ["lang","languishments and fears,","Words of weakness and suffering, all taken from the speaker. A list in the second half of each pair builds her pain."]],
      ["And every ", ["lang","killing dart","Cupid's arrow made deadly. Military imagery again; the weapon comes from him."], " from thee;"],
      ["Thus thou and I the god have ", ["idea","armed,","Title word. The couple together gave Love his weapons: the “god” is a human creation."]],
      ["And ", ["lang","set him up a deity;","Irony: they made the god themselves, set him on an altar. Love's power is self-created."]],
      [["struct","But my poor heart alone is harmed,","Turning point: “But” shifts from shared blame to personal complaint. “Alone” and “poor” show self-pity and protest."]],
      ["Whilst thine the ", ["tone","victor is, and free.","“Victor” echoes the triumph in line 1 (circular structure). “Free” contrasts with her being enslaved by love. The ending is bitter and unfair."]]
    ]
  ],
  how: [
    "Say what is happening in one line: the speaker blames Love and her lover for her pain, but admits the two of them made Love powerful.",
    "Find the turning point: “But my poor heart alone is harmed”. Before it the blame is shared; after it the unfairness is hers alone.",
    "Pick three techniques: personification and war imagery (Love as tyrant), parallelism (From me / From thee), irony (the god they armed).",
    "Finish with the point: Behn exposes the imbalance in love, where a woman suffers while the man stays free."
  ],
  q: "How does Behn make the unfairness of love clear in Song: Love Armed?",
  model: [
    "Behn makes the unfairness of love clear by presenting Love as a tyrant and then showing how the lovers' roles are unequal. The poem opens with Love in “fantastic triumph”, personified as a victorious conqueror, and the violent image of “bleeding hearts” turns lovers into victims of war. “Tyrannic power” adds political language, so love is not gentle but oppressive, and the reader expects someone to suffer.",
    "Behn then uses parallel structure to divide the roles. The repeated “From me… / From thee…” gives a balanced, almost legal feel, but the content is not balanced: the speaker supplies “sighs and tears” and “languishments and fears”, while her lover supplies “pride and cruelty” and the “killing dart”. Her contributions are weak and passive; his are powerful and violent, which suggests a society where women suffer while men hold power.",
    "The turning point is the word “But” in “But my poor heart alone is harmed”. After shared blame (“Thus thou and I the god have armed”), the tone becomes personal, and “alone” isolates her pain. The final line, “Whilst thine the victor is, and free”, echoes the “triumph” of line 1 and ends on a bitter contrast between her captivity and his freedom.",
    "Overall, Behn's light, song-like rhythm and witty conceit make the complaint sharper, because the ironic gap between the musical form and the painful content mirrors the unfair gap between the lovers."
  ]
},
{
  id: "mungoshi", short: "Mungoshi", title: "Before the Sun", poet: "Charles Mungoshi",
  meta: "Zimbabwe · in copyright, so paste your own copy below",
  message: "A boy's early-morning chores (chopping wood, lighting a fire, roasting maize) become a joyful, almost sacred partnership with nature, but the final image hints that time and the sun consume everything.",
  themes: ["Humans and nature in harmony", "Childhood and innocence", "Work and routine", "Time passing"],
  recall: [
    "Setting: dawn in rural Zimbabwe; a boy chops wood, makes a fire and roasts maize before the sun appears.",
    "The sun is personified like a late guest at his feast (“latecomer to a feast”): the boy is the host, equal to nature.",
    "Repeated pattern “one for the sun, one for me”: sharing, ritual, spiritual closeness.",
    "Ending: the eaten cobs are “two little skeletons”: playful but darker. Nothing lasts, and time passes.",
    "Your teacher’s labels: vivid imagery, hyperbole (“eternities later”), significance of age (“fourteen”), olfactory imagery, smoke as a “sacrificial prayer”, onomatopoeia (“hisses”)."
  ],
  form: "Free verse with short lines and no regular rhyme. It opens with phrases that have no verbs (a still “snapshot” of dawn), then action starts. Near the end repetition and colons create a chant-like rhythm. The ending returns to the sun.",
  tone: "Light-hearted, joyful and confident, with a shadow of mortality at the end.",
  anns: [
    {t:"lang", w:"Opening lines (1–4)", k:"“Intense blue morning”", n:"Vivid imagery (your teacher’s label). Strong colour and weather give a picture of dawn. The opening has no main verb, so it feels like a still painting. “Promising” personifies the morning, and heat then heavy rain hints at the cycle of nature."},
    {t:"lang", w:"Wood-chopping part", k:"“bright chips”, “sharp axe”", n:"Sensory imagery (sight and touch). Short, hard sounds and active verbs show energy and the boy’s skill and confidence."},
    {t:"lang", w:"After the chips fly", k:"“eternities later”", n:"Hyperbole (teacher’s label): the exaggeration stretches the time the chips take to land, so the moment feels slow, magical and timeless. It shows how absorbed the boy is."},
    {t:"idea", w:"The big log", k:"“fourteen”", n:"Significance of age (teacher’s label). Fourteen is the edge between child and adult. The boy wants big logs to prove himself, so the poem is about growing up and a rite of passage through physical work."},
    {t:"lang", w:"Wood and smell", k:"“sweet nose-cleansing odour”", n:"Olfactory imagery (smell). It shows the boy enjoying a clean, natural scent, so the reader feels how closely his senses connect him to nature."},
    {t:"lang", w:"The smoke", k:"“thin spiral of smoke”, “sacrificial prayer”", n:"Visual imagery and metaphor: the rising smoke is a signal or a prayer sent to the sky. It makes the boy’s work feel spiritual, like an offering."},
    {t:"sound", w:"The fire", k:"“hisses”, “sparks fly”", n:"Onomatopoeia (teacher’s label): “hisses” copies the sound of the wood, which makes the fire lively and the scene vivid."},
    {t:"lang", w:"Sun arrives", k:"“latecomer to a feast”", n:"Simile and personification: the sun is a guest who arrives after the host (the boy) has started. It flips the power: a small boy treats the huge sun as an equal. Innocent pride."},
    {t:"struct", w:"Eating section", k:"“one for the sun, one for me”", n:"Repetition, balance and colons give a chant-like rhythm, like a game or offering. Sharing food equally = respect, harmony and a hint of spirituality."},
    {t:"lang", w:"Last lines", k:"“two little skeletons”", n:"Metaphor for the eaten cobs. “Little” is affectionate, “skeletons” is death imagery: time and the sun consume everything. Ending “in the sun” circles back to the title."},
    {t:"ctx", w:"Background", k:"Zimbabwean rural life", n:"Mungoshi (b.1947) grew up in rural Zimbabwe and worked as a forester; the sun and the land structure daily life. The poem celebrates simple rural labour."}
  ],
  q: "How does Mungoshi vividly convey the boy's relationship with the natural world in Before the Sun?",
  model: [
    "Mungoshi presents the boy's relationship with nature as a joyful partnership in which the boy shares the world as an equal. The poem opens with the fragment “Intense blue morning”, a phrase with no verb, which freezes the dawn like a painting and uses vivid colour imagery to create a world full of promise. The personification of the morning as “promising” heat and rain also suggests that nature is a generous presence that speaks to the boy.",
    "The boy's confidence is clearest when the sun is compared to a “latecomer to a feast”. This simile personifies the sun as a tardy guest, while the boy, who has already started work, becomes the host. The reversal of the expected hierarchy between a small child and the mighty sun conveys his belonging and innocent pride, and the light-hearted tone makes the reader smile.",
    "The relationship reaches its peak in the repeated “one for the sun, one for me”. The repetition and balanced structure create a chant-like rhythm like a ritual, suggesting a spiritual closeness in which food and warmth are shared equally. Yet the final metaphor of the cobs as “two little skeletons” adds a darker undertone: the affectionate adjective “little” is set against death imagery, hinting that time consumes everything, even in a moment of harmony.",
    "Mungoshi therefore leaves us with a relationship that is joyful but aware of nature's cycles of growth and decay."
  ]
},
{
  id: "lochhead", short: "Lochhead", title: "Storyteller", poet: "Liz Lochhead",
  meta: "Scotland · in copyright, so paste your own copy below",
  message: "Storytelling is honoured as real work and as a precious tradition. A woman tells stories to a community of tired working women; the tales brighten dull lives and keep living in the dark, like creatures that fly at night.",
  themes: ["Storytelling and oral tradition", "Women's work and community", "Imagination vs hard labour", "Memory and continuity"],
  recall: [
    "Setting: a plain kitchen (scoured table, swept floor, cracked dresser): a poor but proud, hard-working world.",
    "“To tell the stories was her work”: the poem argues that art is as valuable as practical labour.",
    "Simile: storytelling is “like spinning”: making a thread out of thin air (imagination from nothing), a women's craft.",
    "Extended metaphor: stories “hung” by day and “flew again” in the storyteller's night. This suggests bats, though the poem never uses the word. Oral tradition survives and returns. “We” voice = community."
  ],
  form: "One continuous stanza of 26 lines of free verse, in a conversational, almost storytelling voice with enjambment. A collective “we” voice shows a community. It moves from physical, domestic detail (the day) to a magical, imaginative image (the night).",
  tone: "Respectful, proud and tender. It defends the storyteller and gently celebrates imagination.",
  anns: [
    {t:"lang", w:"Opening", k:"“scoured table”, “swept kitchen”, “cracked delft”", n:"Domestic, tactile detail: cleaned and worn things show poverty and pride, a world of housework. A semantic field of women's work."},
    {t:"lang", w:"Early", k:"“salted away”", n:"Metaphor: the day's light is stored like food (salted). The day's work is done; thrifty, practical imagery, preserving life, as stories do."},
    {t:"idea", w:"Short statement", k:"“her work”", n:"A plain, confident sentence. It insists storytelling is labour, so women's creativity is valued as much as practical work."},
    {t:"lang", w:"Middle", k:"“like spinning… thin air”", n:"Simile linking storytelling to a traditional women's craft: spinning thread = plot (the “thread” of a story). “Thin air” = imagination making something from nothing."},
    {t:"tone", w:"Defence", k:"“No one could say the stories were useless”", n:"Understatement (litotes) in a defensive, loyal tone, pre-empting criticism. The speaker is protective of the storyteller."},
    {t:"lang", w:"Ending", k:"stories “hung”… “flew again”… “night”", n:"Extended metaphor: the stories hang upside down by day and fly at night, which suggests bats (the poem never says the word). Magical and mysterious: stories live on beyond the telling."},
    {t:"struct", w:"Voice", k:"collective “we”, known endings", n:"The “we” voice shows a shared community and ritual. Knowing endings by heart shows repetition is comforting, with the tradition handed down."}
  ],
  q: "How does Lochhead present the importance of storytelling in this poem?",
  model: [
    "Lochhead presents storytelling as essential work and as a living tradition that gives meaning to ordinary lives. The poem begins with domestic detail, a “scoured table” and “swept kitchen”, building a semantic field of housework that establishes a poor but proud world. Against this practical background, the blunt statement “her work” insists that telling stories is as real a labour as cleaning or cooking, which elevates the storyteller and suggests that women's creativity deserves respect.",
    "The simile that storytelling is “like spinning” strengthens this idea. Spinning is a traditional women's craft, so the comparison links imagination to practical skill, and “thin air” shows how the storyteller makes something strong from nothing, since the “thread” of a story also means its plot. The tone is defensive and loyal: the understatement that “no one could say the stories were useless” shows the speaker guarding the storyteller from criticism and implies that others do not value her gift.",
    "The ending turns the stories into creatures that “hung” through the day and “flew again” at night. This extended metaphor, which suggests bats, makes the stories mysterious and alive, hidden by day but returning in the dark when the community needs them. The communal “we” suggests that the stories belong to everyone and are passed on, so the poem ends by presenting storytelling as a lasting tradition."
  ]
},
{
  id: "heaney", short: "Heaney", title: "Follower", poet: "Seamus Heaney",
  meta: "Death of a Naturalist, 1966 · in copyright, so paste your own copy below",
  message: "A son remembers admiring his father, a skilled ploughman, and wanting to follow him. In the last stanza the roles reverse: now the father is old and stumbling behind his son. Love, admiration and guilt mix together.",
  themes: ["Father–son relationship", "Admiration and ambition", "Time, ageing and role reversal", "Rural life and tradition"],
  recall: [
    "Father = master ploughman: strong, skilled, majestic. Simile “globed like a full sail” makes him a ship; the son is in his “wake”.",
    "Technical farming words (wing, sock, headrig) show the father's expertise and the son's admiration.",
    "Child = clumsy follower: “nuisance, tripping, falling, yapping”: small and puppy-like, wanting to grow up and plough. Written in 6 stanzas of 4 lines.",
    "Final stanza: “But today” (present tense): the father now stumbles behind the son and “will not go away”. Role reversal with mixed love and irritation."
  ],
  form: "Six quatrains (24 lines) with a steady rhythm, like the regular furrows of a plough. The rhyme is irregular, a mix of full and half rhymes. Stanzas 1 to 5 are in the past tense (the memory) and the last stanza shifts to the present. Run-on lines (enjambment) help the lines move like a plough. The poem is cyclical: the boy followed the father, now the father follows the boy.",
  tone: "Admiring and warm at first, then uneasy, with a mix of love, impatience and guilt at the end.",
  anns: [
    {t:"lang", w:"Stanza 1", k:"“globed like a full sail”", n:"Simile: the father's shoulders are huge and round, like a sail filled with wind. It makes him heroic and strong, as if the farm were a ship. The nautical image continues later."},
    {t:"lang", w:"Stanza 2", k:"“An expert”", n:"A short, blunt sentence of admiration. Technical vocabulary (wing, sock, headrig) shows his precision and the son's wonder at his skill."},
    {t:"sound", w:"Stanza 1", k:"“clicking tongue”", n:"Auditory image: the horses respond to the father's tongue: control, skill, and a comfortable bond between man and animal."},
    {t:"lang", w:"Stanza 4", k:"“hobnailed wake”", n:"Metaphor: the son follows in the father's “wake” as a boat follows a ship (continuing the sail image). Literal and symbolic: the title “Follower”."},
    {t:"tone", w:"Stanza 5", k:"“All I ever did was follow”", n:"The boy's ambition to grow up and plough, to imitate his father's posture, shows hero-worship. The line also sounds frustrated: he could never match him."},
    {t:"struct", w:"Stanza 6", k:"“nuisance, tripping, falling, yapping”", n:"List of verb forms (participles): the clumsy child, like a puppy (“yapping”). Self-deprecating, and it sets up the reversal."},
    {t:"struct", w:"Stanza 6 (last)", k:"“But today… will not go away”", n:"The turning point: “But today” switches to present tense and reverses the roles. “Will not go away” shows ambivalence: love, impatience and guilt as the father now follows the son. Cyclical structure."},
    {t:"ctx", w:"Background", k:"Mossbawn, County Derry", n:"Heaney (b.1939) came from a farming family; his poems explore the pull between rural tradition and becoming a writer. First published in Death of a Naturalist (1966)."}
  ],
  q: "How does Heaney present the relationship between father and son in Follower?",
  model: [
    "Heaney presents the relationship between father and son as one of deep admiration that gradually becomes uncomfortable as the roles reverse. In the opening stanzas the father is described through a simile that his shoulders are “globed like a full sail”. The comparison to a sail makes him strong and almost heroic, a ship driven across the field, and the short blunt sentence “An expert” and the technical farming vocabulary show the son's awe at his skill.",
    "The son is shown by contrast as small and dependent. He follows in his father's “hobnailed wake”, a metaphor which continues the ship image and expresses the title “Follower”, and he longs to grow up and plough. Yet he describes himself as a “nuisance, tripping, falling”, with “yapping” suggesting a puppy; the list of clumsy actions shows how inferior he felt beside such an expert and creates affection through the humour of the memory.",
    "The structure changes everything in the final stanza. The words “But today” move the poem from past to present, and the father now “keeps stumbling” behind his son and “will not go away”. The reversal shows time passing: the strong father is now weak. The phrase “will not go away” is deliberately ambiguous, mixing irritation with love and guilt, because the son is uneasy about his father's dependence and his own success.",
    "Overall, Heaney shows that the bond between parent and child is cyclical, shifting from admiration to responsibility as the years pass."
  ]
},
{
  id: "clarke", short: "Clarke", title: "Lament", poet: "Gillian Clarke",
  meta: "Wales · in copyright, so paste your own copy below",
  message: "A lament (an elegy, like the bugle's Last Post) for the many victims of modern war, inspired by the 1991 Gulf War: animals, nature, people and even language. Each loss is separate, but together they show how far war's damage spreads.",
  themes: ["War and its victims", "Environmental destruction", "Innocence and loss", "Grief and futility"],
  recall: [
    "Title: a “lament” is a song of grief (an elegy); Clarke compares it to a sad military bugle tune.",
    "Written after the 1991 Gulf War; her source images included an oil-covered bird and a soldier burning in a tank.",
    "Structure: a list with every stanza opening “For the…” (anaphora). Each stanza is a different victim, so the losses pile up.",
    "Victims alternate between animals and people (turtle, cormorant, refugee, soldier, dolphins, birds) and the poem ends on abstract losses: “For vengeance, and the ashes of language.” Even words are destroyed."
  ],
  form: "Seven stanzas of three lines, each opening “For the…”. Free verse with no regular rhyme. The repeated “For” works like a litany or funeral prayer, and the pile-up of victims overwhelms the reader. Animals and people alternate (turtle, cormorant, then a refugee and a soldier, then sea creatures and birds), so they suffer together, and the poem ends on abstract losses with no comfort.",
  tone: "Solemn, mournful and quietly angry; restrained language gives dignity to the grief.",
  anns: [
    {t:"struct", w:"Every stanza", k:"“For the…”", n:"Anaphora: every stanza opens “For”, like a funeral prayer or dedication. The list builds a cumulative sense of loss and shows how many victims there are."},
    {t:"lang", w:"Stanza 1", k:"“green turtle with her pulsing burden”", n:"An animal victim first. “Pulsing” = life and heartbeat; “burden” = eggs, the future. “Green” is also the colour of nature. The turtle is innocent and on a natural mission."},
    {t:"lang", w:"Stanza 1", k:"“nest of sickness”", n:"Metaphor: a nest should be safe, but it is “sick”. Pollution (oil) poisons the next generation. Oxymoronic feel."},
    {t:"lang", w:"Stanzas 2–3", k:"the cormorant; the refugee; the soldier", n:"Clarke's source images: an oil-covered bird and a soldier on fire after his tank was bombed. She puts animals and human soldiers on the same level, victims of the same war."},
    {t:"tone", w:"Throughout", k:"restraint", n:"Plain, controlled language with no rhyme. It is serious and dignified; the anger is quiet, which makes the grief more powerful."},
    {t:"struct", w:"Final line", k:"“vengeance, and the ashes of language”", n:"The poem ends with abstract losses. “Ashes” = fire, destruction, cremation; language is destroyed, so we cannot express or understand the horror. “Vengeance” suggests a cycle of revenge. A bleak close."},
    {t:"ctx", w:"Background", k:"1991 Gulf War", n:"A war broadcast live on TV, with images of oil spills and burning vehicles. Clarke (b.1937, Welsh poet) wrote about the wider impact on the environment and people."}
  ],
  q: "How does Clarke make the reader feel the damage caused by war in Lament?",
  model: [
    "Clarke makes the reader feel the damage of war by building a list of victims that grows until it seems endless. The title “Lament” signals grief, like a mournful bugle tune, and the repeated opening “For the…” (anaphora) turns the poem into a kind of litany or funeral prayer. Each stanza adds another loss, so the reader experiences the cumulative weight of war.",
    "Clarke begins with innocent animals, such as the “green turtle with her pulsing burden”. The verb “pulsing” gives the turtle life, and “burden” suggests the eggs and the future, so when the “nest of sickness” appears, the contrast between safety and poison shows how war's pollution destroys the next generation. By placing animals alongside human casualties, such as the burning soldier in her source image, she suggests that war's victims are not only soldiers.",
    "The tone remains restrained and solemn, with no rhyme and plain language, and this control gives the grief dignity and makes the anger more powerful. The final line, “For vengeance, and the ashes of language”, moves from physical victims to abstract ones. “Ashes” suggests complete destruction, and the death of language suggests we have no words left to explain the horror, while “vengeance” hints at a cycle of revenge. The poem ends with no consolation, leaving the reader with a sense of overwhelming loss."
  ]
},
{
  id: "boey", short: "Boey", title: "Report to Wordsworth", poet: "Boey Kim Cheng",
  meta: "Singapore/Australia, 1992 · in copyright, so paste your own copy below",
  message: "A modern speaker “reports” to the Romantic poet Wordsworth, who loved nature, that nature is being destroyed by pollution and human greed. He needs Wordsworth's voice, but the poem ends in despair as even God seems to be dying.",
  themes: ["Environmental destruction", "Human greed", "Loss of nature's beauty", "The lost Romantic ideal", "Despair and urgency"],
  recall: [
    "Apostrophe: speaks directly to Wordsworth (“You should be here”), echoing Wordsworth's own sonnet “London, 1802” (“Milton! thou shouldst be living at this hour”).",
    "Nature is personified as a victim: “laid waste”, “smothered by the smog”; flowers “mute”, birds “few”: silence and extinction.",
    "Form: 14 lines (the length of a sonnet) ending in a rhyming couplet (“sky” / “cry”), though it does not follow a strict sonnet rhyme scheme. “Report” = formal title, emotional content.",
    "Ending: “God is labouring to utter his last cry”: even the divine is dying; bleak, apocalyptic."
  ],
  form: "14 lines, the length of a sonnet, but it does not keep a strict sonnet rhyme scheme. The one clear rhyme comes at the end, in the final couplet (“sky” / “cry”), which gives a bleak final verdict. The direct address (apostrophe) gives urgency, and the formal “report” clashes with the emotional content.",
  tone: "Urgent, bitter and despairing, with a sense of reproach (“should”).",
  anns: [
    {t:"struct", w:"Opening line", k:"“You should be here”", n:"Apostrophe (direct address to Wordsworth). It echoes Wordsworth's own call to Milton in “London, 1802”, tying modern problems to an earlier call for moral renewal. “Should” = reproach and desperation."},
    {t:"lang", w:"Opening", k:"“Nature has need of you”", n:"Personification, with Nature as a person who needs help (capital N). It reverses Wordsworth's idea that Nature is the teacher: now nature depends on humans and poets."},
    {t:"lang", w:"Early lines", k:"“laid waste”, “Smothered by the smog”", n:"Violent, war-like verbs: nature is attacked, suffocated. Sibilance (“smothered… smog”) is harsh and choking. Pollution is shown as killing."},
    {t:"lang", w:"Early lines", k:"“flowers are mute… birds are few”", n:"Silence imagery. Wordsworth's flowers and birds were joyful and alive; these are silent. “Few” hints at extinction. Understatement makes the loss quietly shocking."},
    {t:"lang", w:"Near the end", k:"“the widening in the sky”", n:"The sky is opening up. You can read it as a hint at the damaged ozone layer (an interpretation, not stated). The harm is large-scale and growing. Check the exact line in your copy."},
    {t:"ctx", w:"Middle", k:"Proteus, Triton, Neptune", n:"Classical sea gods appear as powerless against modern pollution. This echoes Wordsworth’s sonnet “The World Is Too Much with Us”, which mentions Proteus and Triton. The old powers of nature cannot save it."},
    {t:"idea", w:"Middle", k:"“insatiate man”", n:"Blames humans: greedy, never satisfied. The old-fashioned adjective echoes Wordsworth's complaint about selfishness and shows humans moving in to consume nature."},
    {t:"struct", w:"Final couplet", k:"“God is labouring to utter his last cry”", n:"The only clear rhyme (“sky” / “cry”) comes in the last two lines, so it works as a final verdict. Even God (the creator, or nature's spirit) is dying: apocalyptic and hopeless. “Labouring” suggests painful effort, like a dying breath."},
    {t:"ctx", w:"Background", k:"Wordsworth & Romanticism", n:"Wordsworth believed nature was a teacher and source of moral good. Boey (b.1965 Singapore, now in Australia) saw rapid urban development; the poem reports on how Romantic hopes failed."}
  ],
  q: "How does Boey Kim Cheng powerfully convey his concern about the destruction of nature in Report to Wordsworth?",
  model: [
    "Boey Kim Cheng conveys his concern by addressing a poet of the past and showing how completely his ideals have failed. The poem opens with the direct address “You should be here”, an apostrophe which creates urgency and echoes Wordsworth's own call to Milton, suggesting that the world again needs a moral voice. The word “should” carries a note of reproach, as if Wordsworth's absence is part of the problem, and the title “Report” sets a formal, official tone that clashes with the emotion of the content.",
    "The destruction of nature is shown through violent personification. Nature is “laid waste”, a phrase from warfare, and “smothered by the smog”, where the sibilance and the verb “smothered” make the pollution seem like a murder. Silence is a key image: the flowers are “mute” and the birds “few”. Where Wordsworth's flowers were alive and joyful, these have lost their voice, and the understatement of “few” is more chilling than a dramatic image.",
    "The form also matters. At 14 lines the poem is sonnet-length, an ordered traditional shape, but it does not keep a strict rhyme scheme, which suggests order breaking down. The one clear rhyme, the final couplet, gives a bleak conclusion: “God is labouring to utter his last cry”. The word “labouring” suggests painful effort, and the death of God suggests that even the spiritual meaning of nature is gone. The poem therefore leaves the reader with despair, and with a stark warning that humans, described as “insatiate”, are destroying what Wordsworth taught us to love."
  ]
}
];

const THEMES = [
  { t: "Nature", p: ["mungoshi", "boey", "clarke", "heaney"] },
  { t: "Family & childhood", p: ["heaney", "blake", "mungoshi"] },
  { t: "Time & change", p: ["heaney", "mungoshi", "boey"] },
  { t: "Power & injustice", p: ["blake", "behn", "clarke"] },
  { t: "Love & relationships", p: ["behn", "heaney"] },
  { t: "War & destruction", p: ["clarke", "boey"] },
  { t: "Work & labour", p: ["mungoshi", "heaney", "lochhead", "blake"] },
  { t: "Memory & storytelling", p: ["lochhead", "heaney"] },
  { t: "Religion & hypocrisy", p: ["blake", "boey"] }
];

// ===== HOW TO ANALYSE (for poems without inline text) =====
const HOW = {
  mungoshi: [
    "Say what is happening in one line: a boy makes a fire and roasts maize at dawn, sharing it with the sun.",
    "Find the shift: the playful, active middle moves to the chant-like “one for the sun, one for me”, then to the darker last image.",
    "Pick three techniques: personification and simile (the sun as a late guest), repetition and rhythm (the chant), metaphor (the cobs as skeletons).",
    "Finish with the point: a joyful, equal bond between a child and nature, but time passes and nothing lasts."
  ],
  lochhead: [
    "Say what is happening in one line: a woman tells stories in a plain kitchen, and the poem insists this is real work.",
    "Find the shift: from the physical, domestic day (table, floor, daylight) to the magical night when the stories “fly”.",
    "Pick three techniques: domestic imagery (semantic field of housework), simile (spinning), extended metaphor (stories that hang by day and fly at night).",
    "Finish with the point: storytelling is valuable, creative labour that holds a community together."
  ],
  heaney: [
    "Say what is happening in one line: a son remembers admiring his ploughman father, and then sees their roles reverse.",
    "Find the shift: “But today” in the last stanza changes the tense from past to present and reverses who is following.",
    "Pick three techniques: simile and ship imagery (father as a sail, son in his wake), technical vocabulary (expertise), list of verbs (clumsy child).",
    "Finish with the point: the parent–child bond is cyclical, and love, admiration and guilt are mixed together."
  ],
  clarke: [
    "Say what is happening in one line: the speaker mourns the many victims of war, one stanza at a time.",
    "Find the structure: every stanza opens with “For the…”, so the losses build. Animals and people alternate, and the last stanza ends on abstract losses.",
    "Pick three techniques: anaphora (the repeated “For”), imagery of innocent victims (turtle, eggs, soldier), the final abstract image (“ashes of language”).",
    "Finish with the point: war’s damage spreads far wider than the battlefield, and it ends in silence."
  ],
  boey: [
    "Say what is happening in one line: a modern speaker calls on Wordsworth to see how badly nature has been damaged.",
    "Find the structure: 14 lines (sonnet length) with a final rhyming couplet. The couplet delivers a bleak verdict.",
    "Pick three techniques: apostrophe (“You should be here”), personification and violent verbs (nature laid waste), silence imagery (mute flowers, few birds).",
    "Finish with the point: human greed is destroying nature, and the Romantic hope that nature will teach us is failing."
  ]
};
POEMS.forEach(function(p){ if (!p.how && HOW[p.id]) p.how = HOW[p.id]; });
