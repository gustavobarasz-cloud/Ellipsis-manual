// One teaching diagram per White Belt part, drawn from the essay's main idea.
export const WHITE_PART_DIAGRAMS = {
  W1: {
    P1: {
      type: "flow",
      title: "The countdown: three steps in a fixed order",
      caption:
        "An if-then plan ties the countdown to a cue the situation supplies, so it fires without being remembered. Each step makes the next possible: body, then name, then choice.",
      after: 3,
      steps: [
        { label: "The cue", note: "Concrete and caught in under a second: heat in the face, the words \"right now\"" },
        { label: "Three: the body", note: "One exhale longer than the last; unclench the teeth, drop the shoulders" },
        { label: "Two: name it", note: "One word for what you feel: a feeling, not a story about them" },
        { label: "One: choose", note: "One instruction for the next minute, such as taking the time back" },
      ],
    },
    P2: {
      type: "spectrum",
      title: "Three kinds of word",
      caption:
        "A feeling word locates the signal inside you and quiets the alarm. A pseudo-feeling is an accusation in emotional grammar and feeds it. The you test: does the word need someone else as its cause?",
      after: 2,
      left: { label: "Feeling word", note: "A state inside you: irritated, stung, uneasy. Quiets the alarm." },
      right: { label: "Pseudo-feeling", note: "A story about them: disrespected, ignored, manipulated. Feeds the alarm." },
      marks: [
        { label: "Positional appraisal", pos: 0.45, note: "Where you stand: cornered, rushed. Check what sits under it." },
      ],
    },
    P3: {
      type: "flow",
      title: "The exhale, two locks and two beats",
      caption:
        "A single exhale does not calm the body; it interrupts, occupying the slot the reflex reply needs. Two beats of silence then show you are not answering on their schedule.",
      after: 5,
      steps: [
        { label: "One long exhale", note: "Quiet, low, longer than the breath before it. Nobody should hear it." },
        { label: "Release two locks", note: "Part the back teeth; let the shoulders drop" },
        { label: "Hold two beats", note: "About two seconds, steady soft eye contact. Two beats, not ten." },
        { label: "Then your statement", note: "It comes from the countdown, not the brace" },
      ],
    },
    P4: {
      type: "flow",
      title: "Zero first: the ten-second self-audit",
      caption:
        "Your own arousal distorts what you see and changes what others do. Run the audit at the door, and hold loosely any reading that leans the way you were braced.",
      after: 7,
      steps: [
        { label: "The jaw", note: "Are the back teeth together?" },
        { label: "The breath", note: "High and quick, or low and slow?" },
        { label: "The shoulders", note: "Have they risen?" },
        { label: "Hands and tempo", note: "Gripping, clicking, hurrying your first words?" },
        { label: "What am I braced to see?", note: "Release with one slow exhale, then ask. Your readings will lean that way." },
      ],
    },
  },
  W2: {
    P1: {
      type: "ladder",
      title: "Six action logics and the power each uses",
      caption:
        "Later logics contain earlier ones, so they can choose them and put them down. Under pressure you drop from your home base to an earlier logic, your fallback, and grab its kind of power.",
      after: 2,
      rungs: [
        { label: "Opportunist", note: "Winning this exchange; unilateral power: force, threat, seizing" },
        { label: "Diplomat", note: "Belonging and keeping face; diplomatic power: being liked" },
        { label: "Expert", note: "Being right; logistical power: knowledge, method, detail" },
        { label: "Achiever", note: "Results; logistical and diplomatic means toward the goal" },
        { label: "Individualist", note: "Understanding the frame; no kind of power of its own" },
        { label: "Strategist", note: "Systems, frames and timing; mutual power: engaging the other person" },
      ],
      axis: { low: "Earlier", high: "Later" },
    },
    P2: {
      type: "flow",
      title: "The target sentence, step by step",
      caption:
        "\"What's really happening here, and what do I want from it?\" Each half does a separate job, and each fallback tends to fail one of them. A full answer to both is what no fallback can produce.",
      after: 3,
      steps: [
        { label: "Break the brace, name it", note: "Asked from inside a full brace, the question gets answered by the fallback" },
        { label: "Frame check", note: "What's really happening here? Include the fallback you are dropping into." },
        { label: "Agency check", note: "What do I want from it? Not: what do they want from me?" },
        { label: "One choice", note: "A second or two, silently, and it ends in a choice" },
      ],
    },
    P3: {
      type: "pairs",
      title: "The guard grid: how each logic meets a tactic",
      caption:
        "Pressure moves you to your fallback, so the tactics that work on you are aimed at your fallback's blind spot, not your home base's. Read your fallback's row most closely.",
      after: 5,
      headings: ["How it meets a manipulator", "Countermove"],
      rows: [
        ["Opportunist: uses tactics", "Catch your urge to manipulate"],
        ["Diplomat: doesn't see the game", "Ask for a clear yes or no"],
        ["Expert: argues on their terms", "Judge actions, not intentions"],
        ["Achiever: counters to win", "Protecting, not winning"],
        ["Individualist: understands", "Compassion plus a boundary"],
        ["Strategist: declines openly", "Name it, decline it, hold it"],
      ],
    },
  },
  W3: {
    P1: {
      type: "pairs",
      title: "Six needs and the fear beneath each",
      caption:
        "A social need is a reaction a person craves from others; the first three are primary, the last three secondary. The fear is the more reliable guide, and the hook is the need a sentence reaches.",
      after: 4,
      headings: ["Need", "The fear underneath"],
      rows: [
        ["Significance", "Ignored or made small"],
        ["Approval", "Disapproval and contempt"],
        ["Acceptance", "Social criticism, gossip"],
        ["Intelligence", "Seen as dumb, called out"],
        ["Pity", "Disregarded or disbelieved"],
        ["Strength or power", "Punked or dominated"],
      ],
    },
    P2: {
      type: "pairs",
      title: "Five handles: good qualities pushed too far",
      caption:
        "Each handle is a decent trait pushed too far or pointed at the wrong person, which is why people who have them rarely see them. The working rule: respond to what you want, not to the tactic.",
      after: 4,
      headings: ["Healthy form", "Vulnerability"],
      rows: [
        ["Good faith", "Naivete"],
        ["Integrity", "Over-conscientiousness"],
        ["Openness to checking", "Low self-confidence"],
        ["Curiosity about context", "Over-intellectualizing"],
        ["Loyalty", "Emotional dependency"],
      ],
    },
    P3: {
      type: "flow",
      title: "Building the immunity map",
      caption:
        "The behaviors that undercut your commitment are working perfectly to prevent a feared outcome. A tactic that threatens what your competing commitment protects pulls with the force of the whole system.",
      after: 3,
      steps: [
        { label: "Visible commitment", note: "Something you genuinely want that is not fully realized" },
        { label: "What you do instead", note: "Observable behaviors that work against it, not traits" },
        { label: "Competing commitment", note: "The worry box turned into a commitment to prevent the dreaded outcome" },
        { label: "Big assumption", note: "\"I assume that if I ..., then ...\", held as fact and never examined" },
        { label: "A safe test", note: "Safe, modest, doable soon, aimed at information, not proof" },
      ],
    },
    P4: {
      type: "flow",
      title: "How a professional steers with needs",
      caption:
        "A need is a counterweight to an insecurity: feeding it brings relief, touching the fear brings effort to rebalance. Your defense is to keep the supply and the request separate.",
      after: 5,
      steps: [
        { label: "Identify", note: "Listen for tells and the compliments they give; test with a small supply" },
        { label: "Supply early", note: "Feed the need before anything is asked, and become the source" },
        { label: "Link the request", note: "Frame compliance as the way to get more of what they crave" },
        { label: "Bring the fear closer", note: "If there is resistance: a pause, a mention that others agreed. Then relief." },
      ],
    },
  },
  W4: {
    P1: {
      type: "branches",
      title: "One moment, three readings",
      caption:
        "Style, blind spot and tactic are readings of a moment, not kinds of people. One incident is style or blind spot; the same move again, with deniability built in, is a tactic.",
      after: 1,
      root: "When a moment lands badly, which is it?",
      branches: [
        {
          label: "Style difference",
          note: "A habit used in good faith that means something else to you",
          response: "Adapt or translate; at most a light word",
        },
        {
          label: "Blind spot",
          note: "Power used without noticing",
          response: "Name it factually, leave room to correct",
        },
        {
          label: "Tactic",
          note: "A move to get something, built so it can be denied",
          response: "Answer the behavior: request, record, boundary",
        },
      ],
    },
    P2: {
      type: "flow",
      title: "The three signals",
      caption:
        "You cannot see intent, only what happens around the move. No single signal settles it; across a second or third incident they usually do. When they disagree, the honest reading is \"can't tell yet.\"",
      after: 4,
      steps: [
        { label: "One: does it repeat?", note: "A tactic, when blocked, changes form rather than stopping" },
        { label: "Two: deflected when named?", note: "A tactic meets a light check with denial, or makes you the subject" },
        { label: "Three: who benefits?", note: "A tactic's user keeps the benefit after it is pointed out" },
        { label: "Read across incidents", note: "Keep logging until the signals line up" },
      ],
    },
    P3: {
      type: "pairs",
      title: "Four families, read by their effect",
      caption:
        "You rarely catch the exact move in real time; you catch its effect on you, and the effect tells you the family. Every answer shares one principle: respond to the behavior, not the stated intention.",
      after: 5,
      headings: ["The effect you catch", "Family to look at"],
      rows: [
        ["Less sure of what happened", "Reality distortion"],
        ["Your topic never discussed", "Attention and blame"],
        ["Guilty for raising a problem", "Moral and emotional hooks"],
        ["Agreed to stop heat or praise", "Direct and sweetened"],
      ],
    },
    P4: {
      type: "ladder",
      title: "Four lenses: from verdict to evidence",
      caption:
        "No tactic label until the behavior is written through lens three and has survived two alternative explanations at lens four. Lens one is the attribution error spoken aloud.",
      after: 2,
      rungs: [
        { label: "Lens one: broken", note: "A moral verdict on the person. It ends the inquiry. Never triage here." },
        { label: "Lens two: different", note: "Cooler, but you remain the hidden standard" },
        { label: "Lens three: facts", note: "Only what a camera and a microphone could verify" },
        { label: "Lens four: reasons", note: "Only now ask why, holding two or three explanations at once" },
      ],
      axis: { low: "Verdict", high: "Evidence" },
    },
  },
  W5: {
    P1: {
      type: "branches",
      title: "Where reasons are owed",
      caption:
        "A reason turns your answer into a case the other person gets to judge. You owe accountability for obligations; you do not owe justification for preferences.",
      after: 3,
      root: "Is this a preference or an obligation?",
      branches: [
        {
          label: "Preference",
          note: "What you do with your time, money, attention and body",
          response: "One reason at most; zero is the floor",
        },
        {
          label: "Contracts and commitments",
          note: "An agreement, deadline or role others rely on",
          response: "Give facts: what changes, when, what it affects",
        },
        {
          label: "Duty of care",
          note: "You answer for someone's safety or welfare",
          response: "Give them an account of why",
        },
      ],
    },
    P2: {
      type: "pairs",
      title: "Match the form of the no to the situation",
      caption:
        "Ask: if the obstacle disappeared, would you say yes? If so, \"I can't\" is honest. If not, it is a disguise, and you are cornered the moment someone removes the obstacle.",
      after: 3,
      headings: ["Situation", "Form"],
      rows: [
        ["A genuine, temporary limit", "\"I can't\""],
        ["A recurring pressure to end", "\"I don't\""],
        ["A want with some flexibility", "\"I'd rather\""],
        ["A request you are declining", "The plain no"],
        ["A request you are making", "A proposal, not a plea"],
      ],
    },
    P3: {
      type: "ladder",
      title: "The no ladder",
      caption:
        "Climb one rung at a time, starting from the lowest rung that brings a flicker of dread. A reverse rung runs the other way: hear a no and say \"Okay, thanks for being clear.\"",
      after: 3,
      rungs: [
        { label: "Fix a wrong order", note: "Ask for something you are owed, where their job is to say yes" },
        { label: "Decline without a reason", note: "The floor: \"It just doesn't work for me this time.\"" },
        { label: "State preference first", note: "When plans are made; if they suggest something else, don't retract" },
        { label: "Decline at work, one reason", note: "Real stakes; if pushed, no second reason" },
        { label: "A fair request as a proposal", note: "After \"Does that work?\", stop talking" },
      ],
      axis: { low: "Low stakes", high: "Medium stakes" },
    },
    P4: {
      type: "pairs",
      title: "Thrust or calm mass",
      caption:
        "Both routes to status win deference, but of different kinds. A no delivered with thrust invites a contest; a no delivered with calm mass sounds like a settled fact.",
      after: 2,
      headings: ["Thrust", "Calm mass"],
      rows: [
        ["Volume, speed, insistent stare", "Unhurried, settled posture"],
        ["The dominance route", "The bearing of prestige"],
        ["Defending a position", "Reporting a position"],
        ["Compliance with resentment", "Voluntary deference"],
        ["Provokes resistance", "Simply hard to move"],
      ],
    },
  },
  W6: {
    P1: {
      type: "flow",
      title: "The spoken moves, push by push",
      caption:
        "Stop trying to win the argument and set the terms on which you keep taking part. Under every sentence run three positions: judge actions, stay in the here and now, keep responsibility where it belongs.",
      after: 3,
      steps: [
        { label: "First push: direct request", note: "Usually evasion or a vague counter-offer. Ask for a clear yes or no." },
        { label: "Second push: broken record", note: "Excuses, guilt or a diversion. Same words, same calm tone." },
        { label: "Third push: consequence", note: "Or a stated line crossed again. Something you will carry out." },
      ],
    },
    P2: {
      type: "ladder",
      title: "Three versions of the repeat",
      caption:
        "The broken record gives the pusher nothing new to dispute and no movement to track: same words, level tone, one breath long. Drop it when new facts, a real grievance or safety come in.",
      after: 3,
      rungs: [
        { label: "The pure repeat", note: "The sentence alone. Smallest surface; can sound mechanical." },
        { label: "Acknowledge, then repeat", note: "\"I understand.\" Shows you heard; can read as dismissive." },
        { label: "Fog, then repeat", note: "Agree with something true, then \"and still\". The strongest; keep it short." },
      ],
    },
    P3: {
      type: "cycle",
      title: "Stress inoculation in four phases",
      caption:
        "Prepare for a push you can anticipate the way a vaccine works. Coping statements predict difficulty and supply a task; a pep talk predicts success and collapses at the first hostile sentence.",
      after: 1,
      steps: [
        { label: "Understand", note: "Describe the coming push: first signal, fallback, the hook it will pull" },
        { label: "Build and rehearse", note: "Coping statements for preparing, the push, the critical point, afterward" },
        { label: "Graded exposure", note: "Alone, then with someone playing the pusher, then low stakes, then real" },
        { label: "Follow-through", note: "Compare what happened with what you predicted; feed it into the next round" },
      ],
    },
    P4: {
      type: "cycle",
      title: "Passing the status test: pause, direct, stop",
      caption:
        "By the third push the question is whether your no is a position or an opening bid. Your answer sets their compliance threshold, and explaining is the biggest cause of frame decay.",
      after: 6,
      steps: [
        { label: "The push", note: "Often nothing new: the same request, testing whether you will move" },
        { label: "Calm silence", note: "Two or three seconds, face relaxed. A vacuum, not a stare." },
        { label: "One forward sentence", note: "Restate the line, or ask the next practical question" },
        { label: "Stop talking", note: "No new justification. If the push comes again, do it again." },
      ],
    },
  },
};
