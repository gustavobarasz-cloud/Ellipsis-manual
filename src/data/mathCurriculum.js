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
        prose: "Memorizing dozens of brittle tricks collapses the instant a real-world number doesn't fit a template. Every calculation in this curriculum reduces to five reusable levers:",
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
        prose: "When a multi-digit division or running sum produces digits you want to announce all at once for dramatic effect, use one hand as a silent 0–9 register modeled on sign language. Your thumb frees you from running out of fingers at five.",
        workedExamples: [
          {
            problem: "Encoding 6, 7, 8, and 9 on one hand",
            steps: [
              "0–5: Hold up the matching count of fingers normally.",
              "6: Touch thumb tip to pinky tip (three other fingers extended).",
              "7: Touch thumb tip to ring-finger tip.",
              "8: Touch thumb tip to middle-finger tip.",
              "9: Touch thumb tip to index-finger tip.",
            ],
            mentalScreenNote: "With two hands you silently store any 2-digit quotient or carry (e.g., 73) without hijacking your phonological loop.",
          },
        ],
        watchOut: "Never treat finger-holding as a crutch for basic sums; reserve it for parking completed output digits while you compute the remaining digits.",
      },
      {
        heading: "3. The Accelerated-Learning Loop for Speed Math",
        prose: "From Build Rapid Expertise and Build a Better Brain: skill speed comes from myelination driven by frequent, low-stress retrieval — not hour-long marathons.",
        workedExamples: [
          {
            problem: "Your 6-step progression per module",
            steps: [
              "Step 1 — Understand 'Why': Read the algebraic or visual geometry so the rule can be re-derived if forgotten.",
              "Step 2 — Mental-Screen Walk: Trace each worked example with labels visible until the motion feels effortless.",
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
        heading: "1. Left-to-Right 2-Digit & 3-Digit Addition",
        prose: "Hold the first number intact and feed the second number into it from largest chunk to smallest chunk. Watch how each step produces a cleaner, smaller remainder.",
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
            problem: "538 + 376",
            steps: [
              "Add hundreds: 538 + 300 = 838.",
              "Add tens: 838 + 70 = 908 (notice 30 + 70 carries smoothly into 900).",
              "Add ones: 908 + 6 = 914.",
            ],
          },
        ],
        watchOut: "Don't add hundreds-to-hundreds and tens-to-tens in separate piles if you tend to drop carries. Updating ONE running total prevents losing track.",
      },
      {
        heading: "2. Give-and-Take Subtraction (Round Up & Add Back)",
        prose: "Whenever the second number ends near a clean ten or hundred (like 68, 79, or 487), jump past it to the clean boundary and refund the overshoot — turning ugly borrowing into effortless addition.",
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
            problem: "82 − 39",
            steps: [
              "Round 39 up by 1 to 40.",
              "82 − 40 = 42, then give back +1 → 43.",
            ],
          },
        ],
      },
      {
        heading: "3. Complements to 100 & 1,000 (Nikhilam Sutra)",
        prose: "Subtraction from 100, 1,000, or 10,000 never requires borrowing. Subtract every digit from 9 from left to right, and subtract the final non-zero digit from 10.",
        formula: "All digits from 9 · Last digit from 10",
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
            problem: "100 − 37",
            steps: [
              "Tens: 9 − 3 = 6.",
              "Ones: 10 − 7 = 3 → 63 (double-check: 63 + 37 = 100).",
            ],
          },
        ],
        watchOut: "If a number ends in zero (e.g., 1,000 − 340), copy the trailing zero and apply '9s then 10' only to the digits ending at the last non-zero digit (9 − 3 = 6, 10 − 4 = 6, keep 0 → 660).",
      },
      {
        heading: "4. Flash Anzan Mental-Screen Technique",
        prose: "Flash Anzan trains visuospatial working memory by stripping away speech. As each number flashes, update the displayed total directly in place rather than saying 'plus forty-seven equals one hundred twelve' in your head.",
        workedExamples: [
          {
            problem: "Streaming 24 → +38 → +19 → −15",
            steps: [
              "See 24. Hold '24' still and quiet.",
              "Flash +38: bump tens to 54, add 8 → stamp '62' (discard 24 and 38).",
              "Flash +19: think '+20, −1' → stamp '81'.",
              "Flash −15: drop 10 to 71, drop 5 → stamp '66'.",
            ],
          },
        ],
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
        heading: "1. ×11 Neighbor-Add & ×9 / ×99 (Ekanyunena)",
        prose: "Multiplying by 11 adds each digit to its neighbor. Multiplying a 2-digit number by 99 subtracts 1 for the left pair and takes its 100-complement for the right pair (wait: 99-complement of n−1!).",
        formula: "AB × 11 = A | (A+B) | B   ·   n × 99 = (n−1) | (99 − (n−1))",
        workedExamples: [
          {
            problem: "67 × 11",
            steps: [
              "Split 6 and 7, sum them in the middle: 6 + 7 = 13.",
              "Write 3 in the middle and carry 1 left to 6 → 737.",
            ],
          },
          {
            problem: "42 × 99",
            steps: [
              "Left side: 42 − 1 = 41.",
              "Right side (9s complement of 41): 99 − 41 = 58.",
              "Join → 4,158 (why? 42×100 − 42 = 4100 + (100−42) = 4158!).",
            ],
          },
        ],
      },
      {
        heading: "2. ×5 and ÷5 (Decimal Shift Twins)",
        prose: "Because 5 = 10 ÷ 2, multiplying by 5 is halving with a zero tacked on, and dividing by 5 is doubling with a decimal shifted left.",
        workedExamples: [
          {
            problem: "48 × 5  and  235 ÷ 5",
            steps: [
              "48 × 5: halve 48 → 24, ×10 → 240. (For odd: 37×5 → half of 36 is 18, end in 5 → 185.)",
              "235 ÷ 5: double 235 → 470, drop the zero (÷10) → 47.",
            ],
          },
        ],
      },
      {
        heading: "3. Squaring Ending in 5 & Same-Tens / Ones-Sum-10 (Ekadhikena)",
        prose: "Any two numbers with the same tens digit whose ones digits sum to 10 (including every square ending in 5!) obey one Vedic sutra: 'By one more than the previous one.'",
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
        watchOut: "When the ones digits are 1 and 9, write 09 — always reserve two digits on the right.",
      },
      {
        heading: "4. Doubling & Halving + Difference of Squares",
        prose: "Products stay identical if you halve one factor and double the other — collapsing pairs with 5, 15, 25, or 35 into effortless tens/hundreds. And whenever two numbers sit equidistant from a clean midpoint m, multiply using Difference of Squares.",
        formula: "a × b = (a ÷ 2) × (2b)   ·   (m − d)(m + d) = m² − d²",
        workedExamples: [
          {
            problem: "16 × 25  and  14 × 35",
            steps: [
              "16 × 25 → 8 × 50 → 4 × 100 = 400.",
              "14 × 35 → 7 × 70 = 490.",
            ],
          },
          {
            problem: "47 × 53",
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
        heading: "3. Benjamin's 4 Weapons for General 2×2 (1-Second Hierarchy)",
        prose: "When no instant MM02 shortcut applies, walk down this priority ladder — Factoring is the secret superstar because it avoids adding two big numbers altogether!",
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
            problem: "Subtraction / Round-Up: 43 × 29",
            steps: [
              "29 is 30 − 1.",
              "43 × 30 = 1,290.",
              "Subtract 43 × 1: 1,290 − 43 = 1,247.",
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
        watchOut: "In the Addition Split, if both numbers end in 7, 8, or 9, switch to Rounding-Up Subtraction — carrying across two messy partial products is where 80% of mental slips happen.",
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
        ],
      },
      {
        heading: "3. Divisibility Rules (2–11) & Instant Decimals",
        prose: "Divisibility tests act as x-ray vision for factors. Pair them with the cyclic sevenths wheel (142857): every fraction n/7 uses the exact same six digits in order, just starting at a different position!",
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
        heading: "1. The 3-Gate Defensive Audit (Catching Bad Numbers)",
        prose: "Audit any suspicious sum or product from cheapest to sharpest:",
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
            problem: "Casting Out Elevens (catches swapped digits!)",
            steps: [
              "Subtract alternating digits right-to-left: for 1,638 → (8+6) − (3+1) = 10 (≡ −1 mod 11).",
              "Compare with factors: 91 mod 11 = 3; 18 mod 11 = 7; 3 × 7 = 21 → 21 mod 11 = 10. Matches!",
            ],
          },
        ],
      },
      {
        heading: "2. Switching Percentages & Everyday Executive Math",
        prose: "Percentages are commutative! Whenever x% of y looks messy, flip it to y% of x.",
        formula: "x% of y = y% of x",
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
        formula: "√N ≈ (g + N/g) ÷ 2   (pick closest integer g with g² near N)",
        workedExamples: [
          {
            problem: "Estimate √70",
            steps: [
              "Closest square below 70 is 64 (g = 8).",
              "Divide: 70 ÷ 8 = 8.75.",
              "Average 8 and 8.75 → 8.375 (true √70 ≈ 8.367 — accurate to 0.1%!).",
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
        prose: "Memorize 0–6 weekday keys, the two Century Anchors (1900s & 2000s), and the classic mnemonics for all 12 months:",
        workedExamples: [
          {
            problem: "Easy Month-Anchor Mnemonics",
            steps: [
              "Even months (4–12): 4/4 · 6/6 · 8/8 · 10/10 · 12/12 (identical month & day!).",
              "Working 9-to-5 at 7-Eleven: 9/5 · 5/9 · 7/11 · 11/7.",
              "March: Pi Day → 3/14 (3.14).",
              "Jan & Feb: Common year 1/3 & 2/28 · Leap year 1/4 & 2/29 ('3 years out of 4 it's Jan 3; in the 4th year it's Jan 4!').",
            ],
          },
        ],
      },
      {
        heading: "2. Computing the Year's Doomsday (Two Equivalent Ways)",
        prose: "For the last two digits yy of any year (1900–2099), both methods produce the exact same weekday index modulo 7:",
        formula: "Year Doomsday = (Century + ⌊yy/12⌋ + (yy mod 12) + ⌊(yy mod 12)/4⌋) mod 7",
        workedExamples: [
          {
            problem: "Method A — Dozens Rule for 1969 (Century = 3 Wed)",
            steps: [
              "yy = 69. How many 12s? 5 (60). Remainder? 9. How many 4s in 9? 2.",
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
        heading: "3. Full Worked Date: Apollo 11 Moon Landing (July 20, 1969)",
        prose: "Chain Year Doomsday → Month Anchor → Day offset in under five seconds.",
        workedExamples: [
          {
            problem: "July 20, 1969",
            steps: [
              "1969 Doomsday = Friday (5) (from above).",
              "July anchor = 7/11 (7-Eleven).",
              "Offset: 20 − 11 = +9 days → mod 7 = +2 days.",
              "Friday (5) + 2 = 7 → 0 = Sunday!",
            ],
          },
          {
            problem: "Leap-Year Trap: January 1, 2000",
            steps: [
              "2000 is divisible by 400 → IS a leap year! Century Anchor = Tuesday (2), yy = 0 → Doomsday = Tuesday (2).",
              "Leap January anchor = Jan 4 (NOT Jan 3!).",
              "Offset: 1 − 4 = −3 days → Tuesday (2) − 3 = −1 ≡ 6 → Saturday!",
            ],
          },
        ],
        watchOut: "Century years like 1900 are NOT leap years unless divisible by 400 (so 1900 → Jan 3, 2000 → Jan 4).",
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
        workedExamples: [
          {
            problem: "∛314,432",
            steps: [
              "Drop last 3 digits → 314. Lies between 6³ (216) and 7³ (343) → tens digit is 6.",
              "Last digit is 2. Swap rule (2↔8): ones digit is 8.",
              "Answer: 68! (Check: 68³ = 314,432.)",
            ],
          },
          {
            problem: "√7,569 (exact square)",
            steps: [
              "Drop last 2 digits → 75. Lies between 8² (64) and 9² (81) → tens digit is 8.",
              "Ends in 9 → ones digit is 3 or 7 (since 3²=9 and 7²=49).",
              "Compare to midpoint 85² = 8×9|25 = 7,225. Since 7,569 > 7,225, pick the larger: 87!",
            ],
          },
        ],
        watchOut: "Both exact-digit shortcuts assume the audience actually squared or cubed a whole 2-digit integer on their calculator.",
      },
      {
        heading: "2. Benjamin's Any-Sum 4×4 Magic Square (N ≥ 34)",
        prose: "Memorize one pan-magic base square summing to 34. Every row, column, diagonal, 2×2 quadrant, center 2×2, AND four outer corners sums to 34 — and cells 13, 14, 15, 16 appear ONCE inside every single one of those groups!",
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
            mentalScreenNote: "In the live Magic Square Builder lab, practice filling the 16 cells out of order just like on stage.",
          },
        ],
      },
      {
        heading: "3. Fibonacci 10-Number Sum & The 1089 Reveal",
        prose: "Ask a volunteer to write any two single digits, then build a 10-number Fibonacci chain (each new number is the sum of the prior two). You can announce the grand total of all 10 numbers BEFORE they finish adding — it always equals the 7th number × 11 (use MM02!). And for 1089: reverse any 3-digit number with unequal outer digits, subtract smaller from larger, reverse that difference, and add → ALWAYS 1,089!",
        workedExamples: [
          {
            problem: "Fibonacci 10-number chain starting 3, 5",
            steps: [
              "Chain: 3, 5, 8, 13, 21, 34, [55], 89, 144, 233.",
              "Take the 7th number (55) and multiply by 11: 55 × 11 = 605.",
              "Actual sum of all 10 numbers = 605! (Algebra: sum = 55a + 88b = 11(5a + 8b) = 11 × 7th term.)",
            ],
          },
        ],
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
        formula: "a² = (roundBase × other) [PARK IN PAO] + d²",
        workedExamples: [
          {
            problem: "314²",
            steps: [
              "Distance d = 14 to 300. Pair: 300 × 328 = 98,400.",
              "PARK '984' (or park 98 in your PAO character holding '4') onto your Mental Screen.",
              "Now free your math channel to square 14: 14² = 196.",
              "Retrieve parked 98,400 + 196 = 98,596!",
            ],
            mentalScreenNote: "Using your own 00–99 PAO table from Memory Forge makes this zero-effort: see the Person performing the Action while your voice calmly solves 14².",
          },
          {
            problem: "706²",
            steps: [
              "d = 6 to 700. Pair: 700 × 712 = 498,400 (7×712 = 4,984).",
              "Park '49-84' visually, compute 6² = 36.",
              "Combine → 498,436.",
            ],
          },
        ],
      },
      {
        heading: "2. Dual-Task Split Attention Protocol (Tier 5)",
        prose: "In Tier 5 and live conversations, never attempt both tasks simultaneously inside the same second. Alternate crisp 2-second micro-snapshots:",
        workedExamples: [
          {
            problem: "Live math + LAB cue sequence",
            steps: [
              "Beat 1 (Encode cue spatially): Drop the speaker's phrase into a vivid mental picture (e.g., an alarm siren for 'Away From').",
              "Beat 2 (Solve math cleanly): Execute left-to-right arithmetic uninterrupted while the image waits.",
              "Beat 3 (Read off both): Pronounce the sum, glance back at the image, decode the LAB filter.",
            ],
          },
        ],
      },
      {
        heading: "3. Boss Gauntlet Readiness Checklist",
        prose: "The three 9-stage Boss Encounters test everything in the forge with only 3 shields:",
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
