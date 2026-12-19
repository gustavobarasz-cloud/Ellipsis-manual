// One teaching diagram per Sanctuary part (rendered by PartDiagram).
export const SANCTUARY_PART_DIAGRAMS = {
  "S1": {
    "P1": {
      "type": "flow",
      "title": "Deep listening",
      "caption": "One conversation, from arriving to the check. Corrections and advice wait for another day.",
      "after": 4,
      "steps": [
        {
          "label": "One intention",
          "note": "Listen only so they can suffer less."
        },
        {
          "label": "Release the brace",
          "note": "Jaw, shoulders and eyes soften to receive."
        },
        {
          "label": "Quiet the fixer",
          "note": "Set solutions aside unless they ask."
        },
        {
          "label": "Listen only now",
          "note": "Hold corrections for a calmer day."
        },
        {
          "label": "Witness",
          "note": "Stay with pain you cannot change."
        },
        {
          "label": "Ask the check",
          "note": "Do you think I understand you enough?"
        }
      ]
    },
    "P2": {
      "type": "matrix",
      "title": "Being loved or being real",
      "caption": "Armor keeps one need by giving up the other. Presence keeps both.",
      "after": 3,
      "x": {
        "label": "Authenticity kept",
        "low": "Hidden self",
        "high": "Own truth"
      },
      "y": {
        "label": "Attachment kept",
        "low": "Distance",
        "high": "Closeness"
      },
      "cells": {
        "lowHigh": {
          "label": "Fawning",
          "note": "Stays close by disappearing; needs go unspoken."
        },
        "highHigh": {
          "label": "Presence",
          "note": "Known and close at once."
        },
        "lowLow": {
          "label": "Going quiet",
          "note": "Neither seen nor near; shuts down."
        },
        "highLow": {
          "label": "Controlled distance",
          "note": "Stays itself by staying away."
        }
      }
    },
    "P3": {
      "type": "pairs",
      "title": "Love and its counterfeits",
      "caption": "Each element of love has a look-alike that serves the lover instead of the loved.",
      "after": 2,
      "headings": [
        "Love as practice",
        "Its counterfeit"
      ],
      "rows": [
        [
          "Care for their growth",
          "Care for your comfort"
        ],
        [
          "Responding to their needs",
          "Duty, or control"
        ],
        [
          "Respect: they grow their way",
          "Needing them as they suit you"
        ],
        [
          "Knowing their suffering",
          "Dissecting them"
        ],
        [
          "Two who remain two",
          "Fusion: submit or dominate"
        ],
        [
          "Asking for company",
          "Asking them to fill the hole"
        ]
      ]
    },
    "P4": {
      "type": "flow",
      "title": "Crossing the threshold",
      "caption": "The move from technique to presence at the end of a day, and back again when it is needed.",
      "after": 6,
      "steps": [
        {
          "label": "Let the tail settle",
          "note": "Exhale before the door; the day ends here."
        },
        {
          "label": "Ask why",
          "note": "Why am I opening my mouth?"
        },
        {
          "label": "Arrive",
          "note": "Feel your feet, see them, say welcome."
        },
        {
          "label": "Warmth first",
          "note": "Ordinary kindness before any questions."
        },
        {
          "label": "Catch the switch",
          "note": "Am I waiting for something from them?"
        },
        {
          "label": "Put it down",
          "note": "Say the plain thing, or stay quiet."
        }
      ]
    }
  },
  "S2": {
    "P1": {
      "type": "matrix",
      "title": "Warmth and competence at the start",
      "caption": "People check for warmth first and competence second. Friendships open in the top half, with competence left to arrive on its own.",
      "after": 1,
      "x": {
        "label": "Competence shown",
        "low": "Little",
        "high": "A lot"
      },
      "y": {
        "label": "Warmth shown",
        "low": "Little",
        "high": "A lot"
      },
      "cells": {
        "lowHigh": {
          "label": "Liked, not weighed",
          "note": "Easy to be with, not always taken seriously"
        },
        "highHigh": {
          "label": "Both visible",
          "note": "Safe and capable; the door to friendship opens"
        },
        "lowLow": {
          "label": "Overlooked",
          "note": "Too few cues of either; easy to pass by"
        },
        "highLow": {
          "label": "Respected, distant",
          "note": "Credible but cold; friends come slowly"
        }
      }
    },
    "P2": {
      "type": "flow",
      "title": "Following a thread",
      "caption": "A shared strand becomes a friendship when you follow it toward what the other person cares about, and bring it back later.",
      "after": 7,
      "steps": [
        {
          "label": "Search",
          "note": "People, context or interests you share"
        },
        {
          "label": "Follow with why",
          "note": "Ask why it matters to them"
        },
        {
          "label": "Share yours",
          "note": "Offer your own true piece of it"
        },
        {
          "label": "Tie",
          "note": "Offer help with what they told you"
        },
        {
          "label": "Call back",
          "note": "Bring it up again next time"
        }
      ]
    },
    "P3": {
      "type": "branches",
      "title": "Helped, hugged or heard?",
      "caption": "Each answer names a different conversation. Meet the person in the one they are having before offering anything else.",
      "after": 3,
      "root": "What does this conversation need?",
      "branches": [
        {
          "label": "Helped",
          "note": "Practical: a decision or a plan",
          "response": "Decide together; offer options"
        },
        {
          "label": "Hugged",
          "note": "Emotional: a feeling to share",
          "response": "Match the mood; loop before any fix"
        },
        {
          "label": "Heard",
          "note": "Social: standing or identity at stake",
          "response": "Acknowledge who they are first"
        }
      ]
    },
    "P4": {
      "type": "ladder",
      "title": "Layers of a growing friendship",
      "caption": "Closeness moves inward a layer at a time, as each person's disclosure is met. It can also breathe back out for a season.",
      "after": 1,
      "rungs": [
        {
          "label": "Orientation",
          "note": "Public facts and polite scripts"
        },
        {
          "label": "Exploratory",
          "note": "Opinions and light personal stories"
        },
        {
          "label": "Affective",
          "note": "Processed struggles and honest disagreement"
        },
        {
          "label": "Stable",
          "note": "Core values open; each knows the other well"
        }
      ],
      "axis": {
        "low": "Public self",
        "high": "Core self"
      }
    }
  },
  "S3": {
    "P1": {
      "type": "branches",
      "title": "Three loops, three exits",
      "caption": "Most fights between people who love each other settle into one of three patterns. Every exit starts by naming the loop as something you share, your own step first.",
      "after": 6,
      "root": "Which loop are we in?",
      "branches": [
        {
          "label": "Find the Bad Guy",
          "note": "Both attack; the fight becomes a contest over blame.",
          "response": "\"No one has to be the bad guy here. Can we look at what we're each afraid of?\""
        },
        {
          "label": "Protest Polka",
          "note": "One pursues and criticizes; the other defends and pulls away.",
          "response": "\"I'm pushing and you're pulling back, and we both end up alone. I just want to feel close.\""
        },
        {
          "label": "Freeze and Flee",
          "note": "Both withdraw and stay polite; nobody reaches anymore.",
          "response": "\"We've both gone quiet since Tuesday. I'm acting like it doesn't matter, and it does.\""
        }
      ]
    },
    "P2": {
      "type": "flow",
      "title": "Naming friction early",
      "caption": "A small friction named within days, about one action and ending in a question, rarely grows into a rupture.",
      "after": 5,
      "steps": [
        {
          "label": "Notice it",
          "note": "Catch the small rub before a private story forms."
        },
        {
          "label": "Pick one action",
          "note": "One event you both saw, not their character."
        },
        {
          "label": "Say what you felt",
          "note": "Your experience, not a claim about their motive."
        },
        {
          "label": "Wonder aloud",
          "note": "End with a question; you might be wrong."
        },
        {
          "label": "Listen",
          "note": "Their account may change the whole picture."
        },
        {
          "label": "Check in next day",
          "note": "Warmth afterward shows the friendship is safe."
        }
      ]
    },
    "P3": {
      "type": "pairs",
      "title": "The bid inside the complaint",
      "caption": "Under strain, a complaint about something small often carries a request for closeness or for room. Answer the request, not the surface.",
      "after": 2,
      "headings": [
        "What is said",
        "What may be asked"
      ],
      "rows": [
        [
          "\"You never text back anymore.\"",
          "Do I still matter to you? (closeness)"
        ],
        [
          "\"You never notice anything around here.\"",
          "Am I carrying this alone? (closeness)"
        ],
        [
          "\"Why did you move everything in the kitchen?\"",
          "I need some room that is mine. (space)"
        ],
        [
          "\"Can you stop checking on me every hour?\"",
          "Let me come to you at my own pace. (space)"
        ],
        [
          "\"You've never cared about me.\"",
          "I'm flooded and frightened right now."
        ]
      ]
    },
    "P4": {
      "type": "flow",
      "title": "Four phases of a renovation",
      "caption": "An old friendship deepens in small steps, each taken only if the last one landed. The friend may decline at any point, and that answer is valid.",
      "after": 1,
      "steps": [
        {
          "label": "Self-audit",
          "note": "How have I kept this shallow, and what do I resent?"
        },
        {
          "label": "A real preference",
          "note": "Let one small, true wish show, without apology."
        },
        {
          "label": "The emotional pivot",
          "note": "Answer \"how are you\" with something processed and true."
        },
        {
          "label": "The meta-conversation",
          "note": "Own your part in the old contract, then invite."
        },
        {
          "label": "Their answer",
          "note": "Deeper or as it is, receive it warmly."
        }
      ]
    }
  },
  "S4": {
    "P1": {
      "type": "flow",
      "title": "The holding environment",
      "caption": "A confidant holds a friend's growth in three moves, in this order. Each one fails without the others.",
      "after": 1,
      "steps": [
        {
          "label": "Confirm",
          "note": "Hold on: recognize who they are right now"
        },
        {
          "label": "Contradict",
          "note": "Let go: stop colluding with what they're outgrowing"
        },
        {
          "label": "Continue",
          "note": "Stay put through the disorienting middle"
        }
      ]
    },
    "P2": {
      "type": "cycle",
      "title": "A loop with no culprit",
      "caption": "Each move is a reasonable answer to the other person's last move. Stop your own step and the loop loses its fuel.",
      "after": 1,
      "steps": [
        {
          "label": "I plan more",
          "note": "My anxiety shows up as detail"
        },
        {
          "label": "You go quiet",
          "note": "The detail feels like being managed"
        },
        {
          "label": "I read reluctance",
          "note": "Silence sounds like you don't want this"
        },
        {
          "label": "You feel unneeded",
          "note": "Silence was your way of stepping back"
        }
      ]
    },
    "P3": {
      "type": "pairs",
      "title": "Reactive or differentiated",
      "caption": "Fusion and cutoff are two forms of the same reactivity. Differentiation is not a midpoint between them: it is warm contact with your own thinking intact.",
      "after": 3,
      "headings": [
        "Reactive (fused or cut off)",
        "Differentiated"
      ],
      "rows": [
        [
          "Carries complaints between relatives",
          "Sends each complaint back to its owner"
        ],
        [
          "Takes a side to calm the room",
          "Stays warm with everyone, takes no side"
        ],
        [
          "Duty visits, weather talk, leaves early",
          "Stays in real contact, says what is true"
        ],
        [
          "Adjusts views to keep the peace",
          "States own course calmly, without attack"
        ],
        [
          "Reacts to the family's anxiety",
          "Notices the anxiety and stays steady"
        ]
      ]
    },
    "P4": {
      "type": "pairs",
      "title": "Project or person",
      "caption": "The same care, held two ways. The right column lets the other person be who they are.",
      "after": 5,
      "headings": [
        "Treating them as a project",
        "Letting them be"
      ],
      "rows": [
        [
          "A plan for their change",
          "A small probe, then watch"
        ],
        [
          "Steering every conversation",
          "Following where they go"
        ],
        [
          "Their habit as the problem",
          "What we each fear, asked first"
        ],
        [
          "A label for who they are",
          "Look again at this moment"
        ],
        [
          "Silence as acceptance",
          "Warmth with a clear limit"
        ]
      ]
    }
  }
};
