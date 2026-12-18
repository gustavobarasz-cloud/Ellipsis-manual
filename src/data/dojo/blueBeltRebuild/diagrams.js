// One teaching diagram per Blue Belt part, drawn from the essay's main idea.
export const BLUE_PART_DIAGRAMS = {
  "B1": {
    "P1": {
      "type": "flow",
      "title": "From normal to cluster",
      "caption": "A reading starts with the person's normal and ends with a test, never a verdict. Each step removes a way of being wrong.",
      "after": 4,
      "steps": [
        {
          "label": "Take the baseline",
          "note": "Neutral topics, same room, after first nerves settle."
        },
        {
          "label": "Note the filters",
          "note": "Cold, chair, fatigue, illness, medication, culture, who is present."
        },
        {
          "label": "Spot a deviation",
          "note": "Something started, stopped or changed rate against their normal."
        },
        {
          "label": "Find a cluster",
          "note": "Several independent channels within seconds of each other."
        },
        {
          "label": "Find the stimulus",
          "note": "The question, name or moment the cluster followed."
        },
        {
          "label": "Test it again",
          "note": "Return to the topic later and watch whether it repeats."
        }
      ]
    },
    "P2": {
      "type": "ladder",
      "title": "What a cluster can support",
      "caption": "Each rung needs more than the one below it. Behavior alone climbs only to the third; deceit needs evidence from outside the body.",
      "after": 7,
      "rungs": [
        {
          "label": "Something changed",
          "note": "A deviation from this person's baseline."
        },
        {
          "label": "Arousal or load",
          "note": "Emotion or mental effort, cause still unknown."
        },
        {
          "label": "This topic matters",
          "note": "A cluster tied to one stimulus and window."
        },
        {
          "label": "Content doesn't fit",
          "note": "Feeling or account contradicts what is claimed."
        },
        {
          "label": "Deceit",
          "note": "Only with facts checked outside the conversation."
        }
      ],
      "axis": {
        "low": "Behavior alone",
        "high": "Behavior plus outside evidence"
      }
    },
    "P3": {
      "type": "spectrum",
      "title": "How much of the feeling reaches the face",
      "caption": "Display rules move a felt emotion along this line before anyone sees it. The same inner state can appear anywhere on it, depending on setting and audience.",
      "after": 3,
      "left": {
        "label": "Shown fully",
        "note": "The face carries the feeling, or exaggerates it."
      },
      "right": {
        "label": "Replaced or hidden",
        "note": "The face shows nothing, or a different feeling."
      },
      "marks": [
        {
          "label": "Intensify",
          "pos": 0.05,
          "note": "More than is felt: delight at a dull gift."
        },
        {
          "label": "Qualify",
          "pos": 0.35,
          "note": "Feeling shown, softened by a second expression."
        },
        {
          "label": "De-intensify",
          "pos": 0.55,
          "note": "Less than is felt: the measured candidate."
        },
        {
          "label": "Neutralize",
          "pos": 0.78,
          "note": "Nothing shown: the poker face."
        },
        {
          "label": "Mask",
          "pos": 0.95,
          "note": "A different emotion shown, usually a smile."
        }
      ]
    },
    "P4": {
      "type": "flow",
      "title": "Scoring one response",
      "caption": "Every response is scored on its own, from the first word of the question until someone speaks again, with corrections applied before the total.",
      "after": 4,
      "steps": [
        {
          "label": "Question starts",
          "note": "The clock starts at the questioner's first word."
        },
        {
          "label": "Before",
          "note": "Log what appears while the question lands."
        },
        {
          "label": "During",
          "note": "Log voice, words and body through the answer."
        },
        {
          "label": "After",
          "note": "Log what appears until someone speaks again."
        },
        {
          "label": "Check independence",
          "note": "One movement or one cause counts once."
        },
        {
          "label": "Correct, then total",
          "note": "Apply room, interviewer and baseline, then add."
        }
      ]
    }
  },
  "B2": {
    "P1": {
      "type": "spectrum",
      "title": "Blink rate as a change, not a number",
      "caption": "The rate only matters against this person's own opening rate. A swing toward either end, tied to a moment you can name, is the cue.",
      "after": 1,
      "left": {
        "label": "Slow: about 3/min",
        "note": "Focus, absorption, interest: the gripping-film rate"
      },
      "right": {
        "label": "Fast: 60 to 70/min",
        "note": "Acute stress or arousal; which emotion is unknown"
      },
      "marks": [
        {
          "label": "Typical: 9 to 12",
          "pos": 0.25,
          "note": "Ordinary conversation; sort as average"
        },
        {
          "label": "Still normal: ~20",
          "pos": 0.4,
          "note": "Screens, dry air and talking push it here"
        }
      ]
    },
    "P2": {
      "type": "flow",
      "title": "Four questions for any expression",
      "caption": "An expression is read as an event in time. Felt expressions tend to fade, reach the eyes and arrive with the words; performed ones tend to stop, stay low and trail.",
      "after": 5,
      "steps": [
        {
          "label": "Offset",
          "note": "Fade over seconds, or stop in one step?"
        },
        {
          "label": "Upper face",
          "note": "Eyes and brows engaged, or mouth only?"
        },
        {
          "label": "Leakage window",
          "note": "Anything flash and vanish inside it?"
        },
        {
          "label": "Placement",
          "note": "With the words, or trailing them?"
        },
        {
          "label": "Second channel",
          "note": "Anything else move in the same seconds?"
        }
      ]
    },
    "P3": {
      "type": "spectrum",
      "title": "Hands from ease to strain",
      "caption": "Hand signals sit along one line from relaxed to clenched. Read a move along the line, tied to a topic, not a resting position on it.",
      "after": 3,
      "left": {
        "label": "Digital extension",
        "note": "Fingers uncurl: comfort, agreement, attention"
      },
      "right": {
        "label": "Fists",
        "note": "Anger, restraint or strong disagreement"
      },
      "marks": [
        {
          "label": "Free illustrating",
          "pos": 0.12,
          "note": "Involved in what they are saying"
        },
        {
          "label": "Relaxed arm cross",
          "pos": 0.35,
          "note": "Usually noise: cold, chair, habit"
        },
        {
          "label": "Frozen hands",
          "pos": 0.58,
          "note": "Caution, effort or concealment"
        },
        {
          "label": "Digital flexion",
          "pos": 0.78,
          "note": "Fingers curl in: doubt, stress"
        }
      ]
    },
    "P4": {
      "type": "ladder",
      "title": "Freeze, flight, fight",
      "caption": "Lower-body stress responses ordered as the profiling literature describes them, from least to most visible.",
      "after": 2,
      "rungs": [
        {
          "label": "Freeze",
          "note": "Stops moving, holds breath, makes self smaller"
        },
        {
          "label": "Flight",
          "note": "Feet toward exit, leaning away, barriers, chair back"
        },
        {
          "label": "Fight",
          "note": "Legs splayed, feet planted, body squared and closer"
        }
      ],
      "axis": {
        "low": "Least visible",
        "high": "Most visible"
      }
    }
  },
  "B3": {
    "P1": {
      "type": "spectrum",
      "title": "Load or arousal",
      "caption": "Timing and fluency changes lean toward the effort of thinking; pitch, speed, volume and throat changes lean toward emotional activation. Neither tells you why.",
      "after": 2,
      "left": {
        "label": "Cognitive load",
        "note": "Building or checking an answer: timing breaks down"
      },
      "right": {
        "label": "Arousal",
        "note": "Emotion activates the body: pitch, pace, throat change"
      },
      "marks": [
        {
          "label": "Long latency",
          "pos": 0.1,
          "note": "Gap before the answer, longer than their usual"
        },
        {
          "label": "Echoed question",
          "pos": 0.2,
          "note": "Repeats the whole question to buy time"
        },
        {
          "label": "Speech errors",
          "pos": 0.35,
          "note": "Fillers, restarts, broken words; often both engines"
        },
        {
          "label": "Faster speech",
          "pos": 0.65,
          "note": "Getting it over with, or closing gaps"
        },
        {
          "label": "Rising pitch",
          "pos": 0.85,
          "note": "Tight vocal muscles; fear, anger or excitement"
        },
        {
          "label": "Throat clearing",
          "pos": 0.92,
          "note": "Dry throat under stress; read its timing"
        }
      ]
    },
    "P2": {
      "type": "flow",
      "title": "Scoring a verbal indicator",
      "caption": "An indicator counts only after the question, the person's habits and the question's own pressure have been checked. Then it joins a cluster, never stands alone.",
      "after": 6,
      "steps": [
        {
          "label": "Write the question",
          "note": "Exactly as asked, before you judge the answer"
        },
        {
          "label": "Did it answer?",
          "note": "Hold the words against the question asked"
        },
        {
          "label": "Check verbal baseline",
          "note": "Formal, hedging or apologetic everywhere? Then no spike."
        },
        {
          "label": "Check the stimulus",
          "note": "Accusatory, about unknowns, or asking for order?"
        },
        {
          "label": "Count in a cluster",
          "note": "Several indicators on one topic, ideally with voice cues"
        }
      ]
    },
    "P3": {
      "type": "ladder",
      "title": "Steps of distance",
      "caption": "Each step moves the speaker further from the act. The step only means something when this speaker usually stands closer.",
      "after": 5,
      "rungs": [
        {
          "label": "\"I sent it\"",
          "note": "Owned act: speaker is the agent"
        },
        {
          "label": "\"We sent it\"",
          "note": "Shared agency; baseline for Team speakers"
        },
        {
          "label": "\"It got sent\"",
          "note": "Agent gone: passive voice or pronoun absence"
        },
        {
          "label": "\"You just send it\"",
          "note": "Generic you: a rule about everyone"
        },
        {
          "label": "\"That person sent it\"",
          "note": "Distancing noun: a known name avoided"
        }
      ],
      "axis": {
        "low": "Close",
        "high": "Distant"
      }
    },
    "P4": {
      "type": "flow",
      "title": "Harvesting a word",
      "caption": "A harvested word is only as good as its direction, its weight and its baseline. Write it verbatim with the topic, then let it predict.",
      "after": 2,
      "steps": [
        {
          "label": "Hear the word",
          "note": "Adjectives about emotional content or animated moments"
        },
        {
          "label": "Sort its direction",
          "note": "Liked or disliked? Watch for sarcasm."
        },
        {
          "label": "Weigh the charge",
          "note": "Mild or hot; recurring across topics?"
        },
        {
          "label": "Check the habit",
          "note": "Default intensifier, jargon or second language?"
        },
        {
          "label": "Write it verbatim",
          "note": "With the topic beside it, then predict the next"
        }
      ]
    }
  },
  "B4": {
    "P1": {
      "type": "flow",
      "title": "From evidence to a written need",
      "caption": "Evidence comes before the need, and the projection check comes before anything is written.",
      "after": 5,
      "steps": [
        {
          "label": "Collect four channels",
          "note": "Additions, story payoffs, complaints, cheap behaviors."
        },
        {
          "label": "Assign the need",
          "note": "Primary by breadth across topics; secondary by domain."
        },
        {
          "label": "Watch a touch",
          "note": "Cluster within seconds, then a recovery move."
        },
        {
          "label": "Check projection",
          "note": "Is this your own top need? Add evidence."
        },
        {
          "label": "Write the read",
          "note": "Need, setting, evidence, fear, confidence word."
        }
      ]
    },
    "P2": {
      "type": "spectrum",
      "title": "Heat against stakes",
      "caption": "The further heat runs past the practical stakes, the stronger the pointer to a need. Check for hidden stakes first.",
      "after": 3,
      "left": {
        "label": "Heat fits stakes",
        "note": "Emotion scales with what actually depends on it."
      },
      "right": {
        "label": "Heat far exceeds stakes",
        "note": "Surplus often comes from a touched fear."
      },
      "marks": [
        {
          "label": "Hidden stakes",
          "pos": 0.3,
          "note": "Looks excessive; the person knows facts you lack."
        },
        {
          "label": "Accumulated strain",
          "pos": 0.5,
          "note": "Small trigger after a long bad stretch."
        },
        {
          "label": "Expressive baseline",
          "pos": 0.55,
          "note": "Their ordinary level is high."
        },
        {
          "label": "Need pointer",
          "pos": 0.85,
          "note": "Large surplus, aimed at someone with no power over outcome."
        }
      ]
    },
    "P3": {
      "type": "flow",
      "title": "The six decision styles in order",
      "caption": "Each style shades into its neighbors, and most people show two of the six.",
      "after": 3,
      "steps": [
        {
          "label": "Deviance",
          "note": "Will this help me stand out or break norms?"
        },
        {
          "label": "Novelty",
          "note": "Is this noticeably new, and will others see it?"
        },
        {
          "label": "Social",
          "note": "Will people around me show interest or connect?"
        },
        {
          "label": "Conformity",
          "note": "Is my peer group doing this; is it acceptable?"
        },
        {
          "label": "Investment",
          "note": "Will this give me a valuable return?"
        },
        {
          "label": "Necessity",
          "note": "What makes this necessary versus other options?"
        }
      ]
    },
    "P4": {
      "type": "ladder",
      "title": "The social stability scale",
      "caption": "Each column is scored 1 to 3: locus of control, following behavior, esteem.",
      "after": 4,
      "axis": {
        "low": "Less stable",
        "high": "More stable"
      },
      "rungs": [
        {
          "label": "Score 1",
          "note": "Victim language; absorbs others' moods; identity from others' opinions."
        },
        {
          "label": "Score 2",
          "note": "Locus shifts by context; adopts intense emotions; seeks little validation."
        },
        {
          "label": "Score 3",
          "note": "Owns outcomes; insulated from others' moods; admits mistakes, seeks advice."
        }
      ]
    }
  },
  "B5": {
    "P1": {
      "type": "ladder",
      "title": "From demand to need",
      "caption": "Each step down answers the question why. The lower the step, the less often it is said aloud, and the more ways it can be met.",
      "after": 5,
      "rungs": [
        {
          "label": "Position",
          "note": "What they say they want: a number, a term, a yes"
        },
        {
          "label": "Interests",
          "note": "Why they want it: fears, constraints, goals"
        },
        {
          "label": "Basic needs",
          "note": "Security, livelihood, belonging, recognition, control"
        }
      ],
      "axis": {
        "low": "Said aloud",
        "high": "Rarely said"
      }
    },
    "P2": {
      "type": "spectrum",
      "title": "How much of a concern",
      "caption": "People want each concern met to a fitting degree. Too little feels like drowning; too much can hit a concern as well.",
      "after": 1,
      "left": {
        "label": "Ignored",
        "note": "Devalued, excluded, overruled, put down, trivialized"
      },
      "right": {
        "label": "Overloaded",
        "note": "More than the moment calls for"
      },
      "marks": [
        {
          "label": "Hit",
          "pos": 0.12,
          "note": "Anger, withdrawal, rigid thinking, going it alone"
        },
        {
          "label": "Appropriate",
          "pos": 0.5,
          "note": "Fair, honest, fits the circumstances"
        },
        {
          "label": "Excess",
          "pos": 0.88,
          "note": "Made to choose every detail of a simple order"
        }
      ]
    },
    "P3": {
      "type": "flow",
      "title": "Tracing a flare",
      "caption": "A visible change says that a concern may be unmet, not which one. Work back from the change to the act, then check.",
      "after": 4,
      "steps": [
        {
          "label": "See the change",
          "note": "Out of the ordinary for this person"
        },
        {
          "label": "Fix the onset",
          "note": "The last act or remark before it began"
        },
        {
          "label": "Run the five",
          "note": "Which concern did that act touch?"
        },
        {
          "label": "Match the shape",
          "note": "Anger, withdrawal or stiffness fits the concern?"
        },
        {
          "label": "Check it",
          "note": "Plain question or re-observation; rule out stress and need"
        }
      ]
    },
    "P4": {
      "type": "spectrum",
      "title": "Who is speaking?",
      "caption": "Most statements in a dispute mix the role and the person. Read where a line sits, and watch whether it moves when the audience leaves.",
      "after": 3,
      "left": {
        "label": "The role",
        "note": "What the job or constituents require them to say"
      },
      "right": {
        "label": "The person",
        "note": "What they want for themselves"
      },
      "marks": [
        {
          "label": "Policy line",
          "pos": 0.08,
          "note": "Same words whatever you say"
        },
        {
          "label": "Constituent echo",
          "pos": 0.3,
          "note": "'My board will never accept that'"
        },
        {
          "label": "Apologetic refusal",
          "pos": 0.5,
          "note": "'My hands are tied,' with visible friction"
        },
        {
          "label": "Off-record aside",
          "pos": 0.75,
          "note": "'Honestly, between us...' in the corridor"
        },
        {
          "label": "Personal concern hit",
          "pos": 0.92,
          "note": "Heat aimed at someone in the room"
        }
      ]
    }
  },
  "B6": {
    "P1": {
      "type": "flow",
      "title": "The order of a fast read",
      "caption": "Each layer is measured against the one before it. Conclusions about decision style and interests come last because they depend on everything earlier.",
      "after": 4,
      "steps": [
        {
          "label": "Note the room",
          "note": "Filters and role before the first question."
        },
        {
          "label": "Initial observations",
          "note": "Starting state of your four Quadrant channels."
        },
        {
          "label": "Listen to words",
          "note": "Pronouns, adjectives, locus, where talk returns."
        },
        {
          "label": "Mark and circle",
          "note": "Each change tied to the topic that produced it."
        },
        {
          "label": "Fill the rim",
          "note": "Needs, decision style, stability, interests."
        },
        {
          "label": "Write the check",
          "note": "What you will test before trusting the page."
        }
      ]
    },
    "P2": {
      "type": "spectrum",
      "title": "What minutes can support",
      "caption": "The further right a claim sits, the more behavior across settings it needs. A few minutes support only the left side.",
      "after": 2,
      "left": {
        "label": "Currency of the moment",
        "note": "One exchange, one scope, readable in minutes."
      },
      "right": {
        "label": "Developmental stage",
        "note": "Many scored written answers, never a conversation."
      },
      "marks": [
        {
          "label": "Role behavior",
          "pos": 0.12,
          "note": "What the job or deadline requires."
        },
        {
          "label": "Pressure pattern",
          "pos": 0.38,
          "note": "Diplomat or Expert fallback, held as hypothesis."
        },
        {
          "label": "Cross-setting habit",
          "pos": 0.65,
          "note": "Same currency where the role does not require it."
        },
        {
          "label": "Center of gravity",
          "pos": 0.95,
          "note": "Scored stage across dozens of completions."
        }
      ]
    },
    "P3": {
      "type": "flow",
      "title": "The check loop",
      "caption": "A read becomes evidence only when it meets something that could prove it wrong. The record of outcomes is what improves the next read.",
      "after": 5,
      "steps": [
        {
          "label": "Write the read",
          "note": "Observation, currency verb, scope, confidence."
        },
        {
          "label": "Write the falsifier",
          "note": "What would show the read was wrong."
        },
        {
          "label": "Ask or re-observe",
          "note": "Open, anchored, neutral question, then a pause."
        },
        {
          "label": "Read the answer",
          "note": "Words and the returning cluster, side by side."
        },
        {
          "label": "Score the outcome",
          "note": "Hit, miss, partial or untested."
        },
        {
          "label": "Update the matrix",
          "note": "Change the entry, and note what misled you."
        }
      ]
    },
    "P4": {
      "type": "flow",
      "title": "The sequence to recognize",
      "caption": "A simplified version of the influence literature's order, read from the receiving end. The request at the end is the stimulus the whole cluster points to.",
      "after": 1,
      "steps": [
        {
          "label": "Unusual opener",
          "note": "Something odd that pulls you out of routine."
        },
        {
          "label": "Quiet profiling",
          "note": "Questions and attention that map your needs."
        },
        {
          "label": "Pacing",
          "note": "Mirroring, matched cadence, cold reading, confessions."
        },
        {
          "label": "Priming",
          "note": "A mood or state set before the substance."
        },
        {
          "label": "Lead, then ask",
          "note": "They change pace; the request arrives."
        },
        {
          "label": "Test agreement",
          "note": "Small yeses checked; warmth tracks your answer."
        }
      ]
    }
  }
};
