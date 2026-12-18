// Belt-level reader content for the Brown Belt: overview essay, Script-Book intro and capstone.
// Build notes live in notes/brown-belt-coverage-map.md and notes/brown-belt-build-notes.md.

export const BROWN_OVERVIEW = {
  eyebrow: "Brown Belt",
  question: "How do I move this conversation?",
  sections: [
    {
      paragraphs: [
        "A conversation has a direction whether or not anyone chooses it. A request drifts toward yes or no, a disagreement hardens or loosens, a deal settles at one number rather than another, and a meeting ends with a commitment or with nothing. Most people treat that direction as weather: something that happens to them, which they react to as it arrives. Brown Belt treats it as something you can set. Its question is **how do I move this conversation**, and every module answers part of it: how to make an ask that survives, how to work the frame around the words, how to lower the other side's guard, how to draw out what they have not offered, how to steer a negotiation toward a number and a decision, and how the levers of persuasion work on anyone, including you.",
        "The belt teaches each method as its originators teach it, in full: what it is, why it works, the exact words, how it is used and how it is spotted when someone uses it on you. Several of the methods are overt and several are covert. You learn both, because you cannot recognize a move you have never seen taken apart, and because some situations call for one and some for the other.",
      ],
    },
    {
      heading: "Where this belt sits",
      paragraphs: [
        "White Belt taught you to stay yourself under pressure: to catch your own stress early, to know where you fall back to, to recognize the hooks a skilled person pulls, to sort style from tactic, and to say no and hold it. Blue Belt taught you to read: the baseline and the cluster, the body and the voice, the needs and decision style behind a position, the interests behind a demand, and a fast profile you check before you trust. Brown Belt uses both. You cannot move a conversation while you are bracing against it, and you cannot move it well in a direction you have not read.",
        "Nothing from the lower belts is taught again here. When a method depends on them, the essay says where: zeroing yourself and the held silence are White Belt Module 1, the plea and the proposal and the authority of delivery are White Belt Module 5, the triage of tactics is White Belt Module 4, and the profile, the needs map and the core concerns are Blue Belt Modules 4 to 6. Black Belt, after this one, puts all three belts to work in rooms with several people and something real at stake.",
      ],
    },
    {
      heading: "Out loud and under the surface",
      paragraphs: [
        "Most of the influence in this belt is done in plain view: a clear ask, a label that names what the other side is feeling, a calibrated question, a first offer, a walk-away you are prepared to take. Steering out loud is the default because it is robust. It survives being noticed, it does not depend on the other person failing to see what you are doing, and it leaves an agreement that holds after the meeting ends.",
        "Some of the methods work beneath the surface: presuppositions that slip an assumption past scrutiny, embedded commands, engineered rapport, elicitation that gets a fact nobody meant to give, compliance ladders and double binds. These are taught just as fully. Knowing them gives you two things: you see them when they are used on you, early enough to answer them, and you can choose them deliberately when the stakes call for it rather than stumbling into them by habit.",
      ],
    },
    {
      heading: "How the belt is built",
      paragraphs: [
        "**Module 1, The Ask**, starts with face, the value each person claims in an encounter, and with the weight of a request: how distance, power and imposition decide how much cushioning an ask needs, what makes an ask believed, and why inviting a no makes a yes real. **Module 2, Frames**, moves under the words: every sentence carries a claim about the relationship, content arguments are often relationship fights in disguise, style itself signals alignment, and a hidden third track of attention capture, presupposition and embedded command runs beneath ordinary talk.",
        "**Module 3, Disarm**, gives the tools that lower the other side's guard: labels and the accusation audit, the mirror, rapport built on purpose, and the difference between a real yes and a counterfeit one. **Module 4, Draw Out**, covers the four parts of speech that make you clear and inquiring at once, answering the need beneath a position, elicitation, and the strategic reveal. **Module 5, Steer**, is negotiation proper: naming the kind of decision you are in, calibrated questions and false deadlines, anchors and first offers, the walk-away and leverage. **Module 6, Levers**, closes the belt with the classic levers of persuasion, compliance ladders and double binds, trust repair at work, and the assembly of the belt's deliverable.",
      ],
    },
    {
      heading: "The Script-Book",
      paragraphs: [
        "The belt produces one artifact: the **Linguistic Script-Book**. It holds your own asks, frames, labels, calibrated questions, anchors and levers, each paired with the counter you would use if the same move were made on you, and each written in three registers: US English, Rioplatense Spanish and Spain Spanish. Every module adds its section. The Script-Book tab collects the script cards from all six modules in one place, so you can rehearse them and adapt them to the conversations you actually face.",
      ],
    },
    {
      heading: "How to move through it",
      paragraphs: [
        "Each module has four parts and an Apply page. Read a part, then switch to its practice: a choice drill that tests whether you can pick the right move, script cards, field drills for the week and nine practice prompts. Part 4 of each module carries two drills of its own. Move on when you have used a module's moves in real conversations, not when you have finished reading it.",
        "A small purple tag on a section title marks a claim that is a practitioner's rule of thumb or a finding that has not been verified. The teaching is still given exactly as its author gives it; the tag tells you where you are relying on field experience rather than tested research, so you can decide how far to trust it in your own use.",
        "The capstone has three tests with observable pass criteria: a rehearsed negotiation, a live ask at work and a live moment in your personal life where someone works a lever on you. Passing them, with a Script-Book you have actually used, finishes the belt.",
      ],
    },
  ],
};

export const BROWN_SCRIPT_BOOK = {
  title: "The Linguistic Script-Book",
  intro:
    "Every script card from the six modules, in one place. Pick a register, read the move and its counter aloud, then rewrite the line for a real conversation you expect this month. Your own versions go in the notes below each module's practice; this page is for rehearsal.",
};

export const BROWN_CAPSTONE = {
  intro:
    "You earn Brown Belt with three tests: one rehearsed, two live. Each has pass criteria you can observe, so the result does not depend on how well you felt it went. The Script-Book is the artifact you bring to all three.",
  tests: [
    {
      id: "t1",
      name: "1. The rehearsed negotiation",
      setting:
        "A 15-minute negotiation with a practice partner (or with Claude) over a price, a deadline or a scope, with the counterpart briefed to make a false deadline and to offer a counterfeit yes",
      pass:
        "At least three calibrated questions asked. A first offer or counter-anchor made on purpose, with a precise number. At least one label followed by a full pause of several seconds. The counterfeit yes caught and tested before the end. The walk-away named to yourself in writing before you start.",
    },
    {
      id: "t2",
      name: "2. A live ask at work",
      setting:
        "One real request at work that carries weight (resources, scope, a decision or a change in terms), made to someone with more power than you or with something to lose",
      pass:
        "The ask written beforehand in proposal form, with its weight estimated and at most one cushioning move. Delivered without the plea shape. The other side's no invited at least once. The outcome, the exact words used and what you would change logged within a day.",
    },
    {
      id: "t3",
      name: "3. A lever used on you",
      setting:
        "One real moment in your personal life where someone works a lever, a ladder or a frame on you: a gift before a favor, a small yes before a large one, a deadline, a presupposition, a double bind",
      pass:
        "The move named to yourself while it is happening, or within the hour. Your reply chosen on purpose: you name it, decline it, slow it down or accept it knowingly. The exchange written up with the move, your counter and the result.",
    },
  ],
  debriefPrompt:
    "Which move you reached for under pressure and which you avoided; which counter you needed and did not have ready; which section of the Script-Book you rewrote after a real conversation.",
  ready:
    "**You're ready for Black Belt** when all three tests pass and your Script-Book holds lines you have used, not only lines you have read. Failing a test is not failing the belt. It means repeating one module and trying again.",
  artifacts:
    "Brown Belt artifacts you carry forward: the Linguistic Script-Book in three registers, your ask drafts with their weights, your frame and metamessage logs, your negotiation preparation sheets with anchors and walk-aways, and your record of levers used on you and how you answered them.",
};
