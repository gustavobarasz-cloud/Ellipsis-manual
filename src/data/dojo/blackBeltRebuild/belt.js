// Belt-level reader content for the Black Belt: overview essay, Toolkit intro and capstone.
// Build notes live in notes/black-belt-coverage-map.md and notes/black-belt-build-notes.md.

export const BLACK_OVERVIEW = {
  eyebrow: "Black Belt",
  question: "Can I run all of it in a live, multi-person room with something real on the line?",
  sections: [
    {
      paragraphs: [
        "A conversation between two people is hard enough to read and to steer. A room with six people in it is a different object. Each person brings a baseline, a set of needs, a position and the interests behind it, but the room adds things no single person carries: a culture nobody chose and everybody obeys, a distribution of power that rarely matches the organization chart, alliances formed before the meeting began, patterns of conflict that repeat whoever is sitting in the chairs, and pressure that can be applied to the group as a whole. Black Belt is about that object. Its question is whether you can **run everything from the lower belts at once, in a live room, with several people and something real at stake**.",
        "The belt teaches little that stands alone. Its work is integration: White Belt's guard, Blue Belt's read and Brown Belt's moves, used together, under load, in a setting where your attention is split and your own position is part of the system you are trying to see. Where a method from a lower belt is needed, the essays name where it is taught and build on it rather than repeating it.",
      ],
    },
    {
      heading: "What changes when the room gets bigger",
      paragraphs: [
        "Three things change. First, the unit of reading becomes the group: you read how the room handles difference, what it assumes without saying, who can speak and who decides, in addition to reading each person. Second, influence becomes indirect: you move a room by standing between its groups, by naming the pattern it is caught in, by warning it before pressure arrives, and by sequencing who you talk to and when. Third, tactics scale: a lever that works on one person works differently on a group, a covert sequence can be run on a whole meeting, and some people specialize in working rooms rather than individuals.",
      ],
    },
    {
      heading: "How the belt is built",
      paragraphs: [
        "**Module 1, The Room**, reads the group: how it handles difference, the culture beneath its stated values, the safety that decides who speaks, and the floor of power, alliances and real decision-makers. **Module 2, The Broker**, works the spaces between groups: the tribal pull of identity, high- and low-context communication, the position of the person who stands between two networks, and the words that do not cross from one language or culture to another.",
        "**Module 3, Name the Pattern**, teaches you to see the loops a group repeats, triangles, single-, double- and triple-loop learning, first- and second-order change, and to name a pattern aloud without blaming anyone. **Module 4, The Full Codex**, assembles every tactic from the lower belts into one system and adds what only a group requires: warning a room in advance, the aggressor types who work rooms, and the full eight-step compliance sequence with the counters that break it early.",
        "**Module 5, Deadlock**, covers the stuck room: the walk-away with several parties, sacred values and taboo trades, emotion when logic has failed, and the long game of staying clean while you hold influence over time. **Module 6, Live**, puts it together: the belt's deliverable, rehearsal with the steering simulator and drop-the-rope, running a room yourself, and the post-mortem as a habit.",
      ],
    },
    {
      heading: "The Systemic Architecture Toolkit",
      paragraphs: [
        "The belt produces one artifact: the **Systemic Architecture Toolkit**. It holds your room reads, your broker scripts and bridge statements, the patterns you have named in the groups you belong to, your codex counters and your walk-away lines for multi-party deals, written for the rooms you actually face. Every module adds its section, and the Toolkit tab collects the room lines from all six modules in three registers, US English, Rioplatense Spanish and Spain Spanish, for rehearsal. The full codex has its own tab.",
      ],
    },
    {
      heading: "How to move through it",
      paragraphs: [
        "Each module has four parts and an Apply page. Read a part, then switch to its practice: a choice drill, room scripts, field drills and nine practice prompts. Part 4 of each module carries two drills of its own. A small purple tag on a section title marks a practitioner's rule of thumb or a finding that has not been verified; the teaching is still given as its author gives it.",
        "The capstone has five tests with observable pass criteria: a room read, a live room at work, a live room in your personal life, a bridge between two groups, and a rehearsed game against at least five codex tactics. Passing them, with a Toolkit you have used, finishes the belt and the track.",
      ],
    },
  ],
};

export const BLACK_TOOLKIT = {
  title: "The Systemic Architecture Toolkit",
  intro:
    "Every room line from the six modules, in one place: process comments, bridge statements, inoculation lines, codex counters and multi-party walk-away lines. Pick a register, rehearse them aloud, and rewrite each for a room you will be in this month.",
};

export const BLACK_CAPSTONE = {
  intro:
    "You earn Black Belt with five tests: three live, one bridge and one rehearsed. Each has pass criteria you can observe, so the result does not depend on how well you felt it went. The Systemic Architecture Toolkit is the artifact you bring to all five.",
  tests: [
    {
      id: "t1",
      name: "1. The room read",
      setting: "A real meeting where you have little at stake, observed rather than steered",
      pass:
        "Written beforehand: the room's likely culture, its unspoken rules and who you expect to decide. Written after: a map of who held the floor, the alliances you saw, the real conversation, the pattern, and where the frame shifted, checked against one other person's view where possible.",
    },
    {
      id: "t2",
      name: "2. A live room at work",
      setting: "A real meeting with several people and a stuck or tense dynamic",
      pass:
        "A pattern named aloud tentatively, without blame, with an invitation to correct you; a frame proposed; at least one concrete next step agreed. No accusation, no side taken in a triangle.",
    },
    {
      id: "t3",
      name: "3. A live room in your personal life",
      setting:
        "A family or friend-group meeting (a care decision, an inheritance, a shared trip or event) where someone works the group with a tactic",
      pass:
        "The tactic identified by its codex name while it is happening or within the hour. The group's pattern read and written down. One move made on purpose: the tactic named neutrally, the room inoculated, the decision moved out of the pressure, or a process proposed. The result logged.",
    },
    {
      id: "t4",
      name: "4. The bridge, live",
      setting:
        "One real encounter between two groups or cultures where you stand between them (two teams, two departments, two languages, a first meeting in a new country)",
      pass:
        "Both sides read beforehand. A bridge statement delivered with all five parts: the shared stake, each side's need in the other side's terms, the proposal, what you will and will not carry, and the next step. Key words that do not cross named and handled. The outcome logged.",
    },
    {
      id: "t5",
      name: "5. The game, rehearsed",
      setting: "A drop-the-rope rehearsal with a practice partner (or with Claude) running at least five codex tactics on you",
      pass:
        "Body relaxed and no defensive replies. At least two tactics named aloud, neutrally. One boundary held without selling it. The sequence broken before its last steps.",
    },
  ],
  debriefPrompt:
    "Which room you misread and what corrected you; which pattern you named and how the room took it; which tactic you still answer too late; which section of the Toolkit you rewrote after a real room.",
  ready:
    "**You have finished the belts** when all five tests pass and your Toolkit holds lines and reads you have used, not only ones you have written. Failing a test is not failing the belt. It means repeating one module and running the room again.",
  artifacts:
    "Black Belt artifacts you carry forward: the Systemic Architecture Toolkit (room reads, broker scripts and bridge statements, named patterns, codex counters, multi-party walk-away lines), your room maps, and your post-mortems.",
};
