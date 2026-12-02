// ===== THINGS FALL APART DATA =====
const TFA_PARTS = [
  { id: 1, name: "Part One: Umuofia (Ch 1–13)", note: "Okonkwo rises. Igbo life is shown as rich and complete.", chapters: [
    [1, "Okonkwo and his father", "We meet Okonkwo, famous for throwing Amalinze the Cat. His father Unoka was lazy, musical and in debt, and Okonkwo's whole life is driven by the fear of being weak like him.", ["Masculinity", "Pride"]],
    [2, "Ikemefuna arrives", "A night crier calls the clan together. Mbaino must give a boy and a virgin as payment for killing an Umuofian woman. Ikemefuna is put in Okonkwo's care.", ["Tradition", "Family"]],
    [3, "How Okonkwo rose", "Okonkwo's backstory: Unoka's debts and his visit to the Oracle, and Okonkwo's hard climb from nothing, borrowing seed yams and working relentlessly.", ["Masculinity", "Pride"]],
    [4, "Week of Peace broken", "Okonkwo beats his wife Ojiugo during the sacred Week of Peace and is punished by the priest. Ikemefuna settles in; Okonkwo is hard on Nwoye, who prefers stories.", ["Repression", "Tradition"]],
    [5, "Feast of the New Yam", "The festival of the New Yam. Okonkwo is angry and fires his gun at his wife Ekwefi (he misses). His temper puts the family in danger.", ["Family", "Pride"]],
    [6, "Wrestling match", "A village wrestling contest, with community and tradition on show; Ekwefi watches and we see the clan's pride in strength.", ["Tradition", "Masculinity"]],
    [7, "Ikemefuna's death", "After three years the Oracle says Ikemefuna must die. Okonkwo joins and strikes the killing blow when the boy cries out to him as “father”, because he is afraid of seeming weak. Nwoye feels something break.", ["Masculinity", "Family", "Religion"]],
    [8, "Okonkwo's guilt", "Okonkwo is depressed and cannot eat or sleep. Obierika says he should not have taken part. Okonkwo's bride-price talks for Obierika's daughter go on.", ["Family", "Masculinity"]],
    [9, "Ezinma's illness", "Ezinma, Okonkwo's favourite child, is ill with fever. Ekwefi lost many babies (believed to be an ogbanje spirit-child). Ezinma recovers and Okonkwo shows rare tenderness.", ["Family", "Religion"]],
    [10, "The egwugwu court", "The clan's justice system: masked egwugwu (ancestral spirits) judge a case of a husband beating his wife. A fair, orderly legal system.", ["Tradition"]],
    [11, "Chielo and Ezinma", "The priestess Chielo takes Ezinma to the Oracle at night. Ekwefi follows and Okonkwo follows with a machete; Ezinma is returned safely. Ekwefi tells folktales.", ["Religion", "Family"]],
    [12, "Bride-price feast", "The uri ceremony for Obierika's daughter, with the bride-price discussion and community feasting: customs and generosity.", ["Tradition", "Family"]],
    [13, "The fatal accident", "At Ezeudu's funeral Okonkwo's gun explodes and kills Ezeudu's young son. The crime is accidental (“female”), but he is exiled for seven years and his compound is destroyed.", ["Tradition", "Pride"]]
  ]},
  { id: 2, name: "Part Two: Exile in Mbanta (Ch 14–19)", note: "Okonkwo is in his motherland; the first cracks of change appear.", chapters: [
    [14, "Mother's land", "Okonkwo's family flees to his mother's village, Mbanta. His uncle Uchendu welcomes them and explains that a mother is supreme, and that Okonkwo must not despair. Okonkwo feels shame at being in a “female” place.", ["Family", "Masculinity"]],
    [15, "News of Abame", "Obierika visits and tells him the white man has come: Abame was destroyed after killing a white man on an iron horse (bicycle). A warning of colonialism.", ["Colonialism"]],
    [16, "Missionaries arrive", "Missionaries come to Mbanta. They speak through an interpreter, and some people mock them. Nwoye is drawn to the hymns and the new religion.", ["Religion", "Colonialism"]],
    [17, "The Evil Forest", "The clan gives the church the Evil Forest, expecting them to die. When nothing happens, people begin to doubt their gods and join the church.", ["Religion", "Tradition"]],
    [18, "Nwoye leaves", "The church welcomes outcasts (osu) and mothers of twins. Nwoye joins the missionaries and Okonkwo's anger explodes; Nwoye leaves home.", ["Family", "Religion", "Masculinity"]],
    [19, "Farewell feast", "Okonkwo's last year in exile. He gives a feast for Mbanta kinsmen, and Uchendu warns the clan about the white men, saying disaster is coming.", ["Tradition", "Colonialism"]]
  ]},
  { id: 3, name: "Part Three: Return and fall (Ch 20–25)", note: "Colonial control spreads; Okonkwo's tragedy.", chapters: [
    [20, "Return to Umuofia", "Okonkwo returns to a changed village: the church, a school and a trading store. Obierika explains the white man divided the clan from within.", ["Colonialism", "Tradition"]],
    [21, "Mr Brown and Akunna", "The missionary Mr Brown is respectful and talks with the elder Akunna about religion. Brown builds a school and hospital, but falls ill and leaves.", ["Religion", "Colonialism"]],
    [22, "Reverend Smith", "Mr Smith is strict and intolerant. Enoch unmasks an egwugwu (a grave offence), and the egwugwu destroy the church in revenge.", ["Religion", "Colonialism", "Tradition"]],
    [23, "The arrests", "The District Commissioner tricks Okonkwo and five leaders into a meeting, arrests them, shaves their heads, and humiliates them until the clan pays a fine.", ["Colonialism", "Pride"]],
    [24, "The clan meeting", "The leaders are freed and the clan meets to decide on war. Court messengers arrive to stop the meeting; Okonkwo kills the head messenger. The clan lets the others escape, so Okonkwo realises Umuofia will not fight.", ["Masculinity", "Tradition", "Colonialism"]],
    [25, "Okonkwo's end", "The Commissioner arrives and finds that Okonkwo has taken his own life. Obierika accuses the Commissioner of driving him to it. The Commissioner thinks only of the “paragraph” Okonkwo will get in his book.", ["Colonialism", "Pride", "Masculinity"]]
  ]}
];

const TFA_THEMES = [
  { t: "Tradition", d: "Igbo customs (Week of Peace, egwugwu courts, bride-price, festivals) are shown as organised and meaningful, which makes their loss tragic.", ev: "Ch 10 egwugwu justice · Ch 12 bride-price · Ch 22 church burned for the egwugwu insult" },
  { t: "Masculinity", d: "Okonkwo equates manhood with strength and violence, and despises anything “female”. This pushes him to cruelty.", ev: "Ch 1 fear of weakness · Ch 7 kills Ikemefuna · Ch 14 shame in his motherland · Ch 24 kills the messenger" },
  { t: "Colonialism", d: "White missionaries and the government divide the clan from within, with religion first, then law and trade.", ev: "Ch 15 Abame · Ch 17 Evil Forest · Ch 23 arrests · Ch 25 the Commissioner's book" },
  { t: "Family", d: "Okonkwo's relationships with his sons (Nwoye) and daughter (Ezinma) show his harshness and hidden tenderness.", ev: "Ch 4 Nwoye · Ch 7 Ikemefuna · Ch 9 Ezinma · Ch 18 Nwoye leaves" },
  { t: "Pride", d: "Okonkwo's great pride makes him successful but also stubborn and unable to adapt.", ev: "Ch 3 his rise · Ch 13 exile · Ch 24 refusing to accept change" },
  { t: "Repression", d: "Okonkwo represses emotion and gentleness, because showing feeling feels weak. The clan also represses outcasts.", ev: "Ch 7–8 guilt · Ch 18 outcasts join the church" },
  { t: "Religion", d: "Igbo religion (Oracle, ancestors, gods) is respected, while Christianity offers hope to outcasts and the unhappy.", ev: "Ch 11 Chielo · Ch 16–17 missionaries · Ch 21 Mr Brown and Akunna · Ch 22 Smith" }
];

const TFA_CHARS = [
  ["Okonkwo", "Proud, hard-working, violent warrior; driven by fear of becoming like his father; tragic hero who cannot adapt."],
  ["Unoka", "Okonkwo's father: lazy, musical, in debt; called agbala (a man without titles, “woman”). The shadow behind Okonkwo's fear."],
  ["Nwoye", "Okonkwo's eldest son: gentle, loves stories; torn by Ikemefuna's death and drawn to Christianity."],
  ["Ikemefuna", "The boy given to Umuofia; becomes like a son and is killed with Okonkwo's hand."],
  ["Ezinma", "Okonkwo's favourite child; clever and strong; he wishes she had been a boy."],
  ["Obierika", "Okonkwo's close friend; thoughtful and questioning; sees the clan's loss clearly."],
  ["Uchendu", "Okonkwo's maternal uncle in Mbanta; wise, kind, teaches the value of the “mother”."],
  ["Mr Brown / Rev. Smith", "Two missionaries: Brown is tolerant and builds bridges; Smith is strict and provokes conflict."],
  ["District Commissioner", "Represents British colonial power: arrogant and dismissive; turns Okonkwo into a paragraph."]
];

// Very short phrases only. Always check against your own copy.
const TFA_QUOTES = [
  ["Ch 1", "“the fear of failure and of weakness”", "Okonkwo's driving motivation: fear, not courage. Links to Masculinity / Pride."],
  ["Ch 7", "“afraid of being thought weak”", "Why he kills Ikemefuna: pride beats love. Turning point of his character."],
  ["Ch 7", "“My father, they have killed me!”", "Ikemefuna calls Okonkwo “father”: emotional climax and his betrayal."],
  ["Ch 14", "“Mother is Supreme”", "Uchendu's lesson: women's value; contrasts with Okonkwo's view of masculinity."],
  ["Ch 16", "“the poetry of the new religion”", "Why Nwoye is drawn to Christianity: emotional comfort that his father's world lacks."],
  ["Ch 20", "“put a knife on the things that held us together”", "Obierika explains how the white man divided the clan. Colonialism as a destroyer."],
  ["Ch 25", "“buried like a dog”", "Obierika's rage: the clan's great man is dishonoured; tragedy of lost respect."],
  ["Ch 25", "“Pacification of the Primitive Tribes of the Lower Niger”", "The Commissioner's book title: ironic, patronising colonial attitude; Achebe's final judgement."]
];

const TFA_MODEL_NOVEL = {
  q: "How does Achebe present Okonkwo's fear of weakness in the novel?",
  paras: [
    "Achebe presents Okonkwo's fear of weakness as the force that drives both his success and his destruction. In Chapter 1 the narrator explains that his life is dominated by “the fear of failure and of weakness”, and the choice of “fear” in place of courage suggests that his strength is really a defence. This fear comes from his father Unoka, who was lazy and in debt, so Okonkwo's rise is partly a reaction against what he was ashamed of.",
    "The fear shapes how he treats his family. He rules his household harshly and beats his wives, and he is angry at Nwoye for liking stories, which he sees as feminine. The most important example is the killing of Ikemefuna in Chapter 7. Okonkwo takes part even though the boy calls him “father”, because he is “afraid of being thought weak”. Achebe uses this moment to show pride overpowering love, and the result is that Nwoye's heart turns away from him.",
    "Achebe also shows the cost of this fear. When Okonkwo is exiled in Mbanta he feels ashamed to live in his motherland, which shows how deeply he links weakness with the “female”, but Uchendu teaches him that the mother is supreme. In Chapter 24 he kills the messenger because he cannot accept that his clan will not fight, and he is left isolated.",
    "Overall, Achebe presents Okonkwo as a tragic hero whose fear of weakness leads to his downfall, and the narrative suggests that rigid ideas of masculinity can be as damaging as colonial force."
  ]
};

const TFA_MODEL_EXTRACT = {
  q: "Extract style: How does Achebe make the killing of Ikemefuna (Chapter 7) powerful?",
  paras: [
    "Achebe makes the killing powerful by building tension and then letting emotion break through at the climax. Before the killing, the clan walks Ikemefuna out into the quiet countryside, and the calm, ordinary journey creates a foreboding atmosphere because the reader knows the boy has been condemned. Ikemefuna's innocence is emphasised, since he thinks he is going home to his mother, which makes the betrayal more painful.",
    "The turning point is the boy's cry of “My father, they have killed me!”. By calling Okonkwo “father”, Ikemefuna exposes the human relationship that the clan's law is destroying, and the exclamation mark gives the line a raw sense of panic and trust. Okonkwo's response, to cut him down because he is “afraid of being thought weak”, shows pride overpowering love, and the narrator's plain tone makes the action even more shocking.",
    "The effect on the reader is horror and sympathy. We see that Okonkwo's greatest flaw is his fear of weakness, and Nwoye's reaction, feeling something give way inside him, foreshadows the family's collapse. The event is therefore the point at which Okonkwo's tragedy begins."
  ]
};

const TFA_METHOD = [
  ["Intro (3 sentences)", "1) Answer the question directly. 2) Name the writer's main method/technique. 3) State your big idea about the theme/character."],
  ["Paragraph = TEEAL", "Topic sentence · Evidence (a very short quote) · Method (name the technique) · Analysis (word → effect → feeling → bigger meaning) · Zoom into one word · Link back to the question."],
  ["Conclusion (3 sentences)", "1) Sum up your argument in new words. 2) Link to Achebe's message. 3) Final thought on Okonkwo / the clan."],
  ["Extract questions", "The teacher's four types: theme, atmosphere, character, effect on the reader. Always begin with what the extract shows, then how the language works."]
];
