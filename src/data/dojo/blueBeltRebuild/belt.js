// Belt-level reader content for the Blue Belt: overview essay, Read Grid and capstone.
// Build notes live in notes/blue-belt-coverage-map.md and notes/blue-belt-moves.md.

export const BLUE_OVERVIEW = {
  eyebrow: "Blue Belt",
  question: "What is happening in them?",
  sections: [
    {
      paragraphs: [
        "Every conversation carries two streams of information. One is what the other person says: the request, the account, the objection, the agreement. The other is everything that travels alongside it: the pause before the answer, the hand that drifts to the neck when one topic comes up, the pronoun that disappears from one part of a story, the need the person keeps steering back toward, the concern their sudden coldness points to. Most people attend to the first stream and register the second only as a vague impression, a sense that something was off or that the meeting went well. Blue Belt trains the second stream into something you can observe, record and check.",
        "The belt's question is narrow on purpose. It does not ask what the person is like in general, whether they are lying, or how to get them to agree. It asks **what is happening in them, here, in response to this**. That question has answers you can test. The larger questions mostly do not, and the habit of reaching for them is the most common way that reading people goes wrong.",
      ],
    },
    {
      heading: "Where this belt sits",
      paragraphs: [
        "White Belt taught you to hold your ground while pressure is applied: to notice tactics as they are used on you, to know your own hooks and fallbacks, and to stay yourself while the room heats up. Blue Belt turns the same attention outward. Brown Belt will use what you read to influence and negotiate, and Black Belt will integrate all three. The order matters. You cannot read someone accurately while you are bracing against them, which is why White came first, and you cannot influence well what you have not read, which is why Blue comes before Brown.",
        "This belt is about reading only. It contains no scripts for moving anyone and no techniques for answering what you find. Where a read leads naturally to action, the belt stops at the read and, at most, a neutral question whose only purpose is to test it. What to do with an accurate read is Brown Belt's subject.",
      ],
    },
    {
      heading: "Three rules that govern every read",
      paragraphs: [
        "**A read is a hypothesis, never a verdict.** Behavior reflects internal states only loosely and indirectly. The same folded arms can mean a cold room, a long habit, a sore shoulder or a defensive reaction to the last sentence. Every read in this belt is written as a claim that could be wrong, together with the observation that would show it wrong.",
        "**Baseline before cue.** A behavior means something only against what this person normally does under similar conditions. A blink rate, a speaking pace or a level of formality that would be alarming in one person is ordinary in another. Before you interpret anything, you learn what ordinary looks like for the person in front of you.",
        "**Clusters before single signs.** No single gesture, word or expression reliably signals any one thing. What carries information is a change from baseline that shows up in several independent channels at once, close in time to an identifiable stimulus. One cue is a question. A cluster tied to a topic is a lead worth testing.",
        "Before any of this, there is one more condition, carried forward from White Belt: zero yourself first. Your own arousal changes what you see and changes how the other person behaves. A reader who arrives tense finds tension everywhere and often produces it.",
      ],
    },
    {
      heading: "The path through the belt",
      paragraphs: [
        "The belt climbs in six modules, from the raw signal to the assembled profile. **Module 1** establishes the method: how to take a baseline, what counts as a cluster, what the research says cues can and cannot reveal, how cultural and professional display rules shape what a face is allowed to show, and how to score a cluster on a structured table instead of trusting an impression. **Module 2** reads the body channel by channel: the eyes, the face, the hands, arms and torso, and the legs and feet, which many readers ignore and which often move first. **Module 3** reads the voice and the words: timing and pitch under load, the verbal patterns of a strained answer, the distance people put into their pronouns, and the adjectives and sensory words they choose.",
        "The second half of the belt moves from signals to what sits behind them. **Module 4** reads needs in other people: the social needs you mapped in yourself during White Belt, now heard in someone else's stories and complaints, together with how they make decisions, where they place control, and how steady they are. **Module 5** reads what a person is actually after in a dispute or a decision: the interests under a stated position, the core concerns that flare into emotion, and the people and roles standing behind the person at the table. **Module 6** assembles everything into a fast profile, marks what minutes can and cannot show, teaches you to check a read without steering it, and ends by turning the lens around: how to recognize when someone is reading, pacing or priming you.",
      ],
    },
    {
      heading: "The 3-Minute Profiling Matrix",
      paragraphs: [
        "Each module fills one line of a single page, the **3-Minute Profiling Matrix**. Module 1 supplies the baseline and the first clusters with their stimulus. Module 2 adds the body channels, Module 3 the voice and words, Module 4 the need, decision style, locus and stability, and Module 5 the position, interests, concerns and constituents. Module 6 adds the last and most important line: what you checked, how you checked it, and what changed. A matrix without that line is a guess written neatly.",
        "The name promises speed, and speed does come with practice, but the page is built to slow you down at the right moments. It forces you to write the baseline before the cue, the stimulus before the meaning, and the test before the conclusion.",
      ],
    },
    {
      heading: "At work and in your personal life",
      paragraphs: [
        "The examples in this belt come from the settings where these methods were developed: interviews and interrogations, sales calls, hiring, clinical consultations, management meetings and negotiations. The same signals appear at a family dinner or in a disagreement with a partner, and the belt uses those settings too, above all where someone close to you is applying pressure. Reading in personal life follows the same rules and needs more care with them, because familiarity makes people confident and confidence makes them skip the baseline.",
      ],
    },
    {
      heading: "How the belt is tested",
      paragraphs: [
        "The capstone asks for three reads, one rehearsed and two live, each producing a completed matrix. Two of them target the patterns from White Belt's second module that you will meet most often in other people: the Diplomat, who reads the room for approval and goes quiet to keep the peace, and the Expert, who reads for errors and defends precision. Passing does not require a perfect hit rate. It requires that every read was written as a hypothesis, checked, and corrected where it was wrong.",
      ],
    },
  ],
};

// The Read Grid: how a reader at each action logic tends to read other people.
// Stage names follow White Belt Module 2.
export const BLUE_READ_GRID = {
  intro:
    "Your own action logic shapes what you notice in other people. Each row shows what a reader at that logic tends to read for, where it is strong, what it misses, and one practice that widens it. Mark three rows for yourself: your home base, where you go under pressure, and the row you sometimes reach. Use the shadow of your home base as a warning before an important read.",
  stages: [
    {
      n: "Opportunist",
      reads: "Reads for advantage",
      strength: "Quick to spot threats and openings.",
      shadow: "Reads people only for what can be taken or defended.",
      inner: "Inner question: what can I get here?",
      move: "Notice one need someone has that does nothing for you.",
    },
    {
      n: "Diplomat",
      reads: "Reads for approval",
      strength: "Fast at sensing mood and approval in the room.",
      shadow: "Reads to avoid friction and mistakes politeness for agreement.",
      inner: "Inner question: are they upset with me?",
      move: "Name what they need, not what they think of you.",
    },
    {
      n: "Expert",
      reads: "Reads for errors",
      strength: "Precise: catches inconsistencies, weak reasoning and verbal leakage.",
      shadow: "Reads content, not need; diagnoses people and misses the emotional room.",
      inner: "Inner question: what is wrong with what was just said?",
      move: "For every flaw you spot, name one need behind it.",
    },
    {
      n: "Achiever",
      reads: "Reads for interests",
      strength: "Reads goals, interests and decision drivers; sees the path to a decision.",
      shadow: "Instrumental: the person becomes a means to the outcome.",
      inner: "Inner question: what will get them to agree?",
      move: "Read one thing about them that has nothing to do with your goal.",
    },
    {
      n: "Individualist",
      reads: "Reads their frame",
      strength: "Reads each person's model of reality from inside it.",
      shadow: "Over-understands: explains behavior away by understanding its motive.",
      inner: "Inner sentence: from where they stand, it makes sense.",
      move: "Once you understand the motive, still judge the behavior.",
    },
    {
      n: "Strategist",
      reads: "Reads the system",
      strength: "Reads the pattern between people, the concern that was hit, and their own part in real time.",
      shadow: "Sees more than others want named and assumes they are ready to hear it.",
      inner: "Inner sentence: this looks like a status problem, not a money problem.",
      move: "Hold the systemic read as a hypothesis and look for the observation that would break it.",
    },
    {
      n: "Construct-Aware",
      reads: "Reads the reading itself",
      strength: "Sees how expectation and projection shape every read, including your own.",
      shadow: "Trusts no read enough to act on it.",
      inner: "Inner sentence: notice what I am assuming about you.",
      move: "Hold the read lightly, and check it.",
    },
  ],
};

export const BLUE_CAPSTONE = {
  intro:
    "You earn Blue Belt with three reads: one rehearsed, two live. Each produces a completed 3-Minute Profiling Matrix, and each has pass criteria you can observe, so the result does not depend on how sure you felt.",
  tests: [
    {
      id: "t1",
      name: "1. The rehearsed read",
      setting:
        "A 10-minute conversation with a trusted friend, or with the practice partner, playing a counterpart with a hidden need and a Diplomat pattern under pressure",
      pass:
        "Baseline written in the first two minutes. At least one cluster recorded with its stimulus and the channels involved. Need, decision style and one core concern written as hypotheses. One neutral checking question asked, and the read confirmed or corrected in writing.",
    },
    {
      id: "t2",
      name: "2. Live at work",
      setting:
        "One real work conversation with a colleague or counterpart who shows an Expert pattern: reading for errors, defending precision",
      pass:
        "A completed matrix written within an hour: baseline, clusters with stimulus, need, decision style, position and interests. At least one read written so that it could be proven wrong, and a note of what later showed it right or wrong.",
    },
    {
      id: "t3",
      name: "3. Live in personal life",
      setting:
        "One real conversation in which someone close to you presses you for something",
      pass:
        "Their baseline noted before the request. The sequence leading up to the ask recorded (warmth, mirroring, priming or pressure, if present). The need or concern behind the request written as a hypothesis and checked with one neutral question. No reply given until the read is written.",
    },
  ],
  debriefPrompt:
    "Which read was wrong and how you found out; which channel you rely on too much; which line of the matrix you most often leave blank.",
  ready:
    "**You're ready for Brown Belt** when all three reads pass and your matrices show the habit of checking, not a perfect hit rate. Failing a test is not failing the belt. It means repeating one module and reading again.",
  artifacts:
    "Blue Belt artifacts you carry forward: baseline sheets, scored cluster logs, the body and voice logs, needs and decision-map notes, interests sheets, and your completed 3-Minute Profiling Matrices.",
};

// Pocket tools for a fast read, worded to match Module 6, Part 1.
export const BLUE_QUADRANT_PANEL = {
  subtitle: "Pocket Tools · The Six-Minute Profile",
  title: "The Quadrant, the Behavior Compass and the Path to a Fast Read",
  overview:
    "Two recording tools hold the whole belt on one page. The Quadrant narrows attention to four channels at a time; the Behavior Compass holds the finished profile. Fill them in this order: initial observations first, then marks for change, then a circle around any mark whose cause you can name.",
  quadrant: {
    heading: "1 · The Quadrant",
    desc: "Draw a plus sign about the size of a sticky note. Each box holds one channel you have chosen to watch in this conversation. This is the standard starting set; swap a channel out once it no longer takes effort to notice.",
    cells: [
      {
        code: "Df",
        label: "Digital flexion",
        detail: "Write F when the fingers curl inward and E when they extend. Circle the letter if you know which topic produced it.",
      },
      {
        code: "Nds",
        label: "Needs",
        detail: "Two-letter codes for the need you hear: SI significance, AP approval, AC acceptance, IN intelligence, PI pity, ST strength.",
      },
      {
        code: "Dec",
        label: "Decision map",
        detail: "The same codes for decision style: DE deviance, NO novelty, SO social, CO conformity, IN investment, NE necessity.",
      },
      {
        code: "Lp",
        label: "Lips",
        detail: "C for compression, I for object insertion (a pen or finger brought to the mouth). Arrows for a blink rate that speeds or slows.",
      },
    ],
  },
  compass: {
    heading: "2 · The Behavior Compass",
    items: [
      { code: "Decision", desc: "Which of the six decision styles shows in how they explain their last choice." },
      { code: "Gesture side", desc: "The side toward which they gesture or look when recalling pleasant material. Practitioner observation, not tested work." },
      { code: "Senses", desc: "Seeing, hearing or feeling words. Weak research support; record it, weight it lightly." },
      { code: "Pronouns", desc: "s for self, t for team, o for others: whose story they tell." },
      { code: "Locus", desc: "Internal or external: whether outcomes are explained by effort or by luck and other people." },
      { code: "Needs", desc: "The one or two needs the talk returns to, each with the fear it inverts." },
    ],
  },
  phases: {
    heading: "3 · The path to six minutes",
    steps: [
      {
        phase: "Visual phase",
        detail: "Build observation through the Quadrant, four behaviors at a time or fewer, for at least two months. Add a behavior only when the last one runs without effort.",
      },
      {
        phase: "Audio phase",
        detail: "Build listening: pronouns, adjectives and sensory words, practised on interviews and podcasts with the eyes closed, then layered back onto live talk.",
      },
      {
        phase: "The check",
        detail: "Where the source turns the profile into changed language, this belt tests it instead: one neutral question that could prove the read wrong (Module 6, Part 3).",
      },
      {
        phase: "Mental phase",
        detail: "Hold the whole compass in your head during a conversation, remembering the profile and noticing change in real time without writing anything down.",
      },
    ],
  },
};
