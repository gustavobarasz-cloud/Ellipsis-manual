# What left the Blue Belt, and where it goes

Build note for the Brown Belt and Sanctuary rebuilds. Made Dec 18, 2026. Gus's decision (Dec 12): Blue is reading only; negotiation and elicitation go to Brown; all bonding material goes to Sanctuary; no repeats across tracks. Nothing below was deleted from the code or data: the old text stays in `src/data/dojo/blueBelt.json` and `src/data/dojo/chaseHughesIntegration.js`, and the old components stay in `src/components/dojo/BlueBeltLabs.jsx`. The Blue pages simply stop showing them.

## To Brown (influence and negotiation)
- Old B5 P1: tactical empathy labels ("It seems like…"), the accusation audit, the 60-second label drill and its lab (`BlueB5LabelLab`, `labs.B5_prompts`).
- Old B4 P3: looping (reflect, check, correct) as a negotiation move.
- Old B5 P4: rapid rapport, mirroring, pacing and leading, priming as things you do (Blue keeps only spotting them done to you). Training Planner drill TP1-W28-31.
- Old B3 P4: impact validation (answering a need). Training Planner drill TP1-W25 keeps its need-listening half in Blue.
- Old B3 drills: the "good" and "bad" response lines in `labs.B3_drills` (answering the need beneath a position).
- Old B2 drills: the check-back label lines in `labs.B2_drills`.
- FATE (focus, authority, tribe, emotion), used to steer attention. Not found in the source books pulled from Drive, so Blue drops it; Brown should verify before using it.
- 6MX Chapter 8 elicitation and Chapter 14 compliance (never in Blue; noted so Brown picks them up).
- The Bilingual & Register Calibration Desk (`BlueDialectSwitcher`, `dialects` in blueBelt.json): its boundary, label, accusation-audit and looping lines.
- Capstone old test 1 pass line "at least one label followed by a full pause".

## To Sanctuary (closeness)
- Old B4 P1 three conversations (practical, emotional, social) and the Fixer Trap lab (`BlueB4ConversationLab`, `labs.B4_drills`). Sanctuary L2.
- Old B4 P2 deep questions. Sanctuary L2.
- Old B5 P2 empathy across difference. Sanctuary L2.
- Old B5 P3 empathy versus compassion, the self-other boundary. Sanctuary L4.
- Old B6, all of it: warmth and competence, the liking gap, escalating disclosure and the ping, going first, the initiation traffic-light lab (`BlueB6TrafficLightLab`, `labs.B6_drills`). Sanctuary L2.
- The Bond column of the Blue grid (`gridStages[].bond`).
- The register desk's warmth-ping and invite lines.
- Care guardrails per module (`weeks[].guardrail`) and Sanctuary pairing links (`BLUE_WEEK_PAIRINGS`).
- Capstone old test 3 (one real initiation).

## Repeats to remove elsewhere
- Sanctuary S2.2 "core concerns listening" repeats Blue Module 5 Part 2. Drop it from Sanctuary when Sanctuary is rebuilt; point back to Blue if needed.

## Dropped
- Epistemic Check boxes and evidence tiers (one plain line where the evidence is weak), author eyebrows, page references, deepening notes.

## Tools (Dec 18 rebuild)

- Interactive labs kept and placed in the part whose essay they practise: stress-load scoring lab in Module 1 Part 4, felt-and-performed expression lab in Module 2 Part 2, a reading-only view of the needs lab in Module 4 Part 1, the Quadrant and Behavior Compass panel in Module 6 Part 1 and on the Read Grid.
- To Brown: the FATE switchyard simulator (M06) and FATE itself (not found in the books on hand; Brown should verify before teaching it); the needs lab's influence controls (dosage, specificity) and the "currency overfeed" practice lab; the six-minute sonar plot (M07), whose "pings" are the response phase.
- The quadrant panel's old "response phase" step is replaced in Blue by "the check" (Module 6 Part 3).
- Old Blue lab components (cluster lab, currency lab, need decoder, conversation lab, label lab, traffic light, dialect switcher, Friday workshop) are left in code but no longer shown. Reading parts are replaced by new reading drills per part; influence parts go to Brown, bonding parts to Sanctuary as listed above.
- Simulator jargon reworded to the essays' terms (cluster points on the 1 to 4 scale, "more than 11" line, before/during/after windows, stop versus fade, verbal lag).

## Review fixes (Dec 18)
- Renamed "3-Minute Profiling Matrix" to "Profiling Matrix"; six lines, one per module (baseline, body, voice and words, needs, interests, check).
- "Six-Minute Profile" naming changed to "Fast Profile" (avoid echoing a book title).
- Currency "Approval" renamed "Standing" so it no longer collides with the social need of the same name.
- Decision-style code for investment is IV (IN stays intelligence).
- Read Grid top stage relabelled "Beyond the Strategist" (White does not name Construct-Aware); every stage's line reads "Inner sentence".
- Likely verbatim lines from the source replaced with paraphrase or original examples (Module 4 Parts 1 and 4, Module 6 Part 4).
- Repeats of White cut to back-references (Module 1 Part 1 filters, Module 4 Part 1 fears and tells, Module 6 Part 4 transactional warmth). The delay test kept only in Module 6 Part 4.
- Drift trimmed: woodcarver story ends at what to notice; mirroring passage describes recognition only.
