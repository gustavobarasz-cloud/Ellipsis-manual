# Brown Belt build notes

Notes for Gus, kept out of the reader pages. Written Dec 18, 2026, when the Brown Belt was rebuilt on the approved map (`notes/brown-belt-coverage-map.md`) and published live.

## How it was built
- Six modules drafted in parallel from one shared drafting brief, then checked by three independent checkers (Modules 1-3 accuracy and author fidelity; Modules 4-6 the same; cross-cutting repeats, pointers, drift and rule breaks). 96 checker fixes applied. The drafting and checker briefs are saved outside the repo in the project's shared folder (`prompts/belt-drafting-brief.md`, `prompts/belt-checker-brief.md`), not in the repo, until Gus says whether prompts belong here.
- Reader data: `src/data/dojo/brownBeltRebuild/` (Br1-Br6 essays, rungs, Part 4 drills, Apply; `tools.js` drills, script cards in three registers, field drills; `diagrams.js`; `belt.js` overview, Script-Book intro, capstone). Old data stays in `src/data/dojo/brownBelt.json` and is no longer shown except the old labs' data.
- Tools placed per part: Module 1 Part 2 face-weight calculator and ask rewriter; Module 2 Part 1 two-track lab; Module 2 Part 4 hidden-track simulator; Module 3 Part 1 label drill; Module 4 Part 2 dosage lab; Module 4 Part 3 elicitation simulator; Module 4 Part 4 45-second compressor; Module 5 Part 2 why-to-what/how lab; Module 6 Part 2 compliance-ladder simulator. The old renovation simulator (friendship repair) is not shown (Sanctuary). The old Dialect Desk and Golden Thread tabs are replaced by script cards per part and the Script-Book tab.

## Decisions made while writing (for Gus to keep or swap)
- FATE is not taught: no source found in the books on hand.
- ECNI (exclude, consult, negotiate, inform) confirmed in Negotiating the Nonnegotiable and taught in Module 5 Part 1.
- "The Ackerman sequence" and "ECNI" keep their method names in reader text (not author names).
- Rules added while drafting, not from an author, now tagged heuristic: "at most one wrap" and the surviving-ask test (Module 1 Part 2), epistemic precision vs deference hedging (Module 1 Part 3), one-notch convergence (Module 2 Part 3), the 45-second compressor target (Module 4 Part 4), "impact validation" and "the formality drop" (curriculum names).
- Not taught: the manual's negative embedded commands and the foot-contact technique (Module 2 Part 4); Van Edwards' NUT Job and difficult types (not on hand).
- Module 1 Part 4 relies on the "start with no" coach's method from memory (book not on hand): the whole part is tagged.
- Several Apply pages use a relative asking for a loan or co-signature as the personal example (Modules 2, 3, 4, 6): could be varied in a later pass.

## Purple tags
Sections carrying a tag (heuristic = practitioner rule of thumb, map or procedure; unverified = study, figure or claim not checked or contested):
- Module 1 Part 2, "One wrap, and the ask intact": heuristic
- Module 1 Part 2, "Weight in Spanish: tú, usted, vos": heuristic
- Module 1 Part 3, "Powerless and powerful style": unverified
- Module 1 Part 3, "The markers, one by one": unverified
- Module 1 Part 3, "Accent and belief": unverified
- Module 1 Part 4, "(opening: whole part)": heuristic
- Module 1 Part 4, "Granting the veto": heuristic
- Module 1 Part 4, "Need is a bargaining position": heuristic
- Module 2 Part 2, "(opening: whole part)": heuristic
- Module 2 Part 2, "The frame-break": heuristic
- Module 2 Part 3, "(opening: whole part)": unverified
- Module 2 Part 3, "One notch, not a costume": heuristic
- Module 2 Part 4, "Breaking autopilot": heuristic
- Module 2 Part 4, "Focus, interest, curiosity": heuristic
- Module 2 Part 4, "The seven gestural markers": heuristic
- Module 2 Part 4, "Presuppositions": unverified
- Module 2 Part 4, "Embedded commands and their vehicles": heuristic
- Module 2 Part 4, "Words matched to motivation": heuristic
- Module 2 Part 4, "Spotting the third track, and the radar trip": unverified
- Module 3 Part 1, "Why a label works": unverified
- Module 3 Part 1, "The accusation audit": heuristic
- Module 3 Part 1, "Label, full stop, then the boundary": heuristic
- Module 3 Part 2, "Why it works": unverified
- Module 3 Part 2, "Four uses": heuristic
- Module 3 Part 3, "Why synchrony builds liking": unverified
- Module 3 Part 3, "Mirroring and matching on purpose": unverified
- Module 3 Part 3, "From pacing to leading": unverified
- Module 3 Part 3, "Imperfection on purpose": heuristic
- Module 3 Part 3, "Priming": unverified
- Module 3 Part 3, "Warmth that holds after the answer": heuristic
- Module 3 Part 4, "(opening: whole part)": heuristic
- Module 4 Part 1, "Four kinds of move": heuristic
- Module 4 Part 1, "Advocate before the second question": heuristic
- Module 4 Part 1, "Each logic's default reveal": heuristic
- Module 4 Part 2, "Impact validation and the identity people want seen": heuristic
- Module 4 Part 2, "Prepare, and say what you are after": unverified
- Module 4 Part 2, "Draw out what someone wants": heuristic
- Module 4 Part 3, "(opening: whole part)": heuristic
- Module 4 Part 3, "Statements instead of questions": heuristic
- Module 4 Part 3, "The six levers inside the target": heuristic
- Module 4 Part 3, "The hourglass": heuristic
- Module 4 Part 3, "Masks and controlled regression": heuristic
- Module 4 Part 4, "The forty-five-second compressor": heuristic
- Module 4 Part 4, "Elicitation defense": heuristic
- Module 4 Part 4, "The formality drop": heuristic
- Module 5 Part 1, "Three buckets": heuristic
- Module 5 Part 1, "Who decides who decides": heuristic
- Module 5 Part 1, "The anatomy of a negotiation": heuristic
- Module 5 Part 1, "Framing for the way they choose": heuristic
- Module 5 Part 1, "Steering out loud": unverified
- Module 5 Part 2, "(opening: whole part)": heuristic
- Module 5 Part 2, "Deadlines are rarely fixed": unverified
- Module 5 Part 3, "Ranges, odd numbers and terms": heuristic
- Module 5 Part 3, "The Ackerman sequence": heuristic
- Module 5 Part 3, "Three bargaining styles": heuristic
- Module 5 Part 4, "Your floor is not your target": unverified
- Module 5 Part 4, "Where leverage comes from": heuristic
- Module 5 Part 4, "Positive, negative, normative": heuristic
- Module 5 Part 4, "Showing the walk-away": unverified
- Module 6 Part 1, "Reciprocity: the debt you did not choose": unverified
- Module 6 Part 1, "Commitment, consistency and the label": unverified
- Module 6 Part 1, "Social proof and authority": unverified
- Module 6 Part 1, "Pre-suasion: the moment before the ask": unverified
- Module 6 Part 2, "The foot in the door": unverified
- Module 6 Part 2, "The door in the face": unverified
- Module 6 Part 2, "The ladder in the body": heuristic
- Module 6 Part 2, "The double bind": heuristic
- Module 6 Part 2, "Reactance": heuristic
- Module 6 Part 2, "But you are free": unverified
- Module 6 Part 2, "The ratchet and the reset": heuristic
- Module 6 Part 3, "What breaks, and what repair is for": unverified
- Module 6 Part 3, "Own the act": unverified
- Module 6 Part 3, "The parts of an apology, by weight": unverified
- Module 6 Part 3, "Explanation, excuse and contrast": heuristic
- Module 6 Part 3, "The promise and the proof": unverified
