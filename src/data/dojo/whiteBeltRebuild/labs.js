// Part 4 practice labs for the White Belt, in the essays' terms.
export const WHITE_P4_LABS = {
  W1: {
    drills: [
      {
        id: "TP1-W01",
        title: "Self-audit log before three meetings",
        task: "Keep a running page in your notebook for your own state. Before three real meetings this week, run the ten-second self-audit at the door (jaw, breath, shoulders, hands and tempo). Afterward, log how your own state shifted the tone of the opening minute.",
      },
    ],
    labs: [
      {
        hookId: "L2-M01-observer-distortion",
        title: "Your state or their resistance",
        operationalFocus: "Telling tension you brought into the room, and produced in the other person, apart from real resistance, by checking your own state and the timing before you read theirs.",
        workedExample: {
          setting: "A one-on-one check-in with a direct report whose project is three days behind schedule.",
          sceneMarkdown: "You arrive straight from another meeting, pressed for time. You sit on the edge of your chair, tap your pen twice and ask quickly: \"Walk me through what happened with the vendor specs. Did they miss the cutoff or did we?\" Your report folds their arms, drops their eyes and answers flatly: \"They missed it.\"",
          ctaLoop: {
            baseline: "In earlier check-ins this person is talkative and open, gestures freely and raises problems before being asked.",
            deviationOrCluster: "Arms fold, eyes drop and the answer shrinks to three flat words, all immediately after your opening question, not before it.",
            internalDriverHypothesis: "Observer distortion is the leading explanation: your own state is producing what you are about to read as defensiveness. You skipped the self-audit, the slow tail from your last meeting is still running, and a fast either-or question about who failed invites a defendant's answer.",
            tacticalProbeOrActuator: "Zero yourself on the spot. Set the pen down, sit back, let one slow exhale go and reset out loud: \"Hang on, I'm coming in hot from another meeting. I'm not looking for someone to blame. Walk me through how the handoff actually went.\"",
            observableFeedbackAndNextMove: "Over the next minute or so, their arms unfold and they name the real bottleneck: the specs sat in a shared inbox nobody owned. The tension was mostly yours, and so was the fix. Discard any reading you made before the reset.",
          },
        },
        deceptiveNonExample: {
          setting: "The same one-on-one check-in.",
          mirrorSceneMarkdown: "This time you ran the audit at the door, you arrive settled and you open with an easy, open question. Your report still sits with arms tightly folded and eyes down, and gives flat three-word answers.",
          benignRootCause: "Noise in the baseline, not resistance: ten minutes earlier they got bad news from home and are fighting off a migraine. Their slow tail is running, and it has nothing to do with you or the project.",
          disconfirmingCue: "The closed posture was there before your first sentence, and it stays exactly the same when you soften your manner and when you shift to neutral small talk about the weekend. Tension that does not move with your behavior was not produced by it.",
          falsePositiveCost: "Apologizing at length, or probing for a hidden problem with the project, adds strain to someone who mainly needs the meeting moved. The simple move is to ask whether now is a bad time.",
        },
      },
    ],
  },
  W3: {
    drills: [
      {
        id: "TP1-W21-22",
        title: "Your two needs and the fears beneath them",
        task: "Write your top two needs from the six-need map side by side with the fear beneath each. Then look at the last three compliments you gave others (the projection shortcut) and check whether they reward the same need you ranked first.",
      },
    ],
    labs: [],
  },
  W4: {
    drills: [
      {
        id: "TP1-W20",
        title: "Fifteen moments through the lenses",
        task: "Across fifteen routine interactions or overheard conversations this week, pick the stiff or awkward behavior in each and look for one quiet insecurity or pressure that could sit behind it, without passing a verdict. Move it from lens one to a lens three description and at least two lens four reasons before you triage it as style, blind spot or tactic.",
      },
    ],
    labs: [
      {
        hookId: "L2-M01-four-lens-shift",
        title: "From verdict to camera terms",
        operationalFocus: "Moving a provoked lens one verdict into a lens three description and at least two lens four reasons before you act on it.",
        workedExample: {
          setting: "A quarterly budget review with a vice president of operations and two analysts.",
          sceneMarkdown: "When your analyst reaches the slide on the fulfillment cost overrun, the vice president cuts in (\"We've seen these numbers, move on\"), pushes his chair back from the table and looks down at his phone for about five seconds without touching the screen.",
          ctaLoop: {
            baseline: "For the first twelve minutes he leaned in, asked clarifying questions and kept his phone face down on the table.",
            deviationOrCluster: "Three changes arrive together, on one slide: an abrupt interruption, a push back from the table and a five-second look at a phone he does not touch. Lens one arrives at once (\"he's dodging accountability\"). Lens three keeps only what a camera would record: the words, the chair, the phone and the timing.",
            internalDriverHypothesis: "Lens four, held as at least two reasons: he feels exposed on the overrun and is using urgency to keep scrutiny off it; or he already walked Finance through the variance yesterday and sees the slide as wasted time. Neither is ranked until something rules one out.",
            tacticalProbeOrActuator: "Set the irritation aside and run a light check aimed at the reasons, not the person, in a level tone: \"Got it. If you've already walked Finance through the variance, I'll skip the breakdown and go straight to the fourth-quarter mitigation options.\"",
            observableFeedbackAndNextMove: "His shoulders drop, the phone goes face down and he says, \"Actually, hold on, let's make sure the mitigation matches what I told Finance.\" The second reason held up, and he is now working on the slide with you instead of past it.",
          },
        },
        deceptiveNonExample: {
          setting: "The same quarterly budget review.",
          mirrorSceneMarkdown: "On the fulfillment overrun slide the vice president interrupts (\"Hold on, skip ahead a second\"), pulls back from the table and stares at his phone for five seconds.",
          benignRootCause: "Something outside the room: his watch buzzed silently with an alert about an outage on the warehouse floor, and he is reading the message on the lock screen without unlocking the phone.",
          disconfirmingCue: "Thirty seconds later, on a neutral slide about office supplies, he checks the phone again, exhales, taps a two-word reply and says, \"Sorry, a dock sensor tripped. Go back to the fulfillment slide.\" The behavior followed the phone, not the topic.",
          falsePositiveCost: "Pressing harder on accountability for the overrun makes you look tone-deaf and adversarial while he deals with an unrelated problem, and it turns a cooperative executive into a defensive one.",
        },
      },
      {
        hookId: "L2-M01-mask-vs-fact",
        title: "Mask or real rigor",
        operationalFocus: "Telling a show of precision that manages someone's insecurity in front of a new audience apart from precision the work genuinely requires.",
        workedExample: {
          setting: "A cross-functional product roadmap meeting attended for the first time by a newly hired director of strategy.",
          sceneMarkdown: "A senior manager corrects a peer's wording three times in ten minutes (\"KPI, not OKR\"; \"latency, not throughput\") and glances toward the new director after each correction.",
          ctaLoop: {
            baseline: "In earlier weekly meetings without senior leaders present, the same manager used casual shorthand and never corrected anyone's terms.",
            deviationOrCluster: "Sudden policing of vocabulary, a glance at the highest-ranking person in the room after each correction, and a voice louder than usual. The change lines up with the new audience, not with any change in the work.",
            internalDriverHypothesis: "The first two laws apply: everyone is insecure, and everyone wears a mask. Lens four reasons: the manager fears looking unnecessary to the new director and is wearing a mask of technical rigor to prove their worth; or they were told the director cares about exact terms; or the peer's loose wording has caused real errors before. The glances and the timing fit the first reason best, but none is settled yet.",
            tacticalProbeOrActuator: "Acknowledge the competence directly so it does not need to be proven again, and keep the meeting moving: \"Good catch. Your team's precision is why we rely on your sign-off for phase two. Let's capture the exact terms in the notes and keep going.\"",
            observableFeedbackAndNextMove: "The corrections stop. The manager sits back and shifts from policing words to working the actual problems on the roadmap. Once the competence was acknowledged, the mask had no more work to do.",
          },
        },
        deceptiveNonExample: {
          setting: "A final review of a client contract and a regulatory compliance presentation before submission.",
          mirrorSceneMarkdown: "A compliance lead interrupts three times to correct phrasing (\"Don't write guarantees; write designed to support\"; \"data processor, not controller\").",
          benignRootCause: "Real risk management: the wrong legal term creates binding liability no matter who is in the room.",
          disconfirmingCue: "The compliance lead applies the same precision in private drafts with nobody watching, never checks the room after a correction, and welcomes corrections from junior lawyers. The precision follows the stakes, not the audience.",
          falsePositiveCost: "Reading this as a mask means brushing off a warning that protects the company and quietly patronizing a specialist you need.",
        },
      },
    ],
  },
  W5: {
    drills: [
      {
        id: "TP1-W27",
        title: "Presence with ten to twenty strangers",
        task: "Have brief, friendly conversations with ten to twenty strangers or unfamiliar colleagues while practicing calm mass: unhurried movement, as if through water, a falling pitch at the end of statements, genuine interest in the other person and relaxed ease. Afterward, log each leak you caught, such as uptalk or rapid nodding.",
      },
    ],
    labs: [
      {
        hookId: "L2-M02-first-contact-ratchet",
        title: "An unhurried opening",
        operationalFocus: "Opening a first meeting with calm mass (an unhurried pace, a falling ending and a clear agenda) instead of apologetic filler, and telling your own leaks apart from another person's courtesy.",
        workedExample: {
          setting: "Your first one-on-one with a newly assigned stakeholder from another team who outranks you by one level.",
          sceneMarkdown: "Instead of opening with filler (\"Sorry, I know you're busy, this should be quick, if that's okay\"), you join on time, sit settled, pause one beat and open with your pitch falling at the end of each sentence: \"Glad we got this on the calendar. I have two points to align on so our teams don't duplicate work this quarter. Fifteen minutes. Do you want to start with the data handoff or the review schedule?\"",
          ctaLoop: {
            baseline: "As the call connected, the stakeholder was half-attending, glancing at chat notifications on another screen.",
            deviationOrCluster: "Full attention arrives at once: they turn to the camera, sit up and give a short, calm reply: \"Let's take the data handoff first.\"",
            internalDriverHypothesis: "A settled, specific opening told them you respect their time and own the agenda, which made the meeting easy to engage with. You had decided your two points before the call (congruence before contact), so there was nothing to hedge and nothing for the filler to cover.",
            tacticalProbeOrActuator: "Hold the same unhurried tempo through the handoff discussion, including when they ask sharp clarifying questions. Pause one beat before each answer, and do not speed up to prove you are prepared.",
            observableFeedbackAndNextMove: "They treat you as a working peer and volunteer a budget constraint nobody had briefed you on. Your pace never had to rise to get there.",
          },
        },
        deceptiveNonExample: {
          setting: "A first meeting with a client whose company culture runs on formal, high-courtesy communication.",
          mirrorSceneMarkdown: "Your counterpart opens with warm, deferential phrasing: \"So sorry to trouble you with our schedule changes. We really appreciate your patience.\"",
          benignRootCause: "Ritual courtesy: in their culture and company, this phrasing smooths every conversation. It carries no anxiety and no concession.",
          disconfirmingCue: "Their posture is relaxed and their pace unhurried, and once the pleasantries end they state firm, non-negotiable contract terms without hesitation. A real leak shows in pace, pitch and hurry, not in polite words alone.",
          falsePositiveCost: "Reading the courtesy as a leak leads you to underestimate their position and drift into forward thrust, pushing harder than the situation warrants at a client who was never on the back foot.",
        },
      },
      {
        hookId: "L2-M02-dominance-overplay-cliff",
        title: "When firm turns into thrust",
        operationalFocus: "Noticing the moment your directive manner pushes past what another person will accept, rolling it back at once, and not mistaking a quiet temperament for that reaction.",
        workedExample: {
          setting: "An architecture review with a veteran principal engineer who did not ask for your oversight.",
          sceneMarkdown: "You open with crisp, directive energy, squared up across the table: \"Walk me through the migration risks in order of severity. Keep it high-level.\" The engineer leans back, folds their arms and says flatly: \"It's all in the doc.\"",
          ctaLoop: {
            baseline: "Before you spoke, they were chatting with a teammate, relaxed and animated.",
            deviationOrCluster: "A backward lean, folded arms and the shortest possible answer, arriving immediately after your directive opening.",
            internalDriverHypothesis: "The first way to overcorrect: you reached for forward thrust, and the command tone pushed past this expert's autonomy margin, the limit on how much directive pressure a person will accept before their own threat response fires. A senior specialist who did not invite the review has a narrow one.",
            tacticalProbeOrActuator: "Roll it back right away. Sit back, slow your pace and hand the expertise back to them: \"Fair. I read the doc and the rollback plan is solid. You know this stack best. What's the one failure mode you're most annoyed we haven't solved yet?\"",
            observableFeedbackAndNextMove: "Over the next minute or so (the slow tail runs in them too), they lean in, unfold their arms and walk you through two edge cases that are not in the document. Calm mass got what thrust could not.",
          },
        },
        deceptiveNonExample: {
          setting: "The same architecture review, with a different principal engineer.",
          mirrorSceneMarkdown: "You open calmly and collaboratively. The engineer sits back with arms folded, makes little eye contact and gives brief, three-sentence technical answers.",
          benignRootCause: "Temperament, not resistance: this person is reserved and concise by nature and thinks hard before speaking.",
          disconfirmingCue: "The answers are substantive and solve your questions directly, there is no sarcasm or edge in the voice, and they sit and speak the same way with their closest teammates. The behavior was there before your manner could have caused it.",
          falsePositiveCost: "Softening and apologizing to repair a reaction that never happened gives away your calm mass and makes you sound unsure of your own review. It trades one overcorrection for its mirror image.",
        },
      },
    ],
  },
  W6: {
    drills: [
      {
        id: "TP1-W26",
        title: "Calm under a second push",
        task: "Watch three clips of interviewers or mediators known for calm, curious poise under pressure, and note what they do right after an objection. Then practice holding a two-second silence after an objection or a second push, followed by one forward sentence, without stacking an extra reason.",
      },
    ],
    labs: [
      {
        hookId: "L2-M02-non-reactivity-frame-hold",
        title: "Holding steady through an early test",
        operationalFocus: "Absorbing an early status test with a calm silence and one forward sentence, without extra reasons that read as pleading or a counter-push that reads as dominance, and telling a test apart from plain time pressure.",
        workedExample: {
          setting: "A first scoping call with a skeptical vice president of operations who is evaluating your team for a workflow overhaul.",
          sceneMarkdown: "Ninety seconds into your overview, the vice president cuts across you: \"I've sat through four of these pitches this month. Everybody promises streamlined workflows and nobody understands our floor constraints.\"",
          ctaLoop: {
            baseline: "Flat expression, leaning back, arms resting on the chair.",
            deviationOrCluster: "A sharp interruption mid-sentence, a dismissive sweep over everyone who came before you and a raised chin. Nothing new has been asked: this is a test of how you respond, not a question about the work.",
            internalDriverHypothesis: "They are checking whether you will scramble to prove yourself, which marks you as a vendor to be managed, or hold steady as a peer who can take blunt reality. Every extra reason you offered now would start frame decay, turning your settled position into a case they get to judge.",
            tacticalProbeOrActuator: "Stop talking. Hold two seconds of calm silence with a relaxed face, no nervous smile or nodding, then answer with your pitch falling at the end: \"Fair. Most pitches ignore the floor. Let's skip the overview: tell me the one bottleneck that broke the last two rollouts.\" Do not defend the deck, cite credentials or return the jab.",
            observableFeedbackAndNextMove: "The vice president leans forward, drops the edge and describes a specific handoff failure. The silence worked as a vacuum and the direction after it set the terms: you are now diagnosing their problem instead of defending your pitch.",
          },
        },
        deceptiveNonExample: {
          setting: "The same scoping call.",
          mirrorSceneMarkdown: "Ninety seconds in, the vice president interrupts briskly: \"Sorry to cut you off. Can we jump straight to timeline and pricing?\"",
          benignRootCause: "Real time pressure: their previous call ran over and they have a hard stop.",
          disconfirmingCue: "The tone is hurried, not combative. They glance at the clock and apologize for cutting in. A status test carries a jab; this carries an apology.",
          falsePositiveCost: "A deliberate two-second stony silence here wastes the little time they have and reads as cold and oblivious, the overplayed version of the pause. The right move is to go straight to timeline and pricing.",
        },
      },
    ],
  },
};
