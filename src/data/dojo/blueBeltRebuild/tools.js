// Practice tools per Blue Belt part: reading drills, field drills and calibration labs, in the essays' terms.
export const BLUE_PART_TOOLS = {
  "B1": {
    "P1": {
      "drill": {
        "title": "Noise or cluster?",
        "intro": "Each scene describes what an observer saw. Decide whether it is baseline noise, an environmental filter, or a cluster worth a second look.",
        "items": [
          {
            "scene": "In a planning meeting held in a conference room with the air conditioning set very low, a project lead sits with arms crossed tightly, shoulders raised and both hands around a coffee cup for the whole hour. Her answers are fluent and she volunteers detail on every item, including the budget overrun.",
            "options": [
              "A stress cluster around the budget",
              "An environmental filter: the cold room",
              "A sign she disagrees with the plan"
            ],
            "answer": 1,
            "why": "The closing behaviors run for the whole hour, across every topic, in a room cold enough to produce them in anyone, and nothing in her voice or words changes around the budget. A cluster needs a deviation tied to a stimulus; this is the room. Reading disagreement from crossed arms is the single-gesture error."
          },
          {
            "scene": "A sales manager you have worked with for two years always sits with one leg crossed over the other and bounces the top foot. In this week's pipeline review he does the same from start to finish, including when a director asks why his largest deal slipped a quarter.",
            "options": [
              "Habit: part of his baseline",
              "Anxiety about the slipped deal",
              "Impatience with the director"
            ],
            "answer": 0,
            "why": "The bounce is present in his baseline, appears across topics and does not change in rate when the hard question arrives. A persistent habit is not a deviation. It would become one only if its rate jumped, or it stopped dead, around a specific moment."
          },
          {
            "scene": "During a hiring interview, a candidate who has been animated and quick for fifteen minutes is asked why she left her last job after eight months. Her hands drop to her lap and stop moving, her answer starts after a noticeably longer pause than any before it, and she switches from \"I'd\" and \"didn't\" to \"I would\" and \"did not.\" A minute later, on her next project, the gestures and contractions return.",
            "options": [
              "Normal interview nerves",
              "A cluster tied to the question about leaving",
              "Proof she was fired for cause"
            ],
            "answer": 1,
            "why": "Three independent channels (hands, pause length, speech formality) change within seconds of one question, against a fifteen-minute baseline, and then return to normal when the topic moves on. That is a cluster with a clear stimulus. It says the topic carries charge, not what the charge is, so the read stops well short of any conclusion about why she left."
          },
          {
            "scene": "A clinic patient describing his week swallows repeatedly, licks his lips and keeps reaching for water. Earlier in the visit he mentioned starting a new prescription for allergies. The swallowing is as frequent while he talks about his commute as when he talks about missed doses.",
            "options": [
              "Stress about the missed doses",
              "Deception about adherence",
              "A filter: likely medication-related dry mouth"
            ],
            "answer": 2,
            "why": "Several common drugs dry the mouth and produce exactly this swallowing and lip-licking. The behavior is constant across topics, so it fails the stimulus test. The read that remains open is the topic of missed doses, which would need its own cluster in other channels."
          },
          {
            "scene": "A warehouse supervisor is asked, in a calm meeting with no one else present, whether any pallets left the dock without a scan last month. He immediately leans back, his lips press into a thin line, and his right hand goes to the side of his neck and rubs it for several seconds. Until then he had been leaning forward with his hands on the table.",
            "options": [
              "A cluster: stress then self-soothing on one question",
              "A single gesture with no meaning",
              "Ordinary fatigue at the end of a shift"
            ],
            "answer": 0,
            "why": "Distancing (leaning back), lip compression and a neck-rubbing pacifier arrive in sequence within seconds of one question, against a forward-leaning baseline. Stress followed by self-soothing is a classic cluster. It points to that question as the place to look next, not to guilt."
          },
          {
            "scene": "At a family dinner, your brother-in-law answers a question about his new job by saying, \"It's fine,\" and looks down at his plate. He has been quiet all evening, arrived late after a long drive, and yawned through the main course.",
            "options": [
              "A cluster around the job",
              "Not enough to read: one cue, with fatigue as a filter",
              "He is hiding that he lost the job"
            ],
            "answer": 1,
            "why": "A short answer and a downward glance are one moment, not a cluster, and his quietness was already present all evening alongside clear signs of fatigue. Without a baseline from a rested evening and without a second, independent channel changing, there is nothing yet to read. The honest move is to note it and look again another time."
          }
        ]
      }
    },
    "P2": {
      "drill": {
        "title": "Stress, deceit or ordinary?",
        "intro": "For each scene, choose the reading the evidence best supports. Deceit is the right answer only when something beyond the body points to it.",
        "items": [
          {
            "scene": "A store manager accuses a stock clerk of taking a returned phone. The clerk, normally easygoing, flushes, speaks fast and loud, and says, \"I can't believe you'd think that. Check the cameras, check my locker, check anything.\" Her hands shake as she says it.",
            "options": [
              "Deceit: the classic signs of guilt",
              "Stress, possibly fear of being disbelieved",
              "Ordinary behavior for her"
            ],
            "answer": 1,
            "why": "Arousal right after an accusation is exactly what a truthful person who fears being disbelieved would show; reading it as guilt is the Othello error. She also points toward checkable evidence rather than away from it. Ordinary fails because this is a clear deviation from her easygoing baseline."
          },
          {
            "scene": "A loan officer asks an applicant to state his gross monthly income for the last three years. He stops gesturing, looks at a fixed point on the wall, pauses for several seconds before each figure, and speaks slowly. When asked his address, he answers instantly and resumes gesturing.",
            "options": [
              "Load: recalling hard figures",
              "Deceit about his income",
              "Stress about the loan"
            ],
            "answer": 0,
            "why": "Fewer illustrators, a fixed gaze and long pauses are classic signs of mental effort, and recalling three years of income figures is genuinely hard. The easy question produces his normal behavior, which fits load rather than charge. Deceit would need the figures to conflict with his documents."
          },
          {
            "scene": "In a compliance interview, an analyst who speaks indirectly in every meeting (long preambles, many qualifiers, answers that circle before landing) answers a question about a trade the same way. The interviewer, who met her for the first time today, notes \"evasive.\"",
            "options": [
              "Deceit: the evasion is the clue",
              "The Brokaw hazard: this is her normal style",
              "Load from a hard question"
            ],
            "answer": 1,
            "why": "Indirect speech is part of her baseline across all meetings, so it is not a deviation, and a first-time interviewer has no baseline to compare against. Reading her style as evasion is the Brokaw hazard. Load is possible but nothing in the scene shows a change in her pauses or gestures."
          },
          {
            "scene": "A contractor tells a homeowner the job came in under budget and that he is pleased with how it went. As he says \"pleased,\" a brief look of disgust crosses his face, quickly covered by a smile. The invoice he hands over lists materials the homeowner never saw delivered.",
            "options": [
              "Ordinary politeness",
              "Stress about the conversation",
              "A deceit hypothesis worth checking"
            ],
            "answer": 2,
            "why": "An emotion that contradicts the claimed feeling (a deception clue) coincides with content that conflicts with the record, which is the only combination that supports a deceit hypothesis. It is still a hypothesis: the next step is checking delivery records, not accusing. Politeness or stress alone would not explain the invoice."
          },
          {
            "scene": "A father asks his fifteen-year-old where she was after school. She answers casually, looks him in the eye, gives a detailed account of a study session at a friend's house, and shows no change from her usual manner. He relaxes completely.",
            "options": [
              "Her calm proves she is truthful",
              "No cluster, which is not evidence of truth",
              "A deceit hypothesis"
            ],
            "answer": 1,
            "why": "The absence of clues means only that no clues appeared; practiced or low-stakes lies often produce none, and a detailed, fluent account is not truth by itself. Nothing here supports deceit either. If it matters, it is a question for facts, not for her face."
          },
          {
            "scene": "During an internal investigation, an engineer is asked whether he reviewed a safety report before sign-off. He pauses, his pitch rises, and he touches his neck. The investigator learns later that the engineer's previous manager was disciplined for the same failure, in front of the whole team.",
            "options": [
              "Stress, possibly fear rooted in what happened to his manager",
              "Deceit about the review",
              "An environmental filter"
            ],
            "answer": 0,
            "why": "The cluster is real and tied to the question, but the context offers a strong source of fear that has nothing to do with lying: he has seen what happens to people accused of this failure. That is the Othello error waiting to happen. Whether he reviewed the report is a question for the document history."
          }
        ]
      },
      "labs": [
        {
          "hookId": "L2-M03-single-cue-trap",
          "title": "The single-cue trap",
          "operationalFocus": "Refusing to read meaning into one or two isolated cues, without becoming so wary of single cues that a real cluster goes unseen.",
          "workedExample": {
            "setting": "A headcount planning meeting between two peer managers, held in a warm, quiet office.",
            "sceneMarkdown": "You lay out a proposal to split two open roles between your teams. Your peer, who has been leaning in and asking quick follow-up questions, crosses his arms and rubs the bridge of his nose while you speak. Everything else stays where it was: his eye contact, his warm tone, his forward lean and the pace of his questions. When you finish, he asks how the second role would report and suggests a start date.",
            "ctaLoop": {
              "baseline": "Engaged and quick: leaning forward, steady eye contact, an open, warm voice and frequent short questions, across twenty minutes of agenda items.",
              "deviationOrCluster": "Two isolated cues (arm cross, nose rub) with no change in voice, face, posture or question rate, and no clear stimulus. They do not form a cluster.",
              "internalDriverHypothesis": "Most likely ordinary: a comfortable listening posture, tired eyes after a morning of screens, or simply a habit you have not logged yet. No hypothesis about the proposal is supported.",
              "tacticalProbeOrActuator": "Log the two cues with the time and keep listening. At the end, ask the same open question you ask on every proposal (\"What would you change in this split?\") and watch whether any channel changes when he answers.",
              "observableFeedbackAndNextMove": "He answers at his usual pace with his usual gestures, proposes a small change to start dates, and the arm cross does not recur around the topic. The read stays at baseline; the two cues go into his baseline notes as possible habits to watch."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same headcount meeting, with the same peer.",
            "mirrorSceneMarkdown": "He crosses his arms as you name the split, and you dismiss it as a single cue. You miss that in the same two seconds his jaw tightened, his blink rate jumped, and his answers shrank from full sentences to clipped two-word replies, all of which stayed that way until you moved to the next agenda item.",
            "benignRootCause": "Here the error is the reader's: overcorrecting against single-cue reading, the observer treated one visible gesture as the whole event and did not check the other channels.",
            "disconfirmingCue": "The arm cross was not alone. It arrived with changes in the jaw, the eyes and speech length, all tied to the split and all fading once the topic changed, which makes a three-channel cluster.",
            "falsePositiveCost": "Ignoring a real cluster leaves a live objection unread; the peer may later block the requisition, and you will not know which part of the proposal caused it."
          }
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Which rule is at work?",
        "intro": "Each scene shows a face managed according to a display rule. Pick the management that best fits what you see.",
        "items": [
          {
            "scene": "A trainee nurse is changing a dressing on a badly infected wound while chatting with the patient. Her voice stays light and her face pleasant. A supervisor watching from the door sees her lips press together hard for an instant when the bandage comes off, then return to a relaxed expression.",
            "options": [
              "Neutralizing disgust, with a brief leak",
              "Intensifying warmth",
              "Qualifying a criticism"
            ],
            "answer": 0,
            "why": "Her profession requires her to show nothing of disgust to the patient, which is neutralizing. The instant of pressed lips is the seam where the effort of holding the face still showed. Her warmth is ordinary politeness, not an exaggerated display, and she is not delivering any criticism."
          },
          {
            "scene": "An employee who has just learned in a team meeting that a colleague got the promotion he applied for turns to the colleague, smiles broadly and says, \"Congratulations, well deserved.\" His smile appears very quickly and stays fixed a beat after he stops speaking.",
            "options": [
              "Genuine delight",
              "Masking disappointment with a smile",
              "De-intensifying excitement"
            ],
            "answer": 1,
            "why": "The smile is the most common mask, the setting calls for congratulations whatever is felt, and deliberate smiles often show timing errors such as a fast onset or a smile that lingers after the words. De-intensifying would mean showing less of a positive feeling, not covering a negative one. Delight is possible, but the timing points the other way."
          },
          {
            "scene": "A hospitality manager greets returning guests at a resort with wide eyes, a big smile and exclamations about how wonderful it is to see them again. She does this for every guest, all afternoon, including ones she met only once.",
            "options": [
              "Masking irritation",
              "A stress cluster",
              "Intensifying warmth as a job requirement"
            ],
            "answer": 2,
            "why": "Her role trains her to show more warmth than any one encounter would produce, and she does it uniformly, so it is both a display rule and part of her working baseline. Nothing suggests a hidden negative emotion, and there is no deviation tied to a stimulus, so it is not a cluster."
          },
          {
            "scene": "During a performance review, a department head tells an analyst that her report was \"not quite at the level we need,\" and as she finishes the sentence she smiles quickly, nods once and tilts her head slightly down toward him.",
            "options": [
              "Qualifying the criticism",
              "Masking anger",
              "Neutralizing disappointment"
            ],
            "answer": 0,
            "why": "The quick smile, the nod and the slight downward tilt at the end of a critical message match the qualifier smile, which comments on the criticism and softens it without hiding it. Masking would replace the felt emotion entirely; here the criticism is delivered plainly. Neutralizing would show nothing at all."
          },
          {
            "scene": "A regional sales lead is laughing and gesturing freely with you before a quarterly review. The vice president enters, and for the rest of the meeting the lead's face is still, gestures small, answers short. When the vice president leaves twenty minutes later, the laughing returns, even though you are still discussing the same weak numbers.",
            "options": [
              "A stress cluster about the numbers",
              "A rule switch triggered by the audience",
              "Masking enthusiasm"
            ],
            "answer": 1,
            "why": "The change tracks the vice president's arrival and departure, not the topic: the numbers stayed on the table the whole time. That is a display rule switched on by who is watching, a social filter. Reading it as a reaction to the numbers would tie the change to the wrong stimulus."
          },
          {
            "scene": "A candidate in a final-round interview is told an offer is likely. She says, \"That's great to hear, thank you,\" with a small, contained smile, keeps her hands folded, and goes on to ask a careful question about start dates. In the lobby afterward she phones a friend and nearly shouts with excitement.",
            "options": [
              "De-intensifying excitement in the interview",
              "Indifference to the offer",
              "Neutralizing disappointment"
            ],
            "answer": 0,
            "why": "She showed a small, real smile, so the feeling reached her face but at reduced strength, which is de-intensifying, a rule many candidates follow in interviews. The lobby call shows how much more was felt. Indifference is the misreading an interviewer without that rule in mind might make."
          }
        ]
      }
    },
    "P4": {
      "fieldDrills": [
        {
          "id": "three-sitting-baseline-sheet",
          "title": "The three-sitting baseline sheet",
          "task": "Choose one person you meet at least three times this week in the same kind of setting. At each meeting, log their baseline in table terms (which regions are active, gesture type, voice), one neutral hard question as a cognitive baseline, and the filters present. After the third meeting, mark which behaviors appeared every time; those are baseline and will not be scored."
        },
        {
          "id": "one-question-scored",
          "title": "Score one question on a recording",
          "task": "Take a recorded interview or press conference and pick one pointed question. Log every behavior in the before, during and after windows, check each pair for independence, apply any corrections for the questioner's manner, and total only the cues that survive. Then find the same person answering an easy question and compare the two pictures."
        }
      ],
      "labs": [
        {
          "hookId": "L2-M03-baseline-delta-freeze",
          "title": "The freeze against the baseline",
          "operationalFocus": "Noticing a sudden stop in a person's normal movement, not only added fidgeting, and separating it from the stillness of honest thinking.",
          "workedExample": {
            "setting": "A vendor contract renewal meeting with an account executive, in a comfortable meeting room.",
            "sceneMarkdown": "For five minutes the account executive talks about travel and the new feature set, gesturing broadly and tapping a pen lightly whenever he thinks. You ask how the uptime penalty triggers under the new draft. His pen stops mid-tap, both palms flatten onto the table, he stops blinking for several seconds, and his shoulders set square. Earlier, asked to estimate a renewal discount in his head, he had looked up and to his right and kept tapping as he worked it out.",
            "ctaLoop": {
              "baseline": "Large gestures, rhythmic pen-tapping and a loose posture, during both small talk and a moderately hard calculation. His thinking face: eyes up and to the right, pen still moving.",
              "deviationOrCluster": "Within about two seconds of the question: the pen stops, the palms flatten, blinking halts and the shoulders lock. Four changes in hands, eyes and torso, all subtractions from his baseline, and none of them matching how he looked when he was simply thinking.",
              "internalDriverHypothesis": "The penalty clause carries charge for him. Candidate causes include a change in the clause he would rather not raise, uncertainty about how it works and fear of looking unprepared, or a dispute over penalties with another client. The score cannot choose between them.",
              "tacticalProbeOrActuator": "A test of the read, not a move: ask a plain, open follow-up on the same clause (\"Walk me through how the penalty is calculated in this draft\"), then watch whether the freeze returns on the details. Later, ask an equally technical question about a different clause as a comparison.",
              "observableFeedbackAndNextMove": "On the follow-up he freezes again and his pitch rises slightly; on the comparison clause he taps and gestures normally. The charge is specific to the penalty clause. The read goes into his matrix line as a cluster tied to that clause, and the clause itself goes to the contract team for a line-by-line comparison with last year's."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same renewal meeting with the same account executive.",
            "mirrorSceneMarkdown": "You ask him to calculate a prorated credit for a mid-quarter seat reduction across three billing tiers. His pen stops, his hands go still and his eyes lock on a point on the wall for five seconds before he answers.",
            "benignRootCause": "Honest cognitive load: a multi-step calculation takes working memory, and the gestures that normally run alongside speech fall away while he computes.",
            "disconfirmingCue": "His eyes go to the same up-and-right point as in his earlier calculation, there is no lip compression, no hand to the neck and no change in posture, and his tapping resumes the moment he has the figure.",
            "falsePositiveCost": "Treating a thinking face as a stress cluster sends you hunting for a pricing trap that does not exist, wastes the meeting and signals suspicion you have no basis for."
          }
        },
        {
          "hookId": "L2-M03-cluster-scoring-threshold",
          "title": "Spike or single movement",
          "operationalFocus": "Telling a spike of independent cues tied to one question from one mechanical movement that happens to touch several cells.",
          "workedExample": {
            "setting": "A pre-launch readiness review with a product engineering lead, in a quiet room at normal temperature.",
            "sceneMarkdown": "Across earlier reviews the engineering lead has sat facing the table with relaxed shoulders and an even pace. Asked whether QA signed off on the third-party sign-in patch, she takes a sharp audible breath, presses her lips inward, grips her forearm with the opposite hand and turns her torso toward the door, all within about four seconds. Then she says, \"Yeah, we're basically green.\"",
            "ctaLoop": {
              "baseline": "Relaxed shoulders, torso squared to the table, fluid speech and frequent illustrators across several earlier technical reviews.",
              "deviationOrCluster": "Four cues from separate systems (breath, lips, arm, torso), each of which could have happened without the others, inside the before and during windows of one question. The answer itself is hedged (\"basically\") where her baseline answers are direct.",
              "internalDriverHypothesis": "The sign-off question carries charge. Possibilities include a partial sign-off, a known gap she expects to fix in time, or worry about how a delay would be received. The spike says where to look, not which.",
              "tacticalProbeOrActuator": "Re-observe rather than press: move to an unrelated item for a minute, then return to QA from a different angle with an open question (\"What's still open on the test plan for that patch?\") and watch whether the same cells light up.",
              "observableFeedbackAndNextMove": "On the return question the lip press and the forearm grip come back, and she mentions that one mobile browser failed a staging test. The spike repeated on the same topic, so it becomes a scored cluster in her matrix line, and the release checklist gets a factual check of the test results."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same readiness review, in a cramped room under a cold air-conditioning vent.",
            "mirrorSceneMarkdown": "Asked about QA sign-off, she turns her torso to the left, brings her right arm across her body and shifts her feet, all within three seconds.",
            "benignRootCause": "One mechanical movement: she twisted in a hard chair to pull her cardigan from the chair back against the cold, which turned the torso, crossed the arm and moved the feet together.",
            "disconfirmingCue": "All three cells came from a single reach; her face stays relaxed, her voice keeps its pace, and she answers directly, offering the ticket numbers for the sign-off.",
            "falsePositiveCost": "Counting one reach as three cues inflates the score past the threshold and sends the team to audit a component that was cleanly signed off."
          }
        }
      ]
    }
  },
  "B2": {
    "P1": {
      "drill": {
        "title": "Read the eyes",
        "intro": "Each scene gives you an eye change and its context. Pick the read the evidence supports, and watch for baselines and filters that make the obvious read wrong.",
        "items": [
          {
            "scene": "A procurement manager listens to a vendor's proposal for ten minutes, blinking at what you would sort as an average rate. When the vendor mentions the early-termination fee, the manager's blinking jumps sharply, the lips press together, and the manager says, \"That's standard.\"",
            "options": [
              "Blink rates wander; nothing here",
              "The manager is lying that the fee is standard",
              "The fee is a stress point: note it and check it"
            ],
            "answer": 2,
            "why": "A blink spike against an average baseline, tied to one topic and joined within seconds by lip compression from another channel, marks the fee as something that matters to the manager. It shows arousal, not a lie, so the honest read is a stress point to check, not deception, and certainly not noise."
          },
          {
            "scene": "A candidate on a video interview blinks rapidly from the first minute and rubs one eye twice. The light from their laptop screen is visibly bright on their face. Midway through, you ask about a gap in their employment and the rapid blinking continues at the same pace.",
            "options": [
              "High baseline, likely screen and dry eyes; no deviation at the gap question",
              "The candidate is anxious about the gap",
              "The rubbing is eye blocking at the gap question"
            ],
            "answer": 0,
            "why": "The fast rate was there from the start and did not change at the gap question, so it is baseline, plausibly raised by the screen. The eye rubbing came before the sensitive question, so it is not blocking tied to it. Nothing here deviates."
          },
          {
            "scene": "Taking a witness statement, an investigator notices the witness glances up and to their right before every factual detail: the time they left, the route, the weather. Asked where they parked, the witness's eyes go down and to the left, pause, and then they give the location.",
            "options": [
              "The witness is lying about where they parked",
              "Downward glances always mean an emotional memory",
              "This answer took a different route from the others; give it closer attention"
            ],
            "answer": 2,
            "why": "Against an eye home established over several neutral facts, the parking answer was retrieved by a different route, which is a deviation worth attention and a further neutral question. It is not proof of a lie, and an emotional-memory reading does not fit a neutral topic like parking."
          },
          {
            "scene": "A parent asks their teenager whether they know how the car got scratched. The teenager looks at the floor while answering \"No idea,\" exactly as they look at the floor whenever they are being questioned or corrected at home, about anything.",
            "options": [
              "Gaze aversion: the teenager is hiding something",
              "The downward gaze is this teenager's baseline when corrected; it says nothing yet",
              "Looking down shows shame, so the teenager did it"
            ],
            "answer": 1,
            "why": "The downward gaze is how this teenager always behaves under correction, so it is baseline, not deviation. Gaze aversion has many causes, including deference, and a lowered gaze cannot carry a verdict on its own. A read would need a change from that baseline and cues in other channels."
          },
          {
            "scene": "A couple are buying a car. The salesperson asks the husband about their monthly budget. He answers each budget question himself, and each time, just after he finishes speaking, he looks briefly at his wife.",
            "options": [
              "The wife likely has the final say on the budget",
              "The husband is unsure of the figures",
              "The husband is concealing the real budget"
            ],
            "answer": 0,
            "why": "A confirmation glance after speaking is read as pointing to the person with the final say. Nothing in the scene suggests concealment, and uncertainty about figures would more likely show as hesitation before answering than as a glance after it."
          },
          {
            "scene": "At an outdoor cafe on a bright afternoon, you show a friend the lease you are about to sign. Their pupils look tiny as they read the rent clause, and they say, \"Looks fine.\"",
            "options": [
              "Their pupils constricted: they dislike the clause",
              "Pupils can't be read in bright sun; look to other channels",
              "Small pupils show concentration on the clause"
            ],
            "answer": 1,
            "why": "Bright light shrinks pupils far more than any emotion does, so pupil size tells you nothing here. If you want a read of the friend's reaction, it has to come from channels the sun does not swamp, such as the mouth, the brows or the hands, against their baseline."
          }
        ]
      },
      "fieldDrills": [
        {
          "id": "muted-eye-clips",
          "title": "Muted interview clips",
          "task": "Over two weeks, watch twenty short interview or interrogation clips with the sound off. In the first minute of each, sort the blink rate (count fifteen seconds and multiply by four at least once per clip), note the lid speed, the eye home and any smile, and mark whether each smile has upper-face involvement. Then log every eye change and every smile offset as a stop or a fade with its time stamp, and rewatch with sound to write down the question or phrase that came just before each mark."
        },
        {
          "id": "hundred-eyes",
          "title": "A hundred pairs of eyes",
          "task": "Across one week of ordinary life and video, observe blink rate and shutter speed in as many interactions as you can, aiming toward a hundred, and note pupil size wherever the light is steady, with the mood and lighting you think drove it. In each, judge whether the person holds more or less eye contact than feels usual, and where their eyes go when they recall something you know to be true."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Read the face",
        "intro": "Each scene describes an expression in motion. Pick the read the evidence supports, and watch for baselines, transitions and single cues dressed up as verdicts.",
        "items": [
          {
            "scene": "A car buyer listens to the monthly payment, nods, and says, \"Yeah, that sounds pretty good.\" As the last word ends, the buyer's lips press together into a thin line and stay that way for a second.",
            "options": [
              "Agreement: the buyer said it sounds good",
              "A withheld objection, probably about the payment",
              "The buyer is lying about their budget"
            ],
            "answer": 1,
            "why": "Lip compression right after a positive statement is the classic mark of a withheld opinion, and its meaning comes from what it followed: the payment. It does not show a lie about anything, and the words alone are exactly what the face contradicts."
          },
          {
            "scene": "Told that her headcount request was approved, a director smiles broadly, cheeks raised and eyes creased. Half a second later the smile drops off her face all at once as her eyes go to her laptop to check whether the new position appears in the system.",
            "options": [
              "A social-transition cutoff: the smile was felt",
              "A stop offset: the smile was false",
              "Squelched disappointment"
            ],
            "answer": 0,
            "why": "The smile engaged the upper face, and the abrupt end coincided with the gaze moving to a task. That is a transition, not a performed stop. A stop counts only when the face drops while the person is still looking at you with nothing else to attend to."
          },
          {
            "scene": "On a video call, a partner firm's vice president hears that your security architect will hold a veto over interface changes. In the half second after the clause, the left corner of his upper lip tightens and lifts, and then he nods. Over the previous twenty minutes, including small talk about coffee, you saw the same left-lip movement four or five times while he paused to think.",
            "options": [
              "Contempt leaking at the veto clause",
              "A squelched expression of fear",
              "Probably his habitual movement; it does not mark the clause"
            ],
            "answer": 2,
            "why": "The same one-sided movement appeared repeatedly in neutral moments, so it belongs to his baseline. A unilateral lip movement is contempt's shape, but only a movement that departs from baseline, at the clause, can be read as pointing to the clause."
          },
          {
            "scene": "In a team meeting, a colleague is told that the project deadline has moved up a month. His eyebrows rise slowly, his mouth opens, and he holds the look for about three seconds while saying, \"Wow, I had no idea.\" Earlier that morning you saw the revised schedule in a shared folder he edits.",
            "options": [
              "Genuine surprise at the news",
              "The surprise is likely acted: its timing is too slow and too long",
              "He is angry about the change"
            ],
            "answer": 1,
            "why": "Genuine surprise comes and goes in under a second. A slow onset and a three-second hold mark a performed or emblematic surprise. That fits the context, but it tells you about the display, not about his motive."
          },
          {
            "scene": "Asked how she feels about being transferred to the regional office, an analyst smiles and says, \"Honestly, I'm fine with it.\" Her mouth is smiling, but the inner corners of her eyebrows are pulled up and the center of her forehead is creased.",
            "options": [
              "A blend: the brow shows distress the smile is masking",
              "She is fine with it; she said so and smiled",
              "Nothing can be read from a single expression"
            ],
            "answer": 0,
            "why": "The inner brow raise is one of the reliable movements that few people can make on purpose and that a smiling mask does not cover. A cheerful mouth under a distressed brow is a blend, and the brow is the part to believe. It is still one cue to check, not a verdict on the transfer."
          },
          {
            "scene": "A hotel receptionist greets you at the desk with a smile that stays in the mouth: no lifted cheeks, no creases at the eyes. The smile ends crisply as she turns to the screen to find your booking.",
            "options": [
              "She is hiding irritation with you",
              "A deceptive smile: she dislikes the job",
              "An ordinary social smile; nothing to read"
            ],
            "answer": 2,
            "why": "Artificial smiles are the polite currency of service and greeting, and only the false smile that claims a feeling is deceptive. Nothing is being claimed here, and the crisp end coincides with a task. Reading this as concealment is the single-cue error."
          }
        ]
      },
      "fieldDrills": [
        {
          "id": "face-log",
          "title": "A hundred faces",
          "task": "Over one week, log the facial expressions you see in a hundred short videos: name the emotion, the muscles you think produced it, and whether its offset faded or stopped. Learn the seven basic expressions (anger, contempt, disgust, fear, happiness, sadness, surprise) well enough to sketch each, and note which expression the people you see most often tend to favor. Expect long stretches with no brief expressions at all; ordinary talk carries little emotion, and no expression signals lying itself."
        }
      ],
      "labs": [
        {
          "hookId": "L2-M04-stop-vs-fade-timing",
          "title": "Stop or transition?",
          "operationalFocus": "Separating a performed smile's abrupt stop from a felt smile cut short by a shift of attention.",
          "workedExample": {
            "setting": "Budget meeting with a regional director whose team is to be audited next week.",
            "sceneMarkdown": "As the audit schedule is announced, the director smiles widely and says, \"Honestly, I love having Finance double-check our numbers.\" The smile stays in the mouth; the cheeks do not lift. The instant she finishes the sentence, still looking straight at you with nothing else to attend to, the smile drops off in one step. Her lips press thin and her jaw sets. A second later she glances at her deputy.",
            "ctaLoop": {
              "baseline": "Earlier in the meeting her smiles lifted the cheeks, creased the eyes and faded over two or three seconds; her mouth was relaxed and she glanced at her deputy only when he held the figures.",
              "deviationOrCluster": "Mouth-only smile with a stop offset in an open social moment, followed within three seconds by lip compression, jaw tension and a confirmation glance after speaking: four cues from three channels, tied to the audit announcement.",
              "internalDriverHypothesis": "Two candidates: she expects the audit to surface something in her team's approvals, or she resents the extra work landing during quarter close. The cluster shows only that the audit carries a feeling she is covering.",
              "tacticalProbeOrActuator": "Later in the meeting, ask two open questions at different moments and watch for the same cluster: first, \"How is quarter close going for your team?\" and, a few minutes later, \"Which parts of the audit scope do you expect to take longest?\"",
              "observableFeedbackAndNextMove": "On quarter close she sighs and complains openly; her expressions are full and fade naturally, with no lip compression. On the audit scope she answers in one short sentence, her lips press again and she glances at her deputy. The cluster tracks the audit scope, not the workload. Logged as a stress point on audit scope, with no conclusion about why."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same budget meeting.",
            "mirrorSceneMarkdown": "Hearing that her new headcount is approved, the director smiles warmly and says, \"That's huge, thank you.\" Half a second later the smile drops off her face at once and her brow furrows.",
            "benignRootCause": "A social-transition cutoff: at the same instant her eyes went to her laptop to check whether the new position was live in the system.",
            "disconfirmingCue": "The smile engaged the cheeks and eyes, and the abrupt end coincided exactly with her gaze moving to the screen rather than happening while she was still looking at you.",
            "falsePositiveCost": "Reading genuine pleasure as a mask makes you doubt a real ally and misfile the one part of the meeting that went well."
          }
        },
        {
          "hookId": "L2-M04-microexpression-leakage",
          "title": "Leakage or habit?",
          "operationalFocus": "Giving weight to a brief one-sided mouth movement only after checking it against the person's own facial baseline.",
          "workedExample": {
            "setting": "Scoping call with a partner firm's vice president of product.",
            "sceneMarkdown": "Reading through the draft terms, you reach the clause giving your security architect final veto over interface changes. In the half second after \"final veto,\" the left corner of his upper lip tightens and lifts, then disappears. He nods smoothly and says, \"Makes total sense,\" with a brief mouth-only smile. His fingers, resting open on the desk, curl in toward his palm.",
            "ctaLoop": {
              "baseline": "Twenty minutes of roadmap talk with symmetrical expressions, a relaxed mouth, open hands and no one-sided lip movement at any point.",
              "deviationOrCluster": "A unilateral lip-corner movement, the shape of contempt, at one clause, joined in the same few seconds by digital flexion and a mouth-only smile on verbal agreement.",
              "internalDriverHypothesis": "The veto clause reads to him as a slight on his engineers' competence, or he expects it to slow his team down. Either way, the agreement is thinner than the words.",
              "tacticalProbeOrActuator": "At the end of the call, recap the agreed items in neutral order with the veto clause among them, then ask one open question: \"Which of these do you expect your engineers to have the most questions about?\" Watch whether the same movement returns at the clause and nowhere else.",
              "observableFeedbackAndNextMove": "The lip corner tightens again as the veto is mentioned and at no other item, and he names turnaround time on reviews as the engineers' likely concern. The read is now located: the reservation sits on the veto clause, specifically its speed. Whether it is contempt for the clause or practical worry remains open and is logged that way."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same scoping call.",
            "mirrorSceneMarkdown": "As the veto clause is read, the vice president's left upper lip twitches briefly upward before he nods and agrees.",
            "benignRootCause": "A habitual one-sided movement that appears whenever he swallows or pauses to think.",
            "disconfirmingCue": "The identical twitch appeared twice during small talk about coffee and once while he looked up a date, with nothing else changing in his face, hands or voice.",
            "falsePositiveCost": "Reopening a settled clause because of a facial habit wastes the call and tells a partner you are hunting for problems."
          }
        },
        {
          "hookId": "L2-M04-fabrication-vs-recall",
          "title": "Rehearsed truth or built story?",
          "operationalFocus": "Using verbal lag, the missing upper face and the eye home to separate a constructed account from a true one told several times, then testing with an open question about detail.",
          "workedExample": {
            "setting": "Internal review of a missed regulatory filing, with the coordinator who owned the submission.",
            "sceneMarkdown": "The coordinator gives an unusually smooth thirty-second timeline: \"Uploaded at 4:15, got the confirmation banner, logged out.\" The account has no pauses and almost no gestures. On \"I was really stressed,\" a worried look appears only after the sentence ends, and the forehead stays smooth. While recalling the banner, the coordinator's eyes go to the left, away from the right-hand eye home seen all meeting.",
            "ctaLoop": {
              "baseline": "Normally speaks in short bursts with pauses and frequent illustrating gestures; retrieves routine facts with a glance up and to the right.",
              "deviationOrCluster": "Polished delivery with a sharp drop in gestures, a worried expression that trails its words and lacks the inner-brow movement, and a retrieval route away from the eye home, all within the account of the final step.",
              "internalDriverHypothesis": "Two candidates: the final submission step was never completed and the account smooths over it, or the account is polished because it has already been told several times today.",
              "tacticalProbeOrActuator": "Ask one open question about detail out of sequence, with no accusation in it: \"What did the screen show right after you clicked submit?\" Then watch the delivery, not just the answer.",
              "observableFeedbackAndNextMove": "A long pause, a jump in blink rate, eyes down to the left, and then: \"I think the page might still have been loading when I closed the tab.\" The polish covered the final step. The question now goes to the system log, and the read is logged as a gap in the account, not a verdict on the person."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same missed-filing review.",
            "mirrorSceneMarkdown": "The coordinator delivers the same polished thirty-second timeline without a pause.",
            "benignRootCause": "A rehearsed true account: she had already walked the legal team and her director through the same portal problem twice that morning.",
            "disconfirmingCue": "She answers the open detail question fluidly with specific, checkable facts (\"Edge, and page two rendered upside down, which is why I double-checked the timestamp\"), and her worried expression arrives with the words and engages the brow.",
            "falsePositiveCost": "Treating honest polish as fabrication is the Othello error: it damages someone who did their job and turns a process review into a trial."
          }
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Read the hands, arms and torso",
        "intro": "Each scene describes upper-body behavior in context. Pick the read the evidence supports, and watch for the noise that surrounds the most famous cues.",
        "items": [
          {
            "scene": "In a conference room kept cold by the air conditioning, a client sits with arms crossed from the moment the meeting starts. The fingers rest loosely on the upper arms, and nothing changes when the price is presented an hour in.",
            "options": [
              "The client is closed to the proposal",
              "Ordinary arm cross: noise, nothing to read",
              "A self-hug showing insecurity about the price"
            ],
            "answer": 1,
            "why": "The cross was there from the start, the fingers stayed relaxed and nothing changed at the price. With a cold room as an environmental filter, this is the case where the profiling literature says to ignore crossed arms. A self-hug would need palms on the body and a change at a topic."
          },
          {
            "scene": "In an internal investigation, an employee is asked three times, in different words, whether she saw an email before it was forwarded outside the company. Each time, and at no other point in an hour, her hand rises to cover the hollow at the base of her throat as she answers no.",
            "options": [
              "She is lying about the email",
              "The question troubles her; it deserves further attention",
              "Neck touching is her habit"
            ],
            "answer": 1,
            "why": "A pacifier that appears only at one question, repeatedly, shows that the question distresses her. That is a strong pointer to where attention should go, but pacifiers show distress, not guilt, and an honest person anxious about being suspected could do the same."
          },
          {
            "scene": "A buyer's hands rest on the table during a supplier presentation. As the unit price is named, the buyer's fingers uncurl slightly and stay relaxed. Ten minutes later, as the warranty exclusions are read, the same fingers curl slowly toward the palms.",
            "options": [
              "Comfort at the price, friction at the warranty",
              "The buyer is getting tired",
              "The buyer has already decided to reject the deal"
            ],
            "answer": 0,
            "why": "Digital extension at one topic and digital flexion at another map comfort and friction onto the agenda. Fatigue would not track topics this precisely, and nothing here supports a decision already made."
          },
          {
            "scene": "A couple are choosing a car. Asked whether this SUV is the model they have been looking for, one of them says \"Yes\" and one shoulder flicks up at the same moment, while the other shoulder stays still.",
            "options": [
              "A full shrug: they don't know",
              "Low commitment to the yes",
              "Discomfort with the salesperson"
            ],
            "answer": 1,
            "why": "A single-sided shrug on a statement is read as low confidence in what is being said. A full shrug would raise both shoulders evenly, and nothing in the scene points to the salesperson rather than the answer."
          },
          {
            "scene": "As a project manager is asked about a missed milestone, she shifts in her chair to reach for her bag on the floor. Her torso tilts back, her arms move off the table and her feet slide under the chair, all in one motion. Her face, hands and voice are otherwise unchanged when she answers.",
            "options": [
              "One movement with an obvious purpose: noise",
              "A three-channel cluster of withdrawal at the milestone",
              "Torso blading away from the questioner"
            ],
            "answer": 0,
            "why": "Torso, arms and feet moved together as one action with a practical purpose, so kinematic independence counts it once at most, and the reach explains it. A cluster needs separate movements from different channels."
          },
          {
            "scene": "Defending her team's reconciliation, an accountant lays her palm flat on her chest as she says, \"I personally checked every one of those invoices.\" Her voice is steady and her face is animated.",
            "options": [
              "A nervous chest touch: she is unsure",
              "A pacifier showing she is lying",
              "Emotional investment in her own claim"
            ],
            "answer": 2,
            "why": "A hand laid on the chest while stating one's own claim reads as sincerity or investment. A nervous chest touch answers someone else's bad news. Neither reading says anything about truth on its own."
          }
        ]
      }
    },
    "P4": {
      "drill": {
        "title": "Read the legs, feet and distance",
        "intro": "Each scene describes lower-body behavior in context. Pick the read the evidence supports, and count cues only once.",
        "items": [
          {
            "scene": "You walk up to two colleagues talking in a hallway and say hello. Both smile and turn their heads and shoulders toward you, but their feet stay pointed at each other.",
            "options": [
              "A full welcome: they want you to join",
              "Nothing to read: the hallway is narrow",
              "They would prefer to keep talking alone"
            ],
            "answer": 2,
            "why": "Turning only at the hips while the feet stay put is the failed version of the welcome test. A narrow hallway can limit movement, but the feet could still have opened a space; the smiles are the managed part of the greeting."
          },
          {
            "scene": "Throughout a two-hour deposition, a witness's right leg bounces steadily under the table. When asked about the transfer of funds to an offshore account, the bouncing continues at the same pace.",
            "options": [
              "Restless baseline: no change to read",
              "Happy feet: the witness is pleased with the question",
              "Impatience at the funds question"
            ],
            "answer": 0,
            "why": "A movement present from the start and unchanged at the question is baseline. It tells you about the person, not about the topic. Neither happy feet nor impatience is supported without a change."
          },
          {
            "scene": "A contractor's leg has swung gently for twenty minutes while discussing the schedule. When you ask whether the subcontractor was paid on time, the leg stops, the ankles cross and lock, and both feet draw back under the chair.",
            "options": [
              "The contractor is relaxing into the chair",
              "Distress at the payment question, worth exploring",
              "Proof the subcontractor was not paid"
            ],
            "answer": 1,
            "why": "A foot freeze followed by an ankle lock, both timed to one question, marks the topic as uncomfortable. That is a reason to look further, not proof of anything about the payment."
          },
          {
            "scene": "At 5:58 on a Friday, an analyst stands in their manager's doorway with a coat on, answering a question about next week's report. One foot points at the manager, the other toward the elevators.",
            "options": [
              "They want to leave; the reason is probably the hour",
              "The analyst dislikes the report",
              "They are hiding a problem with the report"
            ],
            "answer": 0,
            "why": "The L formation signals a wish to leave, but the coat and the hour supply an obvious reason. The cue shows intention, not its cause, and a neutral check such as asking whether they need to go would settle it."
          },
          {
            "scene": "Asked about references, a seated candidate recrosses their legs, which in one motion turns the torso slightly away and pulls the feet under the chair. Two seconds later the lips press together.",
            "options": [
              "Four independent cues: a strong cluster",
              "Two cues: the shift counts once, plus the lips",
              "No cues: recrossing legs is always comfort"
            ],
            "answer": 1,
            "why": "The recross, the torso turn and the foot withdrawal happened in one motion, so kinematic independence counts them as one cue. With the lip compression that makes two, short of the three independent cues a cluster requires."
          },
          {
            "scene": "Across a table, a client leans toward you while you discuss the timeline, sits upright when you introduce fees, and leans back away from you when you reach the cancellation terms. Which shorthand records this?",
            "options": [
              "\\ then | then /",
              "| then / then \\",
              "/ then | then \\"
            ],
            "answer": 2,
            "why": "For a person facing you, / is leaning toward you, | is upright and \\ is leaning away. The record should also note each topic, since the shifts mean little without what preceded them."
          }
        ]
      },
      "fieldDrills": [
        {
          "id": "slash-shorthand",
          "title": "Spine shorthand in three meetings",
          "task": "In three meetings this week, keep a running string of slashes for one or two people: / leaning toward the speaker, | upright, \\ leaning away. Beside every shift, write what was being said just before it, and mark any shift you can explain by the chair, a screen or hearing. Over the same week, note in fifty interactions whether each person breathes mainly from the belly or the chest."
        },
        {
          "id": "lower-body-scan",
          "title": "Lower-body scan, logged now and read later",
          "task": "Before the week starts, list the lower-body behaviors from your scoring key and keep the list with you. Watch strangers talking in a café or waiting room over the top of your phone and log every lower-body cue you can see, with the time and what you could hear. For each, note whether three or more independent cues from different channels appeared within the same three to five seconds. Interpret nothing until the end of the week, then read the whole log at once."
        }
      ]
    }
  },
  "B3": {
    "P1": {
      "drill": {
        "title": "Load, arousal or noise?",
        "intro": "Each scene describes a voice change. Choose the read that best fits what was observed, using the baseline and the question that produced it.",
        "items": [
          {
            "scene": "In a hiring interview, a candidate has answered eight questions with a short, steady pause before each. Asked why they left their last job, they reply \"Why did I leave my last job...?\" and then answer smoothly, a touch faster than before.",
            "options": [
              "Nothing to note: the pause was within their usual range",
              "A hesitancy echo plus a speed-up tied to one question: worth a note and a later check",
              "Clear evidence they were fired and are hiding it"
            ],
            "answer": 1,
            "why": "Repeating the entire question is the time-buying form of hesitancy, and the faster delivery departs from an established baseline on the same question, so two voice cues land on one stimulus. That justifies a note and a later check of the same topic, but no conclusion about why they left; the cues show friction, not its cause."
          },
          {
            "scene": "A software engineer from abroad, speaking English as a second language, pauses for two or three seconds before almost every answer in a technical interview and often says \"how do you say\" while searching for a word. On a question about a failed project, the pause is about the same length.",
            "options": [
              "Long latency on the failure question: a stress spike",
              "Arousal, because the topic is a failure",
              "Ordinary second-language load across the whole conversation; no deviation on the failure question"
            ],
            "answer": 2,
            "why": "Second-language speech raises latency and word-searching for every answer, so the baseline itself is slow. A pause the same length as all the others is not a deviation, and reading it as one is a baseline error, not a finding."
          },
          {
            "scene": "A manager presenting quarterly numbers to the leadership team speaks quickly and slightly high for the first five minutes, then settles into a slower, lower voice. Twenty minutes in, when a director asks about one regional figure, the voice climbs again and the manager clears their throat twice before answering.",
            "options": [
              "The return of pitch and throat clearing on one question, after the opening nerves had settled, is the cue worth noting",
              "The opening was a stress spike, so the whole presentation is suspect",
              "Presenters are always nervous, so none of it means anything"
            ],
            "answer": 0,
            "why": "Early tension in a presenter is ordinary and wears off; the informative change is the voice that had relaxed and tightened again on one specific question. Reading the opening as a spike treats normal nerves as a signal, and dismissing all of it throws away a real deviation."
          },
          {
            "scene": "A witness to a workplace accident describes it in an even, flat voice with no change in pitch or speed, even when describing an injured colleague. An observer concludes the witness must be telling the truth because they are so calm.",
            "options": [
              "Correct: calm delivery is a sign of truthfulness",
              "The flatness proves the witness is concealing guilt",
              "Unsupported: a flat voice proves nothing without knowing whether this person usually shows emotion in their voice"
            ],
            "answer": 2,
            "why": "The absence of vocal emotion is not evidence of truth; some people rarely show emotion in their voices, and some deliberately speak evenly because they expect calm to be read as honesty. Without the person's usual voice, the flatness cannot be read in either direction."
          },
          {
            "scene": "In an expense review, an employee answers routine questions about travel at an even pace. When asked whether a particular dinner was with a client, their pitch rises slightly, they answer quickly, and the reviewer notices the throat rise in a swallow just as the question is finishing.",
            "options": [
              "Arousal tied to one question, with a cue before and during the answer: note it and test the topic again later",
              "Cognitive load from trying to remember the dinner",
              "Proof that the dinner was personal"
            ],
            "answer": 0,
            "why": "Pitch, speed and the pre-swallow all point to activation, and they cluster on a single question against a calm baseline. Remembering a dinner would show more in latency and pauses than in pitch; and arousal says the topic matters to the speaker, not that the claim is false."
          },
          {
            "scene": "On a phone call, a supplier who usually speaks crisply sounds hoarse, slow and low throughout, with frequent throat clearing. They mention they have been fighting a cold all week.",
            "options": [
              "Throat clearing throughout: high stress about the contract",
              "Sadness, because the voice is slower and lower",
              "An environmental filter: illness changes the whole vocal baseline for this call"
            ],
            "answer": 2,
            "why": "A cold changes pitch, pace and throat behavior across the whole call, so it resets the baseline rather than producing deviations. Throat clearing only becomes informative when it is tied to a specific moment against an otherwise stable voice."
          }
        ]
      }
    },
    "P2": {
      "drill": {
        "title": "Indicator, habit or the question?",
        "intro": "Each scene gives a question and an answer. Decide what, if anything, the answer's shape supports, checking the speaker's habits and the question itself before you score.",
        "items": [
          {
            "scene": "A warehouse supervisor asks a forklift driver, \"Did you move the pallets in bay six last night?\" The driver says, \"I've been here nine years, I've got the safety award two years running, and everybody knows I don't cut corners.\"",
            "options": [
              "A résumé statement that is also a non-answer: two indicators on one question",
              "A confident denial from a reliable employee",
              "Question reversal"
            ],
            "answer": 0,
            "why": "The reply lists credentials and never says whether the driver moved the pallets, so it scores as a résumé statement and a non-answer together. Hearing it as a denial is the gap-filling the listener supplies; there is no question turned back on the supervisor, so it is not a reversal."
          },
          {
            "scene": "In-house counsel, asked in a project meeting whether the client was informed of a delay, says, \"To the best of my knowledge, the client was informed on the twelfth.\" Earlier, asked about the meeting room, a lunch order and the timeline, counsel used the same careful phrasing.",
            "options": [
              "An exclusion about something counsel should know: a cue",
              "Compliance-register habit, and counsel did not send the notice, so the hedge is reasonable",
              "Over-apology"
            ],
            "answer": 1,
            "why": "Counsel hedges on every topic, including trivial ones, so the phrase is part of the verbal baseline, and the notice was another person's job, so an exclusion is appropriate anyway. Scoring it would punish a professional habit."
          },
          {
            "scene": "A sales rep has said \"yeah\" and \"nah\" all morning in a pipeline review. Asked whether a large deal was discounted beyond policy, the rep says, \"No, sir. I did not offer that discount. That is not something I would do.\"",
            "options": [
              "A politeness spike, non-contraction and résumé-flavored denial on one topic: a cluster worth a later check",
              "Ordinary respect for a senior manager",
              "Nothing: denials are always firm"
            ],
            "answer": 0,
            "why": "The register jumps from casual to formal on one question with the same listener, contractions disappear, and the last sentence appeals to character instead of facts. Respect for seniority would have shown all morning, not on one question."
          },
          {
            "scene": "A detective says to a witness, \"Start at the beginning and take me through Friday step by step.\" The witness gives a tidy, ordered account from waking up to going to bed, with times at each step.",
            "options": [
              "Direct chronology: a strong indicator of rehearsal",
              "Hesitancy",
              "No score: the question asked for sequence, which voids chronology"
            ],
            "answer": 2,
            "why": "Chronology counts only when the speaker chooses perfect order unprompted for an emotional event. When the questioner requests a step-by-step account, an orderly answer is compliance, and the literature names this as the most common way interviewers trigger the cue themselves."
          },
          {
            "scene": "A nurse manager asks a staff nurse who trained abroad and speaks English as a second language whether she checked the patient's allergy band. The nurse answers, \"Yes, ma'am, I did not forget, I checked it before the medication,\" in the same formal register she has used all shift.",
            "options": [
              "Politeness and non-contraction: deception likely",
              "Consistent formal second-language register; no shift to score",
              "Mini-confession"
            ],
            "answer": 1,
            "why": "Formality, \"ma'am\" and uncontracted forms run through this speaker's whole shift, partly because textbook English avoids contractions, so nothing shifted on this question. The scene also contains a direct answer: she says she checked."
          },
          {
            "scene": "A partner asks, \"Who were you texting at midnight?\" The other partner answers, \"Why are you going through my phone? What is this, an interrogation?\"",
            "options": [
              "Question reversal that also leaves the question unanswered",
              "Exclusion",
              "A reasonable privacy complaint that proves innocence"
            ],
            "answer": 0,
            "why": "The reply turns the question back on the asker and attacks the motive for asking, and it never says who was texted, so it scores as a reversal and a non-answer. Whether the privacy complaint has merit is a separate matter; it neither proves innocence nor answers the question."
          }
        ]
      }
    },
    "P3": {
      "drill": {
        "title": "Family, distance or habit?",
        "intro": "Each scene gives part of an account. Decide what the pronouns and distancing words support, checking the speaker's habits and the topic first.",
        "items": [
          {
            "scene": "Asked how a product launch went, a marketing lead says: \"I pulled the plan together, I briefed the agency, I ran the numbers. The pricing page went live with the wrong figure, and then I flagged it to finance.\"",
            "options": [
              "A Team speaker",
              "A dropped I on the one step that went wrong: worth a later open question about the pricing page",
              "Pronoun absence throughout: likely fabricated"
            ],
            "answer": 1,
            "why": "The lead narrates every action in the first person except the error, which arrives with no agent. That is a local cue pointing at one step; it says nothing about who made the mistake, and the rest of the account is full of pronouns, so general absence does not apply."
          },
          {
            "scene": "A team captain describing a lost match says: \"We didn't defend the corners, we lost our shape after the break, and we gave away two cheap goals. We've got to own that.\" Every interview from this captain over the season sounds the same.",
            "options": [
              "A Team speaker describing a shared result: no distancing",
              "Distancing: \"we\" spreads the blame for the captain's own mistakes",
              "An Others speaker"
            ],
            "answer": 0,
            "why": "This captain says \"we\" for wins and losses alike, all season, so \"we\" is the baseline, and the speaker takes ownership in the last line. Reading it as blame-spreading would need a shift from I to we, which never happened."
          },
          {
            "scene": "A recruiter asks a candidate from Madrid, speaking English, about their last role. The candidate says: \"Managed a team of six. Built the reporting process, and reduced the close from ten days to six.\" Subject pronouns are missing in most of their answers on every topic.",
            "options": [
              "Pronoun absence: the achievements may be invented",
              "A dropped I on achievements only",
              "A carry-over from a first language that omits subject pronouns, present across topics: no deviation"
            ],
            "answer": 2,
            "why": "Spanish routinely leaves out the subject pronoun, and the candidate drops it on every topic, so absence is this speaker's baseline. The cue would only exist as a change from that habit, which the scene does not show."
          },
          {
            "scene": "In a custody mediation, one parent refers throughout to \"Sam\" and \"our kids\". When the discussion turns to the weekend of the missed pickup, the same parent says, \"Your son was not ready, and that woman you live with didn't answer the door.\"",
            "options": [
              "Two distancing nouns arriving on one topic: friction around that weekend, source unknown",
              "Proof the parent is lying about the pickup",
              "Ordinary courtroom formality"
            ],
            "answer": 0,
            "why": "The parent's baseline uses names and \"our\", and the shift to \"your son\" and \"that woman\" lands on one topic. Distancing can come from guilt, hurt or contempt, so it marks where the friction is without saying which; nothing about the register is formal or required by the setting."
          },
          {
            "scene": "A clinician presenting a case at a hospital meeting says, \"The patient presented with chest pain; the individual reported no prior history.\" The clinician never uses the patient's name.",
            "options": [
              "Distancing from a patient they mistreated",
              "Professional convention: in clinical case talk the neutral noun is the baseline",
              "A dropped I"
            ],
            "answer": 1,
            "why": "Clinicians are trained to use \"the patient\" and avoid names in case presentations, partly for confidentiality, so the neutral noun is baseline for the setting. A distancing noun counts only where the speaker would normally use the name."
          },
          {
            "scene": "Asked what happened on the evening of a warehouse break-in, a night guard says: \"Got in at ten, did the first round, checked the loading dock, locked up the side door, did the second round at midnight, nothing unusual.\" In the earlier small talk the guard spoke in full sentences full of \"I\" and \"my\".",
            "options": [
              "The guard's normal clipped style",
              "Pronoun absence that departs from the guard's own baseline, on the key topic: note it alongside the orderly sequence and check later",
              "A Self speaker"
            ],
            "answer": 1,
            "why": "The guard used I freely in small talk and loses every pronoun on the evening in question, so the absence is a deviation tied to the stimulus. The perfectly ordered, unprompted sequence adds a chronology indicator from Part 2; together they justify an open follow-up on that night and a check of the logs, not a conclusion."
          }
        ]
      }
    },
    "P4": {
      "fieldDrills": [
        {
          "id": "single-sheet-speech-log",
          "title": "The single-sheet speech log",
          "task": "Choose one long conversation or recorded interview a day for a week. On a single sheet, tally the speaker's pronouns into Self, Team and Others and name the dominant family, capture at least three positive and three negative adjectives verbatim, and mark every verbal stress indicator and vocal change beside the exact topic being discussed when it appeared. At the end of the week, circle the indicators that clustered on one topic and cross out the ones that turned out to be that speaker's habit."
        },
        {
          "id": "predict-the-words",
          "title": "Predict the words",
          "task": "Pick two people you will speak with twice this week. After the first conversation, write their likely pronoun family and their three strongest adjectives in each column. Before the second, on a different topic, predict which family and which kind of adjectives you will hear; afterward, record what you actually heard and whether the read held."
        }
      ],
      "labs": [
        {
          "hookId": "blue-B3-politeness-spike-vs-formal-register",
          "title": "Politeness spike or formal register",
          "operationalFocus": "Tell a register shift that lands on one topic from a speaker whose formal, hedged register runs through every topic.",
          "workedExample": {
            "setting": "Month-end review in a small finance team, manager and project coordinator, thirty minutes in",
            "sceneMarkdown": "The coordinator has been relaxed all meeting: \"yeah, totally\", \"we didn't get to that one\", \"it's on my list.\" The manager asks about three late vendor invoices, then about one vendor in particular. The coordinator's answer comes slightly faster and a little higher: \"No. No, ma'am. I did not sign off on that. As far as I am aware it went through the normal process.\" On the next topic, a staffing question, the coordinator is back to \"yeah, for sure.\"",
            "ctaLoop": {
              "baseline": "Casual register throughout: contractions, \"yeah\", first names, an even mid-range voice at a steady pace.",
              "deviationOrCluster": "On one vendor only: a politeness spike (\"No, ma'am\"), a non-contraction (\"I did not\"), an exclusion about a process the coordinator runs (\"as far as I am aware\"), plus a small rise in pitch and speed. Four independent cues on one topic, absent before and after.",
              "internalDriverHypothesis": "Something about that vendor's invoices produces friction for the coordinator: possibly a known irregularity, fear of being blamed for someone else's approval, or surprise at being asked. The cluster marks the topic; it does not choose among these.",
              "tacticalProbeOrActuator": "Ten minutes later, ask an open, low-pressure question on the same topic: \"Walk me through how that vendor's invoices usually get from receipt to payment.\" Then listen for whether the register shifts again on that vendor and nowhere else.",
              "observableFeedbackAndNextMove": "If the formal register, hedges and speed return only on that vendor, the read holds and the next step is to check the approval records, not to question the coordinator further. If the coordinator walks through the process in the same casual register as everything else, downgrade the first spike to surprise at a pointed question and log it as unconfirmed."
            }
          },
          "deceptiveNonExample": {
            "setting": "Same review, but with the department's compliance officer answering the same question about the same vendor",
            "mirrorSceneMarkdown": "Asked about the vendor's invoices, the compliance officer says, \"No. I did not approve those invoices. To the best of my knowledge they were processed under the standard control.\" The words almost match the coordinator's.",
            "benignRootCause": "A professional register trained around liability: this speaker hedges, avoids contractions and speaks formally on every topic, and approvals are not part of the role, so an exclusion is the accurate answer.",
            "disconfirmingCue": "Earlier, asked about the lunch order and the meeting room, the officer said \"I would not object\" and \"to my knowledge it is booked.\" No change in pitch, speed or latency on the invoice question.",
            "falsePositiveCost": "Treating a colleague's professional caution as a stress cluster sends attention to the wrong person, sours a working relationship and, worse, can pull scrutiny away from the topic where the real spike occurred."
          }
        },
        {
          "hookId": "blue-B3-dropped-i-vs-we-narrator",
          "title": "Dropped I or habitual we",
          "operationalFocus": "Tell an agent who vanishes from one step of an account from a speaker who narrates everything in the collective voice.",
          "workedExample": {
            "setting": "Hospital ward, a charge nurse reviewing an overnight incident with the night-shift nurse who covered bed nine",
            "sceneMarkdown": "Asked to describe the night, the nurse answers in full first-person sentences: \"I came on at seven, I took handover, I checked the board, I called pharmacy about bed nine's antibiotics.\" Then: \"The six o'clock dose got charted, and then the patient was moved upstairs.\" The second sentence comes a little faster than the first. The rest of the account returns to \"I\" without difficulty.",
            "ctaLoop": {
              "baseline": "First-person narration, steady pace, specific times and names throughout the shift.",
              "deviationOrCluster": "A dropped I on the single step under review (\"the dose got charted\"), passive voice where every other step had an agent, and a brief speed-up on that sentence. Two independent cues tied to one step.",
              "internalDriverHypothesis": "The nurse has friction with the six o'clock dose: possibly an error of their own, a step a colleague performed that they are uneasy about, or simply that someone else charted it and they are reporting what they saw. The language marks the step; it does not say whose act it was.",
              "tacticalProbeOrActuator": "Ask one open question about that step alone: \"Tell me about the six o'clock round, from when you got to bed nine.\" Listen for whether the nurse comes back into the sentences as the agent.",
              "observableFeedbackAndNextMove": "If the nurse answers \"I went in at quarter to six, the bag was already hung, Sam had charted it\", the agent returns and the gap is explained, and the read shifts to a fact to check with the colleague named. If the step stays agentless and vague while the rest of the account stays full of I, the read holds and the medication record and the dispensing log are the next things to check."
            }
          },
          "deceptiveNonExample": {
            "setting": "Same review, with a different night-shift nurse who trained in a unit where every account is given in the team voice",
            "mirrorSceneMarkdown": "This nurse says: \"We came on at seven, we took handover, we were short one, we chased pharmacy for bed nine, we charted the six o'clock and we moved the patient up.\" There is no I in the account at all.",
            "benignRootCause": "A habitual Team pronoun family reinforced by training: this speaker reports every shift in \"we\", including mistakes and credit, and uses the same voice in every handover.",
            "disconfirmingCue": "The \"we\" runs through every step, not just the six o'clock dose; on the follow-up the nurse says \"we got the dose in late, that's on us\", owning the error in the same voice, with no change in pace or pitch.",
            "falsePositiveCost": "Reading a team speaker's habitual we as evasion treats a conscientious nurse as a suspect, discourages the collective reporting that safety reviews depend on, and wastes the review's attention on language instead of on the record."
          }
        }
      ]
    }
  },
  "B4": {
    "P1": {
      "drill": {
        "title": "Read the need in the scene",
        "intro": "Each scene gives you evidence from one or more channels. Pick the read the evidence best supports, including when the honest answer is that there is no need read yet.",
        "items": [
          {
            "scene": "In a police interview about a bar fight, the witness keeps returning to how the bouncer \"tried to tell me where I could stand\" and adds, unprompted, that he has never backed down from anyone in his life. When the detective asks him to slow down, his voice gets louder and he plants both hands on the table.",
            "options": [
              "Approval: he wants the detective's good opinion",
              "Strength: being dictated to is the grievance, and the challenge drew volume",
              "Pity: he is describing how badly he was treated",
              "No read: one interview is too little"
            ],
            "answer": 1,
            "why": "The complaint is about being told what to do, the unprompted addition is a defiance claim, and the recovery to a mild instruction is volume and posture: three channels pointing at strength. Pity would pay off in what he endured rather than what he refused, and approval would show as qualifying and checking the detective's reaction."
          },
          {
            "scene": "A new hire tells her manager, unprompted, that her old team ate lunch together every day. In the next ten minutes she asks twice whether there are offsites and mentions that her former colleagues still text her constantly. When told the role is mostly solo, she compresses her lips and touches her neck.",
            "options": [
              "Acceptance: group content across topics, and the cluster lands on working alone",
              "Significance: she wants to show she was popular",
              "Approval: she wants the manager to like her",
              "Intelligence: she is checking how the team operates"
            ],
            "answer": 0,
            "why": "Group membership runs through the additions, the questions and the cluster's trigger, which is the prospect of being outside a group. Significance would pay off in her impact or position, and approval would show as permission-seeking and self-deprecation aimed at the manager."
          },
          {
            "scene": "At a project review, an engineer interrupts a junior colleague's simplified diagram: \"If we merge those queues we fail the security audit next month.\" His tone is flat. When the junior adds a fourth box to separate them, he nods, says \"that fixes it\", and moves to the next item.",
            "options": [
              "Intelligence: he corrected a junior in public",
              "Strength: he took control of the discussion",
              "No need read: a proportionate correction with a plain recovery",
              "Approval: he wanted the room to see he was right"
            ],
            "answer": 2,
            "why": "This is the obvious-read trap. The correction names a concrete consequence, carries no surplus heat, and the recovery is to accept the fix and move on, which is what professional rigor looks like. An intelligence need would show in the recovery: correcting the person as well as the error, or lecturing the room after the problem was solved."
          },
          {
            "scene": "A sales prospect opens a call by saying he is \"terrible with these technical decisions\" and asks twice whether it is all right to ask a basic question. Later he mentions that he never sends food back at restaurants because he hates making a fuss.",
            "options": [
              "Pity: he is describing his weaknesses",
              "Approval: self-deprecation waiting for contradiction, permission-seeking, friction avoidance",
              "Intelligence: he is worried about looking ignorant",
              "Acceptance: he wants to fit in with technical buyers"
            ],
            "answer": 1,
            "why": "Self-deprecation offered early, permission asked where none is needed, and an aversion to friction with staff are all listed approval indicators, from three channels. An intelligence need would defend competence rather than disclaim it, and pity would pay off in hardship rather than in waiting for reassurance."
          },
          {
            "scene": "Over a family dinner, a brother answers \"how's work?\" with an account of a three-day deadline on a week-long project, then a story about the flu he worked through last month. When his sister suggests he ask for an extension, he says she doesn't understand and describes the deadline again, with more detail.",
            "options": [
              "Strength: he refuses his sister's suggestion",
              "Significance: he wants credit for working hard",
              "Pity: hardship added to a neutral question, and advice drew a bigger retelling",
              "Approval: he wants his sister to approve of his choices"
            ],
            "answer": 2,
            "why": "The addition, the story's payoff and the recovery all point to pity: advice registered as being disregarded, and the recovery was to make the hardship larger. A significance read would need the stories to end in what his effort achieved rather than what it cost him."
          },
          {
            "scene": "You find a colleague's long explanation of a statistical method condescending and are about to write \"intelligence need, lectures people\". Checking your notes, you see she was asked the question directly, by a manager who looked confused, and that your own hook profile lists intelligence as your primary need.",
            "options": [
              "Keep the read: the lecture is the evidence",
              "Hold the read: the explanation was requested, and the charge you felt points to your own need",
              "Change the read to approval: she wanted the manager's good opinion",
              "Change the read to significance: she wanted the floor"
            ],
            "answer": 1,
            "why": "A requested explanation is weak evidence of a need, and the irritation matches the reader's own top need, which is the projection pattern. The rule is to require an extra independent piece of evidence before writing a need that is also your own; switching to another need on no new evidence repeats the same error."
          }
        ]
      },
      "labs": [
        {
          "hookId": "L2-M05-need-fear-inversion",
          "title": "Reading the fear behind a bid",
          "operationalFocus": "Mapping a visible bid to the fear on its other side, and separating a touched fear from proportionate professional rigor.",
          "workedExample": {
            "setting": "Architecture kickoff for a new product, with a senior systems architect and two junior engineers.",
            "sceneMarkdown": "Twice in fifteen minutes the architect interrupts to deliver unprompted explanations of basic caching theory, each ending with a mention of the system he designed at his previous company. A junior engineer then draws a three-box simplification of his model on the whiteboard. Within a second or two the architect's jaw tightens and his shoulders draw back, and he says coolly, \"That's fine for a slide deck, but it ignores how real distributed systems behave.\" For the next several minutes he addresses only the senior people in the room and uses noticeably more technical vocabulary than before.",
            "ctaLoop": {
              "baseline": "At the whiteboard explaining his own designs he is relaxed, expansive and patient, with a steady voice.",
              "deviationOrCluster": "Jaw tension, a shoulder shift and a cooler tone, appearing within seconds of the simplification, followed by a recovery that raises the vocabulary and turns to the senior audience.",
              "internalDriverHypothesis": "Primary intelligence, with significance as secondary (stories that end in what he built). The fear touched is being seen as less expert, here by having his model made to look simple.",
              "tacticalProbeOrActuator": "Test the read without moving him: wait for the next natural simplification, or ask a neutral open question about the design (\"Which parts of the model matter most at scale?\") and watch whether the same cluster and recovery appear when the junior engineer speaks next.",
              "observableFeedbackAndNextMove": "If the cluster and the elevated vocabulary repeat each time his model is simplified, and not when it is merely questioned on facts, the intelligence read firms from tentative to working. If he answers the question plainly and treats the junior's next point on its merits, downgrade the read and look for another trigger, such as time pressure."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same kickoff.",
            "mirrorSceneMarkdown": "The architect interrupts the junior engineer's diagram briskly: \"Hold on, if we merge the auth queue and the billing queue like that, we break card-data isolation and fail next month's audit.\" When the junior adds a fourth box to separate them, he nods and says, \"Good, that solves it.\"",
            "benignRootCause": "Proportionate risk control: a concrete consequence, named once, with no surplus heat and no audience-directed recovery.",
            "disconfirmingCue": "A flat, matter-of-fact tone, no comment on the person, and immediate acceptance of the fix followed by moving on.",
            "falsePositiveCost": "Reading a real risk catch as an intelligence need makes you discount a valid warning and file a competent colleague as insecure, which colors every later read of him."
          }
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Hear the need in the conversation",
        "intro": "Each scene describes the shape of a conversation. Pick the read the pattern best supports, and watch for heat with hidden stakes and for collisions.",
        "items": [
          {
            "scene": "During a performance review, an account manager is told her client retention was the best on the team, and her quarterly paperwork was late twice. She thanks the manager briefly for the first point, then spends fifteen minutes on the paperwork, returning to it twice after the manager moves on, each time asking whether it will \"go on the record\".",
            "options": [
              "Significance: she wants credit for retention",
              "Approval: the criticism, not the praise, holds her, and she asks about a verdict",
              "Strength: she is resisting the manager's authority",
              "Pity: she wants sympathy for her workload"
            ],
            "answer": 1,
            "why": "The return is to the criticism, the defense is effortful, and the request is about a formal verdict, all pointing to approval and its fear of disapproval. A significance need would hold onto the retention praise; strength would show as pushback on the manager's right to judge."
          },
          {
            "scene": "A facilities manager shouts at a parking attendant for ten minutes over a reserved space, though the attendant has no authority over allocations and the space was freed as soon as he complained. Colleagues say it is the first time they have seen him raise his voice in three years.",
            "options": [
              "Strength: heat far beyond the stakes, aimed at someone with no power",
              "Hold the read: one outburst against a quiet three-year baseline",
              "Pity: he feels mistreated",
              "Significance: the reserved space marks his status"
            ],
            "answer": 1,
            "why": "The heat-to-stakes gap is large, but a single outburst after years of calm baseline is exactly where hidden stakes or accumulated strain are most likely. It is a reason to form a hypothesis and watch for a repeat, not to write a need; strength and significance are both candidates only if the same kind of trigger produces the same surplus again."
          },
          {
            "scene": "In a design review, a senior designer points out a real accessibility flaw in a colleague's mockup, then immediately adds, \"but honestly, it's probably fine, ignore me.\" After the meeting she sends the colleague a detailed message explaining the flaw and how to fix it.",
            "options": [
              "Approval: she wants the colleague to like her",
              "Intelligence alone: she wants to show expertise",
              "A collision of intelligence and acceptance: correct, then cancel, then correct in private",
              "No read: she was being polite"
            ],
            "answer": 2,
            "why": "The pattern is oscillation: a correct point, an instant self-cancelling softener in front of the group, and the full correction delivered where no group is watching. That is the signature of one need served at the cost of another. Politeness alone would not explain the private follow-up, and intelligence alone would not explain the public retreat."
          },
          {
            "scene": "A customer received a full refund for a faulty order but keeps escalating, to a supervisor and then by email, repeating each time that the first agent \"talked to me like I was an idiot\". He has not asked for anything further.",
            "options": [
              "Intelligence: the grievance is being treated as stupid, and the heat outlasts a settled outcome",
              "Pity: he wants sympathy for the faulty order",
              "Strength: he wants to win",
              "Significance: he wants a supervisor's attention"
            ],
            "answer": 0,
            "why": "The practical stakes are settled, so the surplus heat is about what the exchange said about him, and the repeated grievance names the intelligence fear of being seen as dumb. Pity would center on the hardship of the faulty order, and strength on being told what he could or could not have."
          },
          {
            "scene": "In a team meeting, a project lead speaks first on every open question, summarizes others' points in her own words, and takes the closing word on the decision. One-to-one with her director, she asks permission for small changes and watches his face closely after each sentence.",
            "options": [
              "She is inconsistent, which points to deception",
              "Significance in the group, approval with the director: two settings, two reads",
              "Acceptance: she adapts to whoever is present",
              "Strength: she controls both conversations"
            ],
            "answer": 1,
            "why": "Going first and taking the final word are significance indicators in a group; permission-seeking and checking one face are approval indicators. Both reads can be true, recorded by setting, and the shift is part of the profile. Different behavior across rooms is not, by itself, evidence of deception."
          },
          {
            "scene": "An investigator asks a claimant about the business, and he returns three times to his late father, the founder. To test the read, she asks how the business fared after the founder died. He answers in detail about cash flow and a lost supplier and does not mention respect, reputation or the industry again.",
            "options": [
              "Confirmed significance: he returned to the father three times",
              "Confirmed pity: he is grieving",
              "Switch to strength: he is defensive about the business",
              "Downgrade the read: the test produced no repeat of the standing theme"
            ],
            "answer": 3,
            "why": "The open question was a fair test, and it did not reproduce the theme of standing and being dismissed. The returns may reflect grief, which is not a need on the map. Grief is not pity either, which would show as a bid for recognition of hardship, and nothing in the answer supports strength."
          }
        ]
      },
      "labs": [
        {
          "hookId": "L2-M05-conversational-gravity-read",
          "title": "What the talk returns to",
          "operationalFocus": "Finding a person's active need from what they return to in open air, what they ask for and where a cluster lands, while ruling out a practical explanation.",
          "workedExample": {
            "setting": "Onboarding conversation with a regional sales lead who has just transferred to a team that works largely remotely and independently.",
            "sceneMarkdown": "Given three minutes of open air, he talks almost entirely about how his old team ate lunch together every day and covered for each other. He asks twice about offsites and once whether the team has a group chat. When the manager mentions that reps here mostly work their territories alone, his lips compress, his hand goes to the side of his neck, and he produces a smile that does not reach his eyes. A minute later he returns, unprompted, to a story about his old team's holiday party.",
            "ctaLoop": {
              "baseline": "Warm and animated, with open posture and an easy voice, while talking about his old team's routines.",
              "deviationOrCluster": "Lip compression, a neck touch and a false smile within seconds of \"mostly work alone\", plus a return to group content after the subject had moved on.",
              "internalDriverHypothesis": "Primary acceptance: group content across topics, requests for inclusion, and a cluster triggered by the prospect of being outside a group. The fear is of not belonging.",
              "tacticalProbeOrActuator": "Test the read with a neutral open question that gives room in a different direction: \"What made your last territory work well?\" Then listen for whether the answer returns to the people or goes to the mechanics of the job.",
              "observableFeedbackAndNextMove": "If he answers with the team, the lunches and who had whose back, the acceptance read firms to working. If he answers with response times, support and tools, the cluster probably had a practical cause, and the read goes back to tentative."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same onboarding conversation.",
            "mirrorSceneMarkdown": "The sales lead asks twice how closely the team collaborates and compresses his lips when told reps mostly work alone. Asked what made his last territory work, he describes a solo territory that failed because engineering took three weeks to answer scoping questions.",
            "benignRootCause": "An operational worry about support for deals, learned from a real failure, not a need for belonging.",
            "disconfirmingCue": "He is indifferent when offsites come up; his posture opens only when the manager describes the escalation channel and the one-day response commitment from the solutions team.",
            "falsePositiveCost": "Filing him as acceptance-driven would lead you to read his later questions about support as social anxiety, and to miss that his real concern is whether he can close deals here."
          }
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Hear the decision style",
        "intro": "Each scene gives you the reasons a person offered for a choice. Pick the style the reasons best support, or the reason the read should wait.",
        "items": [
          {
            "scene": "Asked why she bought her house, a client says the first thing she checked was what similar houses had sold for over ten years, then the roof's age, then the school district's effect on resale. She mentions in passing that she liked the garden.",
            "options": [
              "Necessity: she bought what she needed",
              "Investment: return and protection of value lead, with energy on resale",
              "Conformity: she checked what others paid",
              "Social: the garden is for guests"
            ],
            "answer": 1,
            "why": "The first reason and the reason with the most energy are both about return, and the comparison class is cost against future value. Checking sale prices is about value, not about what peers chose; necessity would compare the house against alternatives and ask what it does that they cannot."
          },
          {
            "scene": "A suspect explains why he joined a break-in: \"Everybody on the crew was doing jobs like that. You don't sit one out, it's not how it works with us.\" Asked about the money, he shrugs and says it wasn't much.",
            "options": [
              "Investment: he wanted the money",
              "Deviance: breaking the law breaks social norms",
              "Conformity: the reason is what his peer group does and accepts",
              "Necessity: he had no choice"
            ],
            "answer": 2,
            "why": "The reason compares the choice against peers and what is acceptable to them, and he dismisses the return. The act broke society's norms, but his stated question was whether his group was doing it; deviance would frame the choice against the norm and as a way to stand out."
          },
          {
            "scene": "A procurement lead at a hospital asks a vendor three times which other hospitals in the region use the system. The hospital's regulator requires evidence of prior use at comparable institutions before any purchase is approved.",
            "options": [
              "Conformity: the questions are about peers",
              "Investment: she is protecting the budget",
              "Novelty: she wants the newest system",
              "Hold the read: the regulator requires exactly this question"
            ],
            "answer": 3,
            "why": "This is the trap item. The questions sound like conformity, but the situation compels them, so they say little about how she chooses. Read only what goes beyond what the role would make anyone ask, and collect reasons from decisions she makes freely."
          },
          {
            "scene": "Explaining why he switched careers to furniture making, a former lawyer leads with \"I wanted something nobody in my family had ever done\", then adds that he was the first student in his course to use a new joinery machine.",
            "options": [
              "Deviance, with novelty second: departure from the norm leads, a first follows",
              "Necessity: law was not working for him",
              "Social: he wants people to find his work interesting",
              "Investment: craft work holds its value"
            ],
            "answer": 0,
            "why": "The first reason compares the choice against his family's norm, which is deviance, and the second is a first, which is novelty, its neighbor on the map. Nothing in the reasons concerns function, return or other people's reactions."
          },
          {
            "scene": "A colleague still uses a laptop with a cracked hinge. When the team gets upgrades, she declines: \"It does everything I need. When it stops, I'll get whatever replaces it for the least money.\"",
            "options": [
              "Investment: she is maximizing return",
              "Conformity: she is avoiding standing out",
              "Necessity: function and sufficiency, compared against the alternatives",
              "Deviance: she refuses what everyone else takes"
            ],
            "answer": 2,
            "why": "Her reasons are about whether the thing does what she needs, and her comparison is against replacing it at all. Investment would focus on durability and value protection rather than the cheapest sufficient option; declining an upgrade is not framed by her as departing from a norm."
          },
          {
            "scene": "A friend explains choosing a restaurant for her birthday: \"Everyone's been posting about it, and I knew people would be excited to come and take pictures.\" She adds that the menu changes every week.",
            "options": [
              "Novelty: the weekly menu is new",
              "Social: the reason is how others will react and connect",
              "Conformity: everyone is going there",
              "Significance: she wants attention"
            ],
            "answer": 1,
            "why": "The lead reason and the energy are about other people's interest and excitement, which is the social question. The changing menu is a secondary detail, a neighbor style at most. Conformity would ask whether the choice is acceptable to her peer group, and significance is a need, not a decision style."
          }
        ]
      }
    },
    "P4": {
      "fieldDrills": [
        {
          "id": "stability-scale-five-interviews",
          "title": "Score five interviews, then check one read",
          "task": "Sketch the social stability scale from memory: locus of control, following behavior and esteem, each scored 1 to 3. Watch five recorded interviews and, for each speaker, write the needs and three scores as a provisional profile line, with one quoted piece of evidence per score. Then, in one live conversation, test one of your scores by giving open air on a topic that bears on it, such as asking how a past setback came about, and record whether the answer fits the score."
        },
        {
          "id": "locus-in-the-wild",
          "title": "Collect twenty attributions",
          "task": "Over three days, collect twenty statements in which someone explains why something happened to them, from meetings, calls, podcasts or family talk. Mark each as internal or external, note whether it concerned a success or a failure, and for any external one, note whether the constraint was real. Then score each speaker's locus only where you have at least three statements from them."
        }
      ],
      "labs": [
        {
          "hookId": "blue-B4-locus-or-constraint",
          "title": "External locus or a real constraint",
          "operationalFocus": "Separating a habitual external attribution pattern from an accurate account of a situation that was genuinely out of the person's hands.",
          "workedExample": {
            "setting": "Exit interview conducted by an HR partner with a departing account executive.",
            "sceneMarkdown": "Asked why her accounts declined, the executive says the territory was \"always going to be a disaster\" and that \"management never gave me a chance\". Asked about a large deal she closed in her first quarter, she says, \"That was luck, the client was already looking.\" Asked what she might do differently in her next role, she says, \"It depends who I end up working for.\" Her voice is flat throughout, and she volunteers nothing about decisions she made.",
            "ctaLoop": {
              "baseline": "Fluent and relaxed when describing the product and her client relationships.",
              "deviationOrCluster": "Externality across three independent topics, including a success attributed to luck; the important verbs belong to management, the territory or chance, and no choice of hers appears in any account.",
              "internalDriverHypothesis": "External locus of control, a score of 1 or low 2 on the first column of the stability scale, pending a check of whether the territory really was constrained.",
              "tacticalProbeOrActuator": "Test the read on the constraint, not the person: check the territory data independently, and ask one neutral open question about a decision she made, such as how she chose which accounts to prioritize.",
              "observableFeedbackAndNextMove": "If the territory data look ordinary and she again answers with what others did, the external read firms to working. If the data show the territory really was cut, the failure accounts become weaker evidence, but the success attributed to luck still stands, so the read drops to a provisional 2 rather than vanishing."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same exit interview, a different executive.",
            "mirrorSceneMarkdown": "Asked why his accounts declined, the executive says, \"The territory was cut by forty percent in March and my two largest clients were reassigned.\" Asked what he did about it, he describes the three new verticals he tried to open and which one he would push harder next time.",
            "benignRootCause": "An accurate description of a real, documented constraint, from a person who also describes the choices he made within it.",
            "disconfirmingCue": "He owns specific choices and a lesson, and the constraint he names can be checked and is true.",
            "falsePositiveCost": "Scoring him as external locus because he named outside causes would misread a candid account of a real constraint, and it would bias any later reference or rehire read toward someone who was in fact taking ownership."
          }
        }
      ]
    }
  },
  "B5": {
    "P1": {
      "drill": {
        "title": "Position or interest?",
        "intro": "Each scene gives you a demand and some of what surrounds it. Pick the read the evidence best supports.",
        "items": [
          {
            "scene": "A landlord tells a long-term tenant that the rent will rise twelve percent at renewal. The tenant offers to sign a three-year lease at the current rent. The landlord refuses at once and says, \"My lender is reviewing all my properties this spring, and every unit has to show market rent.\"",
            "options": [
              "Position: he wants twelve percent more",
              "Interest: showing the lender market-rate rents on paper",
              "Interest: getting rid of this tenant",
              "Basic need: recognition"
            ],
            "answer": 1,
            "why": "The twelve percent is the position. The condition he attaches points to the interest: a rent roll that satisfies the lender's review. Nothing in the scene suggests he wants the tenant gone, and recognition plays no visible part in the scene."
          },
          {
            "scene": "In a hiring debrief, a panel member says, \"We need someone with ten years of experience. Full stop.\" Earlier in the meeting she mentioned, twice, that the last hire \"needed hand-holding for a year\" while she was carrying two vacancies.",
            "options": [
              "Interest: not having to train someone while short-staffed",
              "Position: ten years of experience",
              "Interest: she values seniority as a principle"
            ],
            "answer": 0,
            "why": "Ten years is the position, and \"she values seniority\" restates it. The repeated mention of hand-holding while she carried vacancies points to the interest: a hire who will not add to her load. That interest could be met by a strong junior candidate with a mentor assigned elsewhere, which is how you know it is an interest."
          },
          {
            "scene": "A father insists his adult daughter's wedding be held in his hometown church. She offers to hold the ceremony in her city and fly the extended family out at her expense. He refuses, and says, \"It isn't about the money. My mother can't travel, and she won't be here much longer.\"",
            "options": [
              "Position: the hometown church",
              "Interest: his mother being present at the wedding",
              "Interest: control over his daughter's choices",
              "Interest: saving money"
            ],
            "answer": 1,
            "why": "He rejects an offer that removes the cost, which rules out money, and he gives the specific reason: his mother cannot travel. Control is a tempting read of a parent's insistence, but the evidence names a different interest, which could be met by more than one arrangement, for example a small family ceremony near his mother before the main one."
          },
          {
            "scene": "A supplier's sales rep opens with a price fifteen percent above last year's and calls it \"our new standard rate.\" When the buyer pushes back, the rep drops five percent within two minutes, then another three when asked again, each time on price alone.",
            "options": [
              "A deep interest is hidden behind the price",
              "Likely a tactical opening position",
              "Interest: recognition from the buyer",
              "Basic need: economic well-being under threat"
            ],
            "answer": 1,
            "why": "The demand gives way quickly to concessions on the same dimension, which is the mark of a tactical opening rather than a position protecting an interest. Reading a hidden need into it would mislead you. The interests may be ordinary ones, such as margin and volume, and they will show elsewhere."
          },
          {
            "scene": "A colleague turns down a promotion to team lead that comes with a raise. Asked why, she says she \"isn't ready.\" Later, over coffee, she mentions that the team lead role reports to a director she clashed with on her last project, and that two other offers she declined also went through that director.",
            "options": [
              "Interest: not reporting to that director",
              "Position: she is not ready",
              "Basic need: security",
              "Interest: avoiding responsibility"
            ],
            "answer": 0,
            "why": "\"Not ready\" is the rehearsed reason. The feature shared across all three refusals, a reporting line to one director, is the interest, and it surfaced in an aside rather than in her stated reason. Avoiding responsibility is a reading of her character that the evidence does not support."
          },
          {
            "scene": "In a dispute over a shared driveway, one neighbor demands that the other \"stop parking there completely.\" Asked what would work instead, he says, \"I just need to get my car out by 6:30 on weekdays. I start a shift at seven.\"",
            "options": [
              "Position: no parking at all",
              "Interest: getting out by 6:30 on weekdays",
              "Interest: punishing his neighbor",
              "Both the first two, at different levels"
            ],
            "answer": 3,
            "why": "\"Stop parking there completely\" is the position and a clear weekday departure is the interest beneath it. The answer that names both is the most accurate read: the position is real as a statement, and the interest is what it was chosen to serve. Nothing in the scene supports a motive of punishment."
          }
        ]
      }
    },
    "P2": {
      "drill": {
        "title": "Which concern is in play?",
        "intro": "Each scene shows a change in someone's behavior. Pick the core concern the evidence points to most strongly.",
        "items": [
          {
            "scene": "A regional manager learns at the all-hands meeting that her office will move to a new building next quarter. Afterward she tells a colleague, \"Fine, it's probably the right call. But I found out with everyone else. Nobody even sent me a note first.\"",
            "options": [
              "Status",
              "Appreciation",
              "Autonomy",
              "Affiliation"
            ],
            "answer": 2,
            "why": "She accepts the content of the decision and objects to the process, and her complaint is the classic one: she was not even informed. That is the signature of an autonomy hit. Status may be involved, but the evidence names the missing consultation."
          },
          {
            "scene": "In a design review, a senior engineer explains the reasoning behind his architecture for the third time, each time in more detail and a little louder. The product lead has replied to each explanation with \"Okay, but the client wants it simpler.\"",
            "options": [
              "Role",
              "Appreciation",
              "Autonomy"
            ],
            "answer": 1,
            "why": "Repeating a point at rising volume is the first stage of an appreciation hit: he believes his reasoning has not been heard, because the replies skip straight past it to a rebuttal. If it continues, expect the second stage, withdrawal."
          },
          {
            "scene": "Two departments are merging. A team lead who used to say \"our numbers\" in every update now says \"the new group's numbers\" and \"your side's process.\" At the joint offsite he sits with his old team at every session.",
            "options": [
              "Status",
              "Role",
              "Not a concern: fatigue",
              "Affiliation"
            ],
            "answer": 3,
            "why": "The pronoun shift and the closed seating both show emotional distance growing between him and the new group. That is affiliation, the concern about connection. A status hit would show more in talk of rank or expertise than in who counts as \"us.\""
          },
          {
            "scene": "At a family dinner, an aunt who has run the family business for thirty years falls silent after her nephew, who has an MBA, says that \"the books really need a professional now.\" She leaves early, saying she has a headache.",
            "options": [
              "Status, particular",
              "Autonomy",
              "Affiliation",
              "Appreciation of feelings"
            ],
            "answer": 0,
            "why": "The remark puts down her standing in a specific field, the business she built and ran, which is particular status. Her withdrawal fits the shame side of a status hit. The headache may be real or may be cover, and a single exit does not settle which."
          },
          {
            "scene": "A volunteer who has coordinated a charity's annual drive for six years is told that a new committee will plan this year's event and that she will \"handle the sign-in table.\" She agrees politely, then misses the next two planning meetings without explanation.",
            "options": [
              "Autonomy",
              "Role",
              "Appreciation"
            ],
            "answer": 1,
            "why": "Her part in the event has been shrunk to a task with little purpose or meaning for her, which is a role hit. Autonomy and appreciation may be touched too, since the concerns blend, but the change that preceded her withdrawal is a trivialized role."
          },
          {
            "scene": "A usually patient client snaps at an account manager in a late afternoon call: \"Just send me the file.\" Earlier that day he mentioned he had been at the hospital since four in the morning with his father. Nothing in the call touched his decisions, his standing or his work.",
            "options": [
              "Autonomy",
              "Status",
              "Probably no concern: fatigue and worry",
              "Affiliation"
            ],
            "answer": 2,
            "why": "The obvious move is to hunt for a concern, but nothing in the call touched one, and there is a strong outside cause for the heat: no sleep and a parent in the hospital. Not every emotion has a concern behind it, and this one most likely has none."
          }
        ]
      }
    },
    "P3": {
      "drill": {
        "title": "Where did the emotion point?",
        "intro": "Each scene shows an emotional change. Pick the read the evidence best supports, including the possibility that no concern was hit.",
        "items": [
          {
            "scene": "A deputy principal is relaxed and talkative through a budget meeting until the principal says, \"I've already told the district we'll cut the after-school program.\" The deputy's face reddens and he says, \"Interesting. When was that decided?\" He says nothing else for the rest of the meeting.",
            "options": [
              "Status: he was put down",
              "Autonomy: a decision was made without him",
              "Stress from a hard topic",
              "Affiliation: treated as an outsider"
            ],
            "answer": 1,
            "why": "The change begins at a specific act, a decision announced as already made, and his one question is about the process, not the content. That is the autonomy signature. His silence afterward is the withdrawal that often follows when the hit is not addressed."
          },
          {
            "scene": "A sales director is shown a junior analyst's forecast in a meeting with the CEO present. The analyst says, \"Our previous forecasts were based on a flawed model, so I rebuilt it.\" The director's jaw sets, and he says, \"I built that model, and it served this company for six years.\"",
            "options": [
              "Role",
              "Autonomy",
              "Appreciation of the analyst's effort",
              "Status, particular, in front of an audience"
            ],
            "answer": 3,
            "why": "The act called his work flawed in front of the chief executive, and his answer defends his standing in a specific field, the model he built. That is particular status, sharpened by the audience. Appreciation is touched too, since the concerns blend, but his words are about standing."
          },
          {
            "scene": "During a routine supplier interview, a usually fluent manager slows down, touches his neck and compresses his lips when asked how his firm handled a recall two years ago. Nothing in the question or in the interviewer's manner was dismissive, and he answers every other question smoothly.",
            "options": [
              "Appreciation hit by the interviewer",
              "Autonomy hit",
              "A stress cluster tied to the topic, not a concern",
              "Affiliation hit"
            ],
            "answer": 2,
            "why": "The change is tied to a topic, not to an act by anyone in the room, and it is not aimed at the interviewer. That is a stress cluster: something about the recall is loaded, possibly a hard memory, possibly something he would rather not discuss. No concern has been hit."
          },
          {
            "scene": "A volunteer who has run the charity's annual auction for years stops offering ideas in planning meetings after the new chair begins circulating a finished plan before each meeting and asking only for \"any typos.\" She still attends and is polite.",
            "options": [
              "Role and autonomy",
              "Status, social",
              "No concern: she is losing interest",
              "Affiliation"
            ],
            "answer": 0,
            "why": "Her part has shrunk from planner to proofreader (a role hit) and decisions now arrive finished (an autonomy hit). Her withdrawal is aimed at the planning, not at the people, which argues against affiliation. \"Losing interest\" names the behavior without explaining when or why it started."
          },
          {
            "scene": "A manager known across the company for needing to be the expert in every room bristles in a project review when a peer from another division corrects a small figure in his slides. Two other presenters are corrected on similar points that afternoon and barely react.",
            "options": [
              "Only a stress cluster",
              "Only a status hit, nothing more",
              "A need amplifying a status hit",
              "Affiliation"
            ],
            "answer": 2,
            "why": "The act, a public correction, touches status for everyone, but only he reacts strongly. The difference is the standing pattern he brings into every room, the intelligence or significance need from Module 4, which makes the same hit land harder on him. Reading only the hit misses why his reaction is so much larger."
          },
          {
            "scene": "At a family meeting about a grandmother's care, one sibling turns cold and formal after another says, \"Those of us who actually live nearby will make the day-to-day decisions.\" The cold sibling lives two hours away and starts saying \"you all\" instead of \"we.\"",
            "options": [
              "Autonomy only",
              "Affiliation, with autonomy close behind",
              "Status, social",
              "Stress from the topic of illness"
            ],
            "answer": 1,
            "why": "The remark draws a line between those who live nearby and those who do not, and the pronoun shift from \"we\" to \"you all\" shows the sibling now placed outside the group. That is an affiliation hit. Autonomy is touched too, since decisions will be made without them, which is why the read names both."
          }
        ]
      }
    },
    "P4": {
      "fieldDrills": [
        {
          "id": "after-meeting-interests-line",
          "title": "The interests line, after a meeting",
          "task": "Within an hour of a meeting where something was contested, write one line for each party who mattered: the position in their words, two inferred interests with the evidence for each, the concern hit or met and by what, and who they answer to on this issue. Mark any item you are guessing at, and note what you would need to see to confirm it."
        },
        {
          "id": "audience-shift-watch",
          "title": "Public stance, private stance",
          "task": "Over a week, pick two people you see both in a group and alone, one at work and one in your family or social circle. Record one stance each takes in the group and the same stance when the audience is gone, in their exact words. Note what changed and place each statement on the role-to-person spectrum."
        }
      ],
      "labs": [
        {
          "hookId": "blue-B5-constraint-or-concern",
          "title": "Sudden resistance: constituent constraint or concern hit?",
          "operationalFocus": "Telling resistance that comes from the people someone answers to from resistance that comes from a concern hit in the room.",
          "workedExample": {
            "setting": "A software vendor's renewal meeting with a hospital's IT purchasing manager and a junior analyst from the hospital's finance office.",
            "sceneMarkdown": "For forty minutes the purchasing manager is relaxed and specific, first names, jokes about the old system, questions about rollout dates. When the vendor's account lead proposes moving from annual to three-year billing, the manager's answers shorten. She compresses her lips, glances toward the finance analyst, and says, \"We'd need to look at that,\" then, a moment later, \"I'm sorry, that's just not something we can do from here.\" Her tone stays polite and she apologizes twice. When the topic returns to implementation she relaxes within a minute.",
            "ctaLoop": {
              "baseline": "Relaxed, specific and informal on technical and scheduling topics, using first names and the first person.",
              "deviationOrCluster": "Shortened answers, lip compression, a glance toward the finance analyst and a shift to impersonal \"we\" and \"from here,\" all within seconds of the multi-year billing proposal; no heat aimed at the account lead; recovery once the topic moves on.",
              "internalDriverHypothesis": "A constituent constraint: a commitment beyond one budget year probably needs approval above her, and the finance analyst will report what she agreed to. Her interest is not to be seen exceeding her authority. No core concern of hers was hit by anyone present.",
              "tacticalProbeOrActuator": "Test the read with one plain question at a natural pause, such as \"Who else would need to see a multi-year term?\", then watch whether the answer is specific and whether her body settles once the constraint is said aloud.",
              "observableFeedbackAndNextMove": "She names the finance director and a board threshold for commitments longer than twelve months, her shoulders drop, and the apologies stop. The read updates to constraint confirmed. On the matrix: position \"annual only,\" interests \"stay within her authority\" and \"no surprise for finance,\" no concern hit, answers to the finance director and the board threshold."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same renewal meeting with the same people.",
            "mirrorSceneMarkdown": "Earlier in the meeting the account lead remarked, in front of the finance analyst, that \"most hospitals your size have someone more technical running this.\" Ten minutes later, when multi-year billing is proposed, the purchasing manager says, \"Our board would never approve that,\" with a flat face and no apology, and she stays curt through every topic for the rest of the meeting, including implementation.",
            "benignRootCause": "A status hit, delivered in front of a colleague, by the account lead's remark about her technical standing. The board is a convenient shield for a refusal driven by the hit.",
            "disconfirmingCue": "The resistance began after an act by someone in the room, is aimed at that person, carries no friction or apology, and does not lift when the topic changes. A real constraint would be specific, and cooperation would return on other topics.",
            "falsePositiveCost": "Reading this as a board constraint sends the vendor chasing an approval that was never the obstacle, while the hit to her standing goes unnoticed and colors every later meeting."
          }
        },
        {
          "hookId": "blue-B5-role-line-or-person",
          "title": "The role's line or the person's wish?",
          "operationalFocus": "Separating what a role requires someone to say from what the person wants, by watching whether the stance changes with the audience.",
          "workedExample": {
            "setting": "A family deciding whether to sell their widowed mother's house, three hours from where most of the children live.",
            "sceneMarkdown": "At a video call with all four siblings and an aunt, the eldest daughter, who drives up every weekend, says firmly, \"We're not selling. Mom wants to stay, and that's the end of it.\" She sits upright, uses the same sentence twice and says \"we\" throughout. Two days later, driving her younger brother to the station, she says quietly, \"Honestly, I can't keep doing every weekend. I haven't had a Saturday at home since March.\" She sighs and her speech slows.",
            "ctaLoop": {
              "baseline": "In private with this brother she is usually candid and uses the first person.",
              "deviationOrCluster": "In the group call: rigid posture, a repeated fixed sentence, \"we\" speaking for the mother and the family, no personal detail. In private: first person, specific detail, a sigh and slower speech, a position that contradicts the public one.",
              "internalDriverHypothesis": "The public stance is the role of the responsible eldest speaking for her mother, with the aunt and the mother as constituents. The person's own interest is relief from a weekly burden that rests mostly on her, resting on a basic need for some control over her own life.",
              "tacticalProbeOrActuator": "Re-observe rather than intervene: note her stance on the next call when the aunt is absent, and ask one plain question in private, such as \"Who in the family are you most thinking about on this?\", then watch whether she answers for herself or for others.",
              "observableFeedbackAndNextMove": "Without the aunt on the next call she says \"I'm not sure what's best\" and mentions the drive. In private she names the aunt as the one who would never forgive a sale. The read holds: position \"don't sell,\" interests \"keep the aunt's approval\" and \"get her weekends back,\" concern at stake her role as the responsible one, answers to her aunt and mother."
            }
          },
          "deceptiveNonExample": {
            "setting": "The same family and the same decision.",
            "mirrorSceneMarkdown": "The eldest daughter says \"We're not selling\" on the group call, with the same firm tone and the same \"we.\" In private with her brother she says the same thing in the first person: \"I grew up in that house. I want my kids to know it. I'll keep driving up as long as it takes.\" She is relaxed as she says it and adds specific plans for the garden.",
            "benignRootCause": "A conviction of her own. The public line and the private wish coincide, and the \"we\" reflects that she believes she speaks for the family, not a role she is performing.",
            "disconfirmingCue": "The stance is identical with and without the audience, the private version is in her own voice with specific personal reasons, and there is no friction or relief around it.",
            "falsePositiveCost": "Treating a genuine wish as a role performance means discounting her real interest, and if it shows, it devalues her view and hits her appreciation and autonomy in the middle of a hard family decision."
          }
        }
      ]
    }
  },
  "B6": {
    "P1": {
      "drill": {
        "title": "Place the cue",
        "intro": "Each scene describes one observation from a conversation. Choose how it belongs on the Quadrant or the Behavior Compass.",
        "items": [
          {
            "scene": "A store manager is explaining a returns dispute to a regional supervisor. Her hands rest loosely on the table through the account of the customer's visit. When the supervisor reads the no-refund policy aloud, her fingers curl into her palms and stay curled until he moves on to staffing.",
            "options": [
              "Lp: C, circled for the policy",
              "Df: F, circled for the policy",
              "Df: E, uncircled",
              "Nds: PI, from the curled fingers"
            ],
            "answer": 1,
            "why": "Curling fingers are digital flexion, and the change began and ended with the policy, so the cause is known and the F earns a circle. Lips are a different channel, extension is the opposite movement, and a hand movement alone does not place a need on the map."
          },
          {
            "scene": "A job candidate walks in from a sleet storm, sits down with arms wrapped tight across the chest and fists closed, and keeps that posture for the first ten minutes of the interview while answering questions about her education, her last role and her references.",
            "options": [
              "Df: F, circled for the interview",
              "Bar: p, circled for the education questions",
              "An initial observation shaped by the cold, with nothing to circle yet",
              "Nds: ST, from the closed posture"
            ],
            "answer": 2,
            "why": "A posture present from the start, across every topic, is part of the starting state, and the weather is an obvious environmental filter. Nothing has changed, so there is nothing to tie to a stimulus. The other options treat a baseline as a deviation or leap from posture to a need."
          },
          {
            "scene": "A plant supervisor describing a failed safety audit says: \"The inspector had it in for us from day one, the corporate budget tied our hands, and honestly the timing was just bad luck.\" Later he describes a good quarter the same way: \"The market was kind to us.\"",
            "options": [
              "LOC: E",
              "LOC: I",
              "PRN: SE",
              "Dec: NE"
            ],
            "answer": 0,
            "why": "Both success and failure are attributed to forces outside him (the inspector, the budget, luck, the market), which is what the compass's external locus of control records. Nothing in the quotation is about pronoun preference, and necessity describes how a decision is made, not how outcomes are explained."
          },
          {
            "scene": "In a project review, an engineer's blink rate looks ordinary while she walks through the test results. When the program manager asks why the earlier vendor was dropped, her blinking speeds up sharply for about a minute, then settles when the talk returns to the schedule.",
            "options": [
              "Br: up arrow, uncircled",
              "Br: down arrow, circled for the vendor question",
              "Lp: I, circled for the vendor question",
              "Br: up arrow, circled for the vendor question"
            ],
            "answer": 3,
            "why": "The baseline was ordinary, the rate rose, and the rise began and ended with one topic, so it is an up arrow with a circle. A down arrow marks slowing, which usually goes with interest or focus. Object insertion is a lip behavior that was not observed."
          },
          {
            "scene": "Over a twenty-minute conversation, a regional director says \"we decided,\" \"our people,\" \"the team pulled this off\" and \"we're not there yet\" again and again, and almost never uses \"I\" even when describing a call she made alone.",
            "options": [
              "PRN: OT",
              "PRN: TE",
              "Nds: AC, circled",
              "PRN: SE"
            ],
            "answer": 1,
            "why": "A strong, steady preference for first-person plural is team pronoun use. Others-focused speech would center on them, he and she, and self-focused on I and me. Acceptance may or may not be one of her needs, but pronouns alone do not establish it, and a need is not something you circle for a topic."
          },
          {
            "scene": "A customer at a car dealership explains why he wants the model he came in for: \"My brother-in-law has one, half the guys at the plant drive one, and I don't want to be the only one with something weird in the lot.\"",
            "options": [
              "Dec: CO",
              "Dec: DE",
              "Dec: NO",
              "Dec: IN"
            ],
            "answer": 0,
            "why": "The question he is answering is whether his peer group does this and whether it will be accepted by them, which is the conformity style. Deviance seeks to break norms, novelty seeks what is new and visible, and investment weighs the return, none of which appears in what he said."
          }
        ]
      }
    },
    "P2": {
      "drill": {
        "title": "Currency or verdict, testable or not",
        "intro": "Each scene ends with a reader's note. Choose the best description of what the note claims, or the better of the readings offered.",
        "items": [
          {
            "scene": "After a single negotiation call in which a supplier pushed hard on payment terms and refused to move on delivery dates, a buyer writes: \"He's an Opportunist. Only leverage will work with him.\"",
            "options": [
              "A fair currency read, since he traded on advantage throughout",
              "A stage verdict built from one call in a role that rewards hard bargaining",
              "A testable read, because the next call will show whether he bargains hard",
              "A Diplomat pattern under pressure"
            ],
            "answer": 1,
            "why": "The note names a developmental stage and a permanent rule from one call, and a supplier's sales role rewards exactly this behavior. A currency read would say \"trading on advantage in this negotiation,\" with a scope. The next call cannot falsify \"he is an Opportunist,\" since hard bargaining fits it and soft bargaining can be explained away."
          },
          {
            "scene": "A hospital pharmacist corrects a resident's dosage calculation twice in a morning huddle and cites the formulary both times. At the unit's holiday lunch the same afternoon, she laughs off a wrong bill split without checking it. A nurse notes: \"Trading on accuracy in clinical decisions; likely role-driven.\"",
            "options": [
              "A stage claim, because it describes her as precise",
              "An untestable read, because role cannot be separated from person",
              "A scoped currency read that passed the role filter's check of another setting",
              "An Expert pattern under pressure"
            ],
            "answer": 2,
            "why": "The note is a verb with a scope, and it uses a second setting to test whether the precision travels beyond the job. It did not, so \"likely role-driven\" is well supported. Nothing suggests accuracy persisting when it no longer matters, which is what the Expert pattern requires."
          },
          {
            "scene": "Two readers write about the same project lead. Reader A: \"Deep down he's insecure about his position.\" Reader B: \"In both steering meetings, he conceded scope before anyone challenged it. Falsifier: if he holds the scope when the sponsor questions it next week, the read is wrong.\"",
            "options": [
              "Reader A, because it explains the cause rather than the surface",
              "Both are equally testable once you know him better",
              "Neither, since both describe him rather than his behavior",
              "Reader B, because a specific event next week could prove it wrong"
            ],
            "answer": 3,
            "why": "Reader B names an observation, a scope and a falsifier tied to a real upcoming event. Reader A names a hidden state that no behavior could count against: holding firm could be read as compensating and conceding as confirming. Depth of explanation is worthless if nothing can test it."
          },
          {
            "scene": "At a family dinner, a cousin agrees with every plan, apologizes twice for small things, and glances at her mother before answering any question. A relative says: \"She's a Diplomat, she's always been like this.\" You have seen her run a tense board meeting firmly the previous month.",
            "options": [
              "A Diplomat pattern that may be bounded to this setting and this pressure",
              "Confirmed: the dinner and the family history agree",
              "An Expert pattern, since she is careful about details",
              "An accuracy currency, since she checks before answering"
            ],
            "answer": 0,
            "why": "The approval signs are real at dinner, but you have seen her behave differently where the family pressure is absent, which points to a pattern that appears under this particular pressure. The family's long history is exactly the sort of setting that brings out an earlier pattern. The glances seek approval, not accuracy."
          },
          {
            "scene": "You expect a new peer to be territorial about her budget. In your first meeting you keep your notebook closed, ask only about the line items you think she will protect, and keep your answers short. She answers briefly and offers nothing extra. You circle \"guarded\" on your page.",
            "options": [
              "A clean advantage read: guarded answers on protected items",
              "A possible self-fulfilling hypothesis, because your own guarded behavior and narrow questions may have produced the guard",
              "Truth bias, because you liked her",
              "A Diplomat pattern, because she said little"
            ],
            "answer": 1,
            "why": "Your expectation shaped your posture and your questions, and her short answers fit a reply to a guarded questioner as well as a territorial person. The circle names her as the cause when you were the most recent stimulus. Truth bias runs the other way, toward seeing innocence in people you like."
          },
          {
            "scene": "A team lead has a working read that an analyst trades on results. Which falsifier, written before their next one-on-one, makes the read testable without changing the conversation's stimulus?",
            "options": [
              "Invent an urgent deadline and see whether he rushes",
              "Ask him directly whether he is a results person",
              "Note whether, when the agenda reaches the long-term training plan with no deadline attached, he engages at length or steers back to this quarter's numbers",
              "Watch for any sign of impatience during the meeting"
            ],
            "answer": 2,
            "why": "The third option uses an item already on the agenda and names an outcome that could go either way. An invented deadline changes the stimulus and tests your fabrication rather than him. Asking him to type himself yields self-description, not behavior. \"Any sign of impatience\" will be found in almost any meeting and cannot fail."
          }
        ]
      }
    },
    "P3": {
      "drill": {
        "title": "Which question checks the read?",
        "intro": "Each scene gives a working read. Choose the question that could disconfirm it without steering the person toward the answer you expect.",
        "items": [
          {
            "scene": "A finance director pushes back on a hiring plan with question after question about salary bands. Your read: she is trading on accuracy and wants the numbers airtight. Her lips pressed together twice when the start date came up.",
            "options": [
              "\"Which of the salary figures concern you most?\"",
              "\"What matters most to you about how this plan goes forward?\"",
              "\"You want the numbers airtight before we go further, right?\"",
              "\"It seems like accuracy is the main thing for you here.\""
            ],
            "answer": 1,
            "why": "The open question leaves room for figures, timing, the start date or something else, so it can disconfirm the accuracy read. The first presupposes the figures are the issue, the third invites a polite yes, and the fourth names a state about her and invites defense rather than information."
          },
          {
            "scene": "Your teenage son goes quiet and looks at the table when you mention the family trip in August. Your read: he does not want to miss a friend's event that week.",
            "options": [
              "\"Is it because of something your friends are doing?\"",
              "\"You'd rather stay home with your friends, wouldn't you?\"",
              "\"What comes to mind when you think about August?\"",
              "\"Why are you being so quiet about the trip?\""
            ],
            "answer": 2,
            "why": "The open question about August allows the friend's event, the trip itself, money, a relative or something you have not guessed. The first and second steer toward your read, and the fourth frames his quiet as a fault to explain, which tends to produce a defense instead of an answer."
          },
          {
            "scene": "In an exit interview, a departing engineer praises the team warmly but compresses her lips and looks away each time her manager's name comes up. Your read: friction with the manager was part of why she left.",
            "options": [
              "\"How would you describe working with your manager day to day?\"",
              "\"Was your manager the reason you're leaving?\"",
              "\"I noticed you tense up whenever I mention your manager.\"",
              "\"Your manager was hard to work with, wasn't she?\""
            ],
            "answer": 0,
            "why": "Asking her to describe the working relationship is open and anchored to the topic that produced the cluster, and she can answer with praise, criticism or something mixed; you then watch whether the compression returns. The second invites a yes or no, the third confronts her with your observation, and the fourth puts the answer in her mouth."
          },
          {
            "scene": "A client on a renewal call says \"we're happy with the service\" while his shoulders rise and his speech speeds up. Your read: something about the service has disappointed him and he has not said so.",
            "options": [
              "\"So nothing has been a problem this year?\"",
              "\"You sound a little unhappy with us.\"",
              "\"Is there anything you'd change?\"",
              "\"Looking back over the year, what stands out to you about how it went?\""
            ],
            "answer": 3,
            "why": "The open question about the year invites any account and lets you watch whether the shoulders rise again on particular topics. The first invites a reassuring no, the second names a feeling he has just denied, and the third is a yes-or-no question that a polite client can close with \"not really.\""
          },
          {
            "scene": "At a family lunch, your sister agrees to host the holidays again but glances at her husband before answering and leaves her food untouched afterward. Your read: she said yes because she felt she could not refuse in front of everyone.",
            "options": [
              "\"You didn't really want to say yes, did you?\"",
              "\"How are you feeling about the holidays this year?\"",
              "\"Are you sure you're okay with hosting?\"",
              "\"Why did you look at him before you answered?\""
            ],
            "answer": 1,
            "why": "The open question leaves room for reluctance, real willingness, worry about money or the husband's view, or something else entirely. \"Are you sure?\" is easy to answer with a reflexive yes, the first presupposes your read, and the fourth puts her on the spot about a cue she may not know she showed."
          },
          {
            "scene": "A witness to a warehouse accident gives a smooth account, but his blink rate rises sharply when asked where he was standing. Your read could be deception, or fear of being blamed for being somewhere he should not have been. Asking him about motive would put him on guard.",
            "options": [
              "\"Were you somewhere you weren't supposed to be?\"",
              "\"Why does that question make you uncomfortable?\"",
              "\"What could you see from where you were standing?\"",
              "\"You're not telling me everything, are you?\""
            ],
            "answer": 2,
            "why": "Asking what he could see returns to his position as an ordinary question of fact, so you can watch whether the blink rate rises again without accusing him of anything. The other three are confrontations or leading questions that either suggest an answer or put him on guard, and none can separate deception from fear of blame."
          }
        ]
      }
    },
    "P4": {
      "fieldDrills": [
        {
          "id": "mirror-and-cadence-log",
          "title": "The mirror and cadence log",
          "task": "For one week, in every conversation where someone wants something from you (a sale, a favor, a decision), note whether your posture, gestures, speech rate or breathing came back to you, with what delay, and whether they ever stopped following you to see whether you would follow them. Note too whether your own words, especially your sensory words and favorite adjectives, returned in their sentences. Compare each entry with one conversation with a friend who wants nothing, and record the differences."
        },
        {
          "id": "cold-read-and-prime-log",
          "title": "The cold-read and priming log",
          "task": "For one week, write down every statement someone makes about who you are (\"I can tell you're someone who...\") and test it: could it describe most people you know? Log anything that set a mood just before a request, such as a story, an overheard good deed or a set of questions about what you lack, and note how long after it the request came. At the end of the week, mark which entries were followed by an ask and which were not."
        }
      ],
      "labs": [
        {
          "hookId": "blue-B6-cadence-then-lead",
          "title": "Matched cadence, then a lead",
          "operationalFocus": "Telling deliberate pacing that turns into a lead before a request from the natural, mutual mirroring of two people at ease.",
          "workedExample": {
            "setting": "A software sales demonstration with a vendor's account executive, in a small conference room.",
            "sceneMarkdown": "For the first ten minutes the account executive sits across from you and, each time you shift, shifts the same way about three seconds later, in mirror image. When you speak slowly, so does she; when you speed up describing your team's backlog, she speeds up too, then gradually slows while you follow. Around minute twelve she leans back and takes a long breath, then glances at your shoulders. She says, \"So you've been running this team for three years, you've rebuilt the process twice, your people trust you, and you know when something's right,\" and turns the contract summary toward you.",
            "ctaLoop": {
              "baseline": "In the lobby beforehand, chatting with the receptionist and a colleague of yours, her posture and pace were her own: quick, upright, no copying.",
              "deviationOrCluster": "Mirror-image posture with a steady three-second delay, matched speech rate followed by her slowing first, a lean-back and breath followed by a check of your body, and a chain of true statements ending in a claim about your judgment, all within the twelve minutes before the contract appears.",
              "internalDriverHypothesis": "Working read: she is running a pacing-and-leading sequence aimed at the contract, trading on advantage in this meeting. Falsifier: if her matching and warmth hold steady after the decision is deferred, the read is wrong or the matching is her ordinary style with clients.",
              "tacticalProbeOrActuator": "Re-observation, then an ordinary delay: change your own posture once without comment and note whether it reappears in her a few seconds later; then say, \"I'll review the summary with my team and come back to you Thursday,\" and watch what follows.",
              "observableFeedbackAndNextMove": "Your posture change comes back after three seconds. After the deferral her pace quickens, the mirroring stops, and she asks twice what would let you sign today. The read is confirmed for this meeting: the cluster was tied to the contract. The matrix records it as a pacing sequence in a sales setting, not as a verdict on her character."
            }
          },
          "deceptiveNonExample": {
            "setting": "A weekend coffee with an old friend you have not seen in a year.",
            "mirrorSceneMarkdown": "Within minutes you and your friend are sitting the same way, both leaning on one elbow, laughing at the same moments, and your speech has drifted toward each other's pace. Sometimes she shifts first and you follow, sometimes the other way. Near the end she tells you that you seem calmer than last year, and you leave without either of you having asked the other for anything.",
            "benignRootCause": "Ordinary mutual mirroring between two people who like each other, the natural drift that deliberate mirroring imitates.",
            "disconfirmingCue": "The mirroring runs both ways with no steady delay, there are no deliberate shifts followed by a check of your body, and no request arrives; her remark about you is specific to a change she observed rather than a statement that would fit anyone.",
            "falsePositiveCost": "Reading natural mirroring as technique makes you guarded with the people least likely to be working on you, and the guardedness is felt and returned."
          }
        },
        {
          "hookId": "blue-B6-warmth-before-ask",
          "title": "Priming praise before a request",
          "operationalFocus": "Telling flattery and mood-setting timed to land just before a request from ordinary warmth with no ask attached.",
          "workedExample": {
            "setting": "A department meeting; a peer from another team stops by your desk afterward.",
            "sceneMarkdown": "A peer who usually nods in the corridor and little more stops at your desk and says, \"I've always thought you're one of the few people here who actually thinks things through, not like the rest of this place.\" He tells a short story about a project last year that \"went perfectly because the right people owned it,\" then asks how you manage to keep your team so calm. Four minutes in, he asks whether your team could absorb his team's reporting work for the next quarter, \"since you're so good at this.\"",
            "ctaLoop": {
              "baseline": "Over the past year his contact with you has been brief and practical, and in meetings he rarely praises anyone, including his own team.",
              "deviationOrCluster": "A sudden run of praise aimed at your judgment (the intelligence need you know you carry), a story that sets up a state of smooth ownership, a cold-read-style generalization about you, and a request arriving within minutes that depends on exactly the trait praised.",
              "internalDriverHypothesis": "Working read: transactional warmth, praise and a primed state arranged to make the handoff easier to accept, with his currency in this exchange being results for his own team. Falsifier: if his warmth continues at the same level after you defer, or if he has shown similar praise without a request before, the read weakens.",
              "tacticalProbeOrActuator": "An ordinary delay and an open question that tests the read: \"I'll need to look at our load before I can say. What's driving the timing on your side?\"",
              "observableFeedbackAndNextMove": "He answers that his team lost two people and the quarterly deadline is in three weeks, then leaves quickly; the next morning he nods in the corridor as before. The read holds as transactional warmth tied to a real staffing problem. The matrix records his currency (results under a deadline) and the sequence, and the decision about the work is made separately, on its merits."
            }
          },
          "deceptiveNonExample": {
            "setting": "A colleague you work with every day, at the coffee machine.",
            "mirrorSceneMarkdown": "A colleague who often compliments people tells you that your summary in this morning's meeting was the clearest thing anyone said all week, asks how your daughter's recital went, and heads back to her desk. Nothing is asked of you that day or that week.",
            "benignRootCause": "Ordinary warmth from someone whose baseline includes frequent, specific praise of others.",
            "disconfirmingCue": "The praise matches her baseline with everyone, refers to a specific thing you actually did, carries no mood-setting story, and is not followed by any request.",
            "falsePositiveCost": "Treating sincere praise as a setup teaches you to discount accurate feedback and makes a generous colleague feel suspected."
          }
        }
      ]
    }
  }
};
