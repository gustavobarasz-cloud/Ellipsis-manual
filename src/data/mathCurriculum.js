// Standalone 9-module Mental Math Curriculum (MM00–MM08) + in-drill Method Cheat-Cards.
// Synthesized from Arthur Benjamin's Secrets of Mental Math & The Magic of Math,
// Bill Handley's Speed Mathematics, and Peter Hollins' Painless Mental Math,
// Build Rapid Expertise, The Science of Accelerated Learning, and Build a Better Brain.
//
// Invariant: Zero raw LaTeX tokens (use Unicode: ×, −, ÷, ², ³, √, ∛, →, ≈, ≤, ≥).
// Invariant: Zero legacy asset prefixes; all banners live under /assets/mentalism/math/.

export const MATH_PILLAR_STYLES = {
  Foundation: {
    badge: "border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",
    dot: "bg-slate-500",
  },
  Offensive: {
    badge: "border-violet-300 bg-violet-100 text-violet-800 dark:border-violet-700 dark:bg-violet-950/70 dark:text-violet-200",
    dot: "bg-violet-500",
  },
  Defensive: {
    badge: "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-200",
    dot: "bg-emerald-500",
  },
  Entertaining: {
    badge: "border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-700 dark:bg-amber-950/70 dark:text-amber-200",
    dot: "bg-amber-500",
  },
  Mastery: {
    badge: "border-indigo-300 bg-indigo-100 text-indigo-800 dark:border-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-200",
    dot: "bg-indigo-500",
  },
};

export const VISUAL_MODEL_IDS = [
  "rule-of-thumb-hand",
  "give-take-visual",
  "flash-anzan-soroban",
  "shortcuts-visual",
  "reference-circles-visual",
  "square-and-sevenths-visual",
  "defensive-gates-visual",
  "doomsday-wheel-visual",
  "mathemagic-visual",
  "pao-channel-visual",
];

export const MATH_CURRICULUM_MODULES = [
  {
    id: "MM00",
    order: 0,
    pillar: "Foundation",
    title: "Rewiring the Calculating Brain",
    subtitle: "Defuse math anxiety, reverse school-taught order, and install your 5 core primitives.",
    estimatedMinutes: 8,
    sources: [
      "Arthur Benjamin — Secrets of Mental Math (Intro & Ch. 4)",
      "Peter Hollins — Painless Mental Math (Ch. 1 & 3)",
      "Peter Hollins — Build Rapid Expertise & Build a Better Brain",
    ],
    bannerPath: "/assets/mentalism/math/mm00-banner.jpg",
    bannerMotif: "compass-primitives",
    mveRule: "Don't memorize 40 disconnected tricks. Master 5 primitives — Left-to-Right, Decomposition/Rounding, Reference-Base & Difference-of-Squares, Defensive Mod-Checks, and Spatial Offloading — and 80% of rapid calculation collapses into reflex.",
    mentalModel: [
      "Most adults believe they are 'bad at mental math' because school trained an algorithm optimized for pencil and paper: right-to-left arithmetic. On paper, starting with the ones digit is safe because the page remembers the carries for you. Inside your skull, right-to-left forces you to hold unfinished fragments in reverse order, wait until the very last beat to learn the magnitude of the answer, and fight the direction your eyes read and your mouth speaks.",
      "Under timed pressure, that friction combines with a real physiological snag: math anxiety activates the amygdala while dampening prefrontal working-memory bandwidth. The cure is never willpower — it is removing the working-memory tax. Learn every technique untimed first (conceptual 'why' → worked Mental Screen example → Guided Steps), then layer short, spaced sprints that build myelin without triggering panic.",
      "Peter Hollins frames mental math across three distinct missions: Offensive (computing exact answers rapidly), Defensive (spotting implausible answers and errors instantly), and Entertaining (performing calendar, root, and magic-square feats that convert dry arithmetic into wonder). Every module from MM01 to MM08 trains one of these three pillars.",
    ],
    sections: [
      {
        heading: "1. The 5 Core Primitives (80/20 Minimum Viable Expertise)",
        prose: "Memorizing dozens of brittle tricks collapses the instant a real-world number doesn't fit a template. Every calculation in this curriculum reduces to five reusable levers that work together like gears inside a watch.",
        paragraphs: [
          "Memorizing dozens of brittle tricks collapses the instant a real-world number doesn't fit a template. Every calculation in this curriculum reduces to five reusable levers that work together like gears inside a watch. Rather than asking 'Which secret trick fits 68 × 43?', your brain simply pulls the lowest-friction lever.",
          "Think of working memory like a small desk with only four slots. School-taught arithmetic burns three slots storing the original problem, the partial product, and the carry flag — leaving almost no room to actually compute. Each of the five primitives clears slots off that desk: Left-to-Right retires digits the instant you absorb them, Decomposition trades ugly digits for clean round neighbors, Reference-Base centers both numbers on a shared anchor, Mod-Checks verify your answer without redoing the math, and Spatial Offloading moves finished digits out of your inner voice onto your hands or a mental image.",
          "Once those five motions feel automatic, speed shows up as a side effect of lower friction. You stop trying to calculate faster and start removing the extra steps that made calculation slow in the first place.",
        ],
        visualizeCue: "Picture a small mahogany desk with four trays. Every time you finish using a digit, sweep it straight into the floor bin so the desk holds only ONE live glowing number.",
        workedExamples: [
          {
            problem: "How the 5 levers route any problem",
            steps: [
              "Left-to-Right: Compute the biggest place value first so magnitude locks in immediately (400 + 200 before 6 + 9).",
              "Decomposition / Rounding: Nudge ugly numbers to clean neighbors, then adjust (79 × 6 = 80 × 6 − 6).",
              "Reference-Base & Difference-of-Squares: Anchor around 10, 20, 50, or 100 using (a − d)(a + d) + d².",
              "Defensive Mod-Checks: Audit plausibility using Magnitude, Last Digit, and Casting Out Nines/Elevens.",
              "Spatial Offloading: Hold intermediate totals on your Mental Screen, fingers (Rule of Thumb), or PAO image.",
            ],
            mentalScreenNote: "Treat a blank slate slightly above eye level as your silent chalkboard. Write only the running total — never repeat the original digits verbally.",
          },
        ],
      },
      {
        heading: "2. Arthur Benjamin's Rule of Thumb (Finger-Holding 0–9)",
        prose: "When a multi-digit sum, product, or division produces digits you want to announce all at once for dramatic effect, use one hand as a silent 0–9 register modeled on sign language. Your thumb frees you from running out of fingers at five.",
        paragraphs: [
          "When a multi-digit sum, product, or division produces digits you want to announce all at once for dramatic effect, use one hand as a silent 0–9 register modeled on sign language. Your thumb frees you from running out of fingers at five. Without this, you end up muttering 'remember seven… remember seven…' inside your head — and that inner voice immediately collides with the next calculation.",
          "From 0 through 5, simply raise the matching number of fingers as usual (fist = 0, full open palm = 5). From 6 through 9, keep the hand relaxed palm-toward-you and walk your thumb tip inward from the outside edge of the hand: pinky = 6, ring = 7, middle = 8, index = 9. Notice why that order is so easy to learn without looking down — 6 is the smallest, outermost finger, and each higher digit walks one step closer to the thumb.",
          "Here is the live stage choreography that makes Arthur Benjamin look superhuman on 3-digit × 1-digit and 4-digit problems: park the hundreds digit on your LEFT hand, park the tens digit on your RIGHT hand, and let your mouth solve only the tiny ones digit plus any final carry. When you are ready to reveal a number like 764, your eyes aren't hunting through memory — you literally just read left hand, right hand, mouth.",
        ],
        visualId: "rule-of-thumb-hand",
        visualizeCue: "Hold both hands low in your lap where no one stares. Tap 6 (pinky), 7 (ring), 8 (middle), 9 (index) ten times with your eyes closed until your fingertips know each digit by touch alone.",
        workedExamples: [
          {
            problem: "Encoding 6, 7, 8, and 9 on one hand — plus a live 2-hand hold",
            steps: [
              "0–5: Hold up the matching count of fingers normally (closed fist = 0, open hand = 5).",
              "6: Touch thumb tip to pinky tip (other three fingers comfortably extended).",
              "7: Touch thumb tip to ring-finger tip.",
              "8: Touch thumb tip to middle-finger tip.",
              "9: Touch thumb tip to index-finger tip.",
              "Two-Hand Demo (76): Left hand holds 7 (thumb-to-ring = 70), Right hand holds 6 (thumb-to-pinky = 6). Say 'seventy-six' effortlessly while your brain moves on.",
            ],
            mentalScreenNote: "In stage performance, keep your hands relaxed near your belt or notebook. A quick physical posture takes zero phonological bandwidth — unlike silently repeating 'seven… six…'.",
          },
          {
            problem: "Live Division Choreography: 478 ÷ 6",
            steps: [
              "Leading chunk: 6 goes into 47 seven times (42). Park '7' on your LEFT hand (thumb-to-ring).",
              "Subtract 47 − 42 = 5, bring down 8 → remainder is 58.",
              "6 goes into 58 nine times (54). Park '9' on your RIGHT hand (thumb-to-index), remainder 4 (⅔ = .666…).",
              "Read hands + mouth smoothly in one breath: 'Seventy-nine… point six-six-six.'",
            ],
          },
        ],
        watchOut: "Don't confuse palm-facing with spectator-facing: keep your hand angled softly toward yourself so you feel the thumb pad firmly, and NEVER use finger-holding to count basic sums like 7 + 5 — reserve it purely for parking completed digits while you compute the next chunk.",
      },
      {
        heading: "3. The Accelerated-Learning Loop for Speed Math",
        prose: "From Build Rapid Expertise and Build a Better Brain: skill speed comes from myelination driven by frequent, low-stress retrieval — not hour-long marathons.",
        paragraphs: [
          "From Build Rapid Expertise and Build a Better Brain: skill speed comes from myelination driven by frequent, low-stress retrieval — not hour-long marathons. Every time you calmly retrieve the exact intermediate checkpoint of a mental calculation, your nervous system wraps a microscopic layer of myelin around that circuit, making the signal fire faster and cleaner next time.",
          "Under harsh timer pressure too early, the opposite happens. The brain's threat detector (the amygdala) flares up, floods working memory with stress chemistry, and physically shrinks the prefrontal bandwidth you need to hold a carry. That is the entire secret behind 'math freeze': it is rarely a lack of intelligence, and almost always an overloaded buffer meeting a clock too soon.",
          "Five crisp minutes per day of untimed clarity followed by short, winnable sprints beats one exhausting weekend cram session by a wide margin. Always earn accuracy first, then let speed emerge naturally as you drop the scaffolding.",
        ],
        visualizeCue: "Before starting any timed sprint, exhale for 4 seconds and picture one calm, wide chalkboard in your head. If you freeze, drop the clock — never fight panic with more panic.",
        workedExamples: [
          {
            problem: "Your 6-step progression per module (5-minute daily myelination)",
            steps: [
              "Step 1 — Understand 'Why': Read the algebraic or visual geometry so the rule can be re-derived if forgotten.",
              "Step 2 — Mental-Screen Walk: Use the interactive diagram and trace every worked example until the motion feels obvious.",
              "Step 3 — Untimed Strategy Check: Answer the 3 micro-checks and write a 2-sentence Feynman teach-back.",
              "Step 4 — Guided Steps Drill: Turn on Guided Steps inside Sprints to groove the exact intermediate checkpoints.",
              "Step 5 — Timed Fluency Gate: Run 75% frontier / 25% anti-decay sprints until speed becomes automatic.",
              "Step 6 — Dual-Task & Chalkboard: Hide prompts after 2.5s and layer LAB/Palace cues to stress-proof the skill.",
            ],
          },
        ],
      },
    ],
    referenceTable: {
      caption: "The Three Pillars of Mental Math",
      headers: ["Pillar", "Mission", "Core Modules", "Signature Payoff"],
      rows: [
        ["Offensive", "Exact answers fast, left-to-right", "MM01–MM04", "Arithmetic, squares, division, decimals"],
        ["Defensive", "Catch errors & estimate in 2 seconds", "MM05", "Casting out 9s/11s, % switches, √ est., Rule of 72"],
        ["Entertaining", "Calendar & stage-caliber wonder", "MM06–MM07", "Doomsday dates, ∛, exact √, 4×4 magic squares"],
        ["Mastery", "Calculate under live social load", "MM08", "PAO-parked 3d squares, Dual-Task T5, Boss Gauntlet"],
      ],
    },
    microChecks: [
      {
        id: "MM00-q1",
        prompt: "Why does left-to-right mental math outperform school-taught right-to-left arithmetic?",
        options: [
          "It eliminates the need to know addition facts",
          "It locks magnitude in first and matches natural speech and working-memory order",
          "It always produces fewer arithmetic operations",
          "It works only for numbers smaller than 100",
        ],
        answer: "It locks magnitude in first and matches natural speech and working-memory order",
        explanation: "Computing the most significant digits first lets you pronounce or visualize answers immediately while carrying forward a single running total.",
      },
      {
        id: "MM00-q2",
        prompt: "In Arthur Benjamin's Rule of Thumb, touching your thumb to your ring finger silently stores which digit?",
        options: ["6", "7", "8", "9"],
        answer: "7",
        explanation: "Walking from pinky toward index: 6 = pinky, 7 = ring, 8 = middle, 9 = index.",
      },
      {
        id: "MM00-q3",
        prompt: "When you feel panic or freeze during a timed sprint, what is the best accelerated-learning reset?",
        options: [
          "Run three back-to-back 60-second blitzes to push through",
          "Switch to untimed Guided Steps to groove the intermediate chunk first",
          "Memorize a list of 30 more shortcuts before trying again",
          "Re-read the problem silently ten times using right-to-left carries",
        ],
        answer: "Switch to untimed Guided Steps to groove the intermediate chunk first",
        explanation: "Timed stress spikes amygdala activation and shrinks working memory. Lowering friction with Guided Steps stabilizes the neural circuit before re-adding time pressure.",
      },
    ],
    feynmanPrompt: "In 2 plain sentences, explain why reversing from right-to-left to left-to-right reduces working-memory overload—and name the three pillars (Offensive, Defensive, Entertaining).",
    practiceLinks: [
      {
        label: "Start Tier 1 with Guided Steps",
        desc: "Low-stress left-to-right warm-up with step checkpoints visible.",
        target: { subMode: "sprints", tier: 1, guidedSteps: true },
      },
      {
        label: "Try Flash Anzan (1-Digit Warm-Up)",
        desc: "Practice holding a silent running sum on your Mental Screen.",
        target: { subMode: "anzan" },
      },
    ],
  },
  {
    id: "MM01",
    order: 1,
    pillar: "Offensive",
    title: "Left-to-Right Addition, Subtraction & Complements",
    subtitle: "Rewire addition carries, use Give-and-Take rounding subtraction, and master Flash Anzan.",
    estimatedMinutes: 10,
    sources: [
      "Arthur Benjamin — Secrets of Mental Math (Ch. 1)",
      "Bill Handley — Speed Mathematics (Ch. 8–9)",
      "Peter Hollins — Painless Mental Math (Ch. 3–4, Nikhilam Sutra)",
    ],
    bannerPath: "/assets/mentalism/math/mm01-banner.jpg",
    bannerMotif: "abacus-stream",
    mveRule: "Never stack digits in your head. Update ONE running total left-to-right — and whenever subtracting an ugly number like 487, round it UP to 500, subtract cleanly, and give back the 13.",
    mentalModel: [
      "Traditional addition forces you to juggle three numbers per column (top digit, bottom digit, carry). Left-to-right addition cuts that load in half: start with the entire first number, then absorb the second number one place value at a time — hundreds, then tens, then ones. You only ever keep a single live number glowing in working memory.",
      "Mental subtraction becomes radically easier once you realize you can shift the subtrahend up to a clean boundary instead of borrowing across zeros. Benjamin calls this Give-and-Take: subtracting 487 is identical to subtracting 500 and adding back 13. And when subtracting directly from 100, 1,000, or any power of 10, Vedic math's Nikhilam sutra ('all from 9, last from 10') outputs every digit instantly from left to right with zero borrowing.",
      "Flash Anzan pushes this running-total muscle into pure visuospatial bandwidth: numbers flash past too quickly for internal monologue, forcing your brain to update a visual abacus/screen directly instead of sub-vocalizing sentences.",
    ],
    sections: [
      {
        heading: "1. Left-to-Right 2-Digit & 3-Digit Addition (With Look-Ahead Carry)",
        prose: "Hold the first number intact and feed the second number into it from largest chunk to smallest chunk. Watch how each step produces a cleaner, smaller remainder.",
        paragraphs: [
          "Hold the first number intact and feed the second number into it from largest chunk to smallest chunk. In 538 + 376, you only ever hold ONE live number glowing on your screen: 538 morphs into 838 (+300), then into 908 (+70), then into 914 (+6). The moment a chunk is absorbed, forget it completely.",
          "One extra reflex — Look-Ahead Carry — makes you sound effortless when reading answers aloud from left to right. Before you pronounce the hundreds digit of 368 + 379, peek one column right: do the tens (6 + 7 = 13) spill over 10? Yes! So immediately jump from 600 straight to 700, say 'seven hundred…', and read off the remaining 47 cleanly ('…forty-seven'). Zero awkward mid-sentence corrections!",
        ],
        visualizeCue: "Picture each running total as a mechanical odometer drum rolling forward: 538 → click +300 → 838 → click +70 → 908 → click +6 → 914. Old numbers vanish behind the shutter.",
        formula: "a + (100h + 10t + u) = ((a + 100h) + 10t) + u",
        workedExamples: [
          {
            problem: "47 + 38",
            steps: [
              "Start with 47. Add tens chunk (+30): 47 + 30 = 77.",
              "Add ones chunk (+8): 77 + 8 = 85.",
            ],
            mentalScreenNote: "Watch '47' morph directly into '77', then '85'. Never keep '47' or '38' alive once absorbed.",
          },
          {
            problem: "368 + 379 (Look-Ahead Carry)",
            steps: [
              "Hundreds: 368 + 300 = 668. Peek at tens (6+7 ≥ 10 → carry +100 coming!).",
              "Add tens: 668 + 70 = 738. Peek at ones (8+9 ≥ 10 → carry +10 coming!).",
              "Add ones: 738 + 9 = 747. Say smoothly: 'Seven hundred forty-seven.'",
            ],
          },
        ],
        watchOut: "Don't add hundreds-to-hundreds and tens-to-tens in separate piles if you tend to drop carries. Updating ONE running total prevents losing track.",
      },
      {
        heading: "2. Give-and-Take Subtraction & Subtracting Across Zeros",
        prose: "Whenever the second number ends near a clean ten or hundred (like 68, 79, or 487), jump past it to the clean boundary and refund the overshoot — turning ugly borrowing into effortless addition.",
        paragraphs: [
          "Whenever the second number ends near a clean ten or hundred (like 68, 79, or 487), jump past it to the clean boundary and refund the overshoot — turning ugly borrowing into effortless addition. On a number line, subtracting 487 from 632 means leaping backward a clean 500 (landing at 132), then bouncing gently forward +13 (landing at 145) because you overshot by 13!",
          "Watch how cleanly this kills the #1 school-math nightmare: subtracting across zeros like 704 − 268. Instead of borrowing across the zero from 7 → 6 → 9 → 14, jump backward 300 from 704 (landing at 404), then refund the 100-complement of 68 (+32) → 436! Every digit falls out in calm forward motion.",
          "Notice the hidden superpower connecting Sections 2 and 3: the exact overshoot you refund (R − b) is ALWAYS the Nikhilam complement of the bottom digits!",
        ],
        visualId: "give-take-visual",
        visualizeCue: "Use the interactive Number Line above: trace the big leftward leap past 487 to −500, then the bright emerald rebound arrow +13. Then flip the toggle to Nikhilam to watch 1,000 − 556 and 1,000 − 340 fall out left-to-right.",
        formula: "a − b = (a − R) + (R − b)",
        workedExamples: [
          {
            problem: "632 − 487",
            steps: [
              "Round 487 UP by 13 to 500 (notice 13 is the 100-complement of 87!).",
              "Subtract the clean boundary: 632 − 500 = 132.",
              "Give back the overshoot (+13): 132 + 13 = 145.",
            ],
          },
          {
            problem: "704 − 268 (Across-the-Zero Killer!)",
            steps: [
              "Round 268 UP to 300. Overshoot = complement of 68 → +32.",
              "Subtract the clean hundred: 704 − 300 = 404.",
              "Give back the overshoot: 404 + 32 = 436! (Zero borrowing!)",
            ],
          },
        ],
      },
      {
        heading: "3. Complements to 100 & 1,000 (Nikhilam Sutra)",
        prose: "Subtraction from 100, 1,000, or 10,000 never requires borrowing. Subtract every digit from 9 from left to right, and subtract the final non-zero digit from 10.",
        paragraphs: [
          "Subtraction from 100, 1,000, or 10,000 never requires borrowing. Vedic math's Nikhilam sutra — 'all from 9, last from 10' — outputs every single digit left-to-right with zero hesitation. Why does it work? Because 1,000 equals 999 + 1! Subtracting from 999 takes zero carries (every digit is ≤ 9), and adding that extra +1 at the end simply changes the last digit's subtraction from 9 to 10.",
          "Whenever a number ends in zero (like 1,000 − 340), remember the zero is already settled: copy it verbatim and run 'all from 9, last from 10' ending at the last non-zero digit (9 − 3 = 6, 10 − 4 = 6, copy 0 → 660).",
        ],
        formula: "All digits from 9 · Last non-zero digit from 10",
        workedExamples: [
          {
            problem: "1,000 − 556",
            steps: [
              "Hundreds: 9 − 5 = 4.",
              "Tens: 9 − 5 = 4.",
              "Ones: 10 − 6 = 4 → answer is 444.",
            ],
            mentalScreenNote: "You can read 4… 4… 4 aloud instantaneously before your eyes even finish scanning right.",
          },
          {
            problem: "1,000 − 340 (Trailing-Zero Edge Case)",
            steps: [
              "Trailing zero stays 0.",
              "Last non-zero digit (4) from 10: 10 − 4 = 6.",
              "Leading digit (3) from 9: 9 − 3 = 6 → 660.",
            ],
          },
        ],
        watchOut: "Never apply 'from 10' to a trailing zero (that makes 10, which breaks the single-digit slot). Always stop the 'from 10' rule on the LAST NON-ZERO digit.",
      },
      {
        heading: "4. Flash Anzan & The Mental Soroban (Visual Abacus Method)",
        prose: "Flash Anzan trains pure visuospatial working memory by replacing inner speech with bead shapes. Instead of chanting 'twenty-four plus thirty-eight equals sixty-two', your brain flashes a silent picture of a 3-column Japanese Soroban and moves the beads directly.",
        paragraphs: [
          "Flash Anzan trains pure visuospatial working memory by replacing inner speech with bead shapes. World-champion mental calculators don't talk fast inside their heads — their inner voice stays completely quiet while they stare at an imaginary Japanese Soroban (abacus) right behind their eyelids. Each column represents one place value (Hundreds · Tens · Ones) divided by a horizontal beam. Above the beam sits 1 gold Heaven Bead worth 5; below the beam sit 4 violet Earth Beads worth 1 each. Only beads PUSHED TO THE BEAM count!",
          "Why does a Soroban crush verbal arithmetic for speed? Because of subitizing: your visual cortex recognizes 0–9 instantaneously as a single geometric stamp (no counting!). 0 is empty; 1–4 are Earth beads lifted up; 5 is the single gold Heaven bead dropped down; 6–9 are simply the gold 5-bead PINCHED against 1–4 Earth beads. Every number flashes as one quiet photo instead of a three-word English sentence.",
          "How do you handle a carry when a column fills up — like adding +8 when you already have 4? Instead of mentally solving '4 + 8 = 12', execute one automatic bead gesture called a Complement Trade: '+8' is identical to '+10 (lift 1 bead in the column to your LEFT), then −2 (drop 2 beads in the current column)!' Adding +9 is '+10, −1'; subtracting −5 across a boundary is '−10, +5'. And if you ever drop a frame during a fast stream, DON'T freeze chasing the missed number — keep your last clean bead snapshot, finish the rest calmly, and tune the Flash Anzan speed down by 200ms until every bead snap lands automatically.",
        ],
        visualId: "flash-anzan-soroban",
        visualizeCue: "Play with the interactive 3-Column Soroban above right now! Step through 24 → +38 → +19 → −15, then flip to 'Mental Screen' mode so only the glowing silhouette remains. Close your eyes after each step and see the gold 5-bead and violet 1-beads hugging the beam.",
        workedExamples: [
          {
            problem: "Streaming 24 → +38 → +19 → −15 on the Mental Soroban",
            steps: [
              "Stamp 24: Tens = 2 violet beads up. Ones = 4 violet beads up. (Total = 24. Silence your voice!)",
              "Flash +38: Tens +3 → 5 (drop 2 violet down, drop gold 5-bead down → 5 tens). Ones +8 → Complement Trade (+10 left → 6 tens; −2 ones → 2 violet up). Stamp reads '62'.",
              "Flash +19: Think '+20, −1' → Tens 6→8 (gold 5 + 3 violet). Ones 2→1 (drop 1 violet). Stamp reads '81'.",
              "Flash −15: Tens −1 (8→7: gold 5 + 2 violet → 71). Ones −5 (trade −10 left, +5 right → 6 tens, gold 5 + 1 violet). Final stamp: 66!",
            ],
            mentalScreenNote: "In the beginning, tap the sandbox buttons (+1, +5, +10, −1, +25) on the Soroban above for 2 minutes a day before running Flash Anzan drills. Once the bead shape pops up silently in <0.5s, turn off sub-vocalization completely.",
          },
          {
            problem: "What to do when you miss a flash (Dropped-Frame Protocol)",
            steps: [
              "Never gasp or rewind mentally — rewinding erases the beads you ALREADY hold.",
              "If a flash looks blurry, lock onto the tens digit first, absorb the flash after it, and finish the run calmly.",
              "After the run, slow Flash Anzan duration up by +150–250ms until you hit 3 consecutive perfect streams, then speed back down.",
            ],
          },
        ],
        watchOut: "The biggest beginner mistake in Flash Anzan is silently reading the numbers in English ('plus thirty-eight…'). The instant your lips or throat twitch, drop the digit count to 1-digit flashes and force yourself to SEE bead shapes instead of hearing words.",
      },
    ],
    microChecks: [
      {
        id: "MM01-q1",
        prompt: "Using the Nikhilam complement rule, what is 1,000 − 384?",
        options: ["616", "626", "716", "614"],
        answer: "616",
        explanation: "All from 9, last from 10: (9−3)=6, (9−8)=1, (10−4)=6 → 616.",
      },
      {
        id: "MM01-q2",
        prompt: "When solving 741 − 293 via Give-and-Take, what is the cleanest first move?",
        options: [
          "Borrow 1 from 4 to do 11 − 3 first",
          "Subtract 300 to get 441, then add back 7 → 448",
          "Subtract 200, then add 93",
          "Multiply both numbers by 2",
        ],
        answer: "Subtract 300 to get 441, then add back 7 → 448",
        explanation: "293 is only 7 below 300. 741 − 300 = 441, refund +7 → 448.",
      },
      {
        id: "MM01-q3",
        prompt: "For 1,000 − 460, where does the 'from 10' step apply?",
        options: [
          "On the trailing 0, yielding 540",
          "On the 6 (last non-zero digit), keeping the trailing 0 → 540",
          "On the 4 (first digit)",
          "You cannot use complements when a number ends in 0",
        ],
        answer: "On the 6 (last non-zero digit), keeping the trailing 0 → 540",
        explanation: "Keep trailing zeros intact, then apply 9−4=5 and 10−6=4 → 540.",
      },
    ],
    feynmanPrompt: "In 2 plain sentences, explain the 'all from 9, last from 10' complement trick and how Give-and-Take subtraction avoids borrowing.",
    practiceLinks: [
      {
        label: "Sprint Tier 1: Left-to-Right Rewiring",
        desc: "20-problem 2d & 3d addition/subtraction sprint (Gate: ≥95%, <3.5s).",
        target: { subMode: "sprints", tier: 1 },
      },
      {
        label: "Complements to 100 / 1,000 Blitz",
        desc: "60 seconds of pure Nikhilam speed reflex.",
        target: { subMode: "blitz", blitzMode: "complements" },
      },
      {
        label: "Flash Anzan Running Sum",
        desc: "Train visuospatial updates without verbal drag.",
        target: { subMode: "anzan" },
      },
    ],
  },
  {
    id: "MM02",
    order: 2,
    pillar: "Offensive",
    title: "Instant Multipliers & Pattern Shortcuts",
    subtitle: "Seven high-frequency weapons that turn scary products into 1-second reflexes.",
    estimatedMinutes: 10,
    sources: [
      "Arthur Benjamin — Secrets of Mental Math (Ch. 0 & Ch. 2)",
      "Bill Handley — Speed Mathematics (Ch. 5 & Ch. 19)",
      "Peter Hollins — Painless Mental Math (Ch. 3–4)",
    ],
    bannerPath: "/assets/mentalism/math/mm02-banner.jpg",
    bannerMotif: "harmonic-gears",
    mveRule: "Never grind a special pattern through general multiplication. Scan for ×11, ×5/÷5, ×9/×99, ending-in-5 squares, same-tens/ones-sum-10, Double-and-Halve, or Difference-of-Squares before doing a single carry.",
    mentalModel: [
      "General multiplication is your heavy toolbox, but most everyday and mentalist calculations carry exploitable structural symmetry. Recognizing one of seven classic patterns in the first half-second cuts working-memory load by 70–90%.",
      "Every pattern below is algebra in disguise — never arbitrary magic. Knowing why 32 × 38 splits into 3×4 | 2×8 or why 47 × 53 equals 50² − 9 means the rule generalizes effortlessly across hundreds of pairs.",
    ],
    sections: [
      {
        heading: "1. ×11 Neighbor-Add (2-Digit & 3-Digit) & ×9 / ×99 (Ekanyunena)",
        prose: "Multiplying by 11 adds each digit to its neighbor. Multiplying a 2-digit number by 99 subtracts 1 for the left pair and takes its 99-complement for the right pair.",
        paragraphs: [
          "Multiplying by 11 works visually because 11 × N = 10N + N — meaning you literally slide a copy of the number one slot left and add each adjacent pair! For 2-digit numbers (67 × 11), separate the outer digits and drop their sum inside (6 | 13 | 7 → carry 1 left → 737). For 3-digit or longer numbers (478 × 11), chain neighbors right-to-left while keeping track of any carry on your finger or left-to-right with a quick look-ahead.",
          "Why does Vedic math's Ekanyunena ('by one less than the previous one') solve any 2-digit × 99 instantly? Because 99 × n = 100n − n = 100(n − 1) + (100 − n)! Notice that (100 − n) is simply the 9s complement of (n − 1): for 42 × 99, drop 1 → 41, then read each digit from 9 → 58 → 4,158! You get every digit effortlessly with zero multiplication.",
        ],
        visualizeCue: "Picture 478 stacked directly above 4780 — every middle column is just two neighboring digits hugging together (7+8=15, 4+7=11).",
        formula: "AB × 11 = A | (A+B) | B   ·   n × 99 = (n−1) | (99 − (n−1))",
        workedExamples: [
          {
            problem: "67 × 11  and  478 × 11 (3-Digit Carry Chain!)",
            steps: [
              "67 × 11: Split 6 and 7, sum in the middle: 6 + 7 = 13. Carry 1 left to 6 → 737.",
              "478 × 11: Copy right edge '8'. Neighbor 7+8 = 15 (write 5, carry 1). Neighbor 4+7+1 = 12 (write 2, carry 1). Left edge 4+1 = 5 → 5,258!",
              "Left-to-Right shortcut check: 478 × 11 ≈ 4780 + 478 = 5,258 (exact match!).",
            ],
          },
          {
            problem: "42 × 99 (Ekanyunena)",
            steps: [
              "Left side: 42 − 1 = 41.",
              "Right side (9s complement of 41): 99 − 41 = 58.",
              "Join → 4,158 (why? 42×100 − 42 = 4100 + (100−42) = 4,158!).",
            ],
          },
        ],
        watchOut: "On 3-digit ×11 problems, check if ANY adjacent pair sums to ≥ 10 before speaking the leftmost digit — in 478 × 11, 4+7 = 11 bumps the leading 4 straight up to 5!",
      },
      {
        heading: "2. ×5, ÷5, ×25 & ÷25 (Decimal Shift Family)",
        prose: "Because 5 = 10 ÷ 2 and 25 = 100 ÷ 4, multiplying or dividing by 5 and 25 replaces times tables with fast halving or doubling plus a decimal slide.",
        paragraphs: [
          "Because 5 is simply half of 10, multiplying by 5 is halving with a zero tacked on — and dividing by 5 is doubling with the decimal shifted left! For odd numbers times 5 (like 37 × 5), drop 1 to 36, halve to 18, and tack on a 5 → 185.",
          "Extend the exact same insight one step further to 25 = 100 ÷ 4: to multiply by 25, divide by 4 (halve twice!) and tack on '00' (if remainder 1 → 25, remainder 2 → 50, remainder 3 → 75). To divide by 25 (like 625 ÷ 25), double twice (×4) and slide the decimal left two places!",
        ],
        workedExamples: [
          {
            problem: "48 × 5,  235 ÷ 5,  and  38 × 25 / 625 ÷ 25",
            steps: [
              "48 × 5: halve 48 → 24, ×10 → 240. (Odd: 37 × 5 → half of 36 is 18, end in 5 → 185.)",
              "235 ÷ 5: double 235 → 470, drop zero (÷10) → 47.",
              "38 × 25: 38 ÷ 4 = 9 remainder 2 → 950! (Because 2 × 25 = 50.)",
              "625 ÷ 25: double 625 → 1,250, double again → 2,500, ÷100 → 25.",
            ],
          },
        ],
      },
      {
        heading: "3. Squaring Ending in 5 & Same-Tens / Ones-Sum-10 (Ekadhikena)",
        prose: "Any two numbers with the same tens digit whose ones digits sum to 10 (including every square ending in 5!) obey one Vedic sutra: 'By one more than the previous one.'",
        paragraphs: [
          "Any two numbers with the same tens digit whose ones digits sum to 10 (including every square ending in 5!) obey one Vedic sutra called Ekadhikena: 'By one more than the previous one.' Why does it work every single time? Because (10t + a)(10t + b) expands to 100t² + 10t(a + b) + ab. When a + b = 10, that middle term becomes 100t — so the hundreds chunk factors cleanly into t(t + 1) × 100, leaving ab sitting untouched in the last two digits!",
          "Visually, imagine the two ones digits folding together to form a clean extra row of 10, bumping t copies of 10 up into t(t + 1) hundreds — and leaving only the tiny corner product a × b.",
        ],
        formula: "(10t + a)(10t + b) where a + b = 10  →  t(t + 1) | (a × b)",
        workedExamples: [
          {
            problem: "75²  and  32 × 38",
            steps: [
              "75²: 7 × 8 = 56, glue on 25 → 5,625.",
              "32 × 38: 3 × 4 = 12, and 2 × 8 = 16 → 1,216.",
              "Watch the zero-pad! 81 × 89: 8 × 9 = 72, and 1 × 9 = 09 → 7,209 (NOT 729).",
            ],
          },
        ],
        watchOut: "When the ones digits are 1 and 9, always write 09 — reserve TWO full slots on the right.",
      },
      {
        heading: "4. Doubling & Halving + Difference of Squares",
        prose: "Products stay identical if you halve one factor and double the other — collapsing pairs with 5, 15, 25, or 35 into effortless tens/hundreds. And whenever two numbers sit equidistant from a clean midpoint m, multiply using Difference of Squares.",
        paragraphs: [
          "Doubling & Halving is pure conservation of area: picture a rectangle 16 wide by 25 tall. Slice it vertically in half and stack the right half underneath → now it's 8 wide by 50 tall. Do it once more → 4 wide by 100 tall = 400! Whenever you see an even number paired with 5, 15, 25, 35, or 45, halve the even side and double the 5-side until a clean zero pops out.",
          "Difference of Squares — (m − d)(m + d) = m² − d² — works whenever two numbers sit the exact same distance d above and below a friendly midpoint m (like 47 and 53 around 50, or 18 and 22 around 20). Picture a 50×50 square: shave off 3 from the width (47) and paste it onto the height (53) — you come up short by exactly one tiny 3×3 corner (9), leaving 2,500 − 9 = 2,491!",
        ],
        visualId: "shortcuts-visual",
        visualizeCue: "Click through the three interactive visual tabs above: Difference of Squares (47×53 area swing), ×11 Slide (67×11 & 478×11), and Double & Halve (16×25 → 4×100).",
        formula: "a × b = (a ÷ 2) × (2b)   ·   (m − d)(m + d) = m² − d²",
        workedExamples: [
          {
            problem: "16 × 25  and  14 × 35 (Double & Halve)",
            steps: [
              "16 × 25 → 8 × 50 → 4 × 100 = 400.",
              "14 × 35 → 7 × 70 = 490.",
            ],
          },
          {
            problem: "47 × 53 (Difference of Squares)",
            steps: [
              "Midpoint m = 50, distance d = 3.",
              "50² − 3² = 2,500 − 9 = 2,491.",
            ],
          },
        ],
      },
    ],
    referenceTable: {
      caption: "The 7 Instant Pattern Triggers",
      headers: ["Trigger", "Example", "One-Line Rule", "Result"],
      rows: [
        ["× 11", "67 × 11", "6 (6+7) 7 with carry", "737"],
        ["× 5 / ÷ 5", "48 × 5 / 235 ÷ 5", "Half ×10 / Double ÷10", "240 / 47"],
        ["× 99 (2d)", "42 × 99", "(n−1) | (99 − (n−1))", "4,158"],
        ["n5²", "85²", "t(t+1) | 25", "7,225"],
        ["Same tens, sum 10", "81 × 89", "t(t+1) | (a×b) 2 digits", "7,209"],
        ["Double & Halve", "14 × 35", "7 × 70", "490"],
        ["Diff of Squares", "47 × 53", "50² − 3²", "2,491"],
      ],
    },
    microChecks: [
      {
        id: "MM02-q1",
        prompt: "What is 81 × 89 using Ekadhikena (same tens, ones sum to 10)?",
        options: ["729", "7,209", "7,219", "6,409"],
        answer: "7,209",
        explanation: "8 × 9 = 72; 1 × 9 = 09 (zero-padded to 2 digits) → 7,209.",
      },
      {
        id: "MM02-q2",
        prompt: "Which shortcut turns 47 × 53 into a 1-second calculation?",
        options: [
          "×11 neighbor-add",
          "Difference of Squares: 50² − 3² = 2,491",
          "Same-tens ones-sum-10",
          "Complements to 1,000",
        ],
        answer: "Difference of Squares: 50² − 3² = 2,491",
        explanation: "47 and 53 sit ±3 from 50, so (50−3)(50+3) = 2,500 − 9 = 2,491.",
      },
      {
        id: "MM02-q3",
        prompt: "Using Double & Halve, 16 × 35 reduces cleanly to:",
        options: ["8 × 70 = 560", "8 × 35 = 280", "32 × 70 = 2,240", "16 × 30 = 480"],
        answer: "8 × 70 = 560",
        explanation: "Halving 16 gives 8 and doubling 35 gives 70; 8 × 70 = 560.",
      },
    ],
    feynmanPrompt: "In 2 plain sentences, explain why (m − d)(m + d) = m² − d² works geometrically or algebraically, and why 81 × 89 needs a zero before the 9.",
    practiceLinks: [
      {
        label: "Pattern Shortcuts 60s Blitz",
        desc: "New drill! Hammer all 7 instant multiplier patterns under clock.",
        target: { subMode: "blitz", blitzMode: "shortcuts" },
      },
      {
        label: "Strategy Selector Lab",
        desc: "Pick the fastest mental weapon in 2 seconds before solving.",
        target: { subMode: "labs", labMode: "strategy" },
      },
    ],
  },
  {
    id: "MM03",
    order: 3,
    pillar: "Offensive",
    title: "The Multiplication Engine: Near-Base & 2×2 Strategy",
    subtitle: "Left-to-right 2×1/3×1, Handley's reference numbers, and Benjamin's 4 weapons for 2×2.",
    estimatedMinutes: 12,
    sources: [
      "Arthur Benjamin — Secrets of Mental Math (Ch. 2–3)",
      "Bill Handley — Speed Mathematics (Ch. 2–3, 5, 7)",
      "Peter Hollins — Painless Mental Math (Ch. 4, Urdhva-Tiryagbhyam)",
    ],
    bannerPath: "/assets/mentalism/math/mm03-banner.jpg",
    bannerMotif: "scale-fulcrum",
    mveRule: "Never brute-force a 2×2 problem the same way every time. Run the 1-second Strategy Hierarchy: (1) Special Pattern → (2) Near-Base Reference → (3) Factoring → (4) Round-Up Subtraction → (5) Addition Split.",
    mentalModel: [
      "Once 2×1 and 3×1 left-to-right multiplication feel automatic, every 2×2 product is just one clean decomposition away. You are no longer computing four tiny partial products and carrying right-to-left — you are choosing the lowest-friction path to the sum of two clean products.",
      "Bill Handley's Reference-Number method unifies every product near 10, 20, 50, or 100 into a single cross-addition formula: measure each factor's offset (positive or negative) from the base, cross-add one factor with the other's offset, scale by the base, and add the product of the two offsets. Negative times negative is positive; mixed signs subtract the offset product.",
      "Arthur Benjamin adds the 4-weapon toolkit for general 2×2 multiplication: Addition (split 27 into 20+7), Subtraction/Rounding-Up (treat 29 as 30−1), Factoring (turn 24 into 4×6 so you only do two easy 2×1 steps!), and Close-Together (near-base).",
    ],
    sections: [
      {
        heading: "1. Left-to-Right 2×1 & 3×1 (Plus Rounding Up)",
        prose: "Always multiply the biggest digit first. When the last digit is 8 or 9, rounding UP is almost always faster than carrying.",
        paragraphs: [
          "Always multiply the biggest digit first so the magnitude locks into place immediately. When you compute 47 × 6 left-to-right, your ear hears 'two hundred forty… plus forty-two… two eighty-two.' You never have to park the '2', carry the '4', multiply 4×6, add 4, and then reverse the digits back into English!",
          "Watch for the Rounding-Up trigger whenever a number ends in 8 or 9 (like 79 × 6 or 398 × 4). Instead of grinding through an ugly carry-heavy multiplication (70×6 + 9×6), hop cleanly up to 80, multiply once (480), and shave back the tiny overshoot (6) → 474. That single habit eliminates the #1 source of 2×1 carry errors.",
        ],
        visualizeCue: "Picture 79 × 6 as an 80 × 6 brick wall with ONE tiny column of height 6 shaved cleanly off its right edge.",
        workedExamples: [
          {
            problem: "47 × 6",
            steps: [
              "Tens: 40 × 6 = 240.",
              "Ones: 7 × 6 = 42.",
              "Combine: 240 + 42 = 282.",
            ],
          },
          {
            problem: "79 × 6 (Rounding Up)",
            steps: [
              "Round 79 up to 80: 80 × 6 = 480.",
              "Subtract the extra 1 × 6: 480 − 6 = 474.",
            ],
          },
          {
            problem: "348 × 4",
            steps: [
              "Hundreds: 300 × 4 = 1,200.",
              "Tens: + 40 × 4 (160) → 1,360.",
              "Ones: + 8 × 4 (32) → 1,392.",
            ],
          },
        ],
      },
      {
        heading: "2. Handley's Reference-Number Method (Near 10, 20, 50, 100)",
        prose: "Pick a base B near both numbers. Write signed offsets da = a − B and db = b − B. Cross-add diagonally (a + db always equals b + da), multiply by B, then add (da × db).",
        paragraphs: [
          "Pick a base B near both numbers (10, 20, 50, or 100). Write each number's signed gap from the base inside a tiny mental circle directly above or below it: da = a − B and db = b − B. Now follow the diagonal cross-arrow — add (or subtract) one number with the OTHER number's gap! Remarkably, both diagonals ALWAYS give the exact same sum (a + db = b + da), giving you an instant sanity check built straight into the geometry.",
          "Multiply that diagonal result by your reference base B (for 100 just tack on two zeros; for 50 halve and tack on two zeros; for 20 double and tack on one zero). Finally, multiply the two circle gaps together (da × db) and combine them with the sign rule: same signs (both below OR both above) ALWAYS add; mixed signs (one above, one below) ALWAYS subtract!",
          "Why does this work visually for every pair in existence? Because expanding (B + da)(B + db) equals B(B + da + db) + (da)(db) — and B + da + db is literally just a + db!",
        ],
        visualId: "reference-circles-visual",
        visualizeCue: "Look at the interactive Reference Circles above and toggle 96×94, 104×107, and 104×97. Trace the diagonal cross-arrow first, then snap the two tiny circle offsets together at the end.",
        formula: "a × b = (a + db) × B + (da × db)",
        workedExamples: [
          {
            problem: "96 × 94 (both below 100)",
            steps: [
              "Base 100: da = −4, db = −6.",
              "Cross-add: 96 − 6 = 90 → ×100 = 9,000.",
              "Offset product: (−4) × (−6) = +24 → 9,024.",
            ],
          },
          {
            problem: "104 × 97 (mixed above & below 100)",
            steps: [
              "Base 100: da = +4, db = −3.",
              "Cross-add: 104 − 3 = 101 → ×100 = 10,100.",
              "Offset product: (+4) × (−3) = −12 → 10,100 − 12 = 10,088.",
            ],
            mentalScreenNote: "Mixed signs ALWAYS subtract at the end — picture stepping up to 10,100 and trimming off 12.",
          },
          {
            problem: "53 × 48 (base 50)",
            steps: [
              "da = +3, db = −2. Cross-add: 53 − 2 = 51.",
              "Scale by 50 (half × 100): 51 × 50 = 2,550.",
              "Offset product: (+3)(−2) = −6 → 2,544.",
            ],
          },
        ],
      },
      {
        heading: "3. Benjamin's 4 Weapons for General 2×2 (Including Ugly Primes)",
        prose: "When no instant MM02 shortcut applies, walk down this priority ladder — Factoring is the secret superstar because it avoids adding two big numbers altogether!",
        paragraphs: [
          "When no instant MM02 shortcut applies, walk down a 1-second decision tree: (1) Can either number factor cleanly (like 24 = 6×4, 18 = 6×3, 36 = 9×4)? If yes, chain two easy 2×1 steps — zero big addition required! (2) Does either number end in 8 or 9 (or 7 when the other is tidy)? Use Round-Up Subtraction (a × 30 − a). (3) Otherwise, split the cleaner factor into tens + ones (Addition Split).",
          "What about the dreaded 'ugly prime × prime' case like 79 × 67 or 83 × 47 where neither factor breaks cleanly? Don't panic — pick the factor closer to a multiple of 10! For 79 × 67, round 79 UP to 80 and compute 80 × 67 − 67. For 83 × 47, compare 80 × 47 + 3 × 47 (addition) vs 50 × 83 − 3 × 83 (subtraction) — notice how rounding 47 up to 50 makes the big multiplication just half of 83 × 100 = 4,150!",
        ],
        visualizeCue: "Before touching a single digit of an ugly 2×2, ask: 'Which number is closest to a clean zero or a 50?' Snap that number to the boundary first, then pay back the tiny gap.",
        workedExamples: [
          {
            problem: "Factoring: 43 × 24",
            steps: [
              "Factor 24 = 6 × 4 (or 8 × 3).",
              "First 2×1: 43 × 6 = 258.",
              "Second 3×1: 258 × 4 = 1,032 (zero large addition!).",
            ],
          },
          {
            problem: "Ugly Prime × Prime (Round-Up): 79 × 67",
            steps: [
              "Neither number factors! Spot 79 = 80 − 1.",
              "Compute 80 × 67: 8 × 60 (480) + 8 × 7 (56) = 536 → ×10 = 5,360.",
              "Subtract ONE copy of 67: 5,360 − 67 → 5,300 − 7 = 5,293!",
            ],
          },
          {
            problem: "Ugly Prime × Prime (Half-Base 50): 83 × 47",
            steps: [
              "47 is only 3 below 50! Turn it into 50 − 3.",
              "83 × 50 = half of 8,300 = 4,150.",
              "Subtract 83 × 3 = 249: 4,150 − 250 + 1 = 3,901!",
            ],
          },
          {
            problem: "Addition Split: 53 × 34",
            steps: [
              "Split 34 = 30 + 4.",
              "53 × 30 = 1,590.",
              "53 × 4 = 212 → 1,590 + 212 = 1,802.",
            ],
          },
        ],
        watchOut: "In the Addition Split, if both numbers end in 7, 8, or 9, switch immediately to Rounding-Up Subtraction — carrying across two messy partial products is where 80% of mental slips happen.",
      },
    ],
    microChecks: [
      {
        id: "MM03-q1",
        prompt: "Solve 106 × 95 using Base 100 reference numbers. What is the exact offset product sign?",
        options: [
          "10,100 + 30 = 10,130",
          "10,100 − 30 = 10,070",
          "10,000 − 30 = 9,970",
          "10,100 − 11 = 10,089",
        ],
        answer: "10,100 − 30 = 10,070",
        explanation: "da = +6, db = −5. Cross-add: 106 − 5 = 101 → 10,100. Offset product: (+6)(−5) = −30 → 10,070.",
      },
      {
        id: "MM03-q2",
        prompt: "Which strategy is fastest for general 2×2 multiplication like 37 × 24?",
        options: [
          "Addition split: (30×20)+(30×4)+(7×20)+(7×4)",
          "Factoring: 37 × 3 × 8 = 111 × 8 = 888",
          "Near-base 100",
          "Difference of squares",
        ],
        answer: "Factoring: 37 × 3 × 8 = 111 × 8 = 888",
        explanation: "Factoring turns 2×2 into chained 2×1/3×1 steps with no final big addition — especially magical when 37 × 3 = 111!",
      },
      {
        id: "MM03-q3",
        prompt: "When multiplying 68 × 39 by Subtraction / Rounding Up, what do you compute?",
        options: [
          "68 × 40 − 68 = 2,652",
          "68 × 40 − 39 = 2,681",
          "70 × 39 − 39 = 2,691",
          "68 × 30 + 68 × 9",
        ],
        answer: "68 × 40 − 68 = 2,652",
        explanation: "Since 39 = 40 − 1, you subtract ONE copy of 68 from 68 × 40 (2,720 − 68 = 2,652).",
      },
    ],
    feynmanPrompt: "In 2 plain sentences, explain Handley's reference-number rule when one number is above the base and one is below—and why Factoring often beats Addition for 2×2.",
    practiceLinks: [
      {
        label: "Sprint Tier 2: Mult & 2×2 Strategy",
        desc: "Includes 2×1, 3×1, near-base, AND the new General 2×2 skill tag.",
        target: { subMode: "sprints", tier: 2, guidedSteps: true },
      },
      {
        label: "Strategy Selector Lab",
        desc: "2-phase drill: name the winning method first, then compute.",
        target: { subMode: "labs", labMode: "strategy" },
      },
    ],
  },
  {
    id: "MM04",
    order: 4,
    pillar: "Offensive",
    title: "Squaring, Division & Decimal Fluency",
    subtitle: "Master the (a−d)(a+d)+d² squaring engine, left-to-right division, divisibility 2–11, and cyclic sevenths.",
    estimatedMinutes: 12,
    sources: [
      "Arthur Benjamin — Secrets of Mental Math (Ch. 2 & Ch. 4)",
      "Bill Handley — Speed Mathematics (Ch. 10–12 & App. D)",
      "Peter Hollins — Painless Mental Math (Ch. 3)",
    ],
    bannerPath: "/assets/mentalism/math/mm04-banner.jpg",
    bannerMotif: "fractal-prism",
    mveRule: "To square ANY number, ride the round-off pendulum: go down d to a clean ten, go up d by the exact same gap, multiply, and add d². For division, simplify by common factors before dividing.",
    mentalModel: [
      "Squaring 2-digit numbers feels effortless once you flip Difference of Squares inside out: a² − d² = (a − d)(a + d), therefore a² = (a − d)(a + d) + d². Rounding one factor down to a multiple of 10 kills one full digit of multiplication, turning any 2-digit square into a 2×1 problem plus a tiny square (0, 1, 4, 9, 16, or 25)!",
      "Mental division runs naturally left-to-right — just like long division stripped of scaffolding. And for 2-digit divisors, scanning divisibility rules first lets you cancel factors (e.g., dividing by 18 is ÷2 then ÷9; dividing by 25 is ×4 then ÷100).",
      "Finally, knowing the single-digit fraction decimal family (/7, /8, /9, /11) lets you rattle off 6+ repeating decimals faster than anyone can unlock a calculator app.",
    ],
    sections: [
      {
        heading: "1. Universal 2-Digit Squaring",
        prose: "Always choose the shortest distance d (0 to 5) to the nearest multiple of 10. That guarantees d² ≤ 25.",
        paragraphs: [
          "Always choose the shortest distance d (0 to 5) to the nearest multiple of 10. That single choice guarantees d² is tiny — always one of 0, 1, 4, 9, 16, or 25! Rather than memorizing 100 separate squares, you reshape any square a × a into a clean rectangle (a − d) × (a + d) plus a tiny corner square d².",
          "Picture a 46 × 46 tile square visually: shave a 4-unit strip off one edge (down to 42) and paste it onto the adjacent edge (up to 50). The main block is instantly 50 × 42 = 2,100, and the missing corner you still owe back is a neat little 4 × 4 square (16) → 2,116! Once you see that strip move in your mind's eye, you will never confuse whether to add or subtract d²: you ALWAYS add d².",
        ],
        visualizeCue: "Picture a square of tiles labeled 46×46. Slice a thin strip of width 4 off the side, rotate it, and snap it onto the top so one side becomes a clean 50 — then toss the tiny 4×4 corner tile (16) onto the pile.",
        formula: "a² = (a − d)(a + d) + d²",
        workedExamples: [
          {
            problem: "46²",
            steps: [
              "Nearest 10 is 50 (d = 4). Pair: 50 and 42.",
              "Multiply: 50 × 42 = 2,100 (think half of 42 × 100).",
              "Add d² (4² = 16): 2,100 + 16 = 2,116.",
            ],
          },
          {
            problem: "83²",
            steps: [
              "Nearest 10 is 80 (d = 3). Pair: 80 and 86.",
              "Multiply: 8 × 86 = 688 → ×10 = 6,880.",
              "Add d² (9): 6,880 + 9 = 6,889.",
            ],
          },
        ],
      },
      {
        heading: "2. Left-to-Right Division & Factor Simplification",
        prose: "Estimate the largest clean tens-multiple that fits inside the dividend, subtract, and divide the remainder. If the divisor is composite, factor it first.",
        paragraphs: [
          "Mental division reverses the exact same left-to-right muscle you trained in MM01. Grab the largest friendly chunk that fits cleanly inside the dividend, subtract it silently, park the quotient digit on your Rule of Thumb hand (MM00) if you want a dramatic reveal, and repeat on the smaller remainder.",
          "Whenever the divisor is composite (like 12, 15, 18, 24, or 36), don't divide by it head-on — split it into two tiny single-digit steps! Dividing by 18 becomes ÷2 then ÷9; dividing by 25 becomes ×4 then ÷100. And for ugly remainders over 7, drop straight into the cyclic 142857 wheel in Section 3 to speak six decimal digits without hesitating.",
        ],
        workedExamples: [
          {
            problem: "468 ÷ 6",
            steps: [
              "Leading tens chunk: 70 × 6 = 420 (remainder 48).",
              "Ones chunk: 48 ÷ 6 = 8.",
              "Total quotient: 78.",
            ],
          },
          {
            problem: "378 ÷ 18 (Factor Simplify)",
            steps: [
              "18 = 2 × 9. Divide by 2 first: 378 ÷ 2 = 189.",
              "Now divide by 9: 189 ÷ 9 = 21.",
            ],
          },
          {
            problem: "473 ÷ 7 (Remainder → 6-Digit Decimal Tail!)",
            steps: [
              "Leading chunk: 60 × 7 = 420 (remainder 53).",
              "Ones chunk: 7 × 7 = 49 (remainder 4 → 67 R4).",
              "Convert 4/7 using the 142857 wheel (4 × 14 = 56 → starts at 5): .571428…",
              "Read aloud effortlessly: 'Sixty-seven point five-seven-one-four-two-eight repeating!'",
            ],
            mentalScreenNote: "This single skill lets you rattle off 6+ decimal digits of ANY ÷7 division faster than a spectator can type it on a phone.",
          },
        ],
      },
      {
        heading: "3. Divisibility Rules (2–11) & Instant Cyclic Sevenths",
        prose: "Divisibility tests act as x-ray vision for factors. Pair them with the cyclic sevenths wheel (142857): every fraction n/7 uses the exact same six digits in order, just starting at a different position!",
        paragraphs: [
          "Divisibility tests aren't arbitrary rules — each one works because of how powers of 10 behave. Why does the ÷7 test subtract 2×(last digit)? Because subtracting 21×(last digit) eliminates the ones place cleanly without changing divisibility by 7 (since 21 = 3 × 7!), and then dropping the trailing zero (÷10) leaves Rest − 2×(last digit)!",
          "Why does the ÷11 alternating sum test work? Because 10 ≡ −1 (mod 11), so 100 ≡ +1, 1,000 ≡ −1, and so on. Adding the even-positioned digits and subtracting the odd-positioned digits reveals the exact remainder mod 11.",
          "Once you spot a ÷7 remainder, the cyclic 142857 wheel turns it into pure showmanship: the digits 1-4-2-8-5-7 repeat in a locked circle. Multiply the numerator n × 14 to land right next to your starting digit (1×14→14, 2×14→28, 3×14→42, 4×14→56→57, 5×14→70→71, 6×14→84→85), then simply read clockwise around the circle!",
        ],
        visualId: "square-and-sevenths-visual",
        visualizeCue: "Trace the 142857 wheel clockwise above and click different numerators (1/7 to 6/7). Notice you never memorize six decimals — you memorize ONE necklace rotated to six starting clasps.",
        workedExamples: [
          {
            problem: "Divisibility by 7 (test 2,415)",
            steps: [
              "Double the last digit (5 × 2 = 10) and subtract from the rest: 241 − 10 = 231.",
              "Repeat: 23 − (1 × 2) = 21. Since 21 is divisible by 7, 2,415 IS divisible by 7!",
            ],
          },
          {
            problem: "Divisibility by 11 (alternating sum)",
            steps: [
              "For 5,918: (5 + 1) − (9 + 8) = 6 − 17 = −11.",
              "Since the difference is 0 or a multiple of 11, 5,918 IS divisible by 11.",
            ],
          },
          {
            problem: "Cyclic Sevenths (142857 wheel)",
            steps: [
              "1/7 = .142857… · 2/7 = .285714… · 3/7 = .428571…",
              "4/7 = .571428… · 5/7 = .714285… · 6/7 = .857142…",
              "Quick trick: multiply n × 14 (e.g., 3 × 14 = 42) to find the exact starting point on the wheel!",
            ],
          },
        ],
      },
    ],
    referenceTable: {
      caption: "Divisibility & Decimal Cheat Sheet",
      headers: ["Number", "Divisibility Test", "Decimal Pattern (n / d)"],
      rows: [
        ["3 & 9", "Sum of digits divisible by 3 (or 9)", "n/9 = .nnnnnn…"],
        ["4 & 8", "Last 2 digits ÷ 4 / Last 3 digits ÷ 8", "1/8 = .125, 3/8 = .375, 5/8 = .625, 7/8 = .875"],
        ["6", "Even AND digit sum divisible by 3", "1/6 = .1666…, 5/6 = .8333…"],
        ["7", "Rest − 2×(last digit) divisible by 7", "Rotate 142857 (start near n × .14)"],
        ["11", "Alternating digit sum is 0 or ±11k", "n/11 = (9×n) repeating pair (4/11 = .3636…)"],
      ],
    },
    microChecks: [
      {
        id: "MM04-q1",
        prompt: "Using (a − d)(a + d) + d², how do you square 67?",
        options: [
          "(70 × 64) + 9 = 4,489",
          "(70 × 64) − 9 = 4,471",
          "(60 × 74) + 9 = 4,449",
          "(70 × 67) + 9 = 4,699",
        ],
        answer: "(70 × 64) + 9 = 4,489",
        explanation: "d = 3 takes 67 up to 70 and down to 64. 70 × 64 = 4,480; add d² (9) → 4,489.",
      },
      {
        id: "MM04-q2",
        prompt: "What are the first 4 repeating digits of 3/7?",
        options: [".3714", ".4285", ".5714", ".2857"],
        answer: ".4285",
        explanation: "3 × .14 = .42, jumping straight to '4' on the 142857 wheel → .428571…",
      },
      {
        id: "MM04-q3",
        prompt: "Which quick test proves 2,415 is divisible by 7?",
        options: [
          "Sum of digits equals 12",
          "241 − 2(5) = 231, then 23 − 2(1) = 21 (multiple of 7)",
          "Last two digits (15) are odd",
          "Alternating sum 2 − 4 + 1 − 5 = −6",
        ],
        answer: "241 − 2(5) = 231, then 23 − 2(1) = 21 (multiple of 7)",
        explanation: "For 7, double the last digit and subtract from the remaining prefix repeatedly until you hit 0 or a known multiple of 7.",
      },
    ],
    feynmanPrompt: "In 2 plain sentences, explain why (a − d)(a + d) + d² lets you square any 2-digit number using only 2×1 multiplication—and how to find any n/7 decimal.",
    practiceLinks: [
      {
        label: "Sprint Tier 3: Squares, Div & Mod-9",
        desc: "2-digit squaring, 3÷1 division, and casting out nines.",
        target: { subMode: "sprints", tier: 3, guidedSteps: true },
      },
      {
        label: "Divisibility & Decimals 60s Blitz",
        desc: "New drill! Instant divisibility rules, /7 wheel, /11 pairs.",
        target: { subMode: "blitz", blitzMode: "divdec" },
      },
    ],
  },
  {
    id: "MM05",
    order: 5,
    pillar: "Defensive",
    title: "Defensive Math & Executive Guesstimation",
    subtitle: "Audit calculations in 2 seconds, switch percentages backwards, estimate √N, and run Rule of 72.",
    estimatedMinutes: 10,
    sources: [
      "Bill Handley — Speed Mathematics (Ch. 4, 16–17, 28–29)",
      "Arthur Benjamin — Secrets of Mental Math (Ch. 5–6)",
      "Peter Hollins — Painless Mental Math (Ch. 2–3)",
    ],
    bannerPath: "/assets/mentalism/math/mm05-banner.jpg",
    bannerMotif: "optical-loupe",
    mveRule: "Being fast is useless without a firewall. Run the 3-Gate Audit (Magnitude → Last Digit → Mod-9) on every high-stakes number, and remember x% of y = y% of x whenever a percentage looks ugly.",
    mentalModel: [
      "In boardrooms, negotiations, and everyday life, you rarely need 7 decimal places — you need an instant bullshit detector and tight ballpark accuracy. Hollins divides this into Defensive Math: verifying whether a quoted figure is even mathematically possible before you accept it.",
      "Casting Out Nines (digital roots) catches ~89% of arithmetic errors in two seconds by throwing away 9s (every digit summing to 9 becomes 0). Adding Casting Out Elevens (alternating digit sums) catches transposition errors where someone swaps two adjacent digits like 74 vs 47 — catching nearly 99% of errors combined.",
      "For live executive fluency, pairing the 10% / 5% / 1% split with Percentage Switching (x% of y = y% of x), Divide-and-Average square roots, and the Rule of 72 turns you into the sharpest quantitative mind at any table.",
    ],
    sections: [
      {
        heading: "1. The 4-Gate Defensive Audit (Catching Bad & Swapped Numbers)",
        prose: "Audit any suspicious sum or product from cheapest to sharpest — Magnitude, Last Digit, Mod-9, and Mod-11 — turning your brain into a 2-second arithmetic firewall.",
        paragraphs: [
          "Audit any suspicious sum or product from cheapest to sharpest — Magnitude, Last Digit, Mod-9 (Casting Out Nines), and Mod-11 (Casting Out Elevens). Imagine four security gates lined up in sequence: most sloppy errors crash into Gate 1 or Gate 2 before you even touch a sum.",
          "Gate 3 (Mod-9) catches roughly 89% of remaining slips because every base-10 place value (1, 10, 100, 1,000…) leaves remainder 1 when divided by 9. That means replacing a number with the sum of its digits preserves its exact remainder mod 9! Drop any 9s (or pairs adding to 9 like 2+7) as you scan. One blind spot remains: Mod-9 cannot detect a swapped pair of adjacent digits (like writing 1,962 instead of 1,692) because swapping doesn't change the sum of digits!",
          "Gate 4 (Mod-11) slams that exact loophole shut. Because alternating powers of 10 flip between +1 and −1 modulo 11 (1 ≡ +1, 10 ≡ −1, 100 ≡ +1, 1,000 ≡ −1), subtracting alternating digits catches ANY adjacent digit swap immediately — catching nearly 99% of arithmetic errors combined.",
        ],
        visualId: "defensive-gates-visual",
        visualizeCue: "Picture four glowing metal detectors inside your mind: Magnitude (rough size), Last Digit (ones snap), Mod-9 (drop every 9), and Mod-11 (alternating zig-zag + − + − to catch swapped twins).",
        workedExamples: [
          {
            problem: "Check: Is 91 × 18 = 1,538?",
            steps: [
              "Gate 1 (Magnitude): ≈ 90 × 20 = 1,800 (1,538 is slightly low, worth checking).",
              "Gate 2 (Last Digit): 1 × 8 = 8 (matches 8 — passes!).",
              "Gate 3 (Mod-9): dr(91)=1, dr(18)=9 (or 0). Product root MUST be 9/0. Sum of 1,538 = 1+5+3+8 = 17 → 8 ≠ 9. BUSTED! (Exact: 1,638.)",
            ],
          },
          {
            problem: "Mod-11 Transposition Trap: Is 47 × 36 = 1,962?",
            steps: [
              "Gates 1–3 ALL PASS! Magnitude ≈ 1,800, Last Digit 7×6 ends in 2, Mod-9: 36 is a multiple of 9 and 1+9+6+2 = 18 (also a multiple of 9!).",
              "Gate 4 (Mod-11): right-to-left alternating sum of 1,962 → (2+9) − (6+1) = 11 − 7 = 4.",
              "Check factors mod 11: 47 → 7−4 = 3; 36 → 6−3 = 3; 3 × 3 = 9 ≠ 4! BUSTED!",
              "Exact answer 1,692: (2+6) − (9+1) = 8 − 10 = −2 ≡ +9 (mod 11). Exact match!",
            ],
            mentalScreenNote: "In real life, swapped digits are the #1 human typo on spreadsheets and checks. Mod-11 spots them effortlessly without redoing the multiplication.",
          },
        ],
      },
      {
        heading: "2. Switching Percentages & Everyday Executive Math",
        prose: "Percentages are commutative! Whenever x% of y looks messy, flip it to y% of x.",
        paragraphs: [
          "Percentages are commutative because 'percent' simply means 'divided by 100'. Therefore x × (y/100) and y × (x/100) multiply the exact same three numbers in a different order! Whenever you face an ugly percentage of a friendly number (like 68% of 25, or 16% of 50), flip it instantly in your head to 25% of 68 or 50% of 16.",
          "For messy real-world percentages like 18% of 240, stack the universal 10% / 5% / 1% building blocks: slide the decimal left once for 10% (24), double it for 20% (48), and shave off two 1% slices (2 × 2.4 = 4.8) → 43.2. Notice how rounding UP to 20% and subtracting 2% feels far cleaner than adding 10% + 5% + 1% + 1% + 1%.",
          "Pair that with the Rule of 72 (72 ÷ annual growth % ≈ years to double — works cleanly between 4% and 15%) and the 2,000-hour Salary Rule (drop three zeros and halve, or double and add three zeros) to make instant boardroom estimates.",
        ],
        visualizeCue: "Picture a reversible tile with '68% of 25' painted on the front. Physically flip the tile over so it reveals '25% of 68' — one clean cut into four quarters: 17.",
        formula: "x% of y = y% of x   ·   Double Time ≈ 72 ÷ rate%",
        workedExamples: [
          {
            problem: "68% of 25  and  16% of 50",
            steps: [
              "68% of 25 → flip to 25% of 68 = 68 ÷ 4 = 17.",
              "16% of 50 → flip to 50% of 16 = 8.",
            ],
          },
          {
            problem: "Hourly ↔ Annual Wage, Tips & Tax",
            steps: [
              "Annual → Hourly: drop last 3 digits, divide by 2 ($80,000 → 80 ÷ 2 = $40/hr).",
              "Hourly → Annual: double and add 3 zeros ($35/hr ≈ $70,000/yr).",
              "15% tip: move decimal left once (10%) + add half of that (5%).",
              "Rule of 72: years to double = 72 ÷ annual growth % (at 8%, doubles in 9 yrs).",
            ],
          },
        ],
      },
      {
        heading: "3. Divide-and-Average Square Roots & Unit Conversions",
        prose: "One pass of Heron's Divide-and-Average method estimates any non-square root to within ~1% mentally.",
        paragraphs: [
          "One pass of Heron's Divide-and-Average method estimates any non-square root to within ~1% mentally. Pick the closest clean square you know (g² near N), divide N ÷ g, and average the two numbers together.",
          "Why does averaging g and N/g ALWAYS land slightly HIGH (never low)? Picture a rectangle whose area is N with sides g and N/g. The true square root √N is the side of a PERFECT square with that exact same area. Whenever you average two unequal numbers (the arithmetic mean), it always sits slightly above their geometric mean √(g × N/g) = √N! So if you know your estimate landed a whisper high, you can shave off a tiny sliver for uncanny accuracy — e.g., 8.375 → ~8.37 (actual √70 = 8.3666).",
        ],
        formula: "√N ≈ (g + N/g) ÷ 2   (always lands a whisper HIGH)",
        workedExamples: [
          {
            problem: "Estimate √70",
            steps: [
              "Closest square below 70 is 64 (g = 8).",
              "Divide: 70 ÷ 8 = 8.75.",
              "Average 8 and 8.75 → 8.375 (remember: slightly high! True √70 ≈ 8.367 — accurate to 0.1%!).",
            ],
          },
          {
            problem: "Celsius ↔ Fahrenheit & Miles ↔ km",
            steps: [
              "°C → °F quick: ×2 + 30 (exact: ×1.8 + 32). °F → °C: −30 ÷ 2.",
              "Miles → km: +60% (add half + 10%). km → miles: −40% (subtract half, add 10%).",
            ],
          },
        ],
        watchOut: "Don't blindly round Heron's result up — it already overshoots true √N slightly, especially when your starting guess g is far from √N.",
      },
    ],
    microChecks: [
      {
        id: "MM05-q1",
        prompt: "Someone claims 47 × 36 = 1,792. Which Defensive Gate catches it fastest?",
        options: [
          "Magnitude — it should be over 5,000",
          "Last Digit — 7 × 6 ends in 2, so it fails",
          "Mod-9 — 36 has digital root 9, so answer must be divisible by 9, but 1+7+9+2 = 19 (root 1)",
          "It is completely correct",
        ],
        answer: "Mod-9 — 36 has digital root 9, so answer must be divisible by 9, but 1+7+9+2 = 19 (root 1)",
        explanation: "Units digit matches (2) and magnitude is plausible (~1,800), but 36 is a multiple of 9 and 1,792 sums to 19 (fails Mod-9!). True answer: 1,692.",
      },
      {
        id: "MM05-q2",
        prompt: "What is 84% of 25 using Percentage Switching?",
        options: ["19", "21", "22", "24"],
        answer: "21",
        explanation: "84% of 25 = 25% of 84 = 84 ÷ 4 = 21.",
      },
      {
        id: "MM05-q3",
        prompt: "At a steady 6% annual return, roughly how many years does money take to double (Rule of 72)?",
        options: ["8 years", "10 years", "12 years", "15 years"],
        answer: "12 years",
        explanation: "72 ÷ 6 = 12 years.",
      },
    ],
    feynmanPrompt: "In 2 plain sentences, explain what Casting Out Nines catches vs. misses, and demonstrate why x% of y = y% of x saves effort.",
    practiceLinks: [
      {
        label: "Defensive Error-Catcher Lab",
        desc: "New lab! Audit sums/products across all 3 gates under speed.",
        target: { subMode: "labs", labMode: "defensive" },
      },
      {
        label: "Executive Percentages 60s Blitz",
        desc: "Live 10% / 5% / 1% and switched percentage sprints.",
        target: { subMode: "blitz", blitzMode: "percentages" },
      },
      {
        label: "Executive Estimation 60s Blitz",
        desc: "New drill! √N estimates, Rule of 72, salaries, and °C/°F.",
        target: { subMode: "blitz", blitzMode: "estimation" },
      },
    ],
  },
  {
    id: "MM06",
    order: 6,
    pillar: "Entertaining",
    title: "The Mentalist's Calendar: Doomsday (1900–2099)",
    subtitle: "Name the exact day of the week for any birthday or historical date in under 6 seconds.",
    estimatedMinutes: 12,
    sources: [
      "Arthur Benjamin — Secrets of Mental Math (Ch. 9, Day for Any Date)",
      "John Conway's Doomsday Algorithm (aligned with Forge Tier 4)",
    ],
    bannerPath: "/assets/mentalism/math/mm06-banner.jpg",
    bannerMotif: "astrolabe-dial",
    mveRule: "Every year has ONE weekday — its Doomsday — shared by 4/4, 6/6, 8/8, 10/10, 12/12, 9/5, 5/9, 7/11, 11/7, and Pi Day (3/14). Find the year's Doomsday, then step from the nearest month anchor.",
    mentalModel: [
      "Conway's Doomsday algorithm is the most practical stage feat in all of mentalism: people rarely ask you to multiply 78 × 43 in a café, yet dates come up every single day. Instead of computing 365-day offsets from scratch, you exploit a calendar invariant: twelve famous dates ALWAYS land on the exact same weekday inside any given year.",
      "Number the days 0 = Sunday through 6 = Saturday (matching the exact 0–6 keyboard hotkeys in Sprint Tier 4 and Calendar Blitz!). Every year's Doomsday comes from adding four tiny numbers modulo 7: the Century Anchor (1900s = 3 Wed, 2000s = 2 Tue), the number of dozens in yy, the remainder, and how many 4s fit inside that remainder.",
      "Once you lock the year's Doomsday, you only ever count a few days forward or backward from that month's anchor date — and never forget the Leap-Year exception for January (1/4 instead of 1/3) and February (2/29 instead of 2/28).",
    ],
    sections: [
      {
        heading: "1. The Three Building Blocks (Weekday Keys, Century & Month Anchors)",
        prose: "Memorize 0–6 weekday keys, the Century Anchors (1800s=Fri, 1900s=Wed, 2000s=Tue, 2100s=Sun), and the classic mnemonics for all 12 months:",
        paragraphs: [
          "Memorize 0–6 weekday keys (0=Sunday through 6=Saturday), the repeating 400-year Century Anchor cycle, and the classic mnemonics for all 12 months. Why does the Gregorian calendar repeat completely every 400 years? Because every 400 years holds exactly 146,097 days — an exact multiple of 7! That means centuries cycle endlessly through four anchors: 1800s = Friday (5), 1900s = Wednesday (3), 2000s = Tuesday (2), and 2100s = Sunday (0).",
          "Once you know a year's single Doomsday weekday, picture a 12-spoke clock wheel where every month has one pinned anchor date that lands on that exact weekday. You NEVER have to count how many days are in April, June, or September again — just step forward or backward a few days from that month's spoke.",
          "Notice the symmetry of why the Gregorian leap-year rule skips 1900 but keeps 2000: Earth orbits in ~365.2422 days, NOT 365.25. Adding a leap day every 4 years slightly overshoots, so the calendar drops three leap days every 400 years (skipping century years 1700, 1800, 1900, 2100 — while keeping 1600, 2000, 2400). That tiny tweak is the exact reason 1900 → Jan 3 (common) while 2000 → Jan 4 (leap)!",
        ],
        visualId: "doomsday-wheel-visual",
        visualizeCue: "Spin the 12-Month Anchor Wheel above and flip between Common and Leap Year. Watch ONLY January (3 → 4) and February (28 → 29) budge — all ten other months sit welded in place forever.",
        workedExamples: [
          {
            problem: "Easy Month-Anchor Mnemonics (All 12 Months)",
            steps: [
              "Even months (4–12): 4/4 · 6/6 · 8/8 · 10/10 · 12/12 (identical month & day!).",
              "Working 9-to-5 at 7-Eleven: 9/5 · 5/9 · 7/11 · 11/7.",
              "March: Pi Day → 3/14 (3.14 — easy to remember even in a noisy room).",
              "Jan & Feb: Common year 1/3 & 2/28 · Leap year 1/4 & 2/29 ('3 years out of 4 it's Jan 3; in the 4th year it's Jan 4!').",
            ],
          },
        ],
      },
      {
        heading: "2. Computing the Year's Doomsday (12-Year Dozen Ladder & Two Methods)",
        prose: "For the last two digits yy of any year (1900–2099), both the Dozens Rule and Odd+11 Shortcut produce the exact same weekday index modulo 7:",
        paragraphs: [
          "Why does every jump of 12 years add EXACTLY +1 day to Doomsday? Count it visually: 12 regular years add 12 days, plus 3 leap years add 3 more days = 15 days total. Subtract two full weeks (14) and you are left with +1! That single fact compresses an entire century into a tiny 12-year ladder you can recite in 3 seconds: 00 = +0, 12 = +1, 24 = +2, 36 = +3, 48 = +4, 60 = +5, 72 = +6, 84 = +0 (7 mod 7), 96 = +1!",
          "With that ladder memorized, computing any year takes almost zero division. Suppose you hear 1988: grab the nearest rung below (84 = +0), count the gap (4 years), add leap years inside that gap (1), and add the century anchor (1900s = 3). Total = 3 + 0 + 4 + 1 = 8 → mod 7 = 1 (Monday)!",
          "For practice speed, also keep Method B (Odd+11) in your pocket — many stage mentalists love it because you never divide by 12 at all, only by 2.",
        ],
        visualizeCue: "Picture a staircase with landings every 12 years: 00 (step 0), 12 (step 1), 24 (step 2), 36 (step 3), 48 (step 4), 60 (step 5), 72 (step 6), 84 (back to ground 0!), 96 (step 1).",
        formula: "Year Doomsday = (Century + ⌊yy/12⌋ + (yy mod 12) + ⌊(yy mod 12)/4⌋) mod 7",
        workedExamples: [
          {
            problem: "Method A — Dozens Rule for 1969 (Century = 3 Wed)",
            steps: [
              "yy = 69. Nearest ladder rung: 60 (5 dozens!). Remainder? 9. How many 4s in 9? 2.",
              "Add Century + 5 + 9 + 2 = 3 + 5 + 9 + 2 = 19.",
              "Mod 7 (subtract 14): 19 − 14 = 5 → Friday! (1969's Doomsday is Friday.)",
            ],
          },
          {
            problem: "Method B — Odd+11 Shortcut for 1969",
            steps: [
              "Start with yy = 69. Odd? Add 11 → 80. Divide by 2 → 40.",
              "Even, leave as 40. Subtract mod 7 (35) → 5.",
              "Negate from 7: 7 − 5 = 2. Add Century (3): 3 + 2 = 5 → Friday!",
            ],
            mentalScreenNote: "Pick whichever method clicks faster in your head — Dozens is used in the Tier 4 Guided Steps breakdown.",
          },
        ],
      },
      {
        heading: "3. Full Worked Date: Apollo 11 & Century Leap-Year Edge Cases",
        prose: "Chain Year Doomsday → Month Anchor → Day offset in under five seconds, keeping your inner voice completely calm.",
        paragraphs: [
          "On stage, convert a birthday or historic date in three clean beats: lock the Year Doomsday onto a single finger (use MM00's Rule of Thumb!), grab the Month Anchor spoke, and slide the difference modulo 7. If the day is far from the anchor (say July 28 vs 7/11 = +17), subtract 14 immediately so you only move +3 days.",
          "Before announcing ANY January or February date, run a half-second leap-year check: is yy divisible by 4? If it's a century year ending in '00' (like 1900 or 2000), only treat it as a leap year if divisible by 400 (so 2000 YES, 1900 NO, 2100 NO).",
        ],
        workedExamples: [
          {
            problem: "July 20, 1969 (Apollo 11 Moon Landing)",
            steps: [
              "1969 Doomsday = Friday (5) (park '5' on your finger!).",
              "July anchor = 7/11 (7-Eleven).",
              "Offset: 20 − 11 = +9 days → subtract 7 → +2 days.",
              "Friday (5) + 2 = 7 → 0 = Sunday!",
            ],
          },
          {
            problem: "Leap-Year Trap: January 1, 2000 vs. January 1, 1900",
            steps: [
              "2000 IS divisible by 400 → LEAP! Century Anchor = Tue (2), yy = 0 → Doomsday = Tue (2). Anchor = Jan 4. Offset: 1 − 4 = −3 → Tue (2) − 3 ≡ 6 = Saturday!",
              "1900 is NOT divisible by 400 → COMMON! Century Anchor = Wed (3), yy = 0 → Doomsday = Wed (3). Anchor = Jan 3. Offset: 1 − 3 = −2 → Wed (3) − 2 = 1 = Monday!",
            ],
          },
        ],
        watchOut: "Century years like 1900 and 2100 are NOT leap years (only multiples of 400 like 2000 are). Double-check Jan/Feb dates — that single oversight causes 70% of Calendar misses.",
      },
    ],
    referenceTable: {
      caption: "Complete Doomsday Anchor Table (0=Sun · 1=Mon · 2=Tue · 3=Wed · 4=Thu · 5=Fri · 6=Sat)",
      headers: ["Month", "Common Day", "Leap Day", "Mnemonic"],
      rows: [
        ["January", "Jan 3", "Jan 4", "3 of 4 years Jan 3; leap year Jan 4"],
        ["February", "Feb 28", "Feb 29", "Last day of February"],
        ["March", "Mar 14", "Mar 14", "Pi Day (3/14)"],
        ["Apr / Jun / Aug / Oct / Dec", "4 / 6 / 8 / 10 / 12", "same", "Matching even pairs (4/4…12/12)"],
        ["May / Sep", "May 9 / Sep 5", "same", "Working 9-to-5 (5/9, 9/5)"],
        ["Jul / Nov", "Jul 11 / Nov 7", "same", "at 7-Eleven (7/11, 11/7)"],
      ],
    },
    microChecks: [
      {
        id: "MM06-q1",
        prompt: "What are the Century Anchors for the 1900s and 2000s?",
        options: [
          "1900s = Tuesday (2) · 2000s = Wednesday (3)",
          "1900s = Wednesday (3) · 2000s = Tuesday (2)",
          "1900s = Friday (5) · 2000s = Tuesday (2)",
          "1900s = Sunday (0) · 2000s = Wednesday (3)",
        ],
        answer: "1900s = Wednesday (3) · 2000s = Tuesday (2)",
        explanation: "Memorize '1900 = Wed (3), 2000 = Tue (2)' — every century steps back cleanly (1800=Fri, 1900=Wed, 2000=Tue, 2100=Sun).",
      },
      {
        id: "MM06-q2",
        prompt: "What is the Doomsday anchor date for February in a leap year (e.g., 2024)?",
        options: ["Feb 28", "Feb 29", "Feb 14", "Feb 1"],
        answer: "Feb 29",
        explanation: "Always the last day of February: Feb 28 in common years, Feb 29 in leap years.",
      },
      {
        id: "MM06-q3",
        prompt: "2026 has Doomsday = Saturday (6). Using November's anchor (11/7), what day is November 14, 2026?",
        options: ["Friday", "Saturday", "Sunday", "Monday"],
        answer: "Saturday",
        explanation: "14 − 7 = +7 days ≡ 0 mod 7, so November 14 shares the exact Doomsday: Saturday!",
      },
    ],
    feynmanPrompt: "In 2 plain sentences, explain how the Year Doomsday formula combines with the 12 month anchors—and why January/February shift in leap years.",
    practiceLinks: [
      {
        label: "Calendar Anchor Micro-Drills",
        desc: "New lab! Drill Month Anchors and Year Doomsday in isolation first.",
        target: { subMode: "labs", labMode: "calendar-anchors" },
      },
      {
        label: "Sprint Tier 4: Mentalist's Calendar",
        desc: "20 dates (1900–2099), keyboard hotkeys 0–6 (Gate: ≥90%, <6.0s).",
        target: { subMode: "sprints", tier: 4, guidedSteps: true },
      },
      {
        label: "Calendar 60s Speed Blitz",
        desc: "Memoriad-style rapid weekday hits using keys 0–6.",
        target: { subMode: "blitz", blitzMode: "calendar" },
      },
    ],
  },
  {
    id: "MM07",
    order: 7,
    pillar: "Entertaining",
    title: "Mathemagic & Stage Performance Feats",
    subtitle: "Cube roots, exact 2-digit square roots, any-sum 4×4 magic squares, Fibonacci sums, and 1089.",
    estimatedMinutes: 12,
    sources: [
      "Arthur Benjamin — Secrets of Mental Math (Ch. 9, Presto-digit-ation)",
      "Arthur Benjamin — Proofs That Really Count (Fibonacci & Identities)",
      "Ellipsis CM08 — Puzzle vs. Wonder Presentation Discipline",
    ],
    bannerPath: "/assets/mentalism/math/mm07-banner.jpg",
    bannerMotif: "magic-square",
    mveRule: "Never announce a stage feat the instant you finish computing. Pause a beat, keep your eyes warm on the room, and present the result as Wonder — never as a smug arithmetic puzzle (CM08).",
    mentalModel: [
      "Stage-caliber calculation feats feel impossible to audiences because humans underestimate how aggressively arithmetic collapses once you know a structural invariant. A 6-digit cube root sounds terrifying until you realize only ten cubes exist (1³–10³) and every single last digit maps uniquely!",
      "Similarly, Arthur Benjamin's 4×4 pan-magic square lets a volunteer pick ANY target sum N ≥ 34 and point to squares in ANY random order while you fill them instantly — powered by one base-34 square and a simple division by 4.",
      "From CM08 (Architecture of Wonder): if you rush or explain how simple the rule is, you convert wonder back into a solved puzzle. Slow your cadence right before the reveal and let the audience's own checking do the emotional heavy lifting.",
    ],
    sections: [
      {
        heading: "1. Instant 2-Digit Cube Roots (∛) & Exact Square Roots (√)",
        prose: "For exact cubes (11³–99³), split off the last 3 digits. The left chunk brackets the tens digit between consecutive cubes (1³–9³); the last digit gives the ones digit instantly via a 1-to-1 map (only 2↔8 and 3↔7 swap!). For exact 2-digit squares, compare against the midpoint x5².",
        paragraphs: [
          "For exact cubes (11³–99³), split off the last 3 digits and glance ONLY at the two bookends. The left chunk brackets the tens digit between consecutive cubes (1³=1, 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 7³=343, 8³=512, 9³=729). The very last digit gives the ones digit instantly because cubing scrambles every last digit into a unique 1-to-1 code: 0, 1, 4, 5, 6, and 9 stay identical, while ONLY two pairs trade places (2↔8 and 3↔7). You never touch the middle digits at all!",
          "Exact 2-digit square roots work the same way, except squaring creates two possible ones digits (because 3²=9 and 7²=49 both end in 9; 2² and 8² both end in 4; 1² and 9² both end in 1; 4² and 6² both end in 6). To break the tie in half a second, compare the full 4-digit square against the midpoint ending in 5 (e.g., 85² = 8×9|25 = 7,225). Larger than the midpoint picks the bigger candidate; smaller picks the smaller candidate.",
          "Both feats look devastatingly complex to audiences because they hear a 6-digit number like 314,432 and watch you produce 68 in two seconds. Keep your face completely still while spotting the cube bracket, pause one deliberate beat after finishing, and invite them to multiply 68 × 68 × 68 themselves.",
        ],
        visualId: "mathemagic-visual",
        visualizeCue: "Picture two glowing neon trade arcs connecting the last digits: 2 ↔ 8 and 3 ↔ 7. Every other digit sits motionless on its own pedestal. For exact √, picture a seesaw balanced at x5².",
        workedExamples: [
          {
            problem: "∛314,432 (cube root)",
            steps: [
              "Drop last 3 digits → 314. Lies between 6³ (216) and 7³ (343) → tens digit is 6.",
              "Last digit is 2. Swap rule (2↔8): ones digit is 8.",
              "Answer: 68! (Check: 68³ = 314,432.)",
            ],
          },
          {
            problem: "√7,569 (exact square root)",
            steps: [
              "Drop last 2 digits → 75. Lies between 8² (64) and 9² (81) → tens digit is 8.",
              "Ends in 9 → ones digit is 3 or 7 (since 3²=9 and 7²=49).",
              "Compare to midpoint 85² = 8×9|25 = 7,225. Since 7,569 > 7,225, pick the larger: 87!",
            ],
          },
        ],
        watchOut: "Both exact-digit shortcuts assume the audience actually squared or cubed a whole 2-digit integer on their calculator. Never attempt the exact-ending trick on a random non-square number — switch to Heron's Divide-and-Average (MM05) instead.",
      },
      {
        heading: "2. Benjamin's Any-Sum 4×4 Magic Square (N ≥ 34)",
        prose: "Memorize one pan-magic base square summing to 34. Every row, column, diagonal, 2×2 quadrant, center 2×2, AND four outer corners sums to 34 — and cells 13, 14, 15, 16 appear ONCE inside every single one of those groups!",
        paragraphs: [
          "Memorize one pan-magic base square summing to 34. Unlike an ordinary magic square where only rows, columns, and two diagonals match, Benjamin's square guarantees that ALL 16 magical groups sum to 34: 4 rows, 4 columns, 2 diagonals, 4 corner 2×2 quadrants, the center 2×2 box, and the 4 outer corners! Better yet, the four boosted cells (13, 14, 15, 16) are positioned like chess queens — exactly one of them lives inside every single group.",
          "To memorize the Base-34 layout in 90 seconds, look for the visual anchors instead of reading 16 loose numbers: first lock the four +q2 boost cells {14 at Row 1 Col 3, 13 at Row 2 Col 1, 16 at Row 3 Col 2, 15 at Row 4 Col 4} — notice they form a balanced diamond/knight-jump pattern with one per row and one per column. Next lock the four corners {8, 1, 10, 15} (check: 8+1+10+15 = 34!), then notice the descending pair chains: 12-11-10-9 and 1-2-3-4 weave cleanly diagonally.",
          "Stage Patter (CM08 Wonder Discipline): when a volunteer calls out a target like 67, never blurt 'Okay, subtract 34, divide by 4!' Instead, smile, tell them to draw an empty 4×4 grid, and calmly let THEM pick any random empty square to fill first. Your hands fill it effortlessly while talking, turning pure arithmetic into apparent intuition. Build to the climax by circling the rows, columns, quadrants, and corners yourself as the room totals them aloud.",
        ],
        visualizeCue: "Trace the four highlighted boost cells (14, 13, 16, 15) in the interactive Base-34 grid above. Close your eyes and tap Row 1 Col 3 → Row 2 Col 1 → Row 3 Col 2 → Row 4 Col 4.",
        formula: "diff = N − 34   ·   q = ⌊diff ÷ 4⌋   ·   q2 = q + (diff mod 4)   ·   Add q2 to {13,14,15,16}, q to {1–12}",
        workedExamples: [
          {
            problem: "Build a 4×4 Magic Square summing to N = 67",
            steps: [
              "diff = 67 − 34 = 33.",
              "Divide by 4: 33 ÷ 4 = 8 remainder 1 → magic numbers are q = 8 and q2 = 9.",
              "For any cell whose base value is 1–12, add 8. For cells 13, 14, 15, or 16, add 9.",
              "Check top row [8,11,14,1] → [16,19,23,9] = 67! Every group of four sums to 67.",
            ],
            mentalScreenNote: "In the live Magic Square Builder lab, practice filling the 16 cells out of order just like on stage — and test N = 50, 67, and 85 until q/q2 pop out in 2 seconds.",
          },
          {
            problem: "Quick check for clean stage math: avoid repeats/negatives",
            steps: [
              "If a spectator names N < 34 (say 25), smile and say 'Give me something bigger — between 34 and 100 so the numbers get interesting!'",
              "Whenever diff mod 4 = 0 (like N = 50 → diff = 16 → q = 4, r = 0), every single cell just adds +4 — the fastest possible square!",
            ],
          },
        ],
      },
      {
        heading: "3. Fibonacci 10-Number Sum, 1089 & Missing-Digit Mind Read",
        prose: "Ask a volunteer to write any two single digits, then build a 10-number Fibonacci chain (each new number is the sum of the prior two). You can announce the grand total of all 10 numbers BEFORE they finish adding — it always equals the 7th number × 11 (use MM02!).",
        paragraphs: [
          "Ask a volunteer to write any two single digits, then build a 10-number Fibonacci chain (each new number is the sum of the prior two). You can announce the grand total of all 10 numbers BEFORE they finish adding — it always equals the 7th number × 11 (use MM02!). Why? Because the algebra collapses cleanly to 55a + 88b = 11(5a + 8b), and the 7th term is always 5a + 8b. Even while their calculator is still tapping plus, you write the answer face down.",
          "Two more bulletproof pocket feats use the exact same Mod-9 invariant from MM05. First, 1089: have someone pick any 3-digit number with unequal outer digits, reverse it, subtract smaller from larger (if 99, treat as 099), reverse that difference, and add → the result is ALWAYS 1,089 regardless of the starting number.",
          "Second, the Missing-Digit Mind Read: tell a spectator to write down any 4- or 5-digit number, scramble its digits into a second number, subtract smaller from larger, circle ONE non-zero digit of the difference, and read you the remaining digits in any order. Because subtracting two anagrams ALWAYS yields a multiple of 9, add the digits they read aloud, find how far you are from the next multiple of 9 — and name their exact hidden digit as if reading their mind! (Just instruct them never to circle a 0, since 0 and 9 look identical mod 9.)",
        ],
        workedExamples: [
          {
            problem: "Fibonacci 10-number chain starting 3, 5",
            steps: [
              "Chain: 3, 5, 8, 13, 21, 34, [55], 89, 144, 233.",
              "Take the 7th number (55) and multiply by 11: 55 × 11 = 605.",
              "Actual sum of all 10 numbers = 605! (Algebra: sum = 55a + 88b = 11(5a + 8b) = 11 × 7th term.)",
            ],
          },
          {
            problem: "Missing-Digit Mind Read (Mod-9 Anagram Trick)",
            steps: [
              "Spectator picks 7,429, scrambles to 2,974, subtracts: 7,429 − 2,974 = 4,455.",
              "They secretly circle one non-zero digit (say 5) and read aloud '4, 4, 5'.",
              "You cast out 9s: 4 + 4 + 5 = 13 → digital root 4.",
              "Distance to next multiple of 9: 9 − 4 = 5! Pause a beat, look into their eyes, and reveal '5'.",
            ],
          },
        ],
        watchOut: "Always specify 'circle any digit EXCEPT zero' for the Missing-Digit trick. If they read digits summing to an exact multiple of 9 (e.g., 18), the hidden digit is 9.",
      },
    ],
    referenceTable: {
      caption: "Base-34 Pan-Magic Square & Cube-Root Last-Digit Map",
      headers: ["Cubes (n³)", "Last-Digit Swap", "Base-34 Row", "Values (Bold = +q2)"],
      rows: [
        ["1³=1, 2³=8, 3³=27", "2 ↔ 8", "Row 1", "8 · 11 · **14** · 1"],
        ["4³=64, 5³=125, 6³=216", "3 ↔ 7", "Row 2", "**13** · 2 · 7 · 12"],
        ["7³=343, 8³=512, 9³=729", "All others stay same", "Row 3", "3 · **16** · 9 · 6"],
        ["10³=1,000", "(0→0, 1→1, 4→4, 5→5, 6→6, 9→9)", "Row 4", "10 · 5 · 4 · **15**"],
      ],
    },
    microChecks: [
      {
        id: "MM07-q1",
        prompt: "What is ∛19,683?",
        options: ["23", "27", "33", "37"],
        answer: "27",
        explanation: "19 lies between 2³ (8) and 3³ (27) → tens digit 2. Last digit 3 swaps with 7 → 27.",
      },
      {
        id: "MM07-q2",
        prompt: "For an exact 4-digit square 4,761, what is the square root?",
        options: ["61", "69", "71", "79"],
        answer: "69",
        explanation: "47 is between 6² (36) and 7² (49) → 60s. Ends in 1 → 61 or 69. Compare with 65² = 4,225; since 4,761 > 4,225, choose 69.",
      },
      {
        id: "MM07-q3",
        prompt: "To build Benjamin's 4×4 magic square summing to N = 85, what are the two magic numbers (q and q2)?",
        options: ["12 and 13", "12 and 15", "13 and 14", "10 and 15"],
        answer: "12 and 15",
        explanation: "diff = 85 − 34 = 51. 51 ÷ 4 = 12 remainder 3 → q = 12 (for 1–12) and q2 = 12 + 3 = 15 (for 13–16).",
      },
    ],
    feynmanPrompt: "In 2 plain sentences, explain why Benjamin's magic square only adds the remainder to cells 13–16, and how the 10-number Fibonacci sum collapses into ×11.",
    practiceLinks: [
      {
        label: "4×4 Magic Square Builder Lab",
        desc: "New interactive stage trainer! Solve any target sum N from 35–99.",
        target: { subMode: "labs", labMode: "magic-square" },
      },
      {
        label: "Cube Roots (∛) 60s Blitz",
        desc: "Instant 2-digit cube roots from 11³–99³.",
        target: { subMode: "blitz", blitzMode: "cuberoot" },
      },
      {
        label: "Exact Square Roots (√) 60s Blitz",
        desc: "New drill! Bracket + x5² midpoint comparison under clock.",
        target: { subMode: "blitz", blitzMode: "squareroot" },
      },
    ],
  },
  {
    id: "MM08",
    order: 8,
    pillar: "Mastery",
    title: "Working-Memory Offloading & Dual-Task Mastery",
    subtitle: "Park 3-digit square chunks in PAO images, survive interference, and conquer Tier 5 + the 3 Bosses.",
    estimatedMinutes: 10,
    sources: [
      "Arthur Benjamin — Secrets of Mental Math (Ch. 7–8)",
      "Bill Handley — Speed Mathematics (Ch. 25–27)",
      "Ellipsis CM00 (00–99 PAO & Major System)",
    ],
    bannerPath: "/assets/mentalism/math/mm08-banner.jpg",
    bannerMotif: "twin-pillars",
    mveRule: "Don't cram intermediate products into your phonological loop. Translate the leading chunk of a big square into a Major/PAO image on your Mental Screen, finish the small square cleanly, then decode and pronounce.",
    mentalModel: [
      "When you try to square a 3-digit number like 314² or run arithmetic while reading a speaker's LAB filters live, the bottleneck is almost never math skill — it is phonological interference. Speaking the second calculation aloud in your head wipes out the first number you were trying to remember.",
      "Arthur Benjamin solves this by pairing calculation with the exact Major / Phonetic System taught in CM00. Park the thousands chunk as a concrete word or PAO character (e.g., 98 → 'bee/hive' or your PAO Person 98), let your arithmetic channel square the tiny offset d² cleanly (14² = 196), then pull the image back down and fuse them into 98,596.",
      "This is the capstone bridge between Memory Palace and Math Forge: once visual offloading handles the holding tank, your executive bandwidth stays free to observe posture, detect squelches, and read LAB filters during Tier 5 Dual-Task and the 3-Shield Boss Gauntlet.",
    ],
    sections: [
      {
        heading: "1. Squaring 3-Digit Numbers with PAO / Major Parking",
        prose: "Round a 3-digit number a to the nearest hundred (distance d), multiply (a − d)(a + d), park the leading chunk as a vivid image (NOT a verbal chant!), square d, and recombine.",
        paragraphs: [
          "Round a 3-digit number a to the nearest hundred (distance d), multiply (a − d)(a + d), park the leading chunk as a vivid image (NOT a verbal chant!), square d, and recombine. Because the rounded factor ends in two zeros, the product always ends in '00' — turning a terrifying 3×3 multiplication into one simple 3×1 product plus a familiar 2-digit square.",
          "The reason most people crash on 314² is NOT multiplication difficulty. It is a verbal traffic jam inside the phonological loop: the moment your inner voice starts solving '14 squared is 196', it literally overwrites the sound of 'ninety-eight thousand four hundred'. By converting the leading digits into a silent Major/PAO image on your Mental Screen (visual memory lane), your inner voice is completely free to solve d² (arithmetic lane) without collision.",
          "Watch out for the cross-boundary carry edge case when d ≥ 32! Because 32² = 1,024 (over 1,000), it spills an extra +1 into the thousands place. Handle it calmly: park the thousands cleanly, announce or hold the thousands, solve d², and ONLY add the extra +1 thousand at the instant you fuse the two pieces together.",
        ],
        visualId: "pao-channel-visual",
        visualizeCue: "Picture two parallel highway lanes inside your head: the LEFT lane holds a frozen movie poster of your PAO character holding the parked digits. The RIGHT lane is a quiet audio booth solving d² alone.",
        formula: "a² = (roundBase × other) [PARK IN PAO] + d²",
        workedExamples: [
          {
            problem: "314² (standard clean merge)",
            steps: [
              "Distance d = 14 to 300. Pair: 300 × 328 = 98,400.",
              "PARK '984' (or PAO Person 98 holding '4') as a silent picture on your Mental Screen.",
              "Now free your math channel to square 14: 14² = 196 (from MM04: 10×18 + 16).",
              "Retrieve parked 98,400 + 196 → 98,596! (No carry into thousands.)",
            ],
            mentalScreenNote: "Using your own 00–99 PAO table from Memory Forge makes this zero-effort: see the Person performing the Action while your voice calmly solves 14².",
          },
          {
            problem: "467² (Hard Cross-Boundary Carry: d² ≥ 1,000!)",
            steps: [
              "Nearest hundred is 500 (d = 33). Pair: 500 × 434 = 217,000 (half of 434 = 217, add 000).",
              "PARK '217' thousand silently as a vivid PAO/Major anchor.",
              "Free your math channel for 33²: (30 × 36) + 9 = 1,089.",
              "Cross-boundary merge! Add the extra +1,000 into 217: 217,000 + 1,089 = 218,089!",
            ],
            mentalScreenNote: "Whenever d ≥ 32, expect the thousands digit to bump up by +1 (or +2 if d ≥ 45, e.g., 45² = 2,025). Pre-alerting yourself prevents announcing '217…' too early!",
          },
          {
            problem: "706² (zero-padding watch-out)",
            steps: [
              "d = 6 to 700. Pair: 700 × 712 = 498,400 (7×712 = 4,984).",
              "Park '49-84' visually, compute 6² = 36.",
              "Combine → 498,436.",
            ],
          },
        ],
        watchOut: "Never speak the parked thousands aloud when d ≥ 32 until you have checked whether d² ≥ 1,000 — otherwise you will say 'two hundred seventeen thousand… oops, eighteen thousand!'",
      },
      {
        heading: "2. Dual-Task Split Attention Protocol (Tier 5 & Stage Pacing)",
        prose: "In Tier 5 and live conversations, never attempt both tasks simultaneously inside the same second. Alternate crisp 2-second micro-snapshots:",
        paragraphs: [
          "In Tier 5 and live conversations, never attempt both tasks simultaneously inside the same second. The human brain does not run two conscious verbal streams in parallel — trying to hear a speaker's exact wording while multiplying 47 × 38 causes both channels to blur.",
          "Instead, use auditory-first time-slicing with crisp 2-second micro-snapshots. Freeze the incoming social cue into a visual snapshot first (never repeat their words mentally). Once that snapshot sits safely on your Mental Screen, dive cleanly into uninterrupted left-to-right arithmetic. When you surface with the answer, glance back at the frozen picture and read off both.",
          "If a number ever slips under stage pressure, use calm recovery patter: repeat the spectator's original problem slowly ('Hold on — you gave me 467… let me double-check every digit on my screen'), lock eye contact warmly, and recompute cleanly. Audiences mistake a composed pause for genuine concentration — never panic or rush out a guess.",
        ],
        visualizeCue: "Before reading a Dual-Task prompt, imagine pressing a camera shutter on the LAB cue first, dropping the photo onto a corkboard, then turning completely toward your math chalkboard.",
        workedExamples: [
          {
            problem: "Live math + LAB cue sequence",
            steps: [
              "Beat 1 (Encode cue spatially): Drop the speaker's phrase into a vivid mental picture (e.g., a red alarm siren for 'Away From').",
              "Beat 2 (Solve math cleanly): Execute left-to-right arithmetic uninterrupted while the picture sits quietly on the corkboard.",
              "Beat 3 (Read off both): Pronounce the sum, glance back at the picture, decode the LAB filter.",
              "Beat 4 (Recovery patter if needed): Smile, calmly confirm the input aloud to buy 2 clean seconds, and run your Mod-9 gate before finalizing.",
            ],
          },
        ],
      },
      {
        heading: "3. Boss Gauntlet Readiness Checklist",
        prose: "The three 9-stage Boss Encounters test everything in the forge with only 3 shields:",
        paragraphs: [
          "The three 9-stage Boss Encounters are designed to simulate real performance stakes: mixed skills, zero warm-up hints, and only 3 shields before reset. Passing them proves you have moved beyond knowing rules in isolation to pulling the right tool reflexively under clock pressure.",
          "Treat each failed shield as a diagnostic signal rather than a verdict. If you lose a heart on a leap-year Doomsday or a 2×2 carry, go straight back to that single module's interactive visual diagram and run five calm, untimed Guided Steps before re-entering the Boss room.",
        ],
        workedExamples: [
          {
            problem: "Target mastery across all 3 bosses",
            steps: [
              "Clockmaker's Trial: T1–T3 arithmetic, complements, percentages, near-base, squares, 3÷1.",
              "Calendar Oracle: 1900s, 2000s, leap-year Doomsday + 2-digit Cube Roots.",
              "Grand Mentalist's Exam: Full-spectrum integration including Tier 5 Dual-Task cues.",
            ],
          },
        ],
      },
    ],
    microChecks: [
      {
        id: "MM08-q1",
        prompt: "Why does parking an intermediate product as a PAO/Major image beat silently repeating the digits?",
        options: [
          "Images multiply faster than digits",
          "Visual/episodic memory bypasses the phonological loop so new arithmetic doesn't overwrite it",
          "It removes the need to add d²",
          "It only works for even numbers",
        ],
        answer: "Visual/episodic memory bypasses the phonological loop so new arithmetic doesn't overwrite it",
        explanation: "Verbal rehearsal shares the exact same channel you use to compute the next step; parking a kinetic image isolates the two channels.",
      },
      {
        id: "MM08-q2",
        prompt: "In 314² = (300 × 328) + 14², what is the exact result?",
        options: ["98,496", "98,596", "98,796", "99,596"],
        answer: "98,596",
        explanation: "300 × 328 = 98,400; 14² = 196; 98,400 + 196 = 98,596.",
      },
      {
        id: "MM08-q3",
        prompt: "When handling a Tier 5 Dual-Task problem, what avoids channel collapse?",
        options: [
          "Stare at the math until you forget the cue",
          "Take a quick visual snapshot of the cue, solve the math cleanly, then read back both",
          "Chant both the cue words and the digits together",
          "Convert the LAB cue into a Doomsday date",
        ],
        answer: "Take a quick visual snapshot of the cue, solve the math cleanly, then read back both",
        explanation: "Time-slicing encoding (visual) and arithmetic (sequential) prevents phonological collisions.",
      },
    ],
    feynmanPrompt: "In 2 plain sentences, explain how PAO / Major parking prevents phonological interference during 3-digit squaring or live Dual-Task conversations.",
    practiceLinks: [
      {
        label: "3-Digit Squaring × PAO Parking Lab",
        desc: "New lab! Uses your saved PAO table + Major System hints live.",
        target: { subMode: "labs", labMode: "pao-3d-square" },
      },
      {
        label: "Sprint Tier 5: Dual-Task Split Attention",
        desc: "Tier 2–3 arithmetic paired with live LAB / Palace cues.",
        target: { subMode: "sprints", tier: 5 },
      },
      {
        label: "Open PAO × Math Bridge",
        desc: "Park 4- or 6-digit strings through live math interference.",
        target: { engineTab: "bridge" },
      },
      {
        label: "Challenge Boss Gauntlet",
        desc: "3-shield capstone exams combining speed math, calendar, and dual-task.",
        target: { engineTab: "boss" },
      },
    ],
  },
];

export const METHOD_CHEAT_CARDS = {
  "add-2d": {
    moduleId: "MM01",
    title: "Left-to-Right 2-Digit Addition",
    rule: "Hold the first number intact; absorb tens, then ones.",
    steps: [
      "Add the tens chunk of the second number to the full first number.",
      "Add the ones digit to that single running total.",
    ],
    example: "47 + 38 → 47 + 30 = 77 → 77 + 8 = 85.",
    trap: "Don't add tens and ones in separate piles — update one running total.",
  },
  "sub-2d": {
    moduleId: "MM01",
    title: "Left-to-Right 2-Digit Subtraction",
    rule: "Subtract tens then ones — or round UP and refund the gap.",
    steps: [
      "If the subtrahend ends in 7–9, round it UP to the next ten.",
      "Subtract the clean ten, then add back the rounding amount.",
    ],
    example: "82 − 39 → 82 − 40 = 42 → +1 = 43.",
    trap: "When rounding UP, remember to ADD back the difference — never subtract twice.",
  },
  "add-3d": {
    moduleId: "MM01",
    title: "Left-to-Right 3-Digit Addition",
    rule: "Feed hundreds → tens → ones into one live total.",
    steps: [
      "First number + hundreds chunk.",
      "Running total + tens chunk (let carries flow forward immediately).",
      "Running total + ones digit.",
    ],
    example: "538 + 376 → 838 → 908 → 914.",
    trap: "Drop the original two numbers mentally the instant each chunk is absorbed.",
  },
  "sub-3d": {
    moduleId: "MM01",
    title: "Left-to-Right 3-Digit Subtraction",
    rule: "Subtract hundreds → tens → ones, OR round UP to a clean hundred.",
    steps: [
      "If close to a hundred (e.g., 487 → 500), subtract 500 then add back the 100-complement (13).",
      "Otherwise subtract hundreds, then tens, then ones sequentially.",
    ],
    example: "632 − 487 → 632 − 500 = 132 → +13 = 145.",
    trap: "Check the sign of the refund: subtracting too much means adding the overshoot back.",
  },
  "mul-2x1": {
    moduleId: "MM03",
    title: "2×1 Left-to-Right Multiplication",
    rule: "Multiply tens first, then ones, and sum immediately.",
    steps: [
      "Compute (tens × b) first so magnitude locks in.",
      "Add (ones × b). For numbers ending in 8 or 9, try rounding UP instead.",
    ],
    example: "47 × 6 → 240 + 42 = 282.  Or 79 × 6 → 480 − 6 = 474.",
    trap: "Keep the tens chunk scaled (40×6 = 240, not 24!).",
  },
  "mul-3x1": {
    moduleId: "MM03",
    title: "3×1 Left-to-Right Multiplication",
    rule: "Build hundreds → + tens → + ones into one running sum.",
    steps: [
      "Compute hundreds × b.",
      "Add tens × b immediately (keep one running total).",
      "Add ones × b to finish.",
    ],
    example: "348 × 4 → 1,200 + 160 = 1,360 → +32 = 1,392.",
    trap: "Don't wait until all 3 products are finished to start adding them together.",
  },
  "ref-base": {
    moduleId: "MM03",
    title: "Handley's Reference-Number Method",
    rule: "a × b = (a + db) × B + (da × db)",
    steps: [
      "Pick a clean base B (10, 20, 50, or 100) near both numbers.",
      "Find signed offsets da = a − B and db = b − B.",
      "Cross-add (a + db), multiply by B, and add (da × db).",
    ],
    example: "104 × 97 (B=100): (104−3)×100 + (4×−3) = 10,100 − 12 = 10,088.",
    trap: "Same signs add (da×db > 0); mixed signs SUBTRACT (da×db < 0).",
  },
  "mul-2x2": {
    moduleId: "MM03",
    title: "General 2×2 Strategy Selection",
    rule: "Pick the lowest-friction weapon: Factor → Round-Up → Close-Together → Addition.",
    steps: [
      "Factoring: split one factor into single digits (e.g., 24 = 6×4) to chain 2×1 steps.",
      "Round-Up: if one ends in 8 or 9, multiply the next ten and subtract.",
      "Addition Split: split into tens + ones and add two 2×1 products.",
    ],
    example: "43 × 24 = 43 × 6 × 4 = 258 × 4 = 1,032.",
    trap: "Defaulting to Addition when factoring works creates unnecessary large sums.",
  },
  "square-2d": {
    moduleId: "MM04",
    title: "2-Digit Squaring",
    rule: "a² = (a − d)(a + d) + d²",
    steps: [
      "Find the shortest distance d (≤5) to the nearest multiple of 10.",
      "Move DOWN d and UP d, multiply that clean pair.",
      "Add d² (only ever 0, 1, 4, 9, 16, or 25!).",
    ],
    example: "46² (d=4): 50 × 42 + 16 = 2,100 + 16 = 2,116.",
    trap: "Always ADD d² — never subtract it when squaring.",
  },
  "div-3x1": {
    moduleId: "MM04",
    title: "3÷1 Left-to-Right Division",
    rule: "Peel off the largest tens multiple first, then divide the remainder.",
    steps: [
      "Find the biggest multiple of 10×divisor that fits under the dividend.",
      "Subtract to get the remaining chunk.",
      "Divide the remainder and add to the tens digit.",
    ],
    example: "468 ÷ 6 → 70×6 = 420, remainder 48 → 48÷6 = 8 → 78.",
    trap: "Verify mentally by reversing: quotient × divisor = dividend.",
  },
  "cast-9s": {
    moduleId: "MM05",
    title: "Casting Out Nines (Digital Root)",
    rule: "dr(a × b) ≡ dr(dr(a) × dr(b)) mod 9 (9 maps to 9; drop 9s freely).",
    steps: [
      "Sum digits of a repeatedly to a single digit (1–9); repeat for b.",
      "Multiply those two tiny roots.",
      "Reduce the product's digits to a single digit (1–9).",
    ],
    example: "47 × 32 → dr(47)=2, dr(32)=5 → 2×5=10 → root 1.",
    trap: "A passing Mod-9 check proves plausibility, not perfection — pair with Last Digit & Magnitude.",
  },
  "doomsday-1900s": {
    moduleId: "MM06",
    title: "Doomsday Calendar (1900s)",
    rule: "Century Anchor = Wednesday (3). Keys: 0=Sun .. 6=Sat.",
    steps: [
      "Year Doomsday = (3 + ⌊yy/12⌋ + (yy mod 12) + ⌊(yy mod 12)/4⌋) mod 7.",
      "Recall month anchor: 4/4, 6/6, 8/8, 10/10, 12/12 · 9/5, 5/9, 7/11, 11/7 · 3/14 · Jan 3(4*), Feb 28(29*).",
      "Add (day − anchor) mod 7 to the Year Doomsday.",
    ],
    example: "Jul 20, 1969: (3+5+9+2)=19≡5(Fri); 20−11=+9≡+2 → Sun(0).",
    trap: "1900 itself is NOT a leap year (not divisible by 400).",
  },
  "doomsday-2000s": {
    moduleId: "MM06",
    title: "Doomsday Calendar (2000s)",
    rule: "Century Anchor = Tuesday (2). Keys: 0=Sun .. 6=Sat.",
    steps: [
      "Year Doomsday = (2 + ⌊yy/12⌋ + (yy mod 12) + ⌊(yy mod 12)/4⌋) mod 7.",
      "Subtract month anchor from day (mod 7).",
      "Step forward/back from the Year Doomsday.",
    ],
    example: "Nov 14, 2026: 2026 Doomsday=Sat(6); anchor 11/7 → +7≡0 → Sat.",
    trap: "2000 IS a leap year (divisible by 400), so use Jan 4 and Feb 29.",
  },
  "doomsday-leap": {
    moduleId: "MM06",
    title: "Doomsday Leap-Year Jan & Feb",
    rule: "Only January and February shift in leap years: Jan 4 & Feb 29.",
    steps: [
      "Compute Year Doomsday normally (1900s=3, 2000s=2).",
      "In a leap year, switch Jan anchor from 3 → 4, and Feb anchor from 28 → 29.",
      "Add (day − anchor) mod 7.",
    ],
    example: "Jan 1, 2000: Doomsday=Tue(2); anchor=Jan 4 → 1−4=−3 → Sat(6).",
    trap: "Using Jan 3 on a leap year shifts your answer off by exactly one day.",
  },
  "dual-task": {
    moduleId: "MM08",
    title: "Dual-Task Split Attention",
    rule: "Snapshot the cue visually FIRST, calculate cleanly SECOND, decode BOTH.",
    steps: [
      "Turn the behavioral/LAB cue into a quick visual tag so it sits outside your math voice.",
      "Solve the arithmetic left-to-right uninterrupted.",
      "Announce answer + decode the cue tag.",
    ],
    example: "'Stop outages + checklist' → red stop-sign/clipboard image → solve math → Away From · Procedures.",
    trap: "Chanting the cue words while calculating collides in the phonological loop.",
  },
  "flash-anzan": {
    moduleId: "MM01",
    title: "Flash Anzan Running Sum",
    rule: "Update ONE silent visual total on each flash — stop narrating.",
    steps: [
      "Hold the previous total quietly in visual space.",
      "As the next number flashes, immediately replace the old total with the new one.",
      "For subtractions, jump down by tens first, then adjust ones.",
    ],
    example: "24 → +38 (54 → 62) → +19 (+20−1 = 81).",
    trap: "Repeating the old equation out loud causes instant lag on fast cadences.",
  },
  complements: {
    moduleId: "MM01",
    title: "Complements to 100 / 1,000 (Nikhilam)",
    rule: "All digits from 9, last non-zero digit from 10.",
    steps: [
      "Read left to right, subtracting each leading digit from 9.",
      "Subtract the final non-zero digit from 10.",
      "Copy any trailing zeros untouched.",
    ],
    example: "1,000 − 556 → (9−5)(9−5)(10−6) = 444.",
    trap: "Don't forget trailing zeros stay 0 — apply 'from 10' to the digit before them.",
  },
  percentages: {
    moduleId: "MM05",
    title: "Executive Percentages & Switching",
    rule: "Build from 10% / 5% / 1% — or flip x% of y = y% of x.",
    steps: [
      "10%: shift decimal left 1. 5%: halve 10%. 1%: shift left 2.",
      "For 12%, 15%, 18%, combine clean splits (15% = 10% + 5%).",
      "If the base is 20, 25, or 50, flip x% of y → y% of x.",
    ],
    example: "15% of 240 = 24 + 12 = 36.   68% of 25 = 25% of 68 = 17.",
    trap: "Keep decimal place-values tight before combining splits.",
  },
  calendar: {
    moduleId: "MM06",
    title: "Calendar 60s Blitz (Hotkeys 0–6)",
    rule: "Year Doomsday + (day − month anchor) mod 7. Press 0=Sun … 6=Sat.",
    steps: [
      "1900s = 3 (Wed), 2000s = 2 (Tue).",
      "Year Doomsday = (C + yy÷12 + rem + rem÷4) mod 7.",
      "Even months match (4/4..12/12); 9/5, 5/9, 7/11, 11/7; Pi Day 3/14; Jan 3(4*), Feb 28(29*).",
    ],
    example: "Mar 21, 2026: Sat(6) + (21−14) ≡ Sat(6).",
    trap: "Watch leap years in Jan/Feb (e.g., 2024, 2028, 2000).",
  },
  cuberoot: {
    moduleId: "MM07",
    title: "Instant 2-Digit Cube Roots (∛)",
    rule: "Drop last 3 digits → bracket with 1³–9³; last digit swaps 2↔8, 3↔7.",
    steps: [
      "Look at the thousands chunk to the left of the comma.",
      "Find which cube 1³–9³ is ≤ that chunk (gives tens digit).",
      "Last digit maps 1-to-1: 2↔8, 3↔7; all others stay identical.",
    ],
    example: "∛314,432 → 314 ∈ [216,343) → 6_; ends in 2 → 8 ⇒ 68.",
    trap: "Do NOT mix up 2↔8 and 3↔7 — notice each swapped pair sums to 10!",
  },
  shortcuts: {
    moduleId: "MM02",
    title: "The 7 Instant Pattern Shortcuts",
    rule: "Scan the structure FIRST before grinding arithmetic.",
    steps: [
      "×11: neighbor-add with carry · ×5: halve ×10 · ÷5: double ÷10.",
      "×99: (n−1) | (99−(n−1)) · n5² or same-tens/sum-10: t(t+1) | (a×b).",
      "Double & Halve: (a÷2)×(2b) · Diff of Squares: m² − d².",
    ],
    example: "47 × 53 = 50² − 3² = 2,491.",
    trap: "Zero-pad 1×9 as 09 in Ekadhikena (81 × 89 = 7,209).",
  },
  divdec: {
    moduleId: "MM04",
    title: "Divisibility Rules & Instant Decimals",
    rule: "Master 3/9 (sum), 4/8 (tail), 7 (rest−2×last), 11 (alt-sum) + /7 wheel 142857.",
    steps: [
      "/8: multiples of .125 · /9: repeat numerator · /11: multiply by 9 repeating pair.",
      "/7: start at the digit near n × .14 on the cycle 1-4-2-8-5-7.",
      "Divisible by 7: double last digit, subtract from prefix repeatedly.",
    ],
    example: "3/7 → 3×14=42 → .428571…",
    trap: "For 6, check BOTH even AND digit-sum ÷ 3.",
  },
  squareroot: {
    moduleId: "MM07",
    title: "Instant Exact 2-Digit Square Roots (√)",
    rule: "Bracket hundreds → two last-digit options → compare against x5² midpoint.",
    steps: [
      "Drop last 2 digits; bracket between squares 1²–9² for tens digit t.",
      "Last digit maps to a pair: 1→1/9, 4→2/8, 9→3/7, 6→4/6, 5→5.",
      "Compute (t5)² = t(t+1)|25; if radicand > midpoint pick higher option, else lower.",
    ],
    example: "√7,569 → 80s (3 or 7); 85²=7,225 < 7,569 → 87.",
    trap: "Always remember 65² = 4,225, 75² = 5,625, 85² = 7,225 for instant comparison.",
  },
  estimation: {
    moduleId: "MM05",
    title: "Executive Estimation & Guesstimation",
    rule: "Heron's √N, Rule of 72, Hourly↔Annual ×2,000, °C↔°F.",
    steps: [
      "√N: pick closest integer g, compute (g + N÷g) ÷ 2.",
      "Rule of 72: doubling time ≈ 72 ÷ interest rate %.",
      "Wage: annual ÷ 2,000 ≈ hourly · Temp: °C×2+30 ≈ °F.",
    ],
    example: "√70 → (8 + 8.75) ÷ 2 = 8.375.",
    trap: "Remember Heron's single-pass average always lands slightly ABOVE the exact root.",
  },
  strategy: {
    moduleId: "MM03",
    title: "1-Second Strategy Selector",
    rule: "Special Pattern → Factoring → Round-Up → Near-Base → Addition.",
    steps: [
      "Check ×11, same-tens/sum-10, Diff of Squares, or Double & Halve first.",
      "Check if both sit close to 100 (Near-Base).",
      "Otherwise factor a composite factor, or round up an 8/9.",
    ],
    example: "43 × 29 → Round-Up (43×30 − 43 = 1,247).",
    trap: "Slowing down 1 second to pick the cleanest path saves 4 seconds of carrying.",
  },
  defensive: {
    moduleId: "MM05",
    title: "3-Gate Defensive Error Audit",
    rule: "Check (1) Magnitude → (2) Last Digit → (3) Casting Out Nines.",
    steps: [
      "Magnitude: ballpark rounded factors to catch wild order/size errors.",
      "Last Digit: multiply/add only the ones digits and compare.",
      "Mod-9: compare digital root of inputs vs. digital root of shown answer.",
    ],
    example: "91 × 18 = 1,538 → mag okay, last digit 8 okay, Mod-9 fails (root 8 ≠ 9).",
    trap: "Mod-9 alone misses swapped digits or ±900 magnitude errors — always run all 3 gates.",
  },
  "calendar-anchors": {
    moduleId: "MM06",
    title: "Calendar Anchor Micro-Drills",
    rule: "Automate Month Anchors and Year Doomsday separately before combining.",
    steps: [
      "Even months match (4/4, 6/6, 8/8, 10/10, 12/12).",
      "9/5, 5/9, 7/11, 11/7, Pi Day 3/14, Jan 3(4*), Feb 28(29*).",
      "Year Doomsday = (Century + dozens + rem + fours) mod 7.",
    ],
    example: "2024 is leap → Jan 4 & Feb 29.",
    trap: "Don't forget Century Anchor: 1900s = 3 (Wed), 2000s = 2 (Tue).",
  },
  "magic-square": {
    moduleId: "MM07",
    title: "Benjamin's Any-Sum 4×4 Magic Square",
    rule: "diff = N − 34 → q = ⌊diff/4⌋, q2 = q + (diff%4). Add q2 to {13,14,15,16}, q to {1–12}.",
    steps: [
      "Memorize Base-34: [8,11,14,1] [13,2,7,12] [3,16,9,6] [10,5,4,15].",
      "Compute q and q2 from N − 34.",
      "Fill each cell with base + (base ≥ 13 ? q2 : q).",
    ],
    example: "N=67 → diff=33 → q=8, q2=9 → cell 14 becomes 23, cell 8 becomes 16.",
    trap: "Every row, column, diagonal, 2×2 quadrant, center, and 4 corners contains exactly ONE cell from 13–16.",
  },
  "pao-3d-square": {
    moduleId: "MM08",
    title: "3-Digit Squaring × PAO Parking",
    rule: "a² = (roundBase × other) [PARK VISUALLY] + d²",
    steps: [
      "Pick nearest hundred (distance d ≤ 25).",
      "Multiply roundBase × other and park the leading digits as a PAO / Major image.",
      "Compute d², then retrieve the parked chunk and add.",
    ],
    example: "314² → 300×328 = 98,400 [park 984] + 196 = 98,596.",
    trap: "Zero-pad d² to two digits when d < 10 (e.g., 6² = 036 -> +36, NOT +360).",
  },
};

export const MATH_MODULE_BY_ID = Object.fromEntries(
  MATH_CURRICULUM_MODULES.map((m) => [m.id, m])
);
