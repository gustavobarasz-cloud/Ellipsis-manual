// Word Lab content: practice for White Belt, Module 1, Part 2.
// kind: feeling | position | story | verdict

export const FAMILIES = [
  { id: "anger", label: "Anger", gist: "Something is in the way, or a line was crossed." },
  { id: "fear", label: "Fear", gist: "Something could go wrong." },
  { id: "hurt", label: "Hurt", gist: "Something touched your worth or your bonds." },
  { id: "low", label: "Low", gist: "Energy or hope has dropped." },
];

// heat: 1 (mild, quiet) to 3 (strong, activated)
export const WORDS = [
  { w: "irritated", f: "anger", heat: 1, means: "Small friction, probably passing.", body: "A prickle. Jaw or brow tightens a little.", not: "Impatient is about pace. Irritated is about friction.", next: "Often you can let it go." },
  { w: "impatient", f: "anger", heat: 2, means: "You want this to move and it will not.", body: "Forward lean, tapping, breath that wants to interrupt.", not: "Irritated can sit still. Impatient pushes ahead.", next: "Check whether the pace really matters here." },
  { w: "frustrated", f: "anger", heat: 2, means: "Your effort keeps hitting an obstacle.", body: "Heat and a held breath, then a hard sigh.", not: "Impatient waits on time. Frustrated is blocked after trying.", next: "Change the approach, or ask for what is missing." },
  { w: "exasperated", f: "anger", heat: 3, means: "Frustration after too many rounds. Your patience is used up.", body: "Eyes go up, shoulders drop, voice climbs.", not: "Frustrated still expects to get through. Exasperated has stopped expecting it.", next: "Stop repeating yourself. Name the loop or take a break." },
  { w: "indignant", f: "anger", heat: 3, means: "A standard you hold has been crossed, right now.", body: "Chest lifts, spine straightens, words arrive fully formed.", not: "Irritated is about friction. Indignant is about what is fair.", next: "It may deserve one clear sentence." },
  { w: "resentful", f: "anger", heat: 2, means: "This crossing has happened before and you stored it.", body: "A low, steady tightness with an old memory attached.", not: "Indignant is about now. Resentful carries the history.", next: "Look at the pattern once the moment is over." },
  { w: "bitter", f: "anger", heat: 2, means: "Resentment that no longer expects repair.", body: "Heavy and sour. A flat mouth.", not: "Resentful still wants it put right. Bitter has given up on that.", next: "Decide whether to ask for repair or to grieve it." },

  { w: "uneasy", f: "fear", heat: 1, means: "Something is off and you cannot say what yet.", body: "A faint stir in the stomach. You keep scanning.", not: "Anxious has a topic. Uneasy is still looking for one.", next: "Get curious. Ask one question." },
  { w: "tense", f: "fear", heat: 2, means: "Your body is braced.", body: "Shoulders up, breath high, hands held.", not: "Tense describes the bracing. Anxious adds worry about what comes next.", next: "Exhale and release one muscle before you answer." },
  { w: "anxious", f: "fear", heat: 2, means: "Worry about an outcome that is not settled.", body: "Tight chest, quick thoughts, shallow breath.", not: "Alarmed is about something happening now. Anxious is about what might.", next: "Name the outcome. Check what you can affect." },
  { w: "alarmed", f: "fear", heat: 3, means: "A sudden sign of danger, right now.", body: "A jolt. Eyes widen, heart jumps.", not: "Anxious builds. Alarmed strikes.", next: "Slow down before acting, unless the danger is physical." },
  { w: "dreading", f: "fear", heat: 2, means: "You see something bad coming and expect it to arrive.", body: "A sinking weight that grows as the time nears.", not: "Anxious is unsure. Dreading feels sure.", next: "Plan the first thirty seconds of the thing." },

  { w: "stung", f: "hurt", heat: 2, means: "A quick, sharp hit from a word or a look.", body: "A flush or a small flinch.", not: "Disappointed is slower. Stung is instant.", next: "Let it land before you reply." },
  { w: "disappointed", f: "hurt", heat: 1, means: "You hoped for something and it did not come.", body: "A sinking, a longer breath out.", not: "Stung is about the hit. Disappointed is about the lost hope.", next: "Say what you had hoped for." },
  { w: "embarrassed", f: "hurt", heat: 2, means: "Something about you was exposed in front of others.", body: "Hot face, wish to look away.", not: "Embarrassed says that looked bad. Ashamed says I am bad.", next: "It usually fades. A light acknowledgment is enough." },
  { w: "ashamed", f: "hurt", heat: 3, means: "You feel that you yourself are lacking.", body: "Collapse, eyes down, wish to hide.", not: "Embarrassed is about the moment. Ashamed reaches your sense of self.", next: "Do not argue from here. Tell someone safe later." },
  { w: "lonely", f: "hurt", heat: 1, means: "You want closeness that is not there.", body: "A hollow or ache in the chest.", not: "Disappointed misses an outcome. Lonely misses a person.", next: "Reach toward someone." },

  { w: "flat", f: "low", heat: 1, means: "Little is moving. Nothing pulls at you.", body: "Even, dull, slow to respond.", not: "Calm feels open. Flat feels closed.", next: "Check sleep, food and rest before reading more into it." },
  { w: "weary", f: "low", heat: 1, means: "Worn down by something that has gone on.", body: "Heavy limbs and eyes.", not: "Flat lacks pull. Weary lacks fuel.", next: "Postpone what can wait." },
  { w: "discouraged", f: "low", heat: 2, means: "You doubt it is worth trying again.", body: "Slumped, slower voice.", not: "Frustrated still pushes. Discouraged pulls back.", next: "Shrink the next step." },
  { w: "deflated", f: "low", heat: 2, means: "You were up, and it went out of you at once.", body: "A drop in the chest and posture.", not: "Disappointed can be quiet and slow. Deflated is a sudden drop from high.", next: "Give it a minute before deciding anything." },
];

export const POSITIONS = [
  { w: "cornered", under: "fear or anger" }, { w: "rushed", under: "anxious or indignant" },
  { w: "small", under: "ashamed or stung" }, { w: "trapped", under: "alarmed or frustrated" },
  { w: "outnumbered", under: "uneasy or anxious" }, { w: "on the spot", under: "tense or embarrassed" },
];

export const STORIES = [
  { w: "disrespected", by: "Disrespected by whom?", under: "indignant or stung" },
  { w: "ignored", by: "Ignored by whom?", under: "stung, lonely or impatient" },
  { w: "manipulated", by: "Manipulated by whom?", under: "uneasy or indignant" },
  { w: "undermined", by: "Undermined by whom?", under: "indignant, embarrassed or anxious" },
  { w: "dismissed", by: "Dismissed by whom?", under: "stung or discouraged" },
  { w: "attacked", by: "Attacked by whom?", under: "alarmed or tense" },
  { w: "used", by: "Used by whom?", under: "resentful or ashamed" },
  { w: "blown off", by: "Blown off by whom?", under: "disappointed" },
  { w: "patronized", by: "Patronized by whom?", under: "indignant or embarrassed" },
  { w: "betrayed", by: "Betrayed by whom?", under: "stung, bitter or alarmed" },
  { w: "excluded", by: "Excluded by whom?", under: "lonely or stung" },
  { w: "judged", by: "Judged by whom?", under: "ashamed, tense or anxious" },
];

export const VERDICTS = ["bad", "good", "fine", "okay", "ok", "upset", "stressed", "negative", "weird"];

// Words whose kind depends on how they are held.
export const DOUBLE = [
  { word: "hurt", line: "There is an ache in me.", kind: "feeling", why: "It names what you notice. No one has to have done anything." },
  { word: "hurt", line: "You hurt me, and you knew it would.", kind: "story", why: "The same word is now a charge with a motive attached." },
  { word: "rejected", line: "That no is about what I am worth to them.", kind: "story", why: "It decides what they did and what they meant." },
  { word: "pressured", line: "The clock is short and I feel it pushing.", kind: "position", why: "It describes the pace and assigns no motive." },
  { word: "pressured", line: "They are squeezing me so I will cave.", kind: "story", why: "Now it claims to know their plan." },
];

export const HANDLES = ["heavy", "tight", "sticky", "jittery", "hollow", "hot", "frozen", "like being in a box"];

export const NEIGHBORS = [
  { scene: "A colleague clicks a pen all through your explanation. You would not bring it up tomorrow.", options: ["irritated", "indignant", "resentful"], answer: "irritated", why: "Small friction, no standard crossed, nothing stored." },
  { scene: "A manager presents your analysis as their own while you sit there. It has not happened before.", options: ["irritated", "indignant", "resentful"], answer: "indignant", why: "A standard of fairness was crossed, and it is new." },
  { scene: "Your partner is late again, the fourth time this month, and you find yourself listing the other three.", options: ["indignant", "resentful", "impatient"], answer: "resentful", why: "The list is the tell. This one carries history." },
  { scene: "A meeting is circling a settled point and you have somewhere to be.", options: ["impatient", "frustrated", "exasperated"], answer: "impatient", why: "You want movement. You have not tried and failed yet." },
  { scene: "You have explained the same step five times, and you hear yourself say “Never mind, I'll do it.”", options: ["impatient", "frustrated", "exasperated"], answer: "exasperated", why: "You have stopped expecting to get through." },
  { scene: "Your message to the team got no reply, and you cannot tell whether that means anything.", options: ["uneasy", "alarmed", "dreading"], answer: "uneasy", why: "Something might be off, but it has no shape yet." },
  { scene: "Your review is Friday, you expect bad news, and each day it feels heavier.", options: ["uneasy", "tense", "dreading"], answer: "dreading", why: "You feel sure it is coming, and it grows as it nears." },
  { scene: "A client's name lights up your phone minutes after you sent the wrong file.", options: ["anxious", "alarmed", "uneasy"], answer: "alarmed", why: "A sudden sign, happening now." },
  { scene: "You mispronounced a word in a presentation and a few people smiled. An hour later it is nearly gone.", options: ["embarrassed", "ashamed", "stung"], answer: "embarrassed", why: "About the moment, and it fades." },
  { scene: "After a mistake you keep thinking that you are not really capable of this work.", options: ["embarrassed", "ashamed", "disappointed"], answer: "ashamed", why: "The verdict is on you, not on the moment." },
  { scene: "A friend says, lightly, “Oh, you're still doing that?” and your face warms before you think.", options: ["stung", "disappointed", "lonely"], answer: "stung", why: "Instant and sharp, from a single line." },
  { scene: "You walk in excited about your idea and the first answer is “We tried that.”", options: ["weary", "deflated", "flat"], answer: "deflated", why: "You were up, and it dropped at once." },
  { scene: "Third rejected application this week. You open the next posting and close it again.", options: ["frustrated", "discouraged", "deflated"], answer: "discouraged", why: "You are pulling back from trying." },
];

// story: the account the line hands you. fits: words that plausibly fit (no single right one).
export const SCENES = [
  { where: "Home", line: "“Wow, you're really being overly sensitive about a harmless joke.”", story: "They always do this. They think they can talk to me like that.", fits: ["stung", "indignant", "embarrassed"] },
  { where: "Work", line: "“We've seen these numbers. Move on.”", story: "He is shutting me down to make me look unprepared.", fits: ["embarrassed", "tense", "indignant"] },
  { where: "Work", line: "“Did you even check this before sending it?”", story: "She thinks I'm careless.", fits: ["stung", "anxious", "indignant"] },
  { where: "Friends", line: "The group photo from last night. Nobody told you they were going.", story: "They left me out on purpose.", fits: ["lonely", "stung", "uneasy"] },
  { where: "Home", line: "“Fine. Do whatever you want.”", story: "They're punishing me.", fits: ["tense", "uneasy", "frustrated"] },
  { where: "Work", line: "“I need it today. I know I said Friday.”", story: "They have no respect for my time.", fits: ["anxious", "indignant", "exasperated"] },
  { where: "Friends", line: "A friend cancels an hour before, for the second time.", story: "I'm clearly not a priority.", fits: ["disappointed", "stung", "resentful"] },
  { where: "Work", line: "You finish your point. The next person talks as if you had not spoken.", story: "I'm invisible to these people.", fits: ["discouraged", "stung", "impatient"] },
  { where: "Family", line: "“You've changed. You weren't like this before.”", story: "They want me small again.", fits: ["stung", "uneasy", "indignant"] },
  { where: "Work", line: "“Can we talk tomorrow?” No agenda, sent at 6 p.m.", story: "I'm about to be blamed for something.", fits: ["anxious", "uneasy", "dreading"] },
];
