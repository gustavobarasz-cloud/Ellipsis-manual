// One teaching diagram per Black Belt part, drawn from the essay's main idea.
export const BLACK_PART_DIAGRAMS = {
  "Bk1": {
    "P1": {
      "type": "ladder",
      "title": "Six positions on difference",
      "caption": "Each position resolves the problem of the one below it. Read which one a room construes a difference from, then pitch one rung up, not two.",
      "after": 3,
      "rungs": [
        {
          "label": "Denial",
          "note": "Difference unseen, or dismissed as irrelevant."
        },
        {
          "label": "Defense",
          "note": "Us versus them; reversal flips which side is better."
        },
        {
          "label": "Minimization",
          "note": "Our own truths treated as everyone's."
        },
        {
          "label": "Acceptance",
          "note": "Other frames seen as real; hard to choose."
        },
        {
          "label": "Adaptation",
          "note": "Shifts frame and behavior to fit the other."
        },
        {
          "label": "Integration",
          "note": "Moves among worldviews and still commits."
        }
      ],
      "axis": {
        "low": "Ethnocentric",
        "high": "Ethnorelative"
      }
    },
    "P2": {
      "type": "ladder",
      "title": "Three levels of culture",
      "caption": "The higher the level, the easier it is to see and the less it tells you alone. The culture itself lives at the bottom, in what nobody states.",
      "after": 1,
      "rungs": [
        {
          "label": "Basic assumptions",
          "note": "Taken for granted; drive behavior; defended when challenged."
        },
        {
          "label": "Espoused values",
          "note": "What the group says it believes and aims for."
        },
        {
          "label": "Artifacts",
          "note": "What you see and hear; easy to see, hard to read."
        }
      ],
      "axis": {
        "low": "Invisible",
        "high": "Visible"
      }
    },
    "P3": {
      "type": "matrix",
      "title": "Safety and accountability",
      "caption": "Safety and standards are separate dials. A room needs both high to learn; read which zone it sits in before you choose how much to say.",
      "after": 3,
      "x": {
        "label": "Psychological safety",
        "low": "Low",
        "high": "High"
      },
      "y": {
        "label": "Accountability",
        "low": "Low",
        "high": "High"
      },
      "cells": {
        "lowHigh": {
          "label": "Anxiety zone",
          "note": "Pressed for results; problems hidden until they explode."
        },
        "highHigh": {
          "label": "Learning zone",
          "note": "Demanding goals; mistakes and dissent said aloud."
        },
        "lowLow": {
          "label": "Apathy zone",
          "note": "People protect themselves and do the minimum."
        },
        "highLow": {
          "label": "Comfort zone",
          "note": "Pleasant and collegial; nobody is pushed."
        }
      }
    },
    "P4": {
      "type": "flow",
      "title": "Mapping the floor",
      "caption": "Three passes build the power map; where attention and echoes disagree with titles, you have found the most useful fact in the room.",
      "after": 4,
      "steps": [
        {
          "label": "Authority pass",
          "note": "Before the meeting: titles, roles, who signs off."
        },
        {
          "label": "Attention pass",
          "note": "First ten minutes: glances, interruptions, back-channels."
        },
        {
          "label": "Echo pass",
          "note": "Whose words and positions others adopt."
        },
        {
          "label": "Alliances",
          "note": "Sequencing, shared vocabulary, coordinated glances."
        },
        {
          "label": "Decider and vetoes",
          "note": "Who others pre-clear with; who can block."
        },
        {
          "label": "The real meeting",
          "note": "Where it was decided: before, or after."
        }
      ]
    }
  },
  "Bk2": {
    "P1": {
      "type": "pairs",
      "title": "Five lures and a first move",
      "caption": "Each lure pulls a room toward us against them. The broker's first move answers the lure, not the issue it rides on.",
      "after": 5,
      "headings": [
        "Lure",
        "Broker's first move"
      ],
      "rows": [
        [
          "Vertigo: time and space collapse",
          "Widen space and time; jolt the room"
        ],
        [
          "Repetition compulsion: the same fight returns",
          "Map trigger, cycle and impact; change one link"
        ],
        [
          "Taboos: what cannot be said",
          "Build a safe zone; accept, chisel or tear down"
        ],
        [
          "Assault on the sacred: no trade allowed",
          "Notice it; do not argue price yet"
        ],
        [
          "Identity politics: identity used for gain",
          "Find the spoilers; insist on the shared we"
        ]
      ]
    },
    "P2": {
      "type": "matrix",
      "title": "Context and time",
      "caption": "Where a group keeps its meaning and how it handles time combine into four working styles. Read the room on both lines before carrying anything across.",
      "after": 3,
      "x": {
        "label": "Where meaning lives",
        "low": "In the words",
        "high": "In the context"
      },
      "y": {
        "label": "Time",
        "low": "One thing at a time",
        "high": "Many at once"
      },
      "cells": {
        "lowHigh": {
          "label": "Plain but fluid",
          "note": "Says it outright; plans shift. Confirm each change in writing."
        },
        "highHigh": {
          "label": "Relationship first",
          "note": "Meaning in people; schedules bend. Expect the anteroom."
        },
        "lowLow": {
          "label": "Spec and schedule",
          "note": "Write it down and keep the hour. Bring dates and documents."
        },
        "highLow": {
          "label": "Ritual precision",
          "note": "Punctual and unstated. Read who attends and who stays silent."
        }
      }
    },
    "P3": {
      "type": "flow",
      "title": "The bridge statement",
      "caption": "Five parts, prepared in writing and delivered aloud, carry both sides across the hole at once. The fourth part is what protects the broker.",
      "after": 8,
      "steps": [
        {
          "label": "Shared stake",
          "note": "Name the groups and what they both stand to lose."
        },
        {
          "label": "Each side's need",
          "note": "Stated in the other side's code."
        },
        {
          "label": "The proposal",
          "note": "One option that answers both needs."
        },
        {
          "label": "Your role",
          "note": "What you will carry across, and what you won't."
        },
        {
          "label": "Next step",
          "note": "Who does what, by when."
        }
      ]
    },
    "P4": {
      "type": "branches",
      "title": "Is this translation mine?",
      "caption": "Every act of carrying meaning between people falls into one of three kinds. Each kind gets a different answer.",
      "after": 7,
      "root": "Is this translation mine to do?",
      "branches": [
        {
          "label": "Required",
          "note": "The meeting fails without it, or the role demands it.",
          "response": "Do it fully, cleanly, without apology."
        },
        {
          "label": "Chosen",
          "note": "Not needed, but it buys something you want.",
          "response": "Do it, and let it be seen."
        },
        {
          "label": "Reflexive",
          "note": "Nobody asked; they could do it themselves.",
          "response": "Drop it, and let them ask each other."
        }
      ]
    }
  },
  "Bk3": {
    "P1": {
      "type": "flow",
      "title": "How tension travels",
      "caption": "Tension between two people moves along triangles until it surfaces somewhere else. Treating the place it shows, not the pair it started in, moves it again.",
      "after": 3,
      "steps": [
        {
          "label": "Two-person tension",
          "note": "The original pair cannot carry it alone."
        },
        {
          "label": "A third is drawn in",
          "note": "Messenger, ally, confidant or rescuer."
        },
        {
          "label": "Positions harden",
          "note": "Two calm sides, one side in conflict."
        },
        {
          "label": "A fourth is triangled",
          "note": "When one triangle is full, tension moves on."
        },
        {
          "label": "Conflict surfaces lower",
          "note": "Acted out by people far from the cause."
        },
        {
          "label": "Outsiders pulled in",
          "note": "HR, consultants or clients fight instead."
        }
      ]
    },
    "P2": {
      "type": "ladder",
      "title": "Three loops of feedback",
      "caption": "Each loop reaches one territory deeper. Single-loop changes what you do, double-loop changes what you aim at, triple-loop notices how you are attending.",
      "after": 1,
      "rungs": [
        {
          "label": "Outcomes",
          "note": "Results in the world: the evidence every loop starts from."
        },
        {
          "label": "Single loop",
          "note": "Adjust actions to reach the same goal."
        },
        {
          "label": "Double loop",
          "note": "Question the goal, strategy or premise."
        },
        {
          "label": "Triple loop",
          "note": "Notice what you are attending to now."
        }
      ],
      "axis": {
        "low": "How we act",
        "high": "How we attend"
      }
    },
    "P3": {
      "type": "cycle",
      "title": "When the solution is the problem",
      "caption": "A sensible fix applied with more force keeps the difficulty alive. Second-order change leaves the cycle by changing the solution, not intensifying it.",
      "after": 2,
      "steps": [
        {
          "label": "A difficulty",
          "note": "An ordinary bump at work or in a group."
        },
        {
          "label": "Attempted solution",
          "note": "The obvious, well-meant fix."
        },
        {
          "label": "It does not work",
          "note": "The difficulty persists or grows."
        },
        {
          "label": "More of the same",
          "note": "The fix again, harder and longer."
        },
        {
          "label": "The problem hardens",
          "note": "The solution now holds it in place."
        }
      ]
    },
    "P4": {
      "type": "flow",
      "title": "Naming a pattern without blame",
      "caption": "Change your own move first, then name only what the room can hold, as something the room does, with a check and a next step.",
      "after": 2,
      "steps": [
        {
          "label": "Change your move",
          "note": "Stop feeding the pattern, quietly."
        },
        {
          "label": "Describe it as we",
          "note": "Checkable behavior, no motives, no jargon."
        },
        {
          "label": "Link to the goal",
          "note": "What the pattern costs the room."
        },
        {
          "label": "Check tentatively",
          "note": "Invite the room to correct your reading."
        },
        {
          "label": "Propose a step",
          "note": "One concrete next move or frame."
        }
      ]
    }
  },
  "Bk4": {
    "P1": {
      "type": "pairs",
      "title": "Five families of room moves",
      "caption": "Each family recruits a different group process. The counter restores what the move took from the room.",
      "after": 3,
      "headings": [
        "What the move recruits",
        "Room counter"
      ],
      "rows": [
        [
          "Jury: onlookers judge your tone",
          "Answer the room's task in one line"
        ],
        [
          "Evidence: silence read as agreement",
          "Ask for the source; gather views one by one"
        ],
        [
          "Binding: small public yeses",
          "Keep each yes at its actual size"
        ],
        [
          "Clock: the group enforces the deadline",
          "Ask what changes Monday; time-box options"
        ],
        [
          "Off-stage: private pressure, public consensus",
          "Written decision, owners and dates"
        ]
      ]
    },
    "P2": {
      "type": "flow",
      "title": "Prebunking a room",
      "caption": "A one-minute inoculation before the pressure arrives. The refutation and the response line do most of the protecting.",
      "after": 5,
      "steps": [
        {
          "label": "Forewarn",
          "note": "Someone will try to move us, and roughly when."
        },
        {
          "label": "Raise threat",
          "note": "Why our position is genuinely vulnerable."
        },
        {
          "label": "Weakened dose",
          "note": "The move in mild form, in their likely words."
        },
        {
          "label": "Refute",
          "note": "The one reason it does not decide the question."
        },
        {
          "label": "Response line",
          "note": "A question any member can ask when it arrives."
        },
        {
          "label": "Booster",
          "note": "One-line reminder before the next session."
        }
      ]
    },
    "P3": {
      "type": "branches",
      "title": "What does this person want from the group?",
      "caption": "Each type is defined by what it wants from a group. Read the want from repeated behavior, then choose the counter.",
      "after": 4,
      "root": "What is the pattern after?",
      "branches": [
        {
          "label": "Control",
          "note": "Sophisticated aggressor: rushes and wears people down.",
          "response": "Lower the temperature; build a coalition."
        },
        {
          "label": "The top job",
          "note": "Intriguer: loyal front, plays to a higher leader.",
          "response": "Keep distance; be neither pawn nor enemy."
        },
        {
          "label": "Access",
          "note": "Gatekeeper: monopolizes the leader's information.",
          "response": "Stay on their good side; avoid isolation."
        },
        {
          "label": "Turmoil",
          "note": "Stirrer: rumors and anxiety, posing as loyal.",
          "response": "Find the source; refuse to relay."
        }
      ]
    },
    "P4": {
      "type": "pairs",
      "title": "The eight steps and where to break them",
      "caption": "Each step depends on the state the earlier ones built, so the early links are the cheapest place to break the chain.",
      "after": 4,
      "headings": [
        "Step",
        "Break"
      ],
      "rows": [
        [
          "1. FIC and Follow",
          "Decline the follow; move on your own timing"
        ],
        [
          "2. Surrender and Letting Go",
          "Stay concrete; refuse the letting-go frame"
        ],
        [
          "3. Dissociation",
          "Answer third-person questions in first person"
        ],
        [
          "4. Delivery of Product",
          "Ask for the offer stated plainly"
        ],
        [
          "5. Activate Scarcity",
          "Separate the regret story from the offer"
        ],
        [
          "6. Deprogram Society Thoughts",
          "Keep your usual rules: advisers, written terms"
        ],
        [
          "7-8. Call to Action, Install Compliance",
          "Verify the constraint; fatigue firewall"
        ]
      ]
    }
  },
  "Bk5": {
    "P1": {
      "type": "matrix",
      "title": "Where you stand in a room of several parties",
      "caption": "Strength in a multi-party room comes from two things at once: how good your own alternative is and how many workable coalitions need you.",
      "after": 2,
      "x": {
        "label": "Your own alternative",
        "low": "Weak",
        "high": "Strong"
      },
      "y": {
        "label": "How much coalitions need you",
        "low": "Replaceable",
        "high": "Pivotal"
      },
      "cells": {
        "lowHigh": {
          "label": "Needed but needy",
          "note": "Strong in the room, fragile outside it"
        },
        "highHigh": {
          "label": "Kingmaker",
          "note": "Can demand a premium or leave"
        },
        "lowLow": {
          "label": "Join early",
          "note": "Trade your yes before it loses value"
        },
        "highLow": {
          "label": "Credible exit",
          "note": "Free to leave, little say if staying"
        }
      }
    },
    "P2": {
      "type": "ladder",
      "title": "Grades of sacredness",
      "caption": "Grade an issue before you negotiate it. The higher the rung, the less it can be traded and the more it must be acknowledged, recast or left untouched.",
      "after": 4,
      "rungs": [
        {
          "label": "Important",
          "note": "Valued, but can be traded for gain"
        },
        {
          "label": "Pseudosacred",
          "note": "Sacred in public or under some conditions"
        },
        {
          "label": "Sacred",
          "note": "Intrinsic value; may yield only to another sacred value"
        },
        {
          "label": "Sacred sacred",
          "note": "Inviolable under any condition"
        }
      ],
      "axis": {
        "low": "Tradable",
        "high": "Beyond trade"
      }
    },
    "P3": {
      "type": "pairs",
      "title": "The five concerns at room scale",
      "caption": "Each core concern has a move that works for a whole room, not just one person. Run them as a scan before the meeting.",
      "after": 5,
      "headings": [
        "Concern",
        "Room-scale move"
      ],
      "rows": [
        [
          "Appreciation",
          "Name the other faction's merit publicly"
        ],
        [
          "Affiliation",
          "Private meetings and mixed subcommittees"
        ],
        [
          "Autonomy",
          "Consult before deciding; inform the excluded"
        ],
        [
          "Status",
          "A field of standing for everyone"
        ],
        [
          "Role",
          "Protect each representative's standing at home"
        ]
      ]
    },
    "P4": {
      "type": "pairs",
      "title": "The handler's code and what it protects",
      "caption": "Each line of the code has an operational reason: it keeps a long relationship working for both the handler and the subject.",
      "after": 3,
      "headings": [
        "Code line",
        "What it protects"
      ],
      "rows": [
        [
          "Never betray trust",
          "The relationship itself"
        ],
        [
          "Subject's safety first",
          "Willingness to take risks"
        ],
        [
          "Protective authority daily",
          "Dependence turned to protection"
        ],
        [
          "Keep pace with growth",
          "Relevance as the subject changes"
        ],
        [
          "Backup plans three deep",
          "The subject when an action fails"
        ],
        [
          "Know every flaw, care anyway",
          "Careful use of the hook map"
        ]
      ]
    }
  },
  "Bk6": {
    "P1": {
      "type": "pairs",
      "title": "One room file",
      "caption": "Each recurring room gets one file with the same five sections, filled from Modules 1 to 5, plus a page before each meeting and a map after it.",
      "after": 8,
      "headings": [
        "Section",
        "What it holds"
      ],
      "rows": [
        [
          "Room read",
          "Difference, culture, safety, floor, real meeting"
        ],
        [
          "Broker scripts",
          "One proposal in each group's currency; bridge statement"
        ],
        [
          "Named patterns",
          "Circuits, your part, the process comment"
        ],
        [
          "Codex counters",
          "Tactics seen here, inoculation lines, break points"
        ],
        [
          "Walk-away lines",
          "Alternatives, coalitions, sacred values, agreed break"
        ],
        [
          "Page before",
          "Outcome, intelligence, process, language, frame audit"
        ],
        [
          "Map after",
          "Floor, real conversation, pattern, frame shifts"
        ]
      ]
    },
    "P2": {
      "type": "flow",
      "title": "Dropping the rope",
      "caption": "Covert pressure needs you to pull back. The method refuses the contest while keeping your position and your engagement with the substance.",
      "after": 4,
      "steps": [
        {
          "label": "Pressure lands",
          "note": "Guilt, deadline, joke, anchor or shame, often with an audience."
        },
        {
          "label": "Recognize",
          "note": "Name the move silently as an input, not a verdict."
        },
        {
          "label": "Reframe",
          "note": "Treat it as a bid for your reaction."
        },
        {
          "label": "Respond",
          "note": "No-sell boundary, or name the pattern neutrally."
        },
        {
          "label": "Back to substance",
          "note": "Offer a time or choice; move it onto the record."
        }
      ]
    },
    "P3": {
      "type": "flow",
      "title": "A session in stages",
      "caption": "The middle of a facilitated session, between the preparation before it and the written follow-up after it. A failed meeting usually failed at a stage it skipped.",
      "after": 3,
      "steps": [
        {
          "label": "Frame",
          "note": "Purpose, decision type, who decides, guidelines; then test it."
        },
        {
          "label": "First response",
          "note": "The room reacts and starts to own the issue."
        },
        {
          "label": "First decision",
          "note": "One small real decision, taken early."
        },
        {
          "label": "Open it out",
          "note": "Implications, options and objections, often in subgroups."
        },
        {
          "label": "Lock it in",
          "note": "Owners and dates, read back before anyone leaves."
        },
        {
          "label": "Review the process",
          "note": "Two minutes on how the meeting worked."
        }
      ]
    },
    "P4": {
      "type": "cycle",
      "title": "The review cycle",
      "caption": "Each important room produces a map, a review and a log entry; the entries update the files and choose what to rehearse next.",
      "after": 5,
      "steps": [
        {
          "label": "Page before",
          "note": "Outcome, intelligence, process, language."
        },
        {
          "label": "The room",
          "note": "Read, move, counter, hold."
        },
        {
          "label": "Four questions",
          "note": "Intended, actual, why the difference, keep and change."
        },
        {
          "label": "Log entry",
          "note": "Room, signal, counter-move, temptation, module."
        },
        {
          "label": "Monthly read",
          "note": "Sort by module; look for drift; pick weak skills."
        },
        {
          "label": "Rehearse and update",
          "note": "Weak skills to rehearsal; lessons into the files."
        }
      ]
    }
  }
};
