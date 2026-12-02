// ===== UNIVERSAL PHRASE BANK =====
const PHRASES = [
  { g: "1. Small universal phrases (use anywhere)", i: [
    "This suggests that…", "This implies…", "This creates a sense of…", "This emphasises…", "This highlights…",
    "This reinforces the idea that…", "This reveals…", "This conveys…", "This evokes…", "This reflects…",
    "which makes the reader feel…", "which shows…", "which allows the reader to…", "thereby…", "as a result…",
    "in other words…", "in particular…", "in this way…", "as if…", "almost as though…"
  ]},
  { g: "2. Starting a paragraph (topic sentences)", i: [
    "[Writer] presents [idea] as…", "[Writer] explores the theme of… through…", "From the outset, [writer] establishes…",
    "In the opening stanza, …", "At the turning point of the poem, …", "By the end of the poem, …",
    "A key idea in this extract is…", "[Writer] makes this moment significant by…", "A striking aspect of… is…",
    "[Writer] uses [technique] to portray…", "One way [writer] conveys… is through…", "Early in the novel, …"
  ]},
  { g: "3. Bringing in evidence", i: [
    "This is shown when…", "This is evident in the phrase “…”", "For example, the phrase “…” suggests…",
    "The use of “…” indicates…", "The writer’s choice of the word “…” …", "This is reinforced by…",
    "The image of “…” …", "Through the line “…”, …", "The phrase “…” stands out because…"
  ]},
  { g: "4. Analysis: meaning (what a word suggests)", i: [
    "The word “…” connotes…", "The verb “…” suggests that…", "The adjective “…” gives the impression that…",
    "The noun “…” implies…", "The connotations of “…” include…", "The word “…” has negative/positive connotations of…",
    "It can be interpreted as…", "This could symbolise…", "On the surface, …, but beneath this…",
    "This hints at a deeper idea of…", "This links to the idea that…"
  ]},
  { g: "5. Analysis: effect on the reader", i: [
    "This makes the reader feel…", "The reader is encouraged to sympathise with…", "This leaves the reader feeling…",
    "The reader is shocked/uneasy/moved by…", "This draws the reader in…", "This prompts the reader to question…",
    "This creates tension / a sinister atmosphere / a peaceful mood", "This forces the reader to confront…",
    "The reader senses that…", "The effect is to make the reader…"
  ]},
  { g: "6. Zoom: unpacking one word", i: [
    "Zooming in on the word “…”, …", "The word “…” is particularly powerful because…", "The choice of “…” rather than “…” suggests…",
    "The verb “…” is significant as it implies…", "“…” carries connotations of…", "Had the writer chosen “…”, the effect would be…",
    "The sound of the word “…” (harsh/soft) adds to…", "The word “…” is repeated, which stresses…"
  ]},
  { g: "7. Naming methods", i: [
    "The simile “…” compares… to…", "The metaphor “…” presents… as…", "Personification gives… human qualities, suggesting…",
    "The contrast between… and… highlights…", "Repetition of “…” emphasises…", "The semantic field of… builds…",
    "Alliteration / sibilance / plosives create…", "Enjambment lets the idea run on, showing…", "The caesura (pause) creates…",
    "The rhetorical question encourages…", "Irony is used to show…", "Juxtaposition places… beside… to show…",
    "The imagery of… appeals to the senses of…", "The listing of… builds…", "The short sentence creates impact…",
    "Foreshadowing hints at… later in the text", "A motif of… recurs throughout"
  ]},
  { g: "8. Structure and form (poetry and prose)", i: [
    "The poem is structured in… stanzas, which…", "There is a turning point (volta) at…", "The shift in tone from… to… shows…",
    "The change in tense from past to present suggests…", "The regular rhyme / rhythm creates a sense of…",
    "The irregular structure / free verse reflects…", "The final line leaves the reader with…", "The opening line sets up…",
    "The poem is cyclical, returning to…", "The poem builds to a climax in…", "The structure mirrors the idea of…",
    "The narrative moves from… to…", "The use of a third-person narrator creates…"
  ]},
  { g: "9. Tone, mood and attitude", i: [
    "The tone is… (bitter / mournful / playful / reflective / urgent)", "The speaker sounds…", "There is a sense of…",
    "The atmosphere shifts from… to…", "The speaker’s attitude to… is…", "The mood is ominous / sombre / uplifting",
    "A tone of nostalgia / regret / anger runs through…", "The writer’s attitude is critical / admiring / ironic"
  ]},
  { g: "10. Writer’s intention and context", i: [
    "[Writer] criticises / exposes / challenges / celebrates…", "[Writer] warns the reader that…", "[Writer] wants the reader to question…",
    "The writer’s purpose may be to…", "In the context of…, this suggests…", "Written in…, the poem reflects concerns about…",
    "[Writer] may be commenting on…", "This reflects the values of the time…", "[Writer]’s message is that…"
  ]},
  { g: "11. Developing and alternative ideas", i: [
    "Furthermore, …", "In addition, …", "Moreover, …", "Similarly, …", "In contrast, …", "However, …", "Alternatively, …",
    "This could also suggest…", "Another interpretation is that…", "Perhaps…", "It could be argued that…",
    "Although…, it is also true that…", "While on the one hand…, on the other…", "This is further developed when…"
  ]},
  { g: "12. Linking back to the question (the L in PEMAZL)", i: [
    "This is significant because…", "This links to the idea that…", "Therefore, [writer] presents… as…", "This reinforces the central theme of…",
    "This contributes to the overall message that…", "Ultimately, this shows that…", "This is crucial to understanding…",
    "This connects to the earlier idea of… in [stanza/chapter]", "As a result, the reader understands…"
  ]},
  { g: "13. Introductions and conclusions", i: [
    "In [title], [writer] explores the idea of…", "[Writer] presents… in order to…", "This is achieved through…",
    "Overall, [writer] presents…", "Ultimately, [writer] suggests that…", "The poem/novel therefore leaves the reader with…",
    "In conclusion, the writer’s use of… reveals…", "The final impression is that…", "Taken together, these methods show…"
  ]},
  { g: "14. Poetry words to drop in", i: [
    "speaker / persona", "stanza / quatrain / couplet", "volta (turning point)", "enjambment", "caesura", "rhyme scheme", "free verse",
    "imagery", "extended metaphor / conceit", "apostrophe (direct address)", "anaphora (repeated openings)", "refrain", "elegy / lament",
    "semantic field", "personification", "oxymoron", "irony", "tone", "juxtaposition", "symbol"
  ]},
  { g: "15. Novel words (Things Fall Apart)", i: [
    "protagonist / tragic hero", "fatal flaw (hamartia)", "hubris (excessive pride)", "narrative voice / omniscient narrator",
    "foreshadowing", "symbolism", "motif", "setting", "proverb / oral tradition", "colonialism / imperialism", "clash of cultures",
    "tradition vs change", "masculinity / femininity", "fate / free will", "irony (dramatic or situational)", "tragedy", "climax"
  ]},
  { g: "16. Reading paper: comprehension and summary", i: [
    "The text states that…", "This implies that the writer feels…", "The writer’s attitude is…", "According to the text, …",
    "also / in addition / as a result / therefore", "whereas / although / however", "consequently / meanwhile / finally",
    "The word means… in this context", "In other words, …", "the main reason is…", "the main advantage/disadvantage is…"
  ]},
  { g: "17. Reading paper: writer’s effects", i: [
    "The word “…” suggests…, creating a sense of…", "The verb “…” portrays… as…, which makes the reader feel…",
    "The image of “…” is effective because…", "The writer builds a sense of… through…", "The short/long sentence creates…",
    "The list of… creates momentum", "The sensory detail of “…” helps the reader to visualise…", "This creates an atmosphere of…",
    "The tone shifts to…, showing…", "The contrast between… and… emphasises…"
  ]},
  { g: "18. Upgrade words (swap the weak ones)", i: [
    "shows → illustrates / reveals / conveys / portrays", "says → states / asserts / declares / suggests", "good → effective / powerful / striking / vivid",
    "bad → negative / harmful / sinister / bleak", "sad → mournful / sorrowful / melancholic", "scary → menacing / ominous / threatening",
    "big → immense / overwhelming / vast", "makes you feel → evokes / provokes / stirs", "shows that → highlights that / underlines that",
    "important → significant / crucial / central", "uses → employs / adopts / deploys", "a lot → numerous / a wide range of"
  ]}
];
