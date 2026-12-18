// One teaching diagram per Brown Belt part, drawn from the essay's main idea.
export const BROWN_PART_DIAGRAMS = {
  "Br1": {
    "P1": {
      "type": "cycle",
      "title": "The corrective interchange",
      "caption": "When a threat to face is too large to overlook, the encounter runs this sequence back to balance. Most trouble lives in the departures: a skipped acceptance, or a challenge ignored.",
      "after": 4,
      "steps": [
        {
          "label": "Incident",
          "note": "An act threatens someone's face and cannot be overlooked."
        },
        {
          "label": "Challenge",
          "note": "Someone calls attention to it; the threatened claim must stand."
        },
        {
          "label": "Offering",
          "note": "Redefine the act or actor, compensate, or self-penalize."
        },
        {
          "label": "Acceptance",
          "note": "The offended take the offering as enough; apology can stop."
        },
        {
          "label": "Thanks",
          "note": "The forgiven signal gratitude; balance is restored."
        }
      ]
    },
    "P2": {
      "type": "ladder",
      "title": "Five strategies by weight",
      "caption": "As distance, power and imposition add up, speakers climb toward more cautious strategies. The strategy chosen also tells the listener how heavy the ask is.",
      "after": 3,
      "rungs": [
        {
          "label": "Bald on record",
          "note": "Direct and clear; tiny weight, urgency or real authority."
        },
        {
          "label": "Positive politeness",
          "note": "Claim common ground, then ask; fits critique and refusal."
        },
        {
          "label": "Negative politeness",
          "note": "Acknowledge their territory, then ask; fits requests upward."
        },
        {
          "label": "Off record",
          "note": "A hint; deniable for both sides and easily missed."
        },
        {
          "label": "Don't do it",
          "note": "Nothing threatened, nothing gained."
        }
      ],
      "axis": {
        "low": "Light ask",
        "high": "Heavy ask"
      }
    },
    "P3": {
      "type": "pairs",
      "title": "Powerless and powerful",
      "caption": "The same content in two styles. The powerful column keeps qualifiers about the evidence and drops those about the speaker.",
      "after": 2,
      "headings": [
        "Powerless style",
        "Powerful style"
      ],
      "rows": [
        [
          "I kind of think maybe Thursday?",
          "I'd like Thursday."
        ],
        [
          "It's really, really important.",
          "It's critical for the launch."
        ],
        [
          "Um, well, you know, the thing is...",
          "A silent pause, then the point."
        ],
        [
          "That works, doesn't it?",
          "That works. Does it work for you?"
        ],
        [
          "Sorry to bother you, if possible...",
          "Could you send it by three?"
        ],
        [
          "Around eight, I guess?",
          "About eight percent, pending the audit."
        ]
      ]
    },
    "P4": {
      "type": "matrix",
      "title": "Freedom to refuse and need",
      "caption": "A yes is worth most when the other side could have refused and you did not need it. Pressure and need both produce agreement that does not last.",
      "after": 4,
      "x": {
        "label": "Their freedom to refuse",
        "low": "Denied",
        "high": "Granted"
      },
      "y": {
        "label": "Your need for the deal",
        "low": "Low",
        "high": "High"
      },
      "cells": {
        "lowHigh": {
          "label": "Pressure close",
          "note": "You push; they answer with a maybe or a cheap yes."
        },
        "highHigh": {
          "label": "Exploitable grant",
          "note": "You offer the no, then chase it; the need shows."
        },
        "lowLow": {
          "label": "Command",
          "note": "Works with real authority; buys compliance, not commitment."
        },
        "highLow": {
          "label": "Real yes",
          "note": "A yes they could have refused, and now own."
        }
      }
    }
  },
  "Br2": {
    "P1": {
      "type": "branches",
      "title": "Meeting a relationship claim",
      "caption": "A demand wrapped in a claim about the relationship can be met four ways. Only the split keeps both the relationship and your position.",
      "after": 5,
      "root": "A demand arrives inside a relationship claim",
      "branches": [
        {
          "label": "Stay in the frame",
          "note": "Answer the message and accept the claim.",
          "response": "“Of course, we want to be good partners…”"
        },
        {
          "label": "Argue the content",
          "note": "Fight the facts while the claim stands.",
          "response": "“Those targets never included our overtime.”"
        },
        {
          "label": "Accuse the claim",
          "note": "Name the metamessage as fact; locks in a battle.",
          "response": "“You're using partnership to pressure us.”"
        },
        {
          "label": "Split the tracks",
          "note": "Accept the message, decline the claim, propose a step.",
          "response": "“I agree about partnership, which is exactly why…”"
        }
      ]
    },
    "P2": {
      "type": "flow",
      "title": "Breaking the frame",
      "caption": "When a point has gone round twice without the heat dropping, the dispute is about the relationship. Break it indirectly first, then match the exit to the pattern.",
      "after": 6,
      "steps": [
        {
          "label": "Count the repeats",
          "note": "Two clear statements, heat unchanged."
        },
        {
          "label": "Stop arguing content",
          "note": "A third statement only feeds the loop."
        },
        {
          "label": "Break it indirectly",
          "note": "Pause, lower voice, shared object, narrower question."
        },
        {
          "label": "Match the pattern",
          "note": "Symmetrical: stop mirroring. Complementary: change your half."
        },
        {
          "label": "Check tentatively",
          "note": "About the shared situation, never their motives."
        }
      ]
    },
    "P3": {
      "type": "spectrum",
      "title": "The accommodation dial",
      "caption": "Style can move away from the other person or toward them. The useful settings sit inside the ends: hold, diverge with dignity, or converge one notch.",
      "after": 4,
      "left": {
        "label": "Full divergence",
        "note": "Reads as hostility or contempt."
      },
      "right": {
        "label": "Full convergence",
        "note": "Reads as mimicry or insecurity."
      },
      "marks": [
        {
          "label": "Dignified divergence",
          "pos": 0.22,
          "note": "Slow or formal against a rush or mockery."
        },
        {
          "label": "Calm maintenance",
          "pos": 0.45,
          "note": "Your normal pace against over-accommodation."
        },
        {
          "label": "One notch",
          "pos": 0.64,
          "note": "Small shift on one or two dimensions."
        },
        {
          "label": "Over-convergence",
          "pos": 0.9,
          "note": "Costume change; your footing dissolves."
        }
      ]
    },
    "P4": {
      "type": "pairs",
      "title": "Third-track moves and their tells",
      "caption": "Each covert move leaves a trace you can learn to catch. Several traces, early and aimed at one decision, mean a method is at work.",
      "after": 8,
      "headings": [
        "The move",
        "How to catch it"
      ],
      "rows": [
        [
          "Autopilot break",
          "A sudden novelty, then a request"
        ],
        [
          "Gestural markers",
          "Hands travel on evaluative words"
        ],
        [
          "Presupposition",
          "When or which before whether"
        ],
        [
          "Embedded command",
          "Pauses, marked words, falling pitch"
        ],
        [
          "Third-party story",
          "A friend's lesson aimed at you"
        ],
        [
          "Pattern language",
          "Your exact words played back"
        ]
      ]
    }
  },
  "Br3": {
    "P1": {
      "type": "flow",
      "title": "Label, stop, boundary",
      "caption": "A label names what is under the pressure and then goes quiet. When the answer is still no, the boundary follows the pause, with no \"but\" to retract the label.",
      "after": 6,
      "steps": [
        {
          "label": "Read the feeling",
          "note": "Fear, pressure or concern under the presenting behavior."
        },
        {
          "label": "Label it",
          "note": "\"It seems like...\" with no \"I\" and no question."
        },
        {
          "label": "Full stop",
          "note": "Silence while they confirm, correct or elaborate."
        },
        {
          "label": "State the boundary",
          "note": "One plain sentence, falling voice, no \"but\"."
        },
        {
          "label": "Offer what moves",
          "note": "Later and separately, if anything can."
        }
      ]
    },
    "P2": {
      "type": "cycle",
      "title": "The mirror loop",
      "caption": "Each pass hands back a few of their words and waits. Because people reword rather than repeat, every turn of the loop adds detail or a correction.",
      "after": 2,
      "steps": [
        {
          "label": "They speak",
          "note": "A demand, a number, a claim."
        },
        {
          "label": "Pick the words",
          "note": "Last three, or the one to three that matter."
        },
        {
          "label": "Mirror, lifting",
          "note": "Their words with an inquisitive rise."
        },
        {
          "label": "Hold silence",
          "note": "Four seconds; minimal encouragers if needed."
        },
        {
          "label": "They reword",
          "note": "More precise, qualified or corrected."
        }
      ]
    },
    "P3": {
      "type": "ladder",
      "title": "From pacing to leading",
      "caption": "Rapport is built by following first and leading only once a small lead is followed. Each rung depends on the one below it.",
      "after": 4,
      "axis": {
        "low": "Following them",
        "high": "They follow you"
      },
      "rungs": [
        {
          "label": "Match posture",
          "note": "Mirror facing, match side by side, after a delay."
        },
        {
          "label": "Match voice",
          "note": "Speed, rhythm, part of the volume; never the stutters."
        },
        {
          "label": "Match breathing",
          "note": "Pace only; speak on their exhale."
        },
        {
          "label": "Test a lead",
          "note": "A sip, a breath, a half step back."
        },
        {
          "label": "Lead them down",
          "note": "Slower pace, slower breath, more open posture."
        }
      ]
    },
    "P4": {
      "type": "flow",
      "title": "The rule of three",
      "caption": "A yes is tested three times in three different forms before you rely on it. Counterfeits tend to crack on the second or third pass.",
      "after": 5,
      "steps": [
        {
          "label": "First yes",
          "note": "Their initial agreement, whatever kind it is."
        },
        {
          "label": "Summary",
          "note": "Paraphrase plus label, aiming for \"that's right\"."
        },
        {
          "label": "How question",
          "note": "What happens if we fall behind?"
        },
        {
          "label": "Read the answers",
          "note": "Do all three fit, in words and in voice?"
        },
        {
          "label": "Commitment yes",
          "note": "Or a hesitation to label before you leave."
        }
      ]
    }
  },
  "Br4": {
    "P1": {
      "type": "flow",
      "title": "The four parts of speech",
      "caption": "Each part does a different job; drop one and the listener fills the gap, usually with a guess about your motives.",
      "after": 1,
      "steps": [
        {
          "label": "Frame",
          "note": "Name the purpose and the dilemma"
        },
        {
          "label": "Advocate",
          "note": "State your view or want plainly"
        },
        {
          "label": "Illustrate",
          "note": "Ground it in one concrete example"
        },
        {
          "label": "Inquire",
          "note": "Ask a question that can say no"
        }
      ]
    },
    "P2": {
      "type": "flow",
      "title": "Expressing appreciation",
      "caption": "Appreciation is an action in three steps; the third is the one most people skip, and it concedes nothing on the terms.",
      "after": 1,
      "steps": [
        {
          "label": "Understand",
          "note": "Learn how it looks from their side"
        },
        {
          "label": "Find merit",
          "note": "In what they think, feel or do"
        },
        {
          "label": "Communicate",
          "note": "Say the merit plainly and specifically"
        },
        {
          "label": "Hold the term",
          "note": "Answering the concern is not conceding"
        }
      ]
    },
    "P3": {
      "type": "flow",
      "title": "The hourglass",
      "caption": "The sensitive item sits in the middle, where memory is weakest; the person remembers a pleasant opening and close.",
      "after": 6,
      "steps": [
        {
          "label": "Broad open",
          "note": "Related, harmless topics"
        },
        {
          "label": "Narrow",
          "note": "Drift toward the target area"
        },
        {
          "label": "The middle",
          "note": "Statements draw out the sensitive item"
        },
        {
          "label": "Widen",
          "note": "Move back to general ground"
        },
        {
          "label": "Neutral close",
          "note": "End on a pleasant, unrelated topic"
        }
      ]
    },
    "P4": {
      "type": "ladder",
      "title": "Show, trade, keep",
      "caption": "Sort what you know before the conversation; as stakes rise, items move up the ladder toward the keep band.",
      "after": 2,
      "rungs": [
        {
          "label": "Show freely",
          "note": "Interests, reasons, criteria, impact"
        },
        {
          "label": "Trade",
          "note": "Priorities and flexibility, for theirs"
        },
        {
          "label": "Keep",
          "note": "Bottom line, need, weak alternatives"
        }
      ],
      "axis": {
        "low": "Safe to show",
        "high": "Never by accident"
      }
    }
  },
  "Br5": {
    "P1": {
      "type": "ladder",
      "title": "How much say each person gets",
      "caption": "For each decision, place every stakeholder on one rung. Moving someone down the ladder saves time and raises the risk they resist the result.",
      "after": 4,
      "rungs": [
        {
          "label": "Exclude",
          "note": "Kept out of the process; weigh the spoiler risk"
        },
        {
          "label": "Inform",
          "note": "Told the decision and the reason, promptly"
        },
        {
          "label": "Consult",
          "note": "Heard before one party decides; a voice, not a veto"
        },
        {
          "label": "Negotiate",
          "note": "Decision needs their agreement"
        }
      ],
      "axis": {
        "low": "Less input",
        "high": "More input"
      }
    },
    "P2": {
      "type": "pairs",
      "title": "From closed to calibrated",
      "caption": "Each closed or accusatory question on the left has a calibrated version aimed at the same outcome. The calibrated version gives the other side work to do and nothing to attack.",
      "after": 3,
      "headings": [
        "Instead of",
        "Ask"
      ],
      "rows": [
        [
          "Can you pay the invoices first?",
          "How am I supposed to keep doing this?"
        ],
        [
          "Why did you do that?",
          "What caused you to do that?"
        ],
        [
          "Is the problem your supplier?",
          "What's the biggest challenge you're facing?"
        ],
        [
          "Will you approve this?",
          "What would you need to see to support this?"
        ],
        [
          "Is that deadline real?",
          "What's driving the Friday cutoff?"
        ],
        [
          "Do you agree?",
          "How does this look to you?"
        ]
      ]
    },
    "P3": {
      "type": "flow",
      "title": "The Ackerman sequence",
      "caption": "Four offers planned before you sit down, each raise smaller than the last, with empathy and calibrated questions between them so the other side moves first.",
      "after": 5,
      "steps": [
        {
          "label": "Set target",
          "note": "From research, written down"
        },
        {
          "label": "Open at 65%",
          "note": "Extreme anchor, emotion anchored first"
        },
        {
          "label": "Raise to 85%",
          "note": "Only after they counter"
        },
        {
          "label": "Raise to 95%",
          "note": "Smaller step signals you are squeezed"
        },
        {
          "label": "Final 100%",
          "note": "Precise number plus a small throw-in"
        }
      ]
    },
    "P4": {
      "type": "spectrum",
      "title": "Floor, target and the zone between",
      "caption": "Your walk-away point comes from your BATNA and marks where you leave. Your written target sits well above it; a deal exists only where both sides' walk-away points overlap.",
      "after": 2,
      "left": {
        "label": "Your walk-away",
        "note": "Set by your BATNA; below this, leave"
      },
      "right": {
        "label": "Your target",
        "note": "Specific, ambitious, written down"
      },
      "marks": [
        {
          "label": "Wimp-win",
          "pos": 0.1,
          "note": "Deal that barely clears the floor"
        },
        {
          "label": "Zone of agreement",
          "pos": 0.4,
          "note": "Between both sides' walk-away points"
        },
        {
          "label": "Their walk-away",
          "pos": 0.75,
          "note": "Estimated from their alternatives"
        }
      ]
    }
  },
  "Br6": {
    "P1": {
      "type": "pairs",
      "title": "Each lever and its counter",
      "caption": "Every lever trips a shortcut that is usually right. The counter is the question that checks whether the feature behind it is real and relevant.",
      "after": 7,
      "headings": [
        "Lever",
        "Counter"
      ],
      "rows": [
        [
          "Reciprocity: a gift first",
          "Gift or sales device? Owe the technique nothing."
        ],
        [
          "Commitment: a small yes first",
          "Would I choose this again from scratch?"
        ],
        [
          "Social proof: others do it",
          "Are they like me, and is it real?"
        ],
        [
          "Authority: titles and trappings",
          "Expert on this? How candid, given the gain?"
        ],
        [
          "Liking and unity: warmth, a we",
          "Would a stranger get the same yes?"
        ],
        [
          "Scarcity: it is going",
          "What do I want it for? Take the time."
        ],
        [
          "Pre-suasion: the minute before",
          "What was I made to think about? Make a gap."
        ]
      ]
    },
    "P2": {
      "type": "flow",
      "title": "A sequence that holds",
      "caption": "Small performed steps build the yes; the freedom line and the reset keep reactance from breaking it.",
      "after": 7,
      "steps": [
        {
          "label": "Small first yes",
          "note": "Performed, freely chosen, related to the real request."
        },
        {
          "label": "Related rungs",
          "note": "Each step consistent with the last, none skipped."
        },
        {
          "label": "Bind with parity",
          "note": "Both options acceptable to you and plausible for them."
        },
        {
          "label": "Freedom line",
          "note": "At the steepest rung: you are free to say no."
        },
        {
          "label": "Watch the yes",
          "note": "Fast, flat, no questions: silent non-compliance."
        },
        {
          "label": "Reset",
          "note": "Pause, hand back control, ask where it breaks."
        }
      ]
    },
    "P3": {
      "type": "flow",
      "title": "Repair at work",
      "caption": "Responsibility and a concrete fix carry the most weight. An explanation helps only when it keeps you as the subject of the failure.",
      "after": 5,
      "steps": [
        {
          "label": "Own the act",
          "note": "First person, active voice, the specific thing done."
        },
        {
          "label": "Name the impact",
          "note": "What it cost them, not what you intended."
        },
        {
          "label": "No but",
          "note": "Nothing that turns the acknowledgment into preamble."
        },
        {
          "label": "Explain, not excuse",
          "note": "Only the mechanism, only if it makes the fix credible."
        },
        {
          "label": "Concrete fix",
          "note": "Something they can watch for, done before asked."
        },
        {
          "label": "Proof over time",
          "note": "Reliable behavior repairs what words began."
        }
      ]
    },
    "P4": {
      "type": "pairs",
      "title": "Six sections of the book",
      "caption": "The Script-Book follows the belt's modules. Every card in every section carries a move, its counter and three registers.",
      "after": 3,
      "headings": [
        "Section",
        "What it holds"
      ],
      "rows": [
        [
          "Ask",
          "Requests at their weight; invitations to say no."
        ],
        [
          "Frames",
          "Metamessage answers, frame-breaks, presuppositions."
        ],
        [
          "Disarm",
          "Labels, accusation audits, mirrors, the summary."
        ],
        [
          "Draw out",
          "Advocacy openings, elicitation lines, planned reveals."
        ],
        [
          "Steer",
          "Calibrated questions, anchors, the walk-away."
        ],
        [
          "Levers",
          "Openers, true limits, binds, freedom lines, repairs."
        ]
      ]
    }
  }
};
