// Unified Integration of Chase Hughes's Three Source Texts into The Dojo
// Sources:
// 1. Six-Minute X-Ray (6MX, 2020)
// 2. The Ellipsis Manual (EM, 2017)
// 3. The Ellipsis Manual Training Planner 1 (TP1, 2018)

export const DOJO_EXTENDED_PARTS = {
  W1: [
    {
      id: "P4",
      tabLabel: "Part 4 · Zeroing (6MX / EM)",
      dayLabel: "Part 4 · Chase Hughes (6MX Ch. 1 & EM Intro)",
      title: "Calibration Before Observation: Operator Baseline & The 2/3 Rule",
      source: "Six-Minute X-Ray (Ch. 1) + The Ellipsis Manual (Intro)",
      assemblySummary:
        "Part 4 (6MX/EM): Operator Baseline, Observer Distortion & Autonomic Decay Lag (45–90s)",
      lead: "Before you ever read another person's body or words, you have to bolt your own instrument to bedrock. An uncalibrated observer walks into a room radiating hurry, skepticism, or neediness—causing the exact defensive constriction they then mistake for guilt or hostility.",
      principles: [
        {
          heading: "Knowledge vs. Skill (6MX Ch. 1)",
          body: "Reading a body-language chart sits in the prefrontal cortex like an unread piano book; live observation only works once baseline scanning and somatic steadiness move into automatic muscle memory.",
        },
        {
          heading: "The 2/3 Rule (Debunking the 93% Body-Language Myth)",
          body: "Hughes rejects the misquoted Mehrabian '93% nonverbal' claim. In real conversations, roughly two-thirds of interpersonal impact still rides on words, framing, and shared language—nonverbals only become decisive when paired with the exact verbal stimulus that triggered them.",
        },
        {
          heading: "Operator Baseline & Observer Distortion",
          body: "Your jaw tension, rapid blinking, clipped tempo, or judgmental posture broadcasts threat before you ask a single question. Observer Distortion occurs when your own arousal forces the other person into protective tension, and you log your own impact as their personality.",
        },
        {
          heading: "Autonomic Decay Lag (45–90s) & Exogenous Noise",
          body: "Even after you relax your tone and shoulders, a spiked nervous system carries a 45–90 second physiological braking distance. Never confuse prior hallway stress or ambient room cold (Exogenous Noise) with a reaction to your current sentence.",
        },
      ],
      operationalRule:
        "Zero yourself first: drop your breath, soften your jaw, and allow 45–90 seconds of neutral runway after any tension spike before reading the room.",
      officeTransfer:
        "Before stepping into a tense budget review, run your W1 exhale lock in the hallway so your opening cadence doesn't pre-load defensiveness into your counterpart.",
      personalTransfer:
        "When a partner walks in quiet after a long commute, wait through 60 seconds of ordinary warmth (ruling out Exogenous Noise) before asking what's wrong.",
      commonTrap:
        "Scanning everyone else's hands and micro-tension while your own shoulders are raised, pen is clicking, and breath is shallow.",
      epistemicNote: {
        title: "Epistemic Check · Observer Expectancy & Physiological Recovery (T1)",
        verdict: "T1",
        body: "Rosenthal's interpersonal expectancy research confirms an observer's posture and tone measurably alter counterpart defensiveness. Autonomic arousal recovery genuinely lags 30–90+ seconds behind cognitive de-escalation.",
      },
    },
  ],

  W3: [
    {
      id: "P4",
      tabLabel: "Part 4 · 17 Needs & Fears",
      dayLabel: "Part 4 · Chase Hughes (EM Needs Map & 6MX Ch. 9)",
      title: "The Expanded 17-Need Map & Hidden Fear Counterweights",
      source: "The Ellipsis Manual (Human Needs) + Six-Minute X-Ray (Ch. 9)",
      assemblySummary:
        "Part 4 (EM/6MX): Bridges EM's 17 Needs into 6MX's 6 Needs + Hidden Fear counterweights",
      lead: "Earlier in W3 you mapped the 6 Social Needs inward. In The Ellipsis Manual, Hughes originally laid out 17 granular human needs before condensing them into the 6-Need model in Six-Minute X-Ray—each paired with the exact fear it hides.",
      principles: [
        {
          heading: "How the 17 EM Needs Collapse Into the 6 6MX Cravings",
          body: "Significance absorbs Admiration, Uniqueness, Success, and Attractiveness. Approval absorbs Appreciation and Respect. Acceptance absorbs Caretaker and Privacy/Belonging. Strength/Power absorbs Freedom and Protection. Intelligence and Pity stay distinct; Pleasure/Comfort act as state drives.",
        },
        {
          heading: "Needs as Insecurity Counterweights",
          body: "Every strong outward social bid balances an inverse fear on the other side of the lever. The louder someone fishes for a compliment or broadcasts credentials, the more weight sits on the hidden counterweight.",
        },
        {
          heading: "The Projection Shortcut Inward",
          body: "We systematically hand other people the exact validation we secretly crave ourselves. Auditing what praise you give automatically reveals which of the six currencies runs your own hooks.",
        },
      ],
      referenceTable: {
        caption: "6MX Six Social Needs ↔ Expanded EM Needs & Inverse Hidden Fears",
        head: ["6MX Need (Tier)", "Absorbed EM Needs (17-Need Map)", "Inverse Hidden Fear", "Primary Hook Trigger"],
        rows: [
          [
            "Significance (Primary)",
            "Admiration, Uniqueness, Success, Attractiveness",
            "Being ordinary, invisible, or replaceable",
            "Status comparison, spotlight credit, being overlooked",
          ],
          [
            "Approval (Primary)",
            "Appreciation, Respect",
            "Criticism, disappointment, falling out of favor",
            "Ambiguous silence, withheld praise, mild critique",
          ],
          [
            "Acceptance (Primary)",
            "Caretaker, Belonging, Privacy harmony",
            "Exile, awkwardness, outsider rejection",
            "Closed inner circles, cold formality, tribal distance",
          ],
          [
            "Intelligence (Secondary)",
            "Intelligence, Analytical mastery",
            "Appearing naive, ignorant, or outmatched",
            "Condescension, public correction, rushed complexity",
          ],
          [
            "Pity (Secondary)",
            "Pity, Rescue / Comfort protection",
            "Full accountability, abandonment without rescue",
            "Strict personal ownership, removal of hardship excuses",
          ],
          [
            "Strength / Power (Secondary)",
            "Strength, Freedom, Protection",
            "Helplessness, vulnerability, being dictated to",
            "Ultimatums, forced pace, loss of exit options",
          ],
        ],
      },
      operationalRule:
        "Spot your top 2 inward needs by checking both your instinctive compliments and your sharpest flash of resentment.",
      officeTransfer:
        "If an Intelligence hook makes you rush to prove you already knew a detail, pause 2 beats before speaking—don't leak proprietary context just to prove competence.",
      personalTransfer:
        "Notice when you reach for Caretaker/Approval rescues at home to silence your own fear of conflict.",
      commonTrap:
        "Confusing 'Control' with a primary social need—Hughes explicitly notes Control is a symptom of Strength/Power or Intelligence insecurity, not a standalone need.",
      epistemicNote: {
        title: "Epistemic Check · Practitioner Taxonomy vs. Clinical Personality Scales (T2)",
        verdict: "T2",
        body: "Hughes's 6- and 17-need lists are field heuristics rather than factor-analyzed psychometric traits, though they overlap strongly with Self-Determination Theory (autonomy, competence, relatedness) and Fisher & Shapiro's Core Concerns.",
      },
    },
  ],

  W4: [
    {
      id: "P4",
      tabLabel: "Part 4 · 4 Laws & 4 Lenses",
      dayLabel: "Part 4 · Chase Hughes (6MX Ch. 2)",
      title: "The Four Laws & The Four Lenses: Camera-Grade Pre-Triage",
      source: "Six-Minute X-Ray (Ch. 2: Seeing People in a Whole New Way)",
      sourceModuleIds: ["M01"],
      assemblySummary:
        "Part 4 (6MX): Four Laws + Four Lenses (Broken → Different → Facts → Reasons) pre-triage",
      lead: "Before deciding whether someone's pushback is a conversational style difference (Tannen), an unexamined blind spot (Torbert), or a covert tactic (Simon), you must strip moral judgment out of your raw data using Hughes's Four Laws and Four Lenses.",
      principles: [
        {
          heading: "The Four Laws of Human Behavior (6MX Ch. 2)",
          body: "1. Everyone is suffering and insecure. 2. Everyone is wearing a mask. 3. Everyone pretends not to wear a mask. 4. Everyone is a product of childhood suffering and reward. These laws don't excuse boundary violations—they strip personal indignation so you see clearly.",
        },
        {
          heading: "Lens 1 (Broken) → Lens 2 (Different)",
          body: "Lens 1 ('He's arrogant / shady') terminates inquiry and sparks confirmation hunting. Lens 2 ('He reacts differently than I would') cools emotional heat, but still uses your own personality as the hidden standard.",
        },
        {
          heading: "Lens 3 (Facts) — The Camera Strip",
          body: "Strip every adjective a microphone or camera lens cannot verify. Not 'He got defensive about the budget,' but: 'When margin numbers appeared, blink rate sped up, hands stopped moving, and torso angled 15° toward the door.'",
        },
        {
          heading: "Lens 4 (Reasons) & Hypothesis Plurality",
          body: "Move from raw camera facts to causal reconstruction—holding 2–3 competing hypotheses in balance (e.g., exposure fear vs. prior briefing vs. urgent floor alert) until a calm probe disconfirms one.",
        },
      ],
      referenceTable: {
        caption: "The Four Lenses Shift Protocol",
        head: ["Lens", "Internal Monologue", "Diagnostic Cost / Benefit", "When to Exit"],
        rows: [
          ["1 · Broken", "'They're manipulative / toxic / incompetent.'", "Triggers ego heat, Observer Distortion, blind verdicts", "Immediately—never triage from Lens 1"],
          ["2 · Different", "'They handle conflict faster/colder than I do.'", "Lowers anger, but keeps you as the reference norm", "Transition quickly to observable behavior"],
          ["3 · Facts", "'At 2:14 PM, interrupted twice + lip compression.'", "Pure camera-grade Sensor input; zero mind-reading", "Mandatory foundation before every inference"],
          ["4 · Reasons", "'Could be A (risk veto), B (fatigue), or C (time).'", "Generates Hypothesis Plurality ready for safe testing", "Stay plural until a probe rules options out"],
        ],
      },
      operationalRule:
        "Never apply a Tactic label from Simon's Codex until the behavior passes Lens 3 (pure camera facts) and survives two alternative Lens 4 hypotheses.",
      officeTransfer:
        "During tense cross-team reviews, translate loaded labels ('stonewalling') into Lens 3 logs ('withheld timeline twice + pivoted chair') before choosing your move.",
      personalTransfer:
        "When a family member snaps, drop Lens 1 ('ungrateful') for Lens 4 ('exhausted + fearing loss of autonomy') before answering.",
      commonTrap:
        "Trading moral mind-reading (Lens 1) for pseudo-clinical mind-reading—locking onto your first confident Lens 4 guess without keeping alternatives open.",
      epistemicNote: {
        title: "Epistemic Check · Fundamental Attribution Error & Behavioral Specificity (T1)",
        verdict: "T1",
        body: "Lens 3 directly counters the Fundamental Attribution Error (Ross) and aligns with clinical behavioral functional analysis by separating observable topography from inferred motive.",
      },
    },
  ],

  W5: [
    {
      id: "P4",
      tabLabel: "Part 4 · 5 Authority Pillars",
      dayLabel: "Part 4 · Chase Hughes (EM Authoritative Presence)",
      title: "Authority Architecture: The Five Pillars & Calm Mass vs. Thrust",
      source: "The Ellipsis Manual (Authoritative Presence & Managing Behavior)",
      sourceModuleIds: ["M02"],
      assemblySummary:
        "Part 4 (EM): 5 Authority Pillars (Control, Discipline, Leadership, Gratitude, Enjoyment) + Stillness",
      lead: "Saying a clean 'no' without apologizing (W5) fails when your body leaks subordinate hurry, uptalk, or tension. In The Ellipsis Manual, Hughes builds authority not from dominance or volume, but from five grounded habits that radiate low-threat mass.",
      principles: [
        {
          heading: "Gravity (Mass) vs. Rocket Thrust",
          body: "Most people fake authority with thrust—loudness, rapid speech, aggressive stares. Thrust burns fuel and provokes pushback. True Authority Architecture is calm mass: unhurried movement, settled posture, and zero urgency to win approval.",
        },
        {
          heading: "Inner Conflict Management (Pre-Contact Congruence)",
          body: "Hughes warns that unaddressed obligations and private self-contradictions create background mental chatter that leaks out somatically under pressure. Clean self-governance off the clock creates effortless calm on the clock.",
        },
        {
          heading: "Tempo, Geometry & Downward Terminal Inflection",
          body: "Speak 10–15% slower, move hands deliberately ('moving underwater' rather than anxious bird-flutters), keep ears over shoulders, pause 1–2 beats before replying, and land statements on a downward vocal pitch.",
        },
        {
          heading: "Dominance Overplay & Variable Autonomy Margin",
          body: "Every person carries a different Autonomy Margin—how much directive pressure they accept before threat alarms fire. Pushing authority past someone's margin flips calm prestige into Dominance Overplay and hard resistance.",
        },
      ],
      referenceTable: {
        caption: "The Five Pillars of Authoritative Presence (EM p. 120–125)",
        head: ["Pillar", "Core Meaning in EM", "Status-Tension Leak (Opposite)", "Live Anchor"],
        rows: [
          ["1 · Control", "In control of self—not controlling others. Slow breath, calm blink, unhurried reach.", "Fidgeting, rapid blinking, rushed words to fill silence", "Pause 1 full beat; move smoothly"],
          ["2 · Discipline", "Daily self-governance and follow-through; private integrity removes anxious static.", "Self-contradiction, scattered preparation, apologetic excuses", "Know your boundary before entering"],
          ["3 · Leadership", "Automatically producing followership via calm concern, humility, and admitting faults.", "Putting others down, credential flexing, reactive heat", "Make the other person feel heard first"],
          ["4 · Gratitude", "Recognizing shared human frailty and depth; wipes out petty hostility.", "Cynical superiority, scorekeeping resentment", "Notice one human constraint you respect"],
          ["5 · Enjoyment", "Relaxed, contagious ease under fire—the ultimate tell of someone with real options.", "Stiff, brittle, humorless statuary", "Keep shoulders loose and warm tone intact"],
        ],
      },
      operationalRule:
        "Deliver your 'no' on a downward vocal inflection, keep your torso settled, and stop talking—let the pause hold the boundary.",
      officeTransfer:
        "When an executive pushes back on scope, strip rapid nodding and rising pitch; state the constraint once at 85% speed and absorb 2 seconds of silence.",
      personalTransfer:
        "Avoid turning boundary clarity into cold rigidity at home—pair Control with Enjoyment and genuine warmth.",
      commonTrap:
        "Over-correcting anxious filler by turning into an emotionless statue (Brittle Stillness), which makes counterparts feel evaluated or unsafe.",
      epistemicNote: {
        title: "Epistemic Check · Dominance vs. Prestige Status Strategies (T1)",
        verdict: "T1",
        body: "Henrich & Gil-White / Cheng et al. (Dual Strategies Theory of Status) show Prestige (calm competence + social ease) elicits voluntary deference and openness, whereas Dominance Overplay triggers resentment and covert evasion.",
      },
    },
  ],

  W6: [
    {
      id: "P4",
      tabLabel: "Part 4 · Obedience & Frame Hold",
      dayLabel: "Part 4 · Chase Hughes (EM Psychological Obedience)",
      title: "Psychological Obedience: Holding Frame Across the 2nd & 3rd Push",
      source: "The Ellipsis Manual (The Nature of Psychological Obedience)",
      assemblySummary:
        "Part 4 (EM): Defeating Status Tests, Frame-Maintenance Decay & Autonomy-Preserving Firmness",
      lead: "When someone pushes your boundary a second and third time, they are rarely debating facts—they are running a subconscious status audit to check whether your authority frame is real structural mass or a temporary shell.",
      principles: [
        {
          heading: "How Authority Alters Compliance Thresholds",
          body: "Humans automatically defer to whoever reads as high certainty and low emotional reactivity. Rushing to stack a second and third justification signals that their approval matters more than your time.",
        },
        {
          heading: "The Silence Vacuum & Frame-Test Absorption",
          body: "When hit with an early dismissal, scoff, or lowball anchor, absorbing 2–3 full seconds of calm silence shifts the social tension back onto the challenger without raising heat.",
        },
        {
          heading: "Preventing Frame-Maintenance Decay",
          body: "Authority isn't permanently welded in the first minute. One mid-meeting flinch—over-explaining a clean boundary or apologizing for a reasonable rule—releases the tension pawl and triggers Frame-Maintenance Decay.",
        },
        {
          heading: "Directional Intent After the Pause",
          body: "Stillness alone reads as hesitation if nothing concrete follows. Every pause must close with one calm, forward structural question or broken-record restatement.",
        },
      ],
      operationalRule:
        "When pushed twice on a settled boundary, never introduce a third justification—absorb 2 beats, restate the line cleanly, and return the next logistical question.",
      officeTransfer:
        "If a stakeholder scoffs ('Are you actually signing off, or just taking notes?'), pause 2 seconds with calm gaze: 'I'm here to clear the two blockers holding sign-off—walk me through the first one.'",
      personalTransfer:
        "When a friend pushes past a clear Friday night limit, pair a warm personal anchor ('I want to catch up properly') with a calm Broken Record on timing.",
      commonTrap:
        "The Precision Leak: high-competence operators add extra logical reasons to be fair—which under pressure looks identical to low-status pleading.",
      epistemicNote: {
        title: "Epistemic Check · Thin-Slicing & Behavioral Obedience Limits (T2)",
        verdict: "T2",
        body: "Thin-slicing research (Ambady & Rosenthal) supports rapid credibility appraisal from vocal/postural steadiness, though sustained organizational compliance depends on shared legitimacy rather than automatic 'hardwired' obedience.",
      },
    },
  ],

  B1: [
    {
      id: "P4",
      tabLabel: "Part 4 · BToE & Visual Atlas",
      dayLabel: "Part 4 · Chase Hughes (6MX Ch. 3–6 & EM BToE)",
      title: "The Visual Telemetry Atlas: 123-Cell BToE, Eyes, Face & Body",
      source: "Six-Minute X-Ray (Ch. 3–6) + The Ellipsis Manual (BToE Key & Analysis)",
      sourceModuleIds: ["M03", "M04"],
      assemblySummary:
        "Part 4 (6MX/EM): Full 123-Cell BToE Key (B/D/A, 6.0+ vs 11.0+), Eyes, Face & Body Atlas",
      lead: "Part 1 introduced Hughes's core rule—read clusters against a baseline, never isolated cues. Here is the complete visual hardware from The Ellipsis Manual and Six-Minute X-Ray so every indicator maps to its exact anatomical zone and scoring discipline.",
      principles: [
        {
          heading: "The 123-Cell BToE Key & Reconciled Scoring Rules",
          body: "Each cell holds 14 fields including Deception Rating (1.0–4.0) and Deception Timeframe (B = Before speech, D = During, A = After). Reconciled field discipline: 3+ kinematically independent cues across 2+ channels within 3–5 seconds of a single prompt (score 6.0+) marks a Single-Prompt Stress Spike; an accumulated group reaching 11.0–12.0+ per EM p. 30–31 marks a High-Signal Group—always measuring stress/friction, never automatic lying.",
        },
        {
          heading: "Cognitive Baseline & Kinematic Independence",
          body: "Hard math or working in a second language naturally slows gestures and raises blink tension—log a Cognitive Baseline on a complex neutral question before reading stress. Never double-count one chair lean as torso, arm, and foot cues (require Kinematic Independence).",
        },
        {
          heading: "Eyes (6MX Ch. 4): Blink Rate, GHT, Eye Home & Shutter Speed",
          body: "Normal conversation runs ~9–12 blinks/min (count 15s × 4); focus drops to ~3/min while acute stress spikes up to 60–70/min. Gestural Hemispheric Tendency (GHT): watch which hand illustrates positive vs. negative topics. Track Eye Home (dominant resting gaze), Shutter Speed (long vs. quick lids), Confirmation Glances, and Eyebrow Flashes.",
        },
        {
          heading: "Face (6MX Ch. 5): Stop vs. Fade, Asymmetry & Landing-Window Attention",
          body: "Genuine emotions recruit the upper face symmetrically and fade out gradually; performed expressions miss eye-ring muscles (Artificial Smile), pull unevenly, and drop dead abruptly (Expression Stop vs. Fade—distinguished from benign task focus, Social-Transition Cutoff). Spot micro-flashes by placing your key phrase at the end of a short sentence and going silent (Landing-Window Attention). Test constructed stories (Fabrication Marker) vs. Rehearsed Truth Artifacts with off-script sensory questions.",
        },
        {
          heading: "Body (6MX Ch. 6): Ventral Shielding, Hands & Feet Honesty",
          body: "Track Digital Extension (confidence/engagement) vs. Digital Flexion (withdrawal/stress), Single-Arm Wrap, Fig Leaf / Genital Protection, Breathing Location (high chest vs. calm belly), Single-Sided Shoulder Shrugs (uncertainty/distance), Hygienic/Pacifying behaviors (neck/suprasternal notch), and Exit Feet pivots.",
        },
      ],
      referenceTable: {
        caption: "BToE Anatomical Channel Quick Reference (6MX Ch. 4–6 & EM Cells #0–107)",
        head: ["Channel", "Key High-Signal Indicators (EM Weights)", "Benign False-Positive Check", "Diagnostic Question"],
        rows: [
          [
            "Eyes & Face",
            "Lip Compression (2.0), Nostril Flaring, Blink Spike/Freeze (1.5), Artificial Smile, Unilateral Contempt (3.0)",
            "Social-Transition Cutoff (task switch), dry contacts, bright light",
            "'Something felt unspoken right there—what's the catch on your end?'",
          ],
          [
            "Neck & Breathing",
            "Throat Clasping / Suprasternal Pacifier (2.5), Pre-Swallow / Adam's Apple Raise, High Chest Breathing, Ventilation (3.0)",
            "Tight collar, room heat, dry throat",
            "Slow pace 15%, pause cleanly on the exact topic that spiked pacifying",
          ],
          [
            "Arms & Hands",
            "Abrupt Gesture Freeze (2.0), Single-Arm Wrap (2.0), Digital Flexion vs. Extension, Fig Leaf (3.0)",
            "Cognitive Baseline load (complex mental calculation freezes illustrators)",
            "Ask a low-stakes complex baseline question to confirm load vs. threat",
          ],
          [
            "Torso & Lower Body",
            "20° Torso Escape Pivot (3.0), Pelvic/Chair Retreat, Feet Pivoted to Exit (1.5), Locked Ankles",
            "Stiff chair shift dragging torso/feet together (fails Kinematic Independence)",
            "'Before I cover phase two, does phase one actually fit how you work?'",
          ],
        ],
      },
      operationalRule:
        "Every BToE cluster is a pin on a map showing where friction lives—never a courtroom verdict. Follow any 3-channel spike with one neutral constraint question.",
      officeTransfer:
        "During contract redlines, notice which specific clause triggers lip compression + single-arm wrap + gesture freeze, and ask legal/procurement specifically about risk on that paragraph.",
      personalTransfer:
        "Notice Expression Stop vs. Fade and sudden throat pacifiers during tough logistics talks, and soften your pace rather than pressing harder.",
      commonTrap:
        "Single-Cue Attribution Error: seeing one crossed arm or neck scratch and building a suspicious narrative around comfort or chill.",
      epistemicNote: {
        title: "Epistemic Check · Nonverbal Leakage vs. Polygraph/Deception Claims (T2)",
        verdict: "T2",
        body: "DePaulo et al. (2003) and Bond & DePaulo (2006) prove there is no universal 'Pinocchio' lie cue (human baseline accuracy hovers near 54%). BToE works strictly as a cognitive-load and stress-localization tool paired with verbal follow-up.",
      },
    },
  ],

  B2: [
    {
      id: "P4",
      tabLabel: "Part 4 · Decision Map, FATE & Matrix",
      dayLabel: "Part 4 · Chase Hughes (6MX Ch. 9–11, EM Social Stability & FATE)",
      title: "Decision & Processing Architecture: Decision Map©, FATE, Locus & Sensory",
      source: "Six-Minute X-Ray (Ch. 9–11) + The Ellipsis Manual (Social Stability) + FATE Framework",
      sourceModuleIds: ["M06"],
      assemblySummary:
        "Part 4 (6MX/EM): Decision Map© (6 Pillars), FATE Engine, Locus/Stability Scale & Sensory Channels",
      lead: "Most persuasion and connection failures aren't failures of logic—they are channel mismatches. Combining 6MX's Decision Map©, FATE, Locus of Control, EM's Social Stability Scale, and Sensory Preferences lets you map how a counterpart actually processes reality before presenting your case.",
      principles: [
        {
          heading: "The Decision Map© — Six Unconscious Questions (6MX Ch. 10)",
          body: "Before anyone weighs logical spreadsheets, their decisions pass through one dominant filter: Deviance (stand out), Novelty (noticeably new), Social (others' interest), Conformity (peer group approval), Investment (ROI), or Necessity (why this vs. alternatives).",
        },
        {
          heading: "The FATE Engine & The Micro-Decision Ratchet",
          body: "Focus, Authority, Tribe, and Emotion throw the railway switches in the first 60 seconds. Assuming a listener waits objectively until the end of your deck is the Wait-Till-the-End Fallacy (6MX Ch. 1): once the Micro-Decision Ratchet clicks to 'Avoid,' extra data only wedges resistance tighter until you pull a Reset Valve (pause agenda, return control, name the mismatch) or satisfy Central-Route Scrutiny.",
        },
        {
          heading: "Locus of Control (6MX Ch. 9) & The EM Social Stability Scale",
          body: "6MX maps Internal Locus ('I own my outcomes') vs. External Locus ('circumstances/others decide my fate'). EM's Social Stability Scale scores three dimensions 1–3 alongside dominant needs: (1) Locus of Control [1 External → 3 Internal], (2) Following Behavior [1 Absorbs group emotions → 3 Emotionally insulated], (3) Esteem [1 Seeks validation → 3 Unshakeable self-worth]—e.g. 'Approval, Power: 1, 3, 2.'",
        },
        {
          heading: "Sensory Preferences (6MX Ch. 11 & EM Audio-Digital)",
          body: "Within the first ~3 minutes, speakers reveal their dominant perceptual predicate: Visual ('I see / picture / clear'), Auditory ('sounds right / resonates / hear'), Kinesthetic ('feels solid / grasp / heavy'), or EM's Audio-Digital ('process / logical / analyze'). Matching predicates raises immediate processing fluency.",
        },
      ],
      referenceTable: {
        caption: "The 6MX Decision Map© Quick Decoder (6MX Ch. 10)",
        head: ["Pillar (Code)", "Unconscious Decision Question", "Observable Clue / Tell", "How to Frame Cleanly"],
        rows: [
          ["Deviance (DE)", "'Will this help me stand out or break cultural/social norms?'", "Distinctive style, contrarian pride, disdain for 'standard'", "Highlight unconventional edge & independence"],
          ["Novelty (NO)", "'Is this noticeably new, and will others see it?'", "Early adopter energy, chases fresh pilots/tech", "Lead with what is genuinely first-of-its-kind"],
          ["Social (SO)", "'Will this make people around me show interest or connect?'", "Tracks group reception, impressions, relational warmth", "Show how it strengthens connection & visibility"],
          ["Conformity (CO)", "'Are others in my peer group doing this, and is it acceptable?'", "Asks who else approved, cites norms/compliance", "Anchor peer benchmarks, policy safety & precedent"],
          ["Investment (IN)", "'Is this investment or behavior going to give a valuable return?'", "Asks payback math, overanalyzes risk/ROI", "Put clean numbers, downside cap & payback up front"],
          ["Necessity (NE)", "'What specifically makes this necessary versus other options?'", "Patient, pragmatic, weighs exact functional gaps", "Tie directly to concrete bottleneck & alternatives"],
        ],
      },
      operationalRule:
        "Match your counterpart's Decision Map question, Locus of Control, and Sensory predicate before asking for action—or pull a Reset Valve if FATE locks cold early.",
      officeTransfer:
        "Don't pitch a 'Deviance/Novelty' visionary angle to a Conformity/External-Locus compliance officer; translate the same proposal into peer precedent, policy insulation, and zero-downside rollout.",
      personalTransfer:
        "Notice when you're in Visual mode ('Let me show you the plan') while a friend is in Kinesthetic mode ('It just feels too heavy right now')—translate across channels.",
      commonTrap:
        "Treating your first 2-minute profile as permanent identity (violating B2's Cook-Greuter/Snyder rule)—always treat Decision Map & Stability estimates as live, context-shifting hypotheses.",
      epistemicNote: {
        title: "Epistemic Check · ELM, Locus of Control & Neurolinguistic Predicates (MIXED)",
        verdict: "MIXED",
        body: "Petty & Cacioppo's Elaboration Likelihood Model (central vs. peripheral cues) and Rotter's Locus of Control (T1) are heavily replicated. However, rigid NLP 'Visual/Auditory/Kinesthetic learning styles' (VAK) lack empirical validity (T3)—use sensory predicates purely as conversational vocabulary matching.",
      },
    },
  ],

  B3: [
    {
      id: "P4",
      tabLabel: "Part 4 · Strengths & Impact Calibration",
      dayLabel: "Part 4 · Chase Hughes (EM Profiling Strengths & 6MX Ch. 9)",
      title: "Outward Need Calibration: Conversational Gravity, Strengths & Impact Validation",
      source: "Six-Minute X-Ray (Ch. 9) + The Ellipsis Manual (Profiling Social Weakness & Strengths)",
      sourceModuleIds: ["M05"],
      assemblySummary:
        "Part 4 (6MX/EM): Conversational Gravity, Dual-Need Collisions, Heat-to-Stakes & Impact Validation",
      lead: "In Part 3 you learned the six needs outward. This part sharpens how to spot the true active need in messy corporate rooms—distinguishing genuine professional rigor from hidden insecurity, and answering a need without sounding sycophantic.",
      principles: [
        {
          heading: "Conversational Gravity & Resentment Polarity",
          body: "Where someone steers 2 minutes of unscripted air reveals their primary need. Don't confuse legitimate frustration over sloppy work with a Hidden Fear wound: look for Heat-to-Stakes Disproportion—excess emotional heat aimed at people who hold zero leverage over outcomes.",
        },
        {
          heading: "Dual-Need Collisions & Profiling Strengths (EM)",
          body: "People frequently run two colliding needs (e.g., an architect craving Intelligence respect while chasing peer Acceptance). EM balances Social Weakness tables with Profiling Strengths: spotting genuine pride, craft discipline, and values you can honestly reinforce.",
        },
        {
          heading: "Impact Validation (Solving Status Asymmetry)",
          body: "Empty or evaluative flattery ('You're brilliant') from a lower-status role triggers suspicion or condescension. Shift to Impact Validation: state concretely how their insight changed your clarity ('Seeing how you isolated that dependency cut two hours off our rollout plan').",
        },
        {
          heading: "Trading Cheap Need-Concessions for Expensive Economic Terms",
          body: "Hard positional deadlocks often happen because an offer accidentally threatens someone's Significance, Intelligence, or Strength/Power. Honoring their need cleanly protects price, scope, and your own boundary.",
        },
      ],
      operationalRule:
        "Validate the person's real craft or impact specifically—never use bloated praise to buy cheap compliance.",
      officeTransfer:
        "When an internal expert repeatedly blocks a cross-team handoff, test whether an Intelligence or Significance threat was triggered, deliver targeted Impact Validation on their architecture, and then hold firm on launch dates.",
      personalTransfer:
        "Resist stepping into a Pity rescue when someone complains for sympathy—validate the hardship honestly without taking ownership of their accountability.",
      commonTrap:
        "Sycophantic overfeed: laying compliments on thick enough to trip persuasion alarms while compromising your own W5 authority.",
      epistemicNote: {
        title: "Epistemic Check · Core Concerns & Neuropeptide Reductionism (T2)",
        verdict: "T2",
        body: "Fisher & Shapiro's Core Concerns strongly corroborate honoring status, autonomy, and appreciation to unlock integrative bargaining. Caution (T3): 6MX's claim that specific needs mechanically trigger isolated neuropeptides ('dopamine vs. oxytocin buttons') oversimplifies neurochemistry.",
      },
    },
  ],

  B4: [
    {
      id: "P4",
      tabLabel: "Part 4 · Audio & 15 Verbal Tells",
      dayLabel: "Part 4 · Chase Hughes (6MX Ch. 7, 12, 13 & EM BToE #108–122)",
      title: "The Audio Phase: 15 Verbal Stress Tells, Pronouns & Adjective Harvesting",
      source: "Six-Minute X-Ray (Ch. 7, 12, 13) + The Ellipsis Manual (BToE #108–122)",
      assemblySummary:
        "Part 4 (6MX/EM): All 15 Verbal Stress Indicators + Pronoun Tracking + Adjective Harvesting",
      lead: "Duhigg, Brooks, and Rogers showed how to track which conversation someone is in and listen deeply. Hughes's Audio Phase adds surgical telemetry to your ears—catching the exact words where cognitive friction, evasion, or identity priorities leak mid-sentence.",
      principles: [
        {
          heading: "Truth Bias & Why Verbal Shifts Matter",
          body: "We suffer from Default Truth Bias (Levine / 6MX Ch. 7)—when we like someone, our brain edits out red flags. Verbal indicators don't prove lying; they pinpoint exact moments of mental editing, distancing, or heightened caution.",
        },
        {
          heading: "Pronoun Identification: Self / Team / Others (6MX Ch. 12)",
          body: "Track whether someone habitually centers speech around Self ('I, me, my'—personal agency/focus), Team ('we, us, our'—tribal cohesion), or Others (~20% of speakers focused on outside networks, strangers, travel). Mirroring their pronoun frame builds instant rapport.",
        },
        {
          heading: "Adjective Harvesting (6MX Ch. 13)",
          body: "Notice emotionally loaded modifiers ('awful, rigid, unbelievable, seamless') and sort them silently into Positive vs. Negative columns. Re-using their exact high-charge adjectives later lets you speak directly to their subjective scorecard.",
        },
      ],
      referenceTable: {
        caption: "Complete 15 Verbal Stress / Deception Indicators (6MX Ch. 7 & EM BToE #108–122)",
        head: ["#", "Verbal Indicator (BToE #)", "What to Listen For", "Operational Meaning"],
        rows: [
          ["1", "Vocal Hesitancy (#108)", "Sudden 'uh,' restarts, stalling before a specific noun", "Cognitive editing or anxiety on the target item"],
          ["2", "Psychological Distancing (#109)", "'That person / that agreement' instead of names/'my'", "Subconscious detachment from responsibility or topic"],
          ["3", "Rising Vocal Pitch (#110)", "Voice elevates sharply on a defensive claim", "Autonomic tension / pleading for belief"],
          ["4", "Increase in Vocal Speed (#111)", "Rushing rapidly past a sensitive clause", "Desire to clear a high-friction detail quickly"],
          ["5", "Non-Answer Statement (#112)", "Answering a different question ('Why would I do that?')", "Evasion or stalling while formulating an exit"],
          ["6", "Pronoun Absence (#113)", "'Went to the office; sent the file' (dropping 'I/we')", "Unconscious erasure of personal agency"],
          ["7", "Résumé Statements (#114)", "'I've worked here 12 years and have 4 awards'", "Replacing a direct answer with character credentials"],
          ["8", "Non-Contractions (#115)", "'I did NOT send that email' vs. 'didn't'", "Over-emphatic, rehearsed denial under load"],
          ["9", "Question Reversal (#116)", "'What makes you ask that?' / echoing your words", "Buying time + testing how much you already know"],
          ["10", "Ambiguity Statements (#117)", "'Normally,' 'kind of,' 'to the best of my recollection'", "Plausible deniability buffers"],
          ["11", "Sudden Politeness (#118)", "Abrupt formal courtesy ('sir/ma'am', stiff charm)", "Self-protective de-escalation mask"],
          ["12", "Over-Apologizing (#119)", "Unprompted repeated apologies on routine points", "Guilt or excessive anxiety to smooth tension"],
          ["13", "Mini-Confessions (#120)", "Volunteering a minor flaw ('I was late, though...')", "Diversionary candor to buy credibility on bigger issues"],
          ["14", "Exclusions (#121)", "'Other than X,' 'mainly,' 'pretty much'", "Signaling omitted exceptions worth exploring gently"],
          ["15", "Direct Chronology (#122)", "Rigid Step 1 → Step 2 → Step 3 script with zero digressions", "Rehearsed narrative lacking organic episodic recall"],
        ],
      },
      operationalRule:
        "Pair any verbal tell with a quiet 2-second loop/label before asking more—never confront a single verbal quirk.",
      officeTransfer:
        "When an update shifts from warm 'we' language to Pronoun Absence + Non-Contractions + Exclusions ('Pretty much delivered on time'), hold calm silence and ask one open process question.",
      personalTransfer:
        "Use Adjective Harvesting in deep conversations—remember the exact positive and negative descriptors someone uses when describing what drains or energizes them.",
      commonTrap:
        "Confusing a benign Compliance-Register Shift (engineers, attorneys, or doctors speaking formally around liability terms) with deceptive evasion.",
      epistemicNote: {
        title: "Epistemic Check · Statement Analysis & Cognitive Load Cues (T2)",
        verdict: "T2",
        body: "Pronoun distancing, reduced cognitive complexity, and rehearsal rigidity show modest statistical support in Vrij's forensic linguistics research, though zero verbal cue is diagnostic in isolation.",
      },
    },
  ],

  B5: [
    {
      id: "P4",
      tabLabel: "Part 4 · Rapid Rapport & Priming",
      dayLabel: "Part 4 · Chase Hughes (EM Building Rapid Rapport, Cold Reading & Priming)",
      title: "Engineered Rapport vs. Authentic Bonding: Mirroring, Pacing & Priming",
      source: "The Ellipsis Manual (Rapid Rapport, Cold Reading & Priming)",
      assemblySummary:
        "Part 4 (EM): Mirroring, Pacing & Leading, Deliberate Social Errors, Cold Reading & Priming",
      lead: "In B5 you train Voss's Labels, Bennett's cultural empathy, and Singer's compassion boundary. The Ellipsis Manual lays out the mechanical toolkit used to simulate instant rapport—teaching this right beside Singer ensures you can both build frictionless comfort cleanly and recognize when rapport is being engineered on you.",
      principles: [
        {
          heading: "Pacing & Leading + Mirroring Fundamentals",
          body: "Match posture angles, speech tempo, gesture size, breathing cadence, and blink rhythm subtly (with a 2–4 second delay—never creepy instant mimicry). Once synchronized (Pacing), gently slow your breath and pace to bring the counterpart into calm focus (Leading).",
        },
        {
          heading: "Deliberate Social Errors & Micro-Confessions",
          body: "Drop one minor, human imperfection or harmless slip early (e.g. a small self-deprecating comment about losing your notes for two seconds). When matched with high Authority Architecture, intentional humility strips perfection threat and triggers reciprocated relaxation.",
        },
        {
          heading: "Cold Reading & Activating Connection Behavior",
          body: "Cold reading uses high-probability human tensions ('You look like someone who holds things together for everyone else while carrying twice the load quietly') paired with immediate observation of subtle nods or breath releases to verify fit.",
        },
        {
          heading: "Sensory, Emotional & Focused Priming",
          body: "Before raising a difficult decision, evoke a concrete remembered state through casual storytelling ('Think of a project that ran effortlessly where everyone stayed in their lane...'). Priming puts target emotions into working memory before substance arrives.",
        },
      ],
      operationalRule:
        "Use Pacing & Leading to co-regulate anxious rooms downward into clarity—never mimic someone mechanically or fake warmth to extract trust.",
      officeTransfer:
        "Spot when a vendor uses fast posture mirroring + stacked cold-reading flattery ('You clearly run a tight shop unlike most clients') right before sliding in a one-sided contract term.",
      personalTransfer:
        "Matching a stressed friend's vocal rhythm for 30 seconds before gradually slowing your exhale helps them settle physiologically without telling them to 'calm down.'",
      commonTrap:
        "Mechanical parrot-mirroring (shifting arms the instant they do) or deploying cold-reading flattery without genuine Singer-level care, which trips Manipulation Alarms.",
      epistemicNote: {
        title: "Epistemic Check · Chameleon Effect vs. Priming Replication Limits (MIXED)",
        verdict: "MIXED",
        body: "Natural non-conscious mimicry ('The Chameleon Effect', Chartrand & Bargh) reliably increases smoothness and liking (T1). Conversely, exaggerated 'Barnum/Cold Reading' statements and strong subliminal social-priming claims fail replication or backfire once detected (T2/T3).",
      },
    },
  ],

  Br1: [
    {
      id: "P4",
      tabLabel: "Part 4 · Vocal Weight (EM)",
      dayLabel: "Part 4 · Chase Hughes (EM Linguistics: Tonality, Speed & Pauses)",
      title: "Vocal Weight & Delivery: Pairing Powerful Speech With Somatic Pausing",
      source: "The Ellipsis Manual (Linguistics: Tonality, Speed, Eye Contact & Pauses)",
      assemblySummary:
        "Part 4 (EM): Vocal tonality, speed matching/braking, downward inflection & clean pauses",
      lead: "O'Barr (Part 3) proved that hedges, hesitation, and questioning intonation strip credibility from perfectly valid asks. Hughes's delivery rules in The Ellipsis Manual give you the physical vocal controls to keep Brown Belt asks crisp and high-status.",
      principles: [
        {
          heading: "Tempo & Deliberate Vocal Braking",
          body: "Drop speaking speed roughly 10–15% when stating your core boundary or ask. Speak from diaphragm breath rather than hurried chest air so your pitch stays grounded rather than thinning upward.",
        },
        {
          heading: "Terminal Inflection vs. Uptalk",
          body: "Questions rise at the end; statements and clean asks drop cleanly downward. Eliminating upward inflection at the end of declarative requests prevents turning an ask into a plea for permission.",
        },
        {
          heading: "Strategic Pausing & Eye Anchoring",
          body: "Place a 1-second silent beat immediately before your core request (building salience) and a 2-second silent beat immediately after (giving them space without apologizing or rushing to soften the wrap).",
        },
      ],
      operationalRule:
        "Wrap the ask cleanly for face, state the core request slowly with downward inflection, and leave 2 seconds of silence after it lands.",
      officeTransfer:
        "Delivering a scope or salary ask with zero hedges and a crisp pause makes Brown Belt politeness read as executive poise rather than timid deference.",
      personalTransfer:
        "Lowering vocal speed and volume slightly during a delicate home request keeps warmth high while avoiding defensive rushing.",
      commonTrap:
        "Wrapping an ask gracefully in Brown Belt syntax, only to sabotage it in the final second with rapid stammering or upward questioning tone.",
      epistemicNote: {
        title: "Epistemic Check · Vocal Acoustics & Perceived Authority (T1)",
        verdict: "T1",
        body: "Psycholinguistic studies (O'Barr; Klofstad et al.) consistently replicate that lower vocal pitch stability, fluent pacing, and reduced verbal hedges raise perceived competence and leadership credibility.",
      },
    },
  ],

  Br2: [
    {
      id: "P4",
      tabLabel: "Part 4 · Autopilot, FIC & Gestural Markers",
      dayLabel: "Part 4 · Chase Hughes (EM Autopilot, FIC & Gestural Markers)",
      title: "The Hidden 3rd Track (A): Hacking Autopilot, FIC & The 7 Gestural Markers",
      source: "The Ellipsis Manual (Hacking Autopilot, FIC & Gestural Markers)",
      sourceModuleIds: ["M09"],
      assemblySummary:
        "Part 4 (EM): Autopilot interrupts, FIC (Focus/Interest/Curiosity) & 7 Gestural Markers (OP..GP)",
      lead: "Tannen and Watzlawick showed how every sentence carries a Content Message and a Relationship Metamessage. Hughes adds a Hidden 3rd Track underneath both: covert attentional capture (FIC) and directional hand gestures linking feelings directly to people or options.",
      principles: [
        {
          heading: "Hacking Human Autopilot (RAS Framing & Pattern Interrupts)",
          body: "Corporate rooms run on predictive autopilot—people stop listening while rehearsing replies. Unexpected shifts in Volume, Tone, Word Choice, Unusual Questions, or brief Confusion snap attention open for 1–3 seconds. In practice, every interrupt must snap immediately into a concrete Relevance Bridge (real stakes) or it reads as erratic gimmickry.",
        },
        {
          heading: "FIC: Focus → Interest → Curiosity",
          body: "Hughes's initial-control cascade: (1) Focus—turn floodlight attention into a spotlight on one vivid image; (2) Interest—attach a genuine personal stake; (3) Curiosity—leave an open loop the counterpart wants resolved before offering your solution.",
        },
        {
          heading: "The 7 Gestural Markers (Unconscious Spatial Linking)",
          body: "As listeners process words consciously, relaxed hand gestures pointing toward a person or space silently associate emotional labels with that target. Never exaggerate them—fluid, unhurried pointing keeps visual gaze on faces rather than hands.",
        },
      ],
      referenceTable: {
        caption: "The 7 Gestural Markers (EM p. 93–94)",
        head: ["Code", "Target Direction", "Covert Use Example", "How to Spot / Neutralize Live"],
        rows: [
          ["OP", "Gesture toward Operator (self)", "'...someone reliable and calm [OP]...' — linking positive traits to self", "Watch smooth chest/torso touches paired with glowing adjectives"],
          ["OMP", "Gesture toward Operator's Mouth", "Subtle touch near lips while dropping key decision phrases", "Draws eye micro-fixation onto vocal delivery"],
          ["SP", "Gesture toward Subject", "'...you naturally value precision [SP]...' — anchoring identity traits onto you", "Spot open-palm gestures aimed at your torso on identity labels"],
          ["SFP", "Gesture toward Subject's Face", "High-salience subtle framing gesture along your eye line", "Reset visual plane by shifting posture or taking notes"],
          ["EP", "External Gesture (away from both)", "'...delays and messy rework [EP]...' — pushing negative frames off into empty space", "Notice negative adjectives physically pushed aside while wins stay centered"],
          ["IP", "Gesture toward an Item / Document", "'...this exact option [IP]...' — linking relief/clarity to one contract/product", "Separate emotional tone from the physical page before reading terms"],
          ["GP", "Genital / Lower-Body Gesturing", "High-dominance or primal tension marker below desk line", "Read alongside BToE context; restore neutral spatial distance"],
        ],
      },
      operationalRule:
        "Break autopilot using an honest Relevance Bridge (name a concrete cost or surprise first), and watch hands when someone pairs glowing or grim adjectives with spatial pointing.",
      officeTransfer:
        "Notice if a skilled presenter consistently points [EP] away when mentioning competitors or risks and softly touches [OP] or taps [IP] their deck when describing stability.",
      personalTransfer:
        "Instead of lecturing a distracted friend from autopilot, open with a concrete Curiosity loop ('Wait—before I ramble, did the timeline change yesterday?') and check whether they want advice.",
      commonTrap:
        "Running theatrical pauses or weird 'confusion questions' with zero Relevance Bridge—tripping a Persuasion-Radar Trip immediately.",
      epistemicNote: {
        title: "Epistemic Check · Orienting Reflex vs. Brainstem RAS Overclaims (MIXED)",
        verdict: "MIXED",
        body: "The Pique Technique (Santos et al.) confirms brief, low-threat novelty disrupts automatic refusals (T1). However, EM's claim that operators 'program the brainstem RAS directly' or wire subliminal spatial conditioning via hand flicks is overclaimed (T3)—attention relies on distributed cortical salience.",
      },
    },
    {
      id: "P5",
      tabLabel: "Part 5 · Covert Linguistics & Defense",
      dayLabel: "Part 5 · Chase Hughes (EM Hypnotic Language & Covert Linguistics)",
      title: "The Hidden 3rd Track (B): Presuppositions, Embedded Commands & Radar Trips",
      source: "The Ellipsis Manual (Hypnotic Language, Presuppositions & Embedded Commands)",
      assemblySummary:
        "Part 5 (EM): Third-Party Metaphors, Presuppositions (+ Elasticity), Embedded Commands & Defense",
      lead: "Brown Belt commits to 'Steering Out Loud.' Learning Ellipsis Manual's covert linguistic patterns gives you X-ray vision for hidden premises in proposals, sales pitches, and negotiations—so you never accidentally ratify a covert frame while answering the surface question.",
      principles: [
        {
          heading: "Presuppositions & The Elasticity Limit",
          body: "Presuppositions bury an unproved decision inside a logistical 'when / before / once / which' question ('Before we finalize Friday's rollout, which team lead gets first sandbox access?'). Every listener has a Presupposition Elasticity Limit: small natural steps glide smoothly, while unearned leaps snap credibility.",
        },
        {
          heading: "Metaphors, Third-Party Authority & Alliterated Friends",
          body: "Telling a story about a third party ('My colleague Sarah once hesitated before seeing how much time she saved...') lets an operator drop sensitive advice safely behind a narrative shield.",
        },
        {
          heading: "Positive Association, Negative Dissociation & Functioning Ambiguities",
          body: "Positive Association binds relief to the desired path; Negative Dissociation pushes hesitation onto an external past ('You don't have to hold onto that old bottleneck'). Functioning Ambiguities use double-meaning phrases ('feel free to take hold of this opportunity').",
        },
        {
          heading: "Embedded Commands, Analog Marking & Persuasion-Radar Trips",
          body: "Operators weave action commands ('...notice how easy it is to SIGN TODAY...') marked by a micro-pause or downward tone shift (Analog Marking), or harvest your exact sensory hot-words. In vendor-saturated rooms carrying Pre-Primed Cynicism, overt linguistic tricks fire an instant Persuasion-Radar Trip.",
        },
      ],
      operationalRule:
        "Whenever a question assumes a hidden premise ('How soon do you want to sign?'), step out of the grammar and answer the unasked prior question ('We haven't decided whether to move forward yet—let's check the scope first').",
      officeTransfer:
        "Translate covert presuppositions into overt Brown Belt steering: instead of sneaking 'When we start Tuesday...', ask cleanly 'Should we aim for a Tuesday start, or do you want a week to review risk?'",
      personalTransfer:
        "At home, avoid burying loaded assumptions inside questions ('Why are you still avoiding that call?')—name your wish directly and cleanly.",
      commonTrap:
        "Trying to drop NLP-style tonal 'embedded commands' on smart peers—nine times out of ten it sounds theatrical and obliterates trust via a Persuasion-Radar Trip.",
      epistemicNote: {
        title: "Epistemic Check · Pragmatic Framing vs. NLP 'Embedded Commands' (MIXED)",
        verdict: "MIXED",
        body: "Presupposition and pragmatic accommodation (Grice; Loftus & Palmer) measurably bias memory and conversational flow (T1). By contrast, clinical reviews find NLP-style covert 'embedded commands' and analog marking have virtually zero reliable subconscious override power (T3).",
      },
    },
  ],

  Br4: [
    {
      id: "P4",
      tabLabel: "Part 4 · Elicitation & Masks",
      dayLabel: "Part 4 · Chase Hughes (6MX Ch. 8 & EM Social-Mask Removal / Regression)",
      title: "True Disclosure vs. Covert Elicitation, Masks & Controlled Regression",
      source: "Six-Minute X-Ray (Ch. 8) + The Ellipsis Manual (Social-Mask Removal & Regression)",
      sourceModuleIds: ["M08"],
      assemblySummary:
        "Part 4 (6MX/EM): Hourglass Method, 6 Human Factors, 9 Elicitation Tactics & Controlled Regression",
      lead: "Parts 1–3 taught voluntary, strategic self-disclosure (Torbert, Altman/Taylor). Now examine the mirror image: how HUMINT elicitation extracts guarded details without asking direct questions—so you can gather sensitive operational context gently AND protect yourself from leaking guarded leverage.",
      principles: [
        {
          heading: "The Hourglass Method (6MX Ch. 8)",
          body: "Built on Primacy (remembering the opening) and Recency (remembering the close). Open on broad context, narrow gently to the sensitive middle topic, then widen back to neutral closing topics so the counterpart retains warmth rather than feeling interrogated.",
        },
        {
          heading: "The 6 Human Factors That Leak Information",
          body: "Humans volunteer sensitive facts automatically due to: (1) Need for recognition, (2) Diffidence (downplaying compliments with explanations), (3) Correcting the record (fixing inaccurate claims), (4) Desire to be heard, (5) Urge to offer advice to naive listeners, and (6) Defending against polite disbelief.",
        },
        {
          heading: "Controlled Regression & The Asymmetric Disclosure Trap",
          body: "In EM, 'Conversational Regression' loosens stiff corporate armor into candid everyday speech by lowering operator stiffness. Guard against the Asymmetric Disclosure Trap: if you hold higher rank, telling a junior to 'speak freely' leaves them holding all downside risk—you must disclose a real operational constraint first (Informational Altruism).",
        },
        {
          heading: "Protective Mask Seams vs. Credibility Floor",
          body: "Watch for sudden formality spikes on casual subjects (differentiating evasion from genuine Compliance-Register Shifts on legal/safety terms). When using deliberate understatement ('Correction Trigger'), keep your misstatement within 15–20% of truth—never drop below your Credibility Floor into obvious ignorance.",
        },
      ],
      referenceTable: {
        caption: "The 9 Elicitation Techniques (6MX Ch. 8) & Counter-Elicitation Defense",
        head: ["Technique", "How It Works in Conversation", "Counter-Move (Protect Your Info)"],
        rows: [
          ["1 · Provocative Statement", "'That launch schedule sounds brutal on your ops team.'", "Pause 1 beat; distinguish venting from disclosing proprietary metrics"],
          ["2 · Informational Altruism", "Sharing a relatable flaw/constraint first so you reciprocate", "Appreciate candor without matching sensitive data blindly"],
          ["3 · Flattery / Diffidence", "Praising your mastery so humility makes you explain how it really works", "Say 'Thank you' cleanly and stop—defeat the diffidence reflex"],
          ["4 · Eliciting Complaints", "Inviting low-level venting to expose internal friction & GHT", "Vent emotions broadly if desired; lock concrete team/vendor names"],
          ["5 · Citations", "'I read that you guys already locked vendor B for Q4.'", "Don't rush to correct inaccuracies—ask 'Where did you hear that?'"],
          ["6 · Feigned Naïveté", "Playing slightly clueless so expert pride makes you teach the secret", "Give high-level textbook overview; withhold internal edge cases"],
          ["7 · Criticism", "Mild critique of your team/process so you defend with proof", "Hold W5 non-reactivity; never leak metrics just to win an argument"],
          ["8 · Bracketing", "'So salaries there run somewhere between $120K and $180K?'", "Notice false ranges immediately: 'It varies too widely by role to bracket'"],
          ["9 · Disbelief", "'No way your department cleared that audit in two weeks.'", "Smile warmly and leave the mystery intact instead of proving it"],
        ],
      },
      operationalRule:
        "When an elicitation hook tempts you to 'correct the record' or defend your team's competence, say 'Thank you' or ask where they heard it—refuse the reflex to leak guarded context.",
      officeTransfer:
        "To learn real vendor bottlenecks without interrogation, use honest Informational Altruism—share one real constraint on your timeline first and invite their practical check.",
      personalTransfer:
        "Drop the 'Why did you do that?' interrogation question at home; use a warm Provocative observation ('Sounds like today ran sideways fast') and leave room.",
      commonTrap:
        "Falling for the Correction Trigger in meetings—leaking confidential margin floors, client names, or timelines solely because someone casually stated an off-by-15% guess.",
      epistemicNote: {
        title: "Epistemic Check · Intelligence Elicitation & Reciprocal Self-Disclosure (T1/T2)",
        verdict: "T1",
        body: "Reciprocal self-disclosure (Collins & Miller; Altman & Taylor) and Primacy/Recency memory effects are robustly established (T1). FBI/HUMINT counter-elicitation doctrine confirms deliberate misstatements ('Correction Triggers') and Bracketing are the highest-yield informal extraction methods.",
      },
    },
  ],

  Br5: [
    {
      id: "P4",
      tabLabel: "Part 4 · Compliance, Binds & Activation",
      dayLabel: "Part 4 · Chase Hughes (6MX Ch. 14 & EM Activation / Entrainment / Anchoring)",
      title: "Covert Escalation vs. Clean Steering: Compliance Ladders, Double Binds & Reactance",
      source: "Six-Minute X-Ray (Ch. 14) + The Ellipsis Manual (Activation, Entrainment & Anchoring)",
      sourceModuleIds: ["M10"],
      assemblySummary:
        "Part 4 (6MX/EM): Physical→Mental Compliance, Compliance Ladder, Double Binds, Deficit Awareness & BYAF",
      lead: "Br5 pairs Fisher & Shapiro (Inform / Consult / Negotiate), Voss, and Galinsky under the ethic of 'Steering Out Loud.' Here is the covert activation engine from 6MX and The Ellipsis Manual—plus the exact autonomy safeguards that keep momentum clean.",
      principles: [
        {
          heading: "Physical Compliance → Mental Compliance (6MX Ch. 14) & Entrainment",
          body: "Hughes notes people who follow small physical adjustments (stepping slightly aside during a greeting, shifting toward a shared chart) follow mentally more easily. Behavioral Entrainment extends this through gradual micro-agreements ('Yes-Sets' / Compliance Ladder Rungs 1–4)—remembering Momentum Decay requires re-anchoring earlier agreements cleanly after time gaps.",
        },
        {
          heading: "Double Binds & Option-Set Parity",
          body: "Double-binding calls to action move attention off 'whether' onto 'which/when' ('Would you prefer to pilot the workflow on Tuesday or start cleanly next Monday?'). Clean steering demands Option-Set Parity: both choices must be genuine, fair options—strawman decoys trip Persuasion Radars fast.",
        },
        {
          heading: "Deficit Awareness, Scarcity & The 4 Forms of Activation",
          body: "EM outlines four drivers for Calls to Action: (1) Excitement, (2) Avoidance of Regret / Scarcity, (3) Direct Command, and (4) Previously Installed Behavioral Anchors (Visual, Auditory, Touch, Olfactory cues). Deficit Awareness probes ('What do you procrastinate on / dread most?') amplify discontent to manufacture urgency.",
        },
        {
          heading: "Psychological Reactance, Silent Non-Compliance & BYAF",
          body: "When options feel rigged or Autonomy Margin is squeezed, listeners flip into Psychological Reactance—or mask it with Silent Non-Compliance (a quick 'Sure, send it over' followed by weeks of ghosting). Restoring explicit freedom ('But you are totally free to pass—BYAF') plus a Reset Valve breaks the snap-back.",
        },
      ],
      operationalRule:
        "Steer via transparent co-design and genuine Option-Set Parity—never fake urgency or stack micro-yes traps to corner a fatigued counterpart into Silent Non-Compliance.",
      officeTransfer:
        "When a stakeholder says 'Sure, send the agreement' too fast with flat eyes and zero clarifying questions, diagnose Silent Non-Compliance immediately and deploy a Reset Valve ('Actually, pause—where does this create headache on your side?').",
      personalTransfer:
        "Notice when you accidentally use guilt-laced Deficit Awareness or False Binaries in family planning; swap them for real choices plus explicit freedom to decline.",
      commonTrap:
        "Running a rapid Yes-Set on an experienced negotiator—it triggers instant Psychological Reactance and ruins credibility far past that single call.",
      epistemicNote: {
        title: "Epistemic Check · Reactance, Foot-in-the-Door & Anchoring Limits (T1/T2)",
        verdict: "T1",
        body: "Brehm's Psychological Reactance, 'But You Are Free' (BYAF, Carpenter 2013 meta-analysis doubling voluntary compliance), and Freedman & Fraser's Foot-in-the-Door are strongly supported (T1). Olfactory/touch Pavlovian 'anchoring triggers' in brief sales chats are vastly overstated (T3).",
      },
    },
  ],

  Bk5: [
    {
      id: "P4",
      tabLabel: "Part 4 · Breaking the 8-Step Chain",
      dayLabel: "Part 4 · Chase Hughes (EM Progression, Putting It Together & Cognitive Defense)",
      title: "Systemic Guarding: Dismantling the 8-Step Sequence, Overload & Spatial Engineering",
      source: "The Ellipsis Manual (Ellipsis Progression, Putting It Together, Confusion & Environmental Shifts)",
      assemblySummary:
        "Part 4 (EM): Full 8-Step Compliance Sequence, Steps 2–4 Chain-Breaks, Overload/Fatigue & Spatial Defense",
      lead: "Coercive influence almost never lands as a single isolated trick. In The Ellipsis Manual, Hughes maps the full chronological architecture—showing how rapport, spatial positioning, cognitive fatigue, and scarcity link together into a single compliance pipeline. At Black Belt, you dismantle the chain at Steps 2–4 rather than wrestling Step 8.",
      principles: [
        {
          heading: "The 8-Step Ellipsis Sequence ('Putting It Together')",
          body: "1. FIC & Follow (capturing spotlight + physical alignment) → 2. Surrender & Letting Go (lowering guard via pacing/altruism) → 3. Dissociation / Mask Removal (loosening critical identity) → 4. Delivery of Proposal → 5. Activate Scarcity & Regret → 6. Deprogram Objection Norms → 7. Call to Action (double-bind / activation) → 8. Install Compliance.",
        },
        {
          heading: "Early Chain-Breaks (Steps 2–4) & Constraint Verification",
          body: "Waiting until Step 7's exploding deadline is expensive. Break the sequence early: force serialization on stacked issues, write terms down, verify every deadline mechanism via Constraint Verification ('Walk me through what changes operationally at 5 PM?'), and take decisions offline.",
        },
        {
          heading: "Cognitive Overload Freeze, Confusion, Emotive Fractionation & Sleep/Fatigue",
          body: "EM details using stacked confusion, rapid emotional highs/lows (Emotive Fractionation), and sleep/marathon fatigue to shut off System 2 scrutiny—creating Cognitive Overload Freeze (a stressed nod simply to escape mental strain, followed later by Rebound Scrutiny). Counter with a hard 90-Minute Fatigue Firewall and zero same-day complex sign-offs.",
        },
        {
          heading: "Gaslighting, Willpower Drain & Environmental / Spatial Shifts",
          body: "Be alert to physical room engineering (corner seating, harsh sightlines, back-off pressure vacuums, accidental foot contact, standing close during closes) and Willpower/Gaslighting friction. Change physical geometry—step back, pick up a notebook, move seats, or postpone 24 hours.",
        },
      ],
      referenceTable: {
        caption: "The Ellipsis Progression Chain & Black Belt Early Interceptions",
        head: ["Chain Phase (EM)", "Operator Mechanism", "Live Tell / Warning Sign", "Black Belt Chain-Break"],
        rows: [
          ["Steps 1–2 · FIC & Follow", "Pattern interrupt, physical lead, mirror pacing, breath lead", "Rapid pacing shift + sudden intimate 'just between us' drop", "Slow down unilaterally; take factual notes; break posture lock"],
          ["Steps 3–4 · Mask Drop & Overload", "Stacked complexity, Emotive Fractionation, Confusion, Regression", "Mental fog, feeling rushed to agree just to end the fog", "Force Serialization: 'Pause—one item at a time. Let's list all 3.'"],
          ["Steps 5–6 · Scarcity & Deprogram", "Deficit Awareness, false binary, dismissing outside policies/advisors", "'If you want to stand out, normal rules don't apply here'", "Run Constraint Verification + consult external peer / written baseline"],
          ["Steps 7–8 · Close & Install", "Double-bind CTA, standing/spatial lean, time cutoff", "Urgency spike + pressure to decide while seated/fatigued", "90-Minute Firewall + Clean Walk-Away: 'We'll review tomorrow at 10 AM.'"],
        ],
      },
      operationalRule:
        "Never make a binding commitment inside cognitive overload, marathon fatigue, emotional whiplash, or artificial time compression—always pull decisions outside the engineered room.",
      officeTransfer:
        "If an all-day vendor workshop suddenly introduces 'final discount pricing expiring at 6 PM' after 6 hours of complex demos, invoke a clean structural boundary: 'We never sign multi-year commitments same-day; send the redlines for morning review.'",
      personalTransfer:
        "Spot when family or social conflict cycles into late-night fatigue or emotional fractionation—call a clean pause until rested.",
      commonTrap:
        "Assuming intelligence makes you immune ('Bias Blind Spot')—tired, overloaded experts concede to simple exits just as fast as anyone else.",
      epistemicNote: {
        title: "Epistemic Check · Inoculation Theory, Cognitive Depletion & Bias Blind Spot (T1/T2)",
        verdict: "T1",
        body: "McGuire & van der Linden's Inoculation Theory confirms naming manipulation sequences beforehand builds real resistance (T1). Working-memory overload measurably degrades scrutiny (T1). See the Black Belt 'Epistemic Audits' tab for full auditing of EM's extreme dissociation/MKUltra/amnesia claims.",
      },
    },
  ],

  Bk6: [
    {
      id: "P4",
      tabLabel: "Part 4 · Evergreen Rules & Handler's Code",
      dayLabel: "Part 4 · Chase Hughes (EM Evergreen Rules & Handler's Code)",
      title: "Operational Longevity: The Evergreen Safeguard, Operator Drift & Stewardship",
      source: "The Ellipsis Manual (Ellipsis Evergreen Rules, Quick Rules & Handler's Code of Conduct)",
      sourceModuleIds: ["M12"],
      assemblySummary:
        "Part 4 (EM): Evergreen Safeguard, Handler's Code stewardship, Paternalistic Override & Trust-Decay Lag",
      lead: "Across 24 weeks you have assembled sharp sensors, linguistic fluency, and systemic guardrails. At Black Belt's culmination, Hughes closes The Ellipsis Manual with the Evergreen Rules and Handler's Code—which we audit and anchor into long-term ethical stewardship so cleverness never cannibalizes trust.",
      principles: [
        {
          heading: "The Handler's Code Translated to Real Stewardship",
          body: "Strip away EM's covert-tradecraft vocabulary ('handlers/assets') and examine the ethical core: 'Never betray the trust of the subject. Place the safety of the subject above the safety of others. Know every weakness, flaw, and insecurity in your counterpart and care for them despite it.'",
        },
        {
          heading: "The Evergreen Safeguard (4 Hard Boundaries)",
          body: "(1) Zero predatory exploitation of acute fear or fatigue; (2) Real exit ramps (never weaponize forced binaries or guilt); (3) Truthful factual anchoring; (4) Post-interaction clarity—the other person should feel clear and respected tomorrow morning, not tricked.",
        },
        {
          heading: "Catching Paternalistic Override & Operator Drift",
          body: "Skilled practitioners rarely wake up choosing fraud; Operator Drift begins as Paternalistic Override ('I know this outcome is good for them, so nudging past their hesitation is helpful'). Overriding informed consent still violates autonomy and breeds blowback.",
        },
        {
          heading: "Reputational & Trust-Decay Lag",
          body: "Smart counterparts rarely confront covert pressure in the room—they smile, finish the meeting, and quietly withhold referrals, candor, and access over the next six months. Long-horizon trust compounds silently; shortcuts rot silently.",
        },
      ],
      operationalRule:
        "If an agreement wouldn't survive your counterpart reading a plain transcript of your tactics tomorrow morning with full rest, don't use it today.",
      officeTransfer:
        "When an exhausted stakeholder is ready to sign a messy 3-year deal at 6 PM just to clear their plate, hold the Evergreen Safeguard: 'Let's sleep on the SLA terms and finalize clean at 9 AM.'",
      personalTransfer:
        "Keep the Sanctuary firewall solid—leave tactical profiling and framing outside your front door so close relationships stay grounded in I–Thou presence.",
      commonTrap:
        "Mistaking short-term agreement in the room for long-term relational trust—blindness to Trust-Decay Lag ruins reputations slowly and irreversibly.",
      epistemicNote: {
        title: "Epistemic Check · Iterated Game Theory, ABI Trust & Moral Licensing (T1)",
        verdict: "T1",
        body: "Axelrod's iterated game theory and Mayer/Davis/Schoorman's Ability-Benevolence-Integrity (ABI) trust model confirm perceived manipulation destroys long-term cooperation even when short-term gains occur; bounded ethicality research warns skill breeds moral overconfidence.",
      },
    },
  ],
};

export const BLUE_BELT_INTEGRATION_PANEL = {
  title: "6MX Rapid Integration: The Quadrant, Behavior Compass & 4-Phase Training Plan",
  subtitle: "Six-Minute X-Ray (Ch. 15, 16 & 18) — Unifying B1–B5 Into a Live 6-Minute Loop",
  overview:
    "Once you know how to read B1–B5 cues individually, Hughes introduces two pocket instruments (The Quadrant and The Behavior Compass) plus a 4-phase training discipline to run everything seamlessly in under six minutes without freezing in your own head.",
  quadrant: {
    heading: "1 · The Quadrant (6MX Ch. 15 — Pocket Post-It Training Grid)",
    desc: "Draw a simple '+' on a sticky note or notepad and track at most four indicators until automatic, then swap them out:",
    cells: [
      {
        code: "Df",
        label: "Digital Flexion / Extension",
        detail: "Write 'F' (flexion/pulling inward = discomfort/withdrawal) or 'E' (extension/opening = confidence/comfort).",
      },
      {
        code: "Nds",
        label: "Primary Social Needs",
        detail: "Abbreviate the active currency you spot (SI, AP, AC, IN, PI, ST) and note its inverse fear.",
      },
      {
        code: "Dec",
        label: "Decision Map Style",
        detail: "Track which of the 6 Decision Map pillars drives their choices (DE, NO, SO, CO, IN, NE).",
      },
      {
        code: "Lp",
        label: "Lip Movement",
        detail: "Track Lip Compression (withheld objection/frustration) vs. Lip Retraction vs. relaxed natural neutral.",
      },
    ],
  },
  compass: {
    heading: "2 · The Behavior Compass (6MX Ch. 16 — Full 6-Minute Profile Circle)",
    items: [
      { code: "DEC", desc: "Decision Map (DE · NO · SO · CO · IN · NE)" },
      { code: "HND", desc: "Handedness (R / L — watch dominant shoulder retreating backward under disagreement)" },
      { code: "SNS", desc: "Sensory Preference (VIS · AUD · KIN + EM Audio-Digital)" },
      { code: "PRN", desc: "Pronoun Preference (SE Self · TE Team · OT Others)" },
      { code: "LOC", desc: "Locus of Control (I Internal · E External)" },
      { code: "NDS", desc: "Social Needs Stack (SI · AP · AC · IN · PI · ST + linked hidden fear)" },
    ],
  },
  phases: {
    heading: "3 · The 4-Phase 6MX Training Plan & Live Safeguards (Ch. 18)",
    steps: [
      {
        phase: "Phase 1 · Visual (Min 0–2)",
        detail:
          "Run silent intake first. Filter out Role-Script Artifacts (job-dictated suits, rushed ER tone, boardroom head seats) and sketch a provisional 2-candidate bracket—never a locked verdict.",
      },
      {
        phase: "Phase 2 · Audio (Min 2–4)",
        detail:
          "Listen for Sensory predicates, Self/Team/Others pronouns, positive/negative Adjectives, and any of the 15 verbal stress spikes tied to concrete topics.",
      },
      {
        phase: "Phase 3 · Response (Min 4–6)",
        detail:
          "Drop one reality-anchored Impact Validation or Decision-Map reframe, then hold quiet Landing-Window Attention. Space pings 45–60s apart to avoid Ping-Stacking Contamination.",
      },
      {
        phase: "Phase 4 · Mental & Indeterminate Hold",
        detail:
          "Expire every visual guess at Minute 3 unless confirmed by two independent verbal echoes. If polished echoes stay flat, enter an Indeterminate Hold rather than forcing Confirmation Lock.",
      },
    ],
  },
};

export const DOJO_WEEK_LAB_ENHANCEMENTS = {
  W1: {
    simulatorIds: [],
    calibrationLabSources: ["M01"],
    trainingPlannerDrills: [
      {
        id: "TP1-W01",
        title: "TP1 Week 1 · Developing Baseline Awareness Journal",
        source: "Training Planner 1 (Week 1)",
        task: "Dedicate a running section of your field notebook to physical and social awareness. Before entering three real meetings this week, run a 10-second self-audit (jaw, breath speed, shoulders) and log how your own baseline shifted the opening tone.",
      },
    ],
  },
  W3: {
    simulatorIds: [],
    calibrationLabSources: [],
    trainingPlannerDrills: [
      {
        id: "TP1-W21-22",
        title: "TP1 Weeks 21–22 · Mapping Your Own Needs & Inverse Fears",
        source: "Training Planner 1 (Weeks 21–22)",
        task: "List your top 2 needs from the 6MX/17-Need map side-by-side with their inverse fears. Notice the last 3 compliments you gave others (Projection Shortcut) and verify whether they match your own primary hook.",
      },
    ],
  },
  W4: {
    simulatorIds: ["M01"],
    calibrationLabSources: ["M01"],
    trainingPlannerDrills: [
      {
        id: "TP1-W20",
        title: "TP1 Week 20 · Seeing Suffering & Shifting to Lens 3/4",
        source: "Training Planner 1 (Week 20)",
        task: "Across 15 routine interactions or observed conversations this week, identify one subtle insecurity or stressor behind stiff behavior without moralizing (Lens 1 → Lens 3 camera facts → 2+ Lens 4 reasons) before triaging Style/Blind Spot/Tactic.",
      },
    ],
  },
  W5: {
    simulatorIds: ["M02"],
    calibrationLabSources: ["M02"],
    trainingPlannerDrills: [
      {
        id: "TP1-W27",
        title: "TP1 Week 27 · Authority Presence & The 20-Stranger Drill",
        source: "Training Planner 1 (Week 27)",
        task: "Have brief friendly conversations with 10–20 strangers or unfamiliar colleagues while practicing Hughes's 5 Pillars: unhurried movement ('underwater'), downward vocal inflection, genuine interest, and relaxed Enjoyment—logging any Status-Tension Leaks (uptalk, rapid nodding).",
      },
    ],
  },
  W6: {
    simulatorIds: [],
    calibrationLabSources: ["M02"],
    trainingPlannerDrills: [
      {
        id: "TP1-W26",
        title: "TP1 Week 26 · Calm Authority Under Status Pushback",
        source: "Training Planner 1 (Week 26)",
        task: "Watch 3 clips of high-poise interviewers (e.g., Columbo-style calm curiosity or skilled mediators). Practice holding a 2-second silence vacuum after an objection or second push without stacking an extra defensive justification.",
      },
    ],
  },
  B1: {
    simulatorIds: ["M03", "M04"],
    calibrationLabSources: ["M03", "M04"],
    trainingPlannerDrills: [
      {
        id: "TP1-W04",
        title: "TP1 Weeks 3–4 · Muted Video Facial & Eye Calibration",
        source: "Training Planner 1 (Weeks 3–4)",
        task: "Watch 20 short interview clips with the sound muted first: estimate baseline blink rate (15s × 4), spot Artificial Smiles vs. Duchenne smiles, and log Expression Stop vs. Fade before re-watching with sound to connect each spike to its verbal stimulus.",
      },
      {
        id: "TP1-W05-12",
        title: "TP1 Weeks 5–12 · Spine Slash Notation & Lower-Body Scan",
        source: "Training Planner 1 (Weeks 5, 9 & 12)",
        task: "Use quick slash shorthand in your notes ('/' leaning in, '|' upright, '\\' leaning away) during 3 meetings, and track lower-body cues (exit feet, ankle lock) paired with 3+ independent cues in a 3–5s window.",
      },
    ],
  },
  B2: {
    simulatorIds: ["M06"],
    calibrationLabSources: ["M06"],
    trainingPlannerDrills: [
      {
        id: "TP1-W23",
        title: "TP1 Week 23 · Social Stability Scale, Decision Map & Sensory Audit",
        source: "Training Planner 1 (Week 23)",
        task: "Sketch the EM Social Stability Scale (Locus, Following, Esteem 1–3). Watch 5 interviews and record a provisional profile code—e.g. 'IN/NE · Internal · 2, 3, 2 · Visual'—then test one frame check-back in a live chat.",
      },
    ],
  },
  B3: {
    simulatorIds: ["M05"],
    calibrationLabSources: ["M05"],
    trainingPlannerDrills: [
      {
        id: "TP1-W25",
        title: "TP1 Week 25 · Conversational Gravity & Impact Validation",
        source: "Training Planner 1 (Week 25)",
        task: "In 5 work or peer conversations, hold 2 minutes of open air to hear where Conversational Gravity pulls (which Need + whether Heat-to-Stakes is disproportionate). Deliver one concrete, status-safe Impact Validation statement and log the response.",
      },
    ],
  },
  B4: {
    simulatorIds: [],
    calibrationLabSources: [],
    trainingPlannerDrills: [
      {
        id: "TP1-W14-29",
        title: "TP1 Weeks 14 & 29 · Pronoun Tally, Verbal Tells & Adjective Harvesting",
        source: "Training Planner 1 (Weeks 14 & 29)",
        task: "On a single sheet, log a speaker's dominant pronoun family (Self / Team / Others), capture 3 Positive + 3 Negative Adjectives verbatim, and mark any of the 15 Verbal Stress Indicators alongside the exact topic being discussed.",
      },
    ],
  },
  B5: {
    simulatorIds: [],
    calibrationLabSources: [],
    trainingPlannerDrills: [
      {
        id: "TP1-W28-31",
        title: "TP1 Weeks 28, 30–31 · Subtle Pacing, Mirroring & Priming Calibration",
        source: "Training Planner 1 (Weeks 28, 30–31)",
        task: "Practice matching a counterpart's vocal cadence and posture subtly with a 3-second lag (Pacing) for 2 minutes, then soften your exhale and shoulders to verify whether they settle with you (Leading)—without crossing Singer's emotional boundary.",
      },
    ],
  },
  Br2: {
    simulatorIds: ["M09"],
    calibrationLabSources: ["M09"],
    trainingPlannerDrills: [
      {
        id: "TP1-W24-33",
        title: "TP1 Weeks 24 & 33 · Gestural Markers & Covert Presupposition Audit",
        source: "Training Planner 1 (Weeks 24 & 33)",
        task: "Spot 5 spatial Gestural Markers (OP, SP, EP, IP) in recorded presentations or calls, and rewrite 5 covert presupposition questions ('When do we sign?') into transparent Brown Belt 'Steer Out Loud' alternatives.",
      },
    ],
  },
  Br4: {
    simulatorIds: ["M08"],
    calibrationLabSources: ["M08"],
    trainingPlannerDrills: [
      {
        id: "TP1-W37-40",
        title: "TP1 Weeks 37 & 40 · Elicitation Defense & Operator-First Formality Drop",
        source: "Training Planner 1 (Weeks 37 & 40)",
        task: "Run 3 high-craft Hourglass conversations using clean Informational Altruism (sharing a real constraint first to avoid the Asymmetric Disclosure Trap), AND practice catching & deflecting one Correction Trigger or Bracketing probe without leaking data.",
      },
    ],
  },
  Br5: {
    simulatorIds: ["M10"],
    calibrationLabSources: ["M10"],
    trainingPlannerDrills: [
      {
        id: "TP1-W34-45",
        title: "TP1 Weeks 34, 39 & 42 · Double-Bind Parity & BYAF Recovery Drill",
        source: "Training Planner 1 (Weeks 34, 39, 41–42 & 45)",
        task: "Draft 5 fair Option-Set Parity choices for active projects and pair each with an explicit 'But You Are Free' exit ramp. Notice and disengage from any rapid 'Yes-Set' entrainment or Deficit-Awareness pressure aimed at you.",
      },
    ],
  },
  Bk5: {
    simulatorIds: [],
    calibrationLabSources: ["M11"],
    trainingPlannerDrills: [
      {
        id: "TP1-W35-48",
        title: "TP1 Weeks 35–38 & 48 · Early Chain-Break & 90-Minute Firewall Drill",
        source: "Training Planner 1 (Weeks 35–38, 44 & 48 Counter-Play)",
        task: "Audit one high-pressure meeting or pitch deck against the 8-Step Ellipsis Progression: circle where Steps 2–4 (pacing/overload/confusion) or Steps 5–6 (scarcity/deprogramming) appeared, and rehearse a 1-sentence Constraint Verification + clean delay.",
      },
    ],
  },
  Bk6: {
    simulatorIds: ["M12"],
    calibrationLabSources: ["M12"],
    trainingPlannerDrills: [
      {
        id: "TP1-W50-52",
        title: "TP1 Weeks 50–52 · 'The Iron Chef' Multi-Skill Capstone Scenario",
        source: "Training Planner 1 (Weeks 50–52 Graduation)",
        task: "Draw 3 weakest Dojo/Hughes skills and 3 strongest skills at random (Hughes's 'Iron Chef' drill), apply them to a real high-stakes negotiation or complex boundary scenario, and run a 24-hour Evergreen Safeguard audit afterward.",
      },
    ],
  },
};

export const BLACK_BELT_EXTREME_EPISTEMIC_REFERENCE = {
  title: "Black Belt Epistemic Reference · Auditing The Ellipsis Manual's Extreme & Intelligence-Lore Claims",
  subtitle:
    "Separating empirically real attentional & fatigue mechanics from unverified hypnosis, amnesia, and Cold-War intelligence lore (EM Section IV–V).",
  intro:
    "The back third of The Ellipsis Manual includes chapters on CIA/MKUltra history, MONARCH/DELTA programming, conversational hypnosis inductions, dissociation ('Creating Parts'), and covert conversational amnesia. To master Black Belt without either gullibility or blind dismissal, we quarantine these claims here with transparent T1/T2/T3 epistemic audits.",
  sections: [
    {
      id: "mkultra-monarch",
      heading: "1 · CIA / MKUltra, MONARCH & DELTA Programming Claims",
      verdict: "T3",
      verdictLabel: "T3 · Historical Lore / Speculative Mind-Control Myth",
      bookClaims:
        "EM cites Project MKUltra, 'MONARCH / BETA / DELTA programming,' and trauma-based split-personality conditioning used to create controlled field operatives or 'Manchurian' actors.",
      scientificAudit:
        "Declassified US Senate Church Committee and FOIA MKUltra records document unethical, failed human experiments (LSD, sensory deprivation, electroshock) in the 1950s–60s—explicitly concluding the CIA abandoned them because reliable 'Manchurian Candidate' behavioral programming did NOT work. 'Project MONARCH' lacks verified documentary evidence in declassified archives and draws on 1990s Satanic-Panic conspiracy lore.",
      whatSurvives:
        "Extreme coercion and sleep deprivation cause trauma and compliance breakdown—not programmable split-personality robots. Guarding against manipulative rooms does not require defending against sci-fi mind control.",
    },
    {
      id: "hypnosis-fractionation",
      heading: "2 · Conversational Hypnosis, Confusion Induction, Fractionation & Wakeproofing",
      verdict: "T2",
      verdictLabel: "T2/T3 · Sociocognitive Absorption vs. Involuntary Trance Myth",
      bookClaims:
        "EM describes 'speaking only to the unconscious,' Confusion Inductions, Emotive Fractionation (rapidly cycling calm and intensity), Time Distortion, and 'Wakeproofing' to install involuntary covert trance.",
      scientificAudit:
        "Modern hypnosis science (Spanos, Lynn, Kirsch sociocognitive theory; Dienes Cold Control theory) shows hypnosis is not an unconscious mind-hijack or autonomous brainwave state. It depends on Trait Suggestibility (roughly 10–15% high responders), voluntary cooperation, expectancy, and selective Attentional Narrowing. Nobody can be tricked into an involuntary trance violating core self-preservation.",
      whatSurvives:
        "Rapid emotional cycling (fractionation) and abrupt stacked confusion genuinely disrupt System 2 working memory, producing temporary Cognitive Overload Freeze where fatigued people nod simply to relieve strain—which snaps back via Rebound Scrutiny once real obligations hit.",
    },
    {
      id: "dissociation-parts",
      heading: "3 · Conversational Dissociation, The Mental Hallway & Creating Parts",
      verdict: "T3",
      verdictLabel: "T3 · Overclaimed Metaphor vs. Clinical Reality",
      bookClaims:
        "EM includes identity-splitting metaphors ('The Three Selves,' 'The Organ Transplant,' 'The Mental Hallway,' 'Creating Parts') to temporarily compartmentalize critical scrutiny.",
      scientificAudit:
        "True clinical dissociation (DID / structural dissociation) arises from severe chronic developmental trauma—not a 10-minute conversation. In ordinary dialogue, inviting someone to imagine 'the part of you that wants certainty vs. the part ready for change' is simply a standard Ericksonian / IFS cognitive perspective-shift metaphor, not creating autonomous ego states.",
      whatSurvives:
        "Notice when high-pressure framing nudges you to silence your cautious, analytical judgment ('leave your inner critic outside'). Keep all facets of your judgment integrated at the table.",
    },
    {
      id: "covert-amnesia",
      heading: "4 · Covert Conversational Amnesia (Cumulative & Spontaneous Methods)",
      verdict: "T3",
      verdictLabel: "T3 · Unverified Speculation (Real Mechanism = Cognitive Interference)",
      bookClaims:
        "EM outlines using strong eye contact (cortisol), slight personal-space intrusions, rapid topic shifts, and future rehearsal to induce hazy memory or 'covert amnesia' about parts of a conversation.",
      scientificAudit:
        "Brief eye contact or awkward footing does not reliably switch off hippocampal memory encoding via cortisol spikes. What actually degrades recall in intense meetings is ordinary retroactive interference, distraction, and Primacy/Recency edges (6MX's Hourglass effect)—plus simple omission of written notes.",
      whatSurvives:
        "Take crisp contemporaneous notes during complex negotiations and summarize commitments in writing afterward—eliminating every chance of 'hazy memory' or post-meeting gaslighting.",
    },
  ],
};

// Deduplicated 9 entries added from Pit Codex (pitAddendum.js) to Black Belt's 20-entry Codex -> 29 Total
export const UNIFIED_CODEX_ADDITIONS = [
  {
    id: 21,
    tradition: "Hughes",
    beltStage: "White",
    name: "Authority Killers & Status Leakage",
    context: "Opening 60 seconds of interviews, fee pushes, or bureaucratic reviews.",
    range: "Mild to Moderate — Rapid nodding, vocal uptalk, fidgeting, and rushing to fill silence.",
    harm: "Cracks personal demeanor, signals subordinate approval-seeking, and invites harder anchoring from counterparts.",
    remedy: "Engage Hughes's Control & Enjoyment pillars: hold settled posture, lower terminal vocal pitch, and absorb 2–3 seconds of silence.",
    ethical: "Unhurried calm mass paired with warm directional clarity.",
    temptation: "Over-correcting into brittle, cold statuary (Dominance Overplay) when anxious.",
  },
  {
    id: 22,
    tradition: "Hughes",
    beltStage: "Blue",
    name: "123-Cell BToE Stress Cluster Spike (11+ Group)",
    context: "High-stakes questioning, redline reviews, or accountability conversations.",
    range: "Moderate — 3+ kinematically independent cues across 2+ zones inside 3–5s (6.0+ spike) or cumulative 11.0+ group.",
    harm: "Without baseline discipline, operators fall for the Single-Cue Attribution Error or mistake Cognitive Baseline load for lying.",
    remedy: "Treat every confirmed cluster strictly as a stress-friction pin, never a lie verdict; drop one neutral constraint question.",
    ethical: "Surfacing unspoken operational risk safely instead of playing courtroom detective.",
    temptation: "Ego-driven diagnostic tunnel vision ('I caught them') that closes ears to disconfirming facts.",
  },
  {
    id: 23,
    tradition: "Hughes / Ekman",
    beltStage: "Blue",
    name: "Micro-Contempt & Motor Lip Inhibition",
    context: "Executive reviews, compensation talks, or surface 'that's fine' agreement.",
    range: "Sharp — Split-second unilateral lip raise (+3.0) or inward lip compression (+2.0) during Landing-Window silence.",
    harm: "Ignoring lip compression guarantees silent post-meeting sabotage; reacting heatedly to micro-contempt triggers status wars.",
    remedy: "Surface withheld friction neutrally ('You said that works, though it feels like there's a catch on your side—better we put it on the table now').",
    ethical: "Inviting hidden objections openly rather than forcing brittle agreement.",
    temptation: "Auditioning harder with stacked credentials when hit by contempt.",
  },
  {
    id: 24,
    tradition: "Hughes",
    beltStage: "Blue",
    name: "Decision Map, Locus & Stability Mismatch",
    context: "Presenting proposals across Deviance/Novelty/Conformity/Investment/Necessity or Internal/External Locus frames.",
    range: "Subtle to High — Logical pitches failing inside FATE switches before spreadsheets are weighed.",
    harm: "Treating the room like a late-verdict courtroom (Wait-Till-the-End Fallacy) wedges the Micro-Decision Ratchet into Avoid.",
    remedy: "Diagnose Decision Map pillar, Locus of Control, and Sensory predicate early—or pull a Reset Valve ('Let's pause, what's the real constraint?').",
    ethical: "Adapting translation cleanly to how the listener evaluates genuine risk and value.",
    temptation: "Counterfeit Tribalism or hiding weak substance behind surface channel mirroring.",
  },
  {
    id: 25,
    tradition: "Hughes / HUMINT",
    beltStage: "Brown",
    name: "The Correction Trigger & Counter-Elicitation",
    context: "Informal hallway chats, vendor discovery, or friendly debriefs (6MX Ch. 8).",
    range: "Subtle — Deliberate 15%-off misstatement, Bracketing ranges, or Flattery aimed at Diffidence.",
    harm: "Polite competence reflexes rush to 'correct the record,' leaking proprietary baselines, margins, or team vulnerabilities without a question asked.",
    remedy: "Separate friendliness from disclosure: say 'Thank you' cleanly without elaborating, or ask 'Where did that number come from?'",
    ethical: "Gathering operational truth via reciprocal Informational Altruism (operator-first) rather than deceptive baiting.",
    temptation: "Using manipulative misstatements below your Credibility Floor or baiting lower-power peers into Asymmetric Disclosure Traps.",
  },
  {
    id: 26,
    tradition: "Hughes",
    beltStage: "Brown",
    name: "Embedded Commands & Analog Marking",
    context: "Pitches, coaching frames, and persuasive monologues.",
    range: "Covert Linguistic — Tonal drops/pauses on action verbs + spatial Gestural Markers (OP/SP/EP/IP).",
    harm: "Smuggles urgency into low-attention processing; overplayed in pre-primed rooms it fires a Persuasion-Radar Trip and permanently wrecks trust.",
    remedy: "Separate tonal drama from literal proposal terms on paper; strip gimmicks and steer overtly.",
    ethical: "Using clear vocal emphasis and open body language purely to clarify shared commitments.",
    temptation: "Believing theatrical tonal 'marking' bypasses adult consent.",
  },
  {
    id: 27,
    tradition: "Hughes",
    beltStage: "Brown",
    name: "Presuppositions & Double-Bind Premise Traps",
    context: "Scheduling, vendor closes, and scope negotiations.",
    range: "Moderate to High — Shifting debate from 'whether' onto rigged 'when / which / before' logistics.",
    harm: "Answering inside rigged grammar silently ratifies an unagreed commitment, or triggers covert Silent Non-Compliance.",
    remedy: "Step outside the binary ('We haven't settled whether we're doing phase two yet—let's confirm scope first') and enforce Option-Set Parity + BYAF.",
    ethical: "Offering balanced, genuine operational choices with explicit freedom to say no.",
    temptation: "Sneaking unearned commitments inside 'When we launch Tuesday...' wording.",
  },
  {
    id: 28,
    tradition: "Hughes / HUMINT",
    beltStage: "Brown",
    name: "Suggestibility Micro-Tests & Bracketing Probes",
    context: "Early scoping calls testing whether you accept unexamined assumptions or mirror blindly.",
    range: "Mild to Moderate — Deliberate tiny favors, physical step-backs, or speculative numbers.",
    harm: "Unconscious compliance establishes early physical/mental entrainment before core stakes hit the table.",
    remedy: "Notice physical leading cues cleanly, maintain grounded posture, and refuse unverified brackets.",
    ethical: "Running clean, low-stakes calibration checks strictly to prevent miscommunication.",
    temptation: "Turning every minor social adjustment into a paranoid test.",
  },
  {
    id: 29,
    tradition: "Hughes",
    beltStage: "Black",
    name: "8-Step Ellipsis Chain, Spatial Tilt & Overload",
    context: "Marathon negotiations, high-pressure closings, and asymmetric power rooms.",
    range: "Severe — Chaining FIC, Regression, Overload/Confusion, Fractionation, Spatial Engineering & Scarcity CTA.",
    harm: "Fatigue and stacked confusion trigger Cognitive Overload Freeze—extracting rushed concessions followed by Rebound Scrutiny.",
    remedy: "Break the chain at Steps 2–4: enforce Serialization, verify constraints, change physical room geometry, and apply a 90-Minute Fatigue Firewall.",
    ethical: "Protecting counterpart clarity via the Evergreen Safeguard (no exhausted 6 PM sign-offs).",
    temptation: "Paternalistic Override—pushing a tired counterpart past hesitation 'for their own good.'",
  },
];

export const BELT_STAGE_FOR_BLACK_CODEX_ID = {
  1: "Blue",
  2: "White",
  3: "White",
  4: "White",
  5: "White",
  6: "White",
  7: "White",
  8: "White",
  9: "Brown",
  10: "Brown",
  11: "White",
  12: "Brown",
  13: "Black",
  14: "Brown",
  15: "Black",
  16: "Black",
  17: "Brown",
  18: "Brown",
  19: "Black",
  20: "Black",
};

export const NEW_GLOSSARY_TERMS = {
  "the-decision-map": {
    id: "the-decision-map",
    canonicalTerm: "The Decision Map©",
    entityType: "Internal State/Driver",
    introducedInModule: "B2",
    source: "Six-Minute X-Ray (Ch. 10)",
    epistemicTiers: ["T2"],
    definition:
      "Hughes's six-pillar framework identifying the unconscious filter driving how someone evaluates choices: Deviance, Novelty, Social, Conformity, Investment, and Necessity.",
    absorbedSynonyms: [],
    relatedTerms: ["fate-engine", "primary-social-need", "central-route-scrutiny"],
    dojoRoute: { href: "/dojo/blue?week=B4&day=P3", label: "Blue · Module 4, Part 3" },
  },
  "the-quadrant": {
    id: "the-quadrant",
    canonicalTerm: "The Quadrant (Df / Nds / Dec / Lp)",
    entityType: "Signal/Indicator",
    introducedInModule: "B6",
    source: "Six-Minute X-Ray (Ch. 15)",
    epistemicTiers: ["T2"],
    definition:
      "A four-box post-it training grid (Digital Flexion/Extension, Needs, Decision Map, Lip Movement) designed to track at most four live channels until observation becomes automatic.",
    absorbedSynonyms: [],
    relatedTerms: ["six-minute-loop", "the-behavior-compass", "btoe-stress-cluster"],
    dojoRoute: { href: "/dojo/blue?week=B6&day=P1", label: "Blue · Module 6, Part 1" },
  },
  "the-behavior-compass": {
    id: "the-behavior-compass",
    canonicalTerm: "The Behavior Compass",
    entityType: "Cognitive Mechanism",
    introducedInModule: "B6",
    source: "Six-Minute X-Ray (Ch. 16)",
    epistemicTiers: ["T2"],
    definition:
      "A circular field profile sheet integrating Decision Map (DEC), Handedness (HND), Sensory Preference (SNS), Pronouns (PRN), Locus of Control (LOC), and Social Needs (NDS).",
    absorbedSynonyms: [],
    relatedTerms: ["the-quadrant", "six-minute-loop", "the-decision-map"],
    dojoRoute: { href: "/dojo/blue?week=B6&day=P1", label: "Blue · Module 6, Part 1" },
  },
  "social-stability-scale": {
    id: "social-stability-scale",
    canonicalTerm: "Social Stability Scale",
    entityType: "Internal State/Driver",
    introducedInModule: "B2",
    source: "The Ellipsis Manual",
    epistemicTiers: ["T2"],
    definition:
      "EM's 3-column rapid rating (1–3 scale) scoring Locus of Control, Following Behavior, and Esteem alongside a subject's top social needs.",
    absorbedSynonyms: [],
    relatedTerms: ["primary-social-need", "autonomy-margin"],
    dojoRoute: { href: "/dojo/blue?week=B4&day=P4", label: "Blue · Module 4, Part 4" },
  },
  "verbal-stress-indicators-15": {
    id: "verbal-stress-indicators-15",
    canonicalTerm: "15 Verbal Stress Indicators",
    entityType: "Signal/Indicator",
    introducedInModule: "B4",
    source: "Six-Minute X-Ray (Ch. 7) & EM (#108–122)",
    epistemicTiers: ["T2"],
    definition:
      "BToE verbal cells #108–122 tracking linguistic editing and friction (Hesitancy, Psychological Distancing, Non-Contractions, Résumé Statements, Question Reversal, Exclusions, etc.).",
    absorbedSynonyms: [],
    relatedTerms: ["btoe-stress-cluster", "fabrication-marker", "compliance-register-shift"],
    dojoRoute: { href: "/dojo/blue?week=B3&day=P2", label: "Blue · Module 3, Part 2" },
  },
  "the-hourglass-method": {
    id: "the-hourglass-method",
    canonicalTerm: "The Hourglass Method",
    entityType: "Tactical Lever",
    introducedInModule: "Br4",
    source: "Six-Minute X-Ray (Ch. 8)",
    epistemicTiers: ["T1"],
    definition:
      "Structuring elicitation using Primacy and Recency memory biases: opening broad, narrowing to sensitive topics in the middle, and widening back out to neutral topics at the close.",
    absorbedSynonyms: [],
    relatedTerms: ["elicitation-probe", "controlled-regression"],
    dojoRoute: { href: "/dojo/brown?week=Br4&day=P3", label: "Brown · Module 4, Part 3" },
  },
  "gestural-markers-7": {
    id: "gestural-markers-7",
    canonicalTerm: "7 Gestural Markers (OP / SP / EP / IP)",
    entityType: "Tactical Lever",
    introducedInModule: "Br2",
    source: "The Ellipsis Manual",
    epistemicTiers: ["T2"],
    definition:
      "Subtle directional hand gestures (OP, OMP, SP, SFP, EP, IP, GP) linking emotional adjectives spatially to the operator, subject, external space, or physical documents.",
    absorbedSynonyms: [],
    relatedTerms: ["linguistic-priming-and-presupposition", "persuasion-radar-trip"],
    dojoRoute: { href: "/dojo/brown?week=Br2&day=P4", label: "Brown · Module 2, Part 4" },
  },
  "fic-sequence": {
    id: "fic-sequence",
    canonicalTerm: "FIC (Focus, Interest, Curiosity)",
    entityType: "Tactical Lever",
    introducedInModule: "Br2",
    source: "The Ellipsis Manual",
    epistemicTiers: ["T2"],
    definition:
      "Initial attention-capture progression: narrowing floodlight attention into Focus, attaching personal Interest, and opening a Curiosity loop before presenting substance.",
    absorbedSynonyms: [],
    relatedTerms: ["attentional-gate-ras-framing", "pattern-interrupt", "relevance-bridge"],
    dojoRoute: { href: "/dojo/brown?week=Br2&day=P4", label: "Brown · Module 2, Part 4" },
  },
  "deficit-awareness": {
    id: "deficit-awareness",
    canonicalTerm: "Deficit Awareness",
    entityType: "Tactical Lever",
    introducedInModule: "Br5",
    source: "The Ellipsis Manual",
    epistemicTiers: ["T2"],
    definition:
      "Questions engineered to surface acute discontent or regret right before offering an activation path—effective in sales/influence yet prone to Psychological Reactance if coercive.",
    absorbedSynonyms: [],
    relatedTerms: ["behavioral-double-bind", "psychological-reactance", "evergreen-safeguard"],
    dojoRoute: { href: "/dojo/brown?week=Br6&day=P1", label: "Brown · Module 6, Part 1" },
  },
  "behavioral-entrainment": {
    id: "behavioral-entrainment",
    canonicalTerm: "Behavioral Entrainment",
    entityType: "Tactical Lever",
    introducedInModule: "Br5",
    source: "The Ellipsis Manual & 6MX Ch. 14",
    epistemicTiers: ["T2"],
    definition:
      "Gradually escalating small physical or verbal agreements (such as 'Yes-Sets' or small directional shifts) so following becomes the low-resistance default.",
    absorbedSynonyms: [],
    relatedTerms: ["compliance-ladder", "activation-threshold", "silent-non-compliance"],
    dojoRoute: { href: "/dojo/brown?week=Br6&day=P2", label: "Brown · Module 6, Part 2" },
  },
  "emotive-fractionation": {
    id: "emotive-fractionation",
    canonicalTerm: "Emotive Fractionation",
    entityType: "Failure Mode",
    introducedInModule: "Bk5",
    source: "The Ellipsis Manual",
    epistemicTiers: ["T2"],
    definition:
      "Rapidly oscillating between high emotional tension and calm relief to fatigue executive scrutiny; requires early chain-breaking and pausing decisions out of the room.",
    absorbedSynonyms: [],
    relatedTerms: ["cognitive-overload-freeze", "rebound-scrutiny", "counter-manipulation-inoculation"],
    dojoRoute: { href: "/dojo/black?week=Bk4&day=P4", label: "Black · Module 4, Part 4" },
  },
  "the-ellipsis-progression": {
    id: "the-ellipsis-progression",
    canonicalTerm: "The Ellipsis Progression (8-Step Chain)",
    entityType: "Failure Mode",
    introducedInModule: "Bk5",
    source: "The Ellipsis Manual",
    epistemicTiers: ["T2"],
    definition:
      "EM's end-to-end compliance pipeline (FIC & Follow → Surrender → Dissociation → Delivery → Scarcity → Deprogram → Call to Action → Install Compliance); countered earliest at Steps 2–4.",
    absorbedSynonyms: [],
    relatedTerms: ["counter-manipulation-inoculation", "constraint-verification", "evergreen-safeguard"],
    dojoRoute: { href: "/dojo/black?week=Bk4&day=P4", label: "Black · Module 4, Part 4" },
  },
};

export const LEGACY_MODULE_TO_DOJO_ROUTE = {
  M01: { href: "/dojo/white?week=W4&day=P4", label: "White · W4 (Part 4)" },
  M02: { href: "/dojo/white?week=W5&day=P4", label: "White · W5 (Part 4)" },
  M03: { href: "/dojo/blue?week=B1&day=P4", label: "Blue · Module 1, Part 4" },
  M04: { href: "/dojo/blue?week=B2&day=P2", label: "Blue · Module 2, Part 2" },
  M05: { href: "/dojo/blue?week=B4&day=P1", label: "Blue · Module 4, Part 1" },
  M06: { href: "/dojo/blue?week=B4&day=P3", label: "Blue · Module 4, Part 3" },
  M07: { href: "/dojo/blue?week=B6&day=P1", label: "Blue · Module 6, Part 1" },
  M08: { href: "/dojo/brown?week=Br4&day=P3", label: "Brown · Module 4, Part 3" },
  M09: { href: "/dojo/brown?week=Br2&day=P4", label: "Brown · Module 2, Part 4" },
  M10: { href: "/dojo/brown?week=Br6&day=P2", label: "Brown · Module 6, Part 2" },
  M11: { href: "/dojo/black?week=Bk4&day=P4", label: "Black · Module 4, Part 4" },
  M12: { href: "/dojo/black?week=Bk5&day=P4", label: "Black · Module 5, Part 4" },
};
