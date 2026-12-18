# Ledger: pre-rebuild White Belt (checker: White)

Read: BRIEF.md; all seven maps in notes/ (white-belt-coverage-map, white-belt-build-notes, blue-belt-coverage-map, blue-belt-moves, brown-belt-coverage-map, black-belt-coverage-map, sanctuary-coverage-map); old content in src/data/dojo/whiteBelt.json (orig.belt, whiteIntro, rules, how, loopSteps, guardCol, guardStages, gridUse, gridFooter, fallbackStages, capstone, sanctuaryLayer1, sanctuaryMeta, orig.modules W1–W6 incl. deepened parts and connect/research blocks, weeks W1–W6 Mon/Tue/Wed parts, w1Pushes, w1Feelings, simonCodex, triageDeck, dialectScripts, sparringScenarios); DOJO_EXTENDED_PARTS W1/W3/W4/W5/W6 (P4) and DOJO_WEEK_LAB_ENHANCEMENTS W-drills in chaseHughesIntegration.js. To check whether things had landed live, I grepped whiteBeltEssays.js and the live rebuild it imports (src/data/dojo/whiteBeltRebuild/W1–W6.js, labs.js, wordLab.js), plus WhiteBeltClient.jsx and WhiteBeltLabs.jsx to see what still renders. Read-only; no repo changes.

Conventions: "White M1 P1" = rebuilt White Module 1 Part 1. "(live)" = found in the live rebuild text. "map silent, live" = no map names it, but it landed in the live White, so it is not lost.

| # | Idea | Old location (part id / field) | Planned home | Status | Note (one line) |
|---|---|---|---|---|---|
| 1 | Belt question: can I stay myself under pressure | orig.belt.question | White Overview | HOMED | Live overview. |
| 2 | Pressure narrows executive function; you drop to a fallback; body first | whiteIntro.teaches (theory paragraph) | White Overview | HOMED | Map KEEP; live. |
| 3 | Brainwave/amygdala claims are overstated (research correction) | whiteIntro theory note; W1 P1 lens/limit | NOTE (build notes) | DROP-OK | Live keeps only "trained cue, not a brainwave switch". |
| 4 | "What you bring" (interpreting, trained body, Silva) | whiteIntro.bring | NOTE (build notes) | DROP-OK | Tailored to Gus and has "black belts" wording; kept in build notes. |
| 5 | Growing edges (asking from below, over-explaining, over-understanding, swallowed anger, intelligence hook) | whiteIntro.edges | NOTE (build notes) | DROP-OK | Personal profile; the behaviors are taught in M2, M3 and M5. |
| 6 | Two dojos / office vs personal dojo / protect their fall | whiteIntro.twoDojos; rule 1; W6 teaching | DROP (White map, Belt frame) | DROP-OK | Wording replaced by "at work / in your personal life". |
| 7 | "Would I accept their no?" check | twoDojos; rule 2; pocketCard.back | DROP (decision 3) | DROP-OK | shelves.js pocket question now the Strategist sentence. |
| 8 | Module rhythm: daily drill + one deliverable; move on when the deliverable is real | whiteIntro.rhythm | White Overview "How to move through it" | HOMED | Live. |
| 9 | Rule 1: one technique, two intentions | orig.rules[0] | NOTE | DROP-OK | Map: rules 1, 2, 7+ stay in notes. |
| 10 | Rule 3: read the behavior, not the type | orig.rules[2] | White M4 P1 | HOMED | Live "Read the tactic, not the type". |
| 11 | Rule 4: rule of repetition | orig.rules[3] | White M4 P1 | HOMED | Live. |
| 12 | Rule 5: one move in Respond | orig.rules[4] | White M1 P1 ("One: choose") | HOMED | Live. |
| 13 | Rule 6: evidence over feeling | orig.rules[5] | White Overview; Capstone | HOMED | Live overview. |
| 14 | Rule 7: dark-side literacy, six fields (context, range, harm, remedy, ethical use, your temptation) | orig.rules[6] | NOTE (White map: rules 7+ in notes) | DROP-OK | Conflicts with build notes, which say it "belongs in Modules 3 and 4"; live has "How it is used against you, and how you use it" sections, not the six fields. |
| 15 | Rule 8a: the translation strip (US / Rioplatense / Spain) | orig.rules[7]; gridFooter.translationStrip | White M5 P2; rung 6 cultural check | HOMED | Live "The same no in three registers". |
| 16 | Rule 8b: Bridges check (Bennett stage, Reversal) | orig.rules[7] | NOTE (build notes "kept here only") | DROP-OK | Bennett is taught in Black M1 P1. |
| 17 | Rule 9: when the training isn't enough (harassment, threats, abuse) | orig.rules[8]; W6 safety | White Overview + White M6 P1 Limits | HOMED | Live. |
| 18 | Rule 10: regression is normal; notice sooner, come back faster | orig.rules[9] | White Overview | HOMED | Live. |
| 19 | Test out / test in gating, no timelines | orig.how.testGating | White Overview | HOMED | Map NOTE says it is woven in; live. |
| 20 | Wellbeing red flags (insomnia, unreality…): ease off, ground, get help | orig.how.redFlag | White Overview | HOMED | Map silent; found live. |
| 21 | What Claude may and may not write for you | orig.how.claudeHelpNote; rung footers | NOTE (map: remove "Claude may label…" lines) | DROP-OK | |
| 22 | Encounter loop: Prepare / Read / Respond / Debrief with its fields | orig.loopIntro, loopSteps | none | NO-HOME | No map names it; White pages don't render it. Black M6 P4 "post-mortem habit" is the nearest. |
| 23 | Loop's belt-tagged move menu (label, matched conversation type, loop for understanding, need-level answer = Blue; repair = Brown) | loopSteps[2].fields.move.options | none | NO-HOME | Tags now contradict the maps: labels go to Brown, conversation types and looping to Sanctuary. Retag before any reuse. |
| 24 | Pocket card cues: breathe out / triage / one reason | orig.belt.pocketCard.cues | none | NO-HOME | The map drops only the back question; the three cues appear nowhere. |
| 25 | Evidence log columns (apologies cut, sentences restored, preferences first, boundaries held, codex entries) | orig.belt.evidenceCols | none | NO-HOME | Not rendered; the capstone "ready" line depends on it (row 214). |
| 26 | Guard column question: "What game is being played, and am I opting in?" | orig.guardCol.q | White Guard Grid | NO-HOME | Grid view renders the stages but not this question; the map doesn't mention it. |
| 27 | Guard grid: how each stage meets manipulation (uses tactics … steps outside the frame) with its move | orig.guardStages | White M2 P3 + Guard Grid view | HOMED | Live W2 P3 "How each logic meets manipulation"; grid still renders. |
| 28 | Guard grid DMIS stage labels and Torbert power per stage | guardStages[].dm, .pw | label only in White grid; DMIS taught in Black M1 P1 | HOMED | Grid shows the labels without teaching them; acts as a pointer. |
| 29 | Four uses of the grid (placement with home/fallback/growth edge, weekly look, the Move as a drill, the Shadow as a warning light) | orig.gridUse.uses | none | NO-HOME | White doesn't render it; no map assigns these cross-belt grid instructions. |
| 30 | Grid cautions: stages not fixed; higher not better; conscious downgrade | orig.gridUse.cautions | White M2 P1/P2 | HOMED | Live "Chosen craft or bounded reflex", "Why one moment does not move you". |
| 31 | Grid footer: source list, reading rows, Gift/Shadow/Tell/Move field key, pre-conventional note | orig.gridFooter | NOTE | DROP-OK | Source and page notes. |
| 32 | Situational fallback table: 6 stages × 5 situations (trigger, inner sentence, behavior, cost, way back) | orig.fallbackStages | none | NO-HOME | The map names only the 4-row W2 table; this one isn't rendered. Some rows are closeness ("friend in crisis: help or company?"), and the Strategist row says "I treat them as an It". |
| 33 | Source synthesis note for the fallback sentences | orig.fallbackNote | NOTE | DROP-OK | |
| 34 | Silva 3-2-1 as anchored sequence / trained cue | W1 P1 (weeks.Mon, orig teaching) | White M1 P1 | HOMED | Live. |
| 35 | Middle step rebuilt from detachment to naming the feeling | orig W1 teaching note | White M1 P1 ("Distance that keeps the feeling") | HOMED | Live adds self-distancing vs. detachment. |
| 36 | Goal intention vs. implementation intention (Gollwitzer) | W1 P1 | White M1 P1 | HOMED | Live. |
| 37 | Perceptual readiness and strategic automaticity | W1 P1 | White M1 P1 | HOMED | Live. |
| 38 | Cue must be observable in under a second | W1 P1 rule | White M1 P1 | HOMED | Live. |
| 39 | Hollow-ritual failure (counting without noticing) | W1 P1 non | White M1 P1 | HOMED | Live. |
| 40 | Clean vs. dirty pain; stay-or-leave test (Menakem) | W1 P1 l3 | White M1 P1 | TWICE | Live in White M1 P1. Sanctuary S1.1 also plans to teach "clean pain" (old S1.1 "Clean and dirty pain"). |
| 41 | The micro-pause: one exhale in the silence after a push | orig W1 teaching note | White M1 P1 ("The borrowed clock") + P3 | HOMED | Live. |
| 42 | Drill: countdown at three daily transitions plus one under mild load | orig W1 drill | White M1 P1 ("Building the reflex") | HOMED | Live. |
| 43 | Silva lens card, native use, limit, evidence table | W1 deepened P1 pre | NOTE (build notes) | DROP-OK | |
| 44 | Affect labeling works incidentally (Lieberman) | W1 P2 | White M1 P2 | HOMED | Live. |
| 45 | Feeling word vs. appraisal word vs. pseudo-feeling (story) | W1 P2 table | White M1 P2 | HOMED | Live "Three kinds of word". |
| 46 | The "you" test | W1 P2 rule | White M1 P2 | HOMED | Live. |
| 47 | Granularity within one valence; pleasant/unpleasant, not good/bad | W1 P2 | White M1 P2 | HOMED | Live. |
| 48 | Felt sense and handle words (Gendlin) | W1 P2 l3 | White M1 P2 | HOMED | Live "When no word fits". |
| 49 | Non-example: diagnosing their fallback instead of naming your feeling | W1 P2 non | White M1 P2 | HOMED | Live. |
| 50 | Slow breathing under 10/min across minutes (Zaccaro) | W1 P3 | White M1 P3 | HOMED | Live. |
| 51 | Cyclic sighing (Balban) | W1 P3 | White M1 P3 | HOMED | Live. |
| 52 | Respiratory sinus arrhythmia / vagal brake (Porges) | W1 P3, P3 l3 | White M1 P3 | HOMED | Live, no author. |
| 53 | One exhale as a motor interrupt, labeled as extrapolation | W1 P3 | White M1 P3 | HOMED | Live. |
| 54 | Pre-transition protocol: three slow breaths before entering | W1 P3 table row 2 | White M1 P3 | HOMED | Map silent; one live hit. |
| 55 | Two locks (back teeth, shoulders) | W1 P3 rule | White M1 P3 | HOMED | Live. |
| 56 | Two beats of silence; read differently in high-involvement settings (pair with an open-face cue) | W1 P3 rule | White M1 P3 | HOMED | Live "How silence is read". |
| 57 | The loud huff as a contempt display | W1 P3 non | White M1 P3 | HOMED | Live. |
| 58 | Knowledge vs. skill | DOJO_EXTENDED_PARTS.W1 P4 | White M1 P4 | HOMED | Live. |
| 59 | 2/3 rule; Mehrabian 93% myth | W1 P4 | White M1 P4 | HOMED | Live. |
| 60 | Operator baseline and observer distortion | W1 P4 | White M1 P4 | HOMED | Live. |
| 61 | Autonomic decay lag (45–90 s) | W1 P4 | White M1 P4 ("The slow tail") | HOMED | Live. |
| 62 | Exogenous noise (prior stress, cold room) | W1 P4 | White M1 P4 ("Noise in the baseline") | HOMED | Live. |
| 63 | Zero yourself before reading anyone; trap of scanning others while tense | W1 P4 rule, commonTrap | White M1 P4 | HOMED | Live; Blue points back to it. |
| 64 | Partner after a commute: wait through warmth first | W1 P4 personalTransfer | Sanctuary S1.4 (IN←) | HOMED | Moved and received; not in live White. |
| 65 | Observer-expectancy evidence (Rosenthal) | W1 P4 epistemicNote | DROP (Epistemic Check) | DROP-OK | The idea lives on as "Your arousal changes what they do". |
| 66 | Ten-second self-audit before three meetings (TP1-W01) | LAB_ENHANCEMENTS.W1 | White M1 P4 practice | HOMED | labs.js. |
| 67 | Six push lines for impulse training | w1Pushes | White M1 P3 lab | HOMED | WhiteW1ImpulseLab. |
| 68 | 12-word feeling vs. story sorter | w1Feelings | White M1 P2/P3 labs | HOMED | WordLab and ImpulseLab. |
| 69 | Two-beat silence trainer | W1 Thu lab | White M1 P3 / M6 P4 lab | HOMED | SilenceTimerWidget. |
| 70 | Tell list: three earliest signals in firing order + feeling word + if-then cue | W1 deliverable | White M1 Apply | HOMED | Live "Apply: Your Tell List". |
| 71 | Action logics as ways of acting (territory, time horizon, timely action, power) | W2 P1 | White M2 P1 | HOMED | Live. |
| 72 | Torbert's fallback (insecure, ill, angry, exhausted); exit move (sleep on it) | W2 P1 | White M2 P1 | HOMED | Live "Home base and fallback". |
| 73 | Chosen craft vs. bounded reflex; "could I stop now?" test; Diplomat's irony | W2 P1 | White M2 P1 | HOMED | Live. |
| 74 | Bright side / dark side per logic | W2 P1 table | White M2 P1 | HOMED | Live "Six logics and the power each one uses". |
| 75 | Fallback table with inner sentences (Expert, Diplomat, withdrawal/"Observer", Opportunist flash) | orig W2 teaching | White M2 P1 | HOMED | Live; Gus's "Observer" label is handled as a withdrawal pattern. |
| 76 | Strategist target sentence and the two-half test | W2 P2 | White M2 P2 | HOMED | Live. |
| 77 | Center of gravity, trailing edge, growth edge; spread over 3+ levels | W2 P2 | White M2 P2 | HOMED | Live. |
| 78 | Whitewashing shadow | W2 P2 | White M2 P2 | HOMED | Live. |
| 79 | Stage measured by sentence completion; one sentence doesn't change stage | W2 P2 deepened | White M2 P2 | HOMED | Live. |
| 80 | Critique of stage ranking (Snowden) | W2 P1 limit | White M2 P1 ("limits of the map") | HOMED | Live. |
| 81 | Descriptive Experience Sampling; five inner phenomena incl. unsymbolized thinking | W2 P3 | White M2 P3 | HOMED | Live. |
| 82 | Reconstruction bias; [Exact]/[Reconstructed] tags; 5-minute rule | W2 P3 rule | White M2 P3 | HOMED | Live "Sampling more accurately". |
| 83 | Bilingual inner speech / language embodiment (Pavlenko) | W2 P3 l3 | White M2 P3 | HOMED | Live "Inner speech in more than one language". |
| 84 | Subject vs. object (Kegan) | W2 P2 l3; W3 teaching | White M3 P3 | HOMED | Live "Subject and object". |
| 85 | Fallbacks as protector parts, thanked before asked to step back (IFS) | W2 P1 l3 | Sanctuary S1.2 | HOMED | Sanctuary keeps only the closeness angle; the work-side reading is gone (acceptable). |
| 86 | Monologue journal drill with EN/ES tags | W2 drill, Thu lab | White M2 P1/P3 | HOMED | Live; WhiteW2JournalLab. |
| 87 | Fallback map deliverable (trigger, sentence, sign, cost, way back) | W2 deliverable | White M2 Apply | HOMED | Live. |
| 88 | Six needs, primary/secondary, with fears, unmet behavior and speech tells | W3 P1 | White M3 P1 | HOMED | Live. |
| 89 | Internal question per need; inward felt-sense tells | weeks.W3 P1 table | White M3 P1 | HOMED | Live "A need you can hear". |
| 90 | One primary + one secondary need, shifting by context | W3 P1 | White M3 P1 | HOMED | Live "How the needs sit in a person". |
| 91 | Acceptance vs. approval; Power high end vs. low end | W3 P1 | White M3 P1 | HOMED | Live. |
| 92 | "Control" is not on Hughes' map | W3 teaching note; W3 P4 trap | White M3 P1/P4 | HOMED | Live. |
| 93 | Ranking by fear-speed plus the compliment audit | W3 P1 rule | White M3 P1/P4 | HOMED | Live; "compliment and resentment audit" lab. |
| 94 | False dignity makes needs exploitable (Hicks) | W3 P1 l3 | none | NO-HOME | No map names it. Brown M6 P3 uses Hicks only for apology. |
| 95 | Covert aggression vs. the neurosis reading; covert vs. passive aggression | W3 P2 | White M3 P2 | HOMED | Live. |
| 96 | Why decent people get taken in (four reasons) | W3 P2 | White M3 P2 | HOMED | Live. |
| 97 | Five vulnerabilities with a 1–5 rubric (healthy virtue vs. handle) | W3 P2 | White M3 P2 | HOMED | Live. |
| 98 | Simon's cut-off question: respond to what you want, not the tactic | W3 P2 rule | White M3 P2 | HOMED | Live. |
| 99 | Handles as temptations to violate your own dignity (Hicks) | W3 P2 l3 | none | NO-HOME | No map names it. |
| 100 | Immunity map: four columns, worry box, biography, test | W3 P3 | White M3 P3 | HOMED | Live. |
| 101 | Technical vs. adaptive change | W3 P3 | White M3 P3 | HOMED | Live. |
| 102 | Bad vs. good drafts; two-check diagnostic | W3 P3 table, rule | White M3 P3 | HOMED | Live "Two maps in full". |
| 103 | Tests variegate a global assumption rather than disprove it | W3 P3 | none | NO-HOME | Not in any map or the live text. Small, but it changes how a test result is read in M5. |
| 104 | SMART safe tests | W3 P3 | White M3 P3 → M5 P3 | HOMED | Live. |
| 105 | A competing commitment that protects family harmony, named without pathologizing | W3 P3 rule | White M3 P3 | HOMED | Live. |
| 106 | Attachment vs. authenticity as the root of the assumption (Maté) | W3 P3 l3 | Sanctuary S1.2 | HOMED | White keeps the biography step without Maté. |
| 107 | Big assumption echoing the years before English | orig W3 teaching | DROP (author-fit examples, not tailored) | DROP-OK | Tailored to Gus. |
| 108 | Hook chain: need → vulnerability → competing commitment | W3 connect; weeks.W3 deliverable | White M3 P2 ("Needs open handles") | HOMED | Live. |
| 109 | Seventeen needs collapsed into six | W3 P4 | White M3 P4 | HOMED | Live. |
| 110 | Needs as counterweights; inverse-fear table with hook triggers | W3 P4 | White M3 P4 | HOMED | Live. |
| 111 | Projection shortcut | W3 P1, P4 | White M3 P1/P4 | HOMED | Live; same module. |
| 112 | Caretaker/approval rescues at home to quiet your own fear of conflict | W3 P4 personalTransfer | White M3 P4 | HOMED | Live (spotting your own hook stays in the belts). |
| 113 | Needs overlap with SDT and core concerns | W3 P4 epistemicNote | DROP (Epistemic Check) | DROP-OK | |
| 114 | Top two needs and inverse fears drill (TP1-W21-22) | LAB_ENHANCEMENTS.W3 | White M3 P4 practice | HOMED | labs.js. |
| 115 | Needs, Simon and immunity widgets | W3 Thu lab | White M3 P1–P3 labs | HOMED | Still rendered. |
| 116 | Hook profile deliverable | W3 deliverable | White M3 Apply | HOMED | Live. |
| 117 | Triage: style vs. blind spot vs. tactic, with the wrong response for each | orig W4 teaching | White M4 P1 | HOMED | Live. |
| 118 | High-involvement vs. high-considerateness (pause, overlap, listener response) | W4 P1 | White M4 P1 (style branch) | HOMED | Live. |
| 119 | Directness and framing (teasing, "can't you take a joke?") | weeks.W4 P1 | White M4 P1 | HOMED | Live. |
| 120 | Metacommunication caution ("What did you mean by that?") | weeks.W4 P1 | White M4 P1 | HOMED | Live. |
| 121 | Topic-survival test; light one-notch shift | W4 P1 rule | White M4 P1 | HOMED | Live "Overlap or takeover". |
| 122 | The same overlap reads as solidarity in Rioplatense Spanish and as challenge in US English (Pavlenko) | W4 P1 l3 | none | NO-HOME | No map names it; live W4 has no cross-language line. Neighbors W1 P3 (silence across cultures). |
| 123 | Four kinds of power (unilateral, referent, logistical, mutual); unilateral can't transform; emergency exception | W4 P2 | White M4 P2 | HOMED | Live; links back to M2. |
| 124 | Anyone at any rank can practice inquiry (shared goal + fact + openness) | W4 P2 | White M4 P2 | HOMED | Live. |
| 125 | Upward vs. lateral naming scripts | W4 P2 rule | White M4 P2 | HOMED | Map silent; live ("Between peers…", "Upward…"). |
| 126 | "I notice ___, and I wonder how it is landing / how we want to decide" | W4 P2 rule (lateral) | Sanctuary S3.2 (IN←) | HOMED | Moved and received; live W4 no longer has it. |
| 127 | Perhaps no unilateral power exists; inquiry from below moves the system (Bateson) | W4 P2 l3 | none | NO-HOME | No map names it. |
| 128 | Fifteen covert tactics in four families (codex) | W4 P3; simonCodex | White M4 P3 | HOMED | Live; Black M4 P1 points back. |
| 129 | Two signatures of a tactic: deniability and functional persistence | W4 P3 | White M4 P3 | HOMED | Live. |
| 130 | Incident #1 light test | W4 P3 rule | White M4 P1/P2 | HOMED | Live. |
| 131 | Three signals: repeats? named lightly? who benefits? | W4 deepened P3 | White M4 P2 | HOMED | Live. |
| 132 | You don't need to know why (Simon vs. fear-based readings) | orig W4 research note | White M4 P2 | HOMED | Live. |
| 133 | Good-faith confusion vs. feigning ignorance | W4 P3 non | White M4 P3 | HOMED | Live under feigning. |
| 134 | Off-record wording as the engine of deniability (Brown & Levinson) | W4 P3 l3 | Brown M1 P2 | HOMED | Brown teaches off-record. |
| 135 | Seduction aimed at the intelligence hook | orig W4 teaching | White M4 P3 | HOMED | Live. |
| 136 | Four laws of behavior | W4 P4 | White M4 P4 | HOMED | Live. |
| 137 | Four lenses; camera strip; hypothesis plurality; no label before lens 3 + two alternatives | W4 P4 | White M4 P4 | HOMED | Live. |
| 138 | Fundamental attribution error | W4 P4 epistemicNote | White M4 P4 | HOMED | Live "Why the lenses work". |
| 139 | Fifteen interactions through the lenses (TP1-W20) | LAB_ENHANCEMENTS.W4 | White M4 P4 practice | HOMED | labs.js. |
| 140 | Triage deck (12 scenarios) and flash drill | triageDeck | White M4 P1 lab | HOMED | Still rendered. |
| 141 | Fly-on-the-wall audit | orig W4 drill | White M4 | HOMED | Live. |
| 142 | First three codex entries deliverable | W4 deliverable | White M4 Apply | HOMED | Live. |
| 143 | Three rules: one reason, proposal not plea, preference first | orig W5 teaching | White M5 P1/P2 | HOMED | Live. |
| 144 | Courtroom trap of reasons; never a second reason | W5 P1 | White M5 P1 | HOMED | Live. |
| 145 | Assertive rights; exception for contract and duty of care | W5 P1 | White M5 P1 | HOMED | Live. |
| 146 | Refusal tiers: bare, one-reason, warm clean no, contractual | W5 P1 table | White M5 P1/P2 | HOMED | Live. |
| 147 | The hidden beliefs behind a compulsive yes (Maté) | W5 P1 l3 | none | NO-HOME | No map names it. Sanctuary S1.2 uses Maté for attachment only. |
| 148 | "I don't" vs. "I can't"; the bluff boundary condition | W5 P2 | White M5 P2 | HOMED | Live. |
| 149 | Negotiability filter | W5 P2 rule | White M5 P2 | HOMED | Live. |
| 150 | Four forms (constraint, principle, preference, proposal) in EN/AR/ES | W5 P2 table | White M5 P2 | HOMED | Live. |
| 151 | Why "I can't" feels safer: positive face | W5 P2 l3 | Brown M1 P2 | HOMED | Brown teaches face threat. |
| 152 | Script bank with Spanish and register notes (¿Te sirve? / ¿Te viene bien?) | orig W5 teaching; dialectScripts | White M5 P2 | HOMED | Live; WhiteDialectWidget. |
| 153 | Neediness: needing their yes drives over-explaining | W5 P3 | White M5 P3 (live) and Brown M1 P4 | TWICE | Live White teaches neediness in full ("Needing their yes"); Brown M1 P4 plans "neediness as the weak position". |
| 154 | Right to veto: inviting the other side's no lowers defenses | W5 P3 | Brown M1 P4 (IN←) | HOMED | Live White points forward to Brown. |
| 155 | Receiving a no; reverse rung ("Okay, thanks for being clear") | W5 P3 | White M5 P3 | HOMED | Live. |
| 156 | No ladder, rungs 1–5 + reverse, the hook each rung tests | W5 P3 | White M5 P3 | HOMED | Live. |
| 157 | The 5-second aftermath (most clean nos collapse right after you speak) | weeks.W5 P3 | White M5 P3 / M6 | HOMED | Live W5, W6 and labs. |
| 158 | Avoidance dressed as practice | W5 P3 non | White M5 P3 | HOMED | Live. |
| 159 | Start with No as a bargaining posture; counterfeit yes (Voss citing Camp) | W5 P3 l3 | Brown M1 P4; Brown M3 P4 | HOMED | Moved and received. |
| 160 | Copy-machine reasons (Langer; Folkes partial replication) | W5 connect | White M5 P1 | HOMED | Live; memory flags the figure as unverified. |
| 161 | Edited-self audit drill | orig W5 drill | White M5 | HOMED | Live; linter lab. |
| 162 | Safe-to-fail test of the big assumption | W5 deliverable | White M5 P3 / Apply | HOMED | Live. |
| 163 | Five authority pillars | W5 P4 | White M5 P4 | HOMED | Live. |
| 164 | Calm mass vs. thrust | W5 P4 | White M5 P4 | HOMED | Live. |
| 165 | Congruence before contact | W5 P4 | White M5 P4 | HOMED | Live. |
| 166 | Tempo, deliberate hands, downward ending, 1–2 beat pause | W5 P4 | White M5 P4 | HOMED | Live; Brown points back. |
| 167 | Dominance overplay; autonomy margin | W5 P4 | White M5 P4 | HOMED | Live. |
| 168 | Brittle stillness | W5 P4 commonTrap | White M5 P4 | HOMED | Live. |
| 169 | Prestige vs. dominance (dual strategies) | W5 P4 epistemicNote | White M5 P4 | HOMED | Live "Two routes to status". |
| 170 | Pair control with enjoyment and warmth at home | W5 P4 personalTransfer | Sanctuary S1.4 (IN←) | HOMED | Moved and received. |
| 171 | Presence with 10–20 strangers (TP1-W27) | LAB_ENHANCEMENTS.W5 | White M5 P4 practice | HOMED | labs.js. |
| 172 | Six counter-moves, each matched to a vulnerability | orig W6 teaching; W6 P1 | White M6 P1 | HOMED | Live. |
| 173 | Redefining the terms of engagement | W6 P1 | White M6 P1 | HOMED | Live "Stop trying to win the argument". |
| 174 | Graduated escalation: push 1, 2, 3 | W6 P1 | White M6 P1 | HOMED | Live "The order of use". |
| 175 | A valid consequence: yours to carry out, protective not punitive, ready today | W6 P1 | White M6 P1 | HOMED | Live. |
| 176 | Scripts: direct request, broken record, consequence, mind-reading, naming pressure | orig W6 teaching | White M6 P1 | HOMED | Live. |
| 177 | Line of care before a consequence plus a warm check-in afterward | W6 P1 rule; orig W6 teaching; W6 P4 personalTransfer | Sanctuary S3.2 (IN←) | HOMED | Moved and received; gone from the live essays. See row 191 for the labs. |
| 178 | Character contests and critical points (Goffman) | W6 P1 l3 | none | NO-HOME | No map names it. Brown M1 P1 uses Goffman for face only. |
| 179 | Broken record: pure, acknowledge-and-repeat, "and, still" | W6 P2 | White M6 P2 | HOMED | Live. |
| 180 | Fogging: truth, odds, principle | W6 P2 | White M6 P2 | HOMED | Live. |
| 181 | Stop rule: new facts, a real grievance, safety | W6 P2 | White M6 P2 | HOMED | Live "When to stop repeating". |
| 182 | Calm downward voice on the third repeat (Voss's late-night DJ voice) | W6 P2 l3 | White M6 P2 → M5 P4 | HOMED | Live points back to M5 delivery. |
| 183 | Stress inoculation phases and coping statements | W6 P3 | White M6 P3 | HOMED | Live. Same word as Black M4 P2 "inoculation", different construct. |
| 184 | Why rehearsal isn't a pep talk | W6 P3 | White M6 P3 | HOMED | Live. |
| 185 | Preparation vs. rumination; 5-minute cap; three spoken reps | W6 P3 rule | White M6 P3 | HOMED | Live. |
| 186 | Confirming email and the 3-line template | orig W6 note; W6 P3 | White M6 P3 / Apply | HOMED | Live. |
| 187 | Written public agreement as the backbone of the confirming email (Kegan & Lahey's Sixth Language) | W6 P3 l3 | none | NO-HOME | No map names it; not live. |
| 188 | Second push as a status test; authority shifts compliance; silence vacuum; frame decay; direction after the pause; precision leak; thin-slicing | W6 P4 | White M6 P4 | HOMED | Live. |
| 189 | Calm under a second push (TP1-W26) | LAB_ENHANCEMENTS.W6 | White M6 P4 practice | HOMED | labs.js. |
| 190 | Three-push sparring simulator (office / personal) | sparringScenarios; WhiteW6SparringWidget | White M6 P1 lab | RULE-BREAK | Still live with "Branching 3-Push Sparring" and "office sparring / personal sparring" (martial-arts wording). Feedback says "Protects their fall" and names authors. |
| 191 | Relationship anchor and warm check-in in labs ("I care about us…", "Warm Fog + Relationship Anchor") | sparringScenarios.personal; dialectScripts personal_us / rioplatense / espana "Protective Consequence" | White M6 labs (live) and Sanctuary S3.2 | TWICE | Essays moved this to Sanctuary, but the live White labs still teach it. |
| 192 | Three best lines deliverable | W6 deliverable | White M6 Apply | HOMED | Live. |
| 193 | Capstone Test 1: the hold (5 min; guilt, diversion, flattery) | orig.capstone.tests[0] | Capstone | HOMED | Renders. |
| 194 | Capstone Test 2: live at work, with a confirming email | tests[1] | Capstone | HOMED | Renders. |
| 195 | Capstone Test 3: a personal boundary held against a codex tactic | tests[2] | Capstone | HOMED | The data already has the map's rewrite; no warmth line. |
| 196 | Capstone debrief paragraph (big assumption vs. result; which fallback showed) | orig.capstone.debriefPrompt | Capstone (map KEEP) | NO-HOME | KEEP in map, not found in live White: WhiteBeltClient doesn't render debriefPrompt (Blue and Black clients do). |
| 197 | Readiness line: all tests pass, evidence log shows fewer apologies; a failed test means repeating one module | orig.capstone.ready | none | NO-HOME | Not rendered; map silent. |
| 198 | Artifacts carried forward (tell list … confirming-email template) | orig.capstone.artifacts | none | NO-HOME | Not rendered. Blue's "prerequisites stated plainly" would want this list. |
| 199 | Old Sanctuary L1 modules (yielding, armor, fear of intimacy) stored in the White file | orig.sanctuaryLayer1 | Sanctuary S1.1–S1.3 | HOMED | WhiteBeltClient reads it only for the old pairing name. |
| 200 | Old Sanctuary frame (I-It meta, runs, cautions) stored in the White file | orig.sanctuaryMeta | Sanctuary track frame (KEEP/DROP per map) | HOMED | I-It wording dropped per the Sanctuary map. |
| 201 | "Sanctuary companion" pairing link per module | WHITE_WEEK_PAIRINGS via WhiteBeltClient | DROP (White map) | DROP-OK | Hidden once the rebuild module exists. |
| 202 | Connect-and-argue blocks (three lenses side by side, Orders Grid placements) | orig.modules.W1–W6.deepened.connect | none in White map (Brown and Black maps drop the same block type) | NO-HOME | No longer rendered on White because each module has an Apply section; the White map just doesn't say so. |
| 203 | Research-further threads (curriculum-module prompts) | orig.modules.W1–W6.deepened.research | as row 202 | NO-HOME | Same as row 202. |
| 204 | Nine practice rungs per part (Meet the author, Orders Grid, Claude lines) | deepened.parts[].prompts | White rungs, rewritten | HOMED | Live rebuild rungs; no "Meet the author" left. |
| 205 | "Why this part was deepened" audit lines, Layer 3 labels, lens cards, page refs | weeks.*.audit, l3_title, orig "(Source: … pp.)" | NOTE | DROP-OK | White map, Dropped. |

## Problems

Suggested homes below are my suggestions only, not decisions.

- **#14 Rule 7, dark-side literacy (DROP-OK, but the notes conflict).** The White map keeps it in notes; the build notes say it belongs in M3 and M4. Suggestion: settle which in the White map. The live "How it is used against you, and how you use it" sections already cover most of it.
- **#22 Encounter loop (NO-HOME).** Suggestion: Black M6 P4 (post-mortem habit) or the app's Quick Debrief; otherwise mark it DROP in the White map.
- **#23 Loop move menu tags (NO-HOME).** Suggestion: if the loop is revived, retag: label → Brown, conversation type and looping → Sanctuary, need-level answer → Brown, repair → Brown (work) and Sanctuary (close).
- **#24 Pocket card cues (NO-HOME).** Suggestion: White Overview closing line, or DROP on purpose.
- **#25 Evidence log columns (NO-HOME).** Suggestion: the capstone readiness criterion (with #197), or DROP on purpose.
- **#26 Guard column question (NO-HOME).** Suggestion: a header line on the Guard Grid view.
- **#29 Grid's four uses (NO-HOME).** Suggestion: the Guard Grid view intro, or the cross-belt grid page; Blue already renders its own gridUse.
- **#32 Situational fallback table (NO-HOME).** Suggestion: White M2 Apply (Fallback Map examples). Send its closeness rows (friend in crisis, left out of plans) to Sanctuary S1.2, and drop "I treat them as an It" (I-Thou wording).
- **#40 Clean vs. dirty pain (TWICE).** Suggestion: Sanctuary S1.1 points back to White M1 P1 for the distinction and adds only the closeness use (staying with someone's unfixable pain).
- **#94 and #99 Hicks false dignity / temptations (NO-HOME).** Suggestion: one line in White M3 P1 (a need becomes a hook when worth depends on it), or DROP on purpose.
- **#103 Variegation (NO-HOME).** Suggestion: one line in White M5 P3 "Testing the big assumption".
- **#122 Cross-language reading of overlap (NO-HOME).** Suggestion: one line in White M4 P1 style branch, or DROP on purpose.
- **#127 Bateson on unilateral power (NO-HOME).** Suggestion: DROP on purpose, or a line in Black M3 P2 (systems).
- **#147 Maté beliefs behind a compulsive yes (NO-HOME).** Suggestion: a paragraph in White M5 P1, or Sanctuary S1.2 alongside attachment vs. authenticity.
- **#153 Neediness (TWICE).** Suggestion: keep it in White M5 P3 (live). Brown M1 P4 points back and teaches only the bargaining use: inviting the other side's no and the veto that makes a yes real.
- **#178 Goffman character contests (NO-HOME).** Suggestion: one line in White M6 P1 (why the third push needs a consequence), or Brown M1 P1 with face-work.
- **#187 Sixth Language / public agreement (NO-HOME).** Suggestion: one line in White M6 P3 "The confirming email".
- **#190 Sparring simulator wording (RULE-BREAK).** Suggestion: keep the lab in White M6 P1 but relabel it (for example "Three-push rehearsal", "At work / In your personal life"). Rewrite "Protects their fall" and the author-named feedback.
- **#191 Relationship anchor still in live White labs (TWICE).** Suggestion: Sanctuary S3.2 only. Remove the "I care about us…" consequence rows from the dialect widget and the warm-anchor feedback from the personal sparring scenario, or reword them as plain boundaries.
- **#196 Capstone debrief paragraph (NO-HOME): KEEP in map, not found in live White.** Suggestion: render debriefPrompt on the White Capstone tab, as the Blue and Black clients do.
- **#197 and #198 Capstone readiness line and artifacts list (NO-HOME).** Suggestion: render both on the White Capstone tab. The artifacts list is what Blue points back to.
- **#202 and #203 Connect and research blocks (NO-HOME).** Suggestion: add them to the White map's "Dropped from reader pages" (NOTE), matching the Brown and Black maps.

## Counts by status

- HOMED: 164
- DROP-OK: 17
- NO-HOME: 20
- TWICE: 3
- UNRECEIVED: 0 (all six White MOVE→ lines are listed as arriving: Sanctuary S1.4 ×2, Sanctuary S3.2 ×3, Brown M1 P4)
- RULE-BREAK: 1
- Total rows: 205 (#14 is counted as DROP-OK but is also listed under Problems, for the conflict between the map and the build notes)
