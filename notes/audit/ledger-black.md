# Ledger: old Black Belt (checker)

Read: /home/user/work/audit/BRIEF.md; all seven maps in /home/claude/ellipsis-manual/notes/ (black, sanctuary, brown, blue, white coverage maps; blue-belt-moves; white-belt-build-notes); /home/user/work/audit/books.md (searched, no Black items). Old content: src/data/dojo/blackBelt.json, every key (beltMeta, orientation, evidenceCols, dialectGuides, dialectsV4, weeks Bk1-Bk6 with lead, guardrail, teachingBlocks, sourceDrills, assembly, deliverables, connect, research and 18 parts, initialCodex, steeringScenarios, dropRope, seams, gridStages, gauntletCriteria, capstone, sanctuaryL4Pairing); src/data/dojo/chaseHughesIntegration.js DOJO_EXTENDED_PARTS (only Bk5 and Bk6 keys exist; Bk1-Bk4 have none), plus DOJO_WEEK_LAB_ENHANCEMENTS.Bk5/Bk6 and BLACK_BELT_EXTREME_EPISTEMIC_REFERENCE because the Black map names them; components BlackBeltLabs.jsx, SafetyCandorRadarWidget, BlackBeltModels.jsx and M12Simulator, read only to identify the labs. Read-only; nothing in the repo was changed.

Reading rule used: an idea inside an old part that a map KEEPs or MOVEs whole travels with that part ("by KEEP"), so it counts as HOMED unless it clashes with another map or a rule. Module-level blocks (teaching blocks, drills, guardrails, labs, deliverables) and belt-level fields count only if a map names them.

ASK 1 (bridge self) is undecided. Rows it affects carry HOMED-IF-ASK1 in the note. Sanctuary S4.3 can receive Janet Bennett's marginality, third-culture kids and bicultural identity integration by name; anything else from old Bk3 that S4.3 does not name is marked NO-HOME.

| # | Idea | Old location (part id / field) | Planned home | Status | Note (one line) |
|---|---|---|---|---|---|
| 1 | Belt question "What is the room, and can I be a bridge?" | beltMeta.question; orientation.question | Replaced by Black map belt question | DROP-OK | Bridge half follows ASK 1. |
| 2 | Concentric Layer 4 / paired I-Thou layer line; grid-columns line | beltMeta.layerLine, columnsLine | Black map Belt frame DROP (layer headings, pairings) | DROP-OK | I-Thou wording must not reach readers. |
| 3 | Belt as stepping outside the two-person conversation to see what shapes it; the reader as a cultural broker | orientation.teaches; preview | Black Overview (KEEP belt as integration) | HOMED |  |
| 4 | "In martial arts a black belt is where serious study begins" | orientation.teaches[2]; preview; capstone.layer1Mechanism; capstone.extra[1] | Black map DROP (beltMeta lines in dojo language) | DROP-OK | Appears in four places; all must go. |
| 5 | Pocket card cues: read the room before the person; name the pattern, not the person; offer a better game | beltMeta.pocketCard.cues | none | NO-HOME | Ideas live in M1/M3, but no map says whether the pocket card survives or what it says. |
| 6 | Pocket card back: "Am I a bridge here, or a code-switcher?" | beltMeta.pocketCard.back | none | NO-HOME | HOMED-IF-ASK1 only if Sanctuary S4.3 names it; identity question. |
| 7 | Theory 1: rooms have cultures; Bennett's positions are perceptual, not personality; "in Defense" is a category error | orientation.theoryItems[0] | Black M1 P1 | HOMED |  |
| 8 | Theory 2: the pattern belongs to the system; change your own part | orientation.theoryItems[1] | Black M3 P1 | HOMED |  |
| 9 | Theory 3: naming a covert dynamic aloud loosens its grip (later action logics make the implicit explicit) | orientation.theoryItems[2] | Black M3 P4 | HOMED |  |
| 10 | Theory 4: the bridge self is a stance (Integration; encapsulated to constructive) | orientation.theoryItems[3] | Sanctuary S4.3 (if ASK 1) or DROP | HOMED | HOMED-IF-ASK1. S4.3 can receive it (names Janet Bennett's marginality). |
| 11 | Correction: no source equates a Defense culture with the Opportunist stage | orientation.theoryItems[4] | none | NO-HOME | Needed at least as a NOTE: gridStages dm/bridges columns (kept for M6 P3) re-pair action logics with DMIS positions. |
| 12 | "Alchemist's amusement" kept only with its warning: detachment that misses real danger | orientation.theoryItems[5] | Black M4 P2 (old Bk5 P2 limits) | HOMED |  |
| 13 | Unitive language is a contemplative stance, not a negotiation skill | orientation.theoryItems[6] | Sanctuary S4.4 (Unitive stance) | HOMED |  |
| 14 | "What you bring": a lifetime between cultures, interpreting as brokerage, Zen/SGI detachment (also Bk2 "interpreting is brokerage at the sentence level") | orientation.bring; Bk2.teachingBlocks[2] | none | NO-HOME | Tailored to Gus; Blue dropped its equivalent. Should be listed as DROP. |
| 15 | Edge: the translation tax at scale | orientation.edges[0] | Black M2 P4 | HOMED |  |
| 16 | Edge: the Observer fallback in groups (watching the system, never stepping in) | orientation.edges[1] | none | NO-HOME | Group version of a White M2 fallback; not carried by any map. |
| 17 | Edge: the Strategist's blind spot, overestimating others' readiness | orientation.edges[2]; Bk4.teachingBlocks items[5] | Black M3 P2 (old Bk4 P2 layer1) | HOMED |  |
| 18 | Edge: Reversal, a frustrating room tempting you to idealize the other culture | orientation.edges[3] | Black M1 P1 (DMIS Reversal) | HOMED |  |
| 19 | Evidence columns (rooms mapped, dynamics named, frames held, translations dropped, codex entries, bridge moments) | beltMeta.evidenceCols; evidenceCols | Black map DROP | DROP-OK |  |
| 20 | Lens cards per part (author, why here, native use, limit) | parts[].notes, all 18 parts | not in Black's Dropped list | NO-HOME | Brown's map drops lens cards; Black's does not. The Limit lines are the evidence lines the writing standard keeps. |
| 21 | Connect-and-argue tables and paragraphs | weeks[].connect | Black map DROP | DROP-OK |  |
| 22 | Research-further threads and deepen prompt | weeks[].research | Black map DROP | DROP-OK |  |
| 23 | Practice rungs, nine per part | parts[].rungs | Black Practice rungs (White form, no author names) | HOMED | Many prompts are tailored to Gus (rooms he interpreted in, Spain, his promotion talk, "Orders Grid"); closingNote lines too. Rewrite to author-fit. |
| 24 | Script lines: tentative reframe and no-sell boundary in four registers, with register notes | dialectGuides.* | Black Belt frame KEEP | HOMED | Relabel "at work / in your personal life". |
| 25 | Script lines: downshift, reframe and exit-the-game in four registers | dialectsV4.*.downshift/reframe/exitGame | Black Belt frame KEEP | HOMED | The us_personal downshift ("share how the week landed") is a closeness line; cut it. |
| 26 | Script lines: confidant / Kegan mirror in four registers; "ask permission before a confidant mirror" | dialectsV4.*.confidant; dialectGuides.personal_us.note | Black Belt frame KEEP (whole dialect set) | RULE-BREAK | Confidant material is Sanctuary S4.1's; the map keeps every dialect line in Black. |
| 27 | Four-dialect brokerage desk (BlackDialectSwitcher) | BlackBeltLabs.jsx, on Bk2 P2 and Bk3 P3; assembly "3-Dialect Downshift Studio" | Black (dialect lines KEEP) | HOMED | Component not named in the map; its Bk3 P3 slot follows ASK 1. |
| 28 | Read the room before reading any individual | Bk1.lead | Black M1 | HOMED |  |
| 29 | Guardrail: using the room map to feel superior to the room | Bk1.guardrail; seams[0] | Black M1 P1 (old P1 rule and non-example) | HOMED | Seam's "Beginner's Mind check" is not named anywhere; it travels only inside P1's rule. |
| 30 | Bennett's positions for rooms: team/family markers and what to do in each (simple categories; commonality first; never correct stereotypes head-on) | Bk1.teachingBlocks[2]; P1 tables | Black M1 P1 | HOMED |  |
| 31 | Torbert on culture: conventional logics value similarity, postconventional value difference | Bk1.teachingBlocks[3].items[0] | none | NO-HOME | Module-level block; no part carries it. |
| 32 | Invisible rules: who may interrupt, who yields, whether data or hierarchy wins | Bk1.teachingBlocks[3].items[1] | Black M1 P2 (Schein's assumptions) / M1 P4 | HOMED |  |
| 33 | The real meeting: the agenda hides a status dispute; three conversations at group scale | Bk1.teachingBlocks[3].items[2] | none named | NO-HOME | Core of capstone t1 ("the real conversation"). The three conversations are taught in Sanctuary S2.3, so Black needs the group use plus a pointer. |
| 34 | Reading the culture you come from (family, school, church, country hold positions too) | Bk1.teachingBlocks[3].items[3] | none | NO-HOME |  |
| 35 | Drill: room scan (three words on entering: position, who holds the floor, real conversation) | Bk1.sourceDrills.daily | none | NO-HOME |  |
| 36 | Drill: institutional audit of your own team (position, rewarded behaviours, unsayable truths) | Bk1.sourceDrills.office; P2 rung 7 | none named | NO-HOME |  |
| 37 | Drill: audit one social circle or family system the same way, with compassion | Bk1.sourceDrills.personal | none | NO-HOME |  |
| 38 | Deliverable: two room maps (position, invisible rules, rewarded behaviours, forbidden truths, what is possible) | Bk1.deliverableName/Hint | Black M6 P1 Toolkit (room reads) | HOMED |  |
| 39 | Safety-by-candor radar (four zones: learning, apathy, anxiety, comfort) | SafetyCandorRadarWidget on Bk1 P3; assembly "Room Culture & Safety Radar" | none | NO-HOME | Tool not named in the map; its zone labels borrow DMIS words (Defense, Minimization). |
| 40 | DMIS: ethnocentric and ethnorelative construals, seven positions | Bk1 P1 layer1, tables | Black M1 P1 | HOMED |  |
| 41 | DMIS evidence: IDI/IDC, Minimization as transitional, weak fit for transnational people | Bk1 P1 Limit, layer1 | Black M1 P1 (one evidence line) | HOMED |  |
| 42 | "Hidden immigrant" in a Minimization room | Bk1 P1 layer3 | Black M1 P1 by KEEP; Sanctuary S4.3 if ASK 1 | HOMED | HOMED-IF-ASK1. If TCK material goes to S4.3, cut it from M1 P1 or it is taught twice. |
| 43 | Schein's three levels: artifacts, espoused values, basic assumptions | Bk1 P2 | Black M1 P2 | HOMED |  |
| 44 | Contradiction hunt and rule-break test; two sessions before recording a rule | Bk1 P2 layer1/layer2 | Black M1 P2 | HOMED |  |
| 45 | Collective immunity behind value-habit gaps (Kegan and Lahey) | Bk1 P2 layer3 | Black M1 P2 by KEEP | HOMED | One line; point back to White M3 for the immunity map. |
| 46 | Edmondson's psychological safety: definition, link to team learning, not niceness, Project Aristotle | Bk1 P3 | Black M1 P3 | HOMED |  |
| 47 | Match candor to the room's safety; small low-risk moves; written record when safety is low | Bk1 P3 layer2, layer1Table | Black M1 P3 | HOMED | "Standing Rule 9" label must go. |
| 48 | A quiet practical meeting running a social conversation about standing | Bk1 P3 layer3 | Black M1 P3 by KEEP | HOMED | Point to Sanctuary S2.3 for the three conversations. |
| 49 | Translate a proposal, request or boundary into a form another culture can take in | Bk2.lead | Black M2 | HOMED |  |
| 50 | The downshift: re-pitch into the room's native currency (efficiency, risk, ROI, loyalty, tradition) | Bk2.teachingBlocks items[0]; P2 layer1Table | Black M2 P2 (old Bk2 P2 KEEP) | HOMED | The map never names "downshift"; it travels only inside old Bk2 P2. |
| 51 | Core-stake rule: translate the wrapper and the sequence, never the core ask (Diplomat's shadow at group scale) | Bk2.guardrail; seams[1]; P2 rule | Black M2 P2 | HOMED |  |
| 52 | Brokering between tribes: validate each side's method, translate one side's fears into the other's goals | Bk2.teachingBlocks items[1] | Black M2 P3 (old P3 office line) | HOMED |  |
| 53 | Sequencing across cultures: relationship before business, sobremesa; the US reverse | Bk2.teachingBlocks items[2]; P2 table | Black M2 P2 | HOMED |  |
| 54 | Virtual third culture: a shared space that belongs to neither side | Bk2.teachingBlocks items[4]; Bk2.connect; grid Achiever bridges move | none | NO-HOME |  |
| 55 | Platinum Rule at group level | Bk2.teachingBlocks items[5] | none | NO-HOME |  |
| 56 | Drill: three-dialect rewrite (one idea for a Defense, a Minimization and an Adaptation room) | Bk2.sourceDrills.daily | none | NO-HOME |  |
| 57 | Drill: use the downshift on one real proposal at work | Bk2.sourceDrills.office | Black M6 P1 Toolkit (broker scripts); capstone t4 | HOMED | Via the deliverable. |
| 58 | Drill: ask a friend from another background about their culture's rules and translate one habit | Bk2.sourceDrills.personal | none | NO-HOME |  |
| 59 | Deliverable: one brokered proposal, debriefed (changed, survived, lost) | Bk2.deliverableName/Hint | Black M6 P1 Toolkit (broker scripts); capstone t4 | HOMED |  |
| 60 | Shapiro's tribes effect: identity threat, any gain for you is a loss for me | Bk2 P1 | Black M2 P1 | HOMED |  |
| 61 | The five lures and a first step out of each | Bk2 P1 tables | Black M2 P1 | HOMED | Sacred lure points to M5 P2. |
| 62 | Never throw lure labels at people as accusations | Bk2 P1 rule, nonExample | Black M2 P1 | HOMED |  |
| 63 | Crosscutting connections to counter us-versus-them | Bk2 P1 layer3 | Black M2 P1 by KEEP | HOMED |  |
| 64 | Hall: high and low context | Bk2 P2 | Black M2 P2 | HOMED |  |
| 65 | Hall evidence: weak support for country rankings | Bk2 P2 Limit, layer1 | Black M2 P2 | HOMED |  |
| 66 | Flex how you present while holding your position | Bk2 P2 layer3 | Black M2 P2 by KEEP | HOMED | Pointer only; differentiation is taught in M3 P1 (work) and Sanctuary S4.3 (family). |
| 67 | Burt: structural holes and the broker's advantage | Bk2 P3 | Black M2 P3 | HOMED |  |
| 68 | Broker's costs: divided loyalty, distrust, unpaid translation; correlational findings | Bk2 P3 | Black M2 P3 | HOMED |  |
| 69 | Name your bridging role openly; let the parties own their follow-through | Bk2 P3 rule; Bk3.sourceDrills.office | Black M2 P3 | HOMED |  |
| 70 | Endless middle-man work erodes your role concern | Bk2 P3 layer3 | Black M2 P3 by KEEP | HOMED | Point to Blue M5 P2 (core concerns). |
| 71 | The margins as a home; bridging without code-switching yourself away | Bk3.lead | Sanctuary S4.3 (if ASK 1) or DROP | HOMED | HOMED-IF-ASK1. S4.3 can receive it. |
| 72 | Marginality as a reason never to commit; the anchor matters as much as the freedom ("fluid in perspective, concrete in commitment") | Bk3.guardrail; seams[3]; P1 nonExample | Sanctuary S4.3 with P1 (if ASK 1) or DROP | HOMED | HOMED-IF-ASK1. Travels with P1. |
| 73 | Encapsulated and constructive marginality; essentialist to constructivist self (Janet Bennett) | Bk3.teachingBlocks items[0]; P1 | Sanctuary S4.3 (if ASK 1) or DROP | HOMED | HOMED-IF-ASK1. S4.3 names it. The attribution fix (Janet, not Milton) must travel. |
| 74 | Adaptation is additive (Milton Bennett) | Bk3.teachingBlocks items[1]; P1 layer1 | Sanctuary S4.3 with P1 (if ASK 1) | HOMED | HOMED-IF-ASK1. It is DMIS material; M1 P1 could carry one line instead. |
| 75 | Language-selves integrated: who chooses between the English and the Spanish self; anchor one commitment in every reveal | Bk3.teachingBlocks items[2] | none | NO-HOME | HOMED-IF-ASK1 only if S4.3 names it. Pavlenko's own idea sits in Sanctuary S2.3. |
| 76 | Translation tax at full scale: weekly log, required / chosen / reflexive, drop one or two reflexive translations | Bk3.teachingBlocks items[3]; seams[2]; P3 rule | Black M2 P4 | HOMED | Brown sends the same audit to the same home. |
| 77 | Reversal check across cultures | Bk3.teachingBlocks items[4]; P1 layer2.personal | Black M1 P1 (Reversal) | HOMED | The Spain framing is tailored; keep Reversal general. |
| 78 | Belonging you bring: at the fourth order, belonging is brought to a room, not taken from it | Bk3.teachingBlocks items[5]; P1 layer3; Bk3.connect | none | NO-HOME | Not in Sanctuary S4.3's ASK 1 list. |
| 79 | Drill: "who's answering?" choose your language-self on purpose once a day | Bk3.sourceDrills.daily | none | NO-HOME | HOMED-IF-ASK1 only if S4.3 takes the BII practice. |
| 80 | Drill: talk with a friend about living between cultures | Bk3.sourceDrills.personal | Sanctuary S4.3 (if ASK 1) | HOMED | HOMED-IF-ASK1. Fits S4.3's "known by friends from each world". |
| 81 | Deliverable: the bridge statement (EN and ES: what you carry, translations you drop, one sentence of belonging) | Bk3.deliverableName/Hint; capstone t4 pass; gauntlet g4; capstone.artifacts | none | NO-HOME | Sanctuary keeps only the journal; the Black Toolkit omits it; t4 and g4 still reference it. |
| 82 | Translation Tax Auditor lab | Bk3.assembly[3] | none | NO-HOME | Label only; no component exists (Bk3 P3 shows the dialect desk). The map keeps the audit, not a tool. |
| 83 | Third-culture kids: the third culture, strengths and challenges (chameleon, unresolved grief, belonging everywhere and nowhere) | Bk3 P2 | Sanctuary S4.3 (if ASK 1) or DROP | HOMED | HOMED-IF-ASK1. S4.3 names Pollock and Van Reken. |
| 84 | TCK limit: expatriate samples; immigrant children differ | Bk3 P2 Limit, layer1 | Sanctuary S4.3 with P2 | HOMED | HOMED-IF-ASK1. |
| 85 | Chameleon adaptation began as a way to stay safe | Bk3 P2 layer3 | Sanctuary S4.3 with P2; Maté in S1.2 | HOMED | HOMED-IF-ASK1. Point to S1.2. |
| 86 | Bicultural identity integration: compatible or conflicted, blended or separate | Bk3 P3 | Sanctuary S4.3 (if ASK 1) or DROP | HOMED | HOMED-IF-ASK1. |
| 87 | Cultural frame switching: cues shift the active lens; integration changes how you switch | Bk3 P3 | Black M2 P3 (broker use) and Sanctuary S4.3 (identity) | HOMED | The map splits it; the writer must keep the halves distinct. |
| 88 | Check how a statement lands in each language | Bk3 P3 layer3; rung 5 | Sanctuary S2.3 (Pavlenko) | HOMED |  |
| 89 | See the pattern, name it without blame, propose a better frame | Bk4.lead | Black M3 | HOMED |  |
| 90 | Guardrail: naming as a power move | Bk4.guardrail; P2 nonExample; grid Strategist guard | Black M3 P4 | HOMED |  |
| 91 | Reading the reading: the pattern between people, the group's threatened concern, the kind of conversation | Bk4.teachingBlocks items[0] | Black M3 (module frame) | HOMED | Weak: the map does not name it; fits M3 P4's opening. |
| 92 | Bowen's patterns at work: conflict, distance, cut-off, over- and underfunctioning, triangles; change your own part | Bk4.teachingBlocks items[1]; P1 | Black M3 P1 | HOMED | The map names only triangles; the other four patterns travel only via "KEEP the work and group half". |
| 93 | Naming the dynamic aloud: attack the pattern, end with an invitation to correct you | Bk4.teachingBlocks items[2] | Black M3 P4 | HOMED |  |
| 94 | Reframing on purpose: "a design problem, not a fight" forces a collaborative frame or an open fight | Bk4.teachingBlocks items[3] | Black M3 P3/P4 | HOMED | "Seal it with pace and posture" points to White M5 P4, not Brown. |
| 95 | Drill: daily pattern note (one pattern, one tentative sentence) | Bk4.sourceDrills.daily | none | NO-HOME |  |
| 96 | Drill: tentative reframing drill (mark covert power moves in a meeting, script three namings) | Bk4.sourceDrills.office | none named (M3 P4 cites seams and scenarios only) | NO-HOME |  |
| 97 | Drill: notice a triangle you are in with friends or family and step out | Bk4.sourceDrills.personal | Sanctuary S4.3 (de-triangulation) | HOMED |  |
| 98 | Deliverable: one named dynamic, live (Toolkit #3) | Bk4.deliverableName/Hint | Black M6 P1 Toolkit (named patterns); capstone t2 | HOMED |  |
| 99 | Bowen: groups as emotional systems; differentiation of self defined | Bk4 P1 layer1 | Black M3 P1 (work half) | HOMED |  |
| 100 | Differentiation of self within a family | Bk4 P1 (family half) | Sanctuary S4.3 | HOMED | MOVE confirmed: S4.3 lists "IN<- Black old Bk4 P1". |
| 101 | Bowen evidence: differentiation supported; triangulation and sibling position weak | Bk4 P1 Limit | Black M3 P1 | HOMED |  |
| 102 | Expect pushback when the system's balance is disturbed; hold steady without preaching | Bk4 P1 rule | Black M3 P1 | HOMED |  |
| 103 | Single, double and triple loop; attribution (Argyris and Schön, not Torbert) | Bk4 P2 | Black M3 P2 | HOMED |  |
| 104 | Espoused double loop, practiced defensive single-loop routines | Bk4 P2 Limit, layer1 | Black M3 P2 | HOMED |  |
| 105 | Seal a frame shift with steady pace and posture | Bk4 P2 layer3 | White M5 P4 (pointer) | HOMED | Delivery and body: one pointer only. |
| 106 | First- and second-order change; the attempted solution is the problem; reframe openly | Bk4 P3 | Black M3 P3 | HOMED |  |
| 107 | Second-order example: a friend says you never call, so you redesign how you stay in touch | Bk4 P3 tables | Black M3 P3 by KEEP | HOMED | Close to Sanctuary S4.2's shared design problem; swap for a non-closeness example. |
| 108 | Runaway loops (Bateson) | Bk4 P3 layer3 | Sanctuary S4.2 (schismogenesis) | HOMED | Black keeps one pointer line only. |
| 109 | Recognize the full range, decline the game openly, stay present to real danger | Bk5.lead | Black M4 | HOMED |  |
| 110 | Guardrail: seeing manipulation everywhere; the rule of repetition | Bk5.guardrail; P3 rule | White M4 (rule of repetition) | HOMED | Pointer. |
| 111 | The codex's six fields: context, range, harm, remedy, ethical use, your temptation | Bk5.teachingBlocks items[0]; initialCodex fields | Black M4 P1 (initialCodex KEEP) | HOMED | White build notes rule 7 says the same method belongs in White Modules 3 and 4 and is unplaced; settle one home. |
| 112 | Simon's covert-aggression tactics as codex entries 1-8 | Bk5.teachingBlocks list; initialCodex 1-8 | White M4 (taught); Black M4 P1 as prerequisite | HOMED | Black text says "sixteen" tactics; White's map says fifteen. |
| 113 | Hughes' compliance methods and his short sequence (approach, autopilot disengage, authority, pacing, linguistic control, trance, call to action) | Bk5.teachingBlocks list | Black M4 P4 | HOMED | Seven steps here, eight in Bk5 P4; "trance" is rated T2/T3 in the epistemic reference. |
| 114 | Cialdini's principles (reciprocity, commitment, social proof, authority, liking, scarcity, unity): shortcut versus exploit; replication caveat | Bk5 P1; Bk5.teachingBlocks list | Brown M6 P1 | HOMED | Black map never says where old Bk5 P1 goes; Brown lists P1 as NEW, not IN<- old Bk5 P1. Rests on ASK 2 in both maps. |
| 115 | Frame control and artificial urgency: false deadlines, exploding offers, forced binaries | Bk5.teachingBlocks list; initialCodex 17-18 | Brown M5 P2 (deadlines), M6 P2 (double binds) | HOMED | Black codex points back. |
| 116 | Codex entries 9-18 (ladder, autopilot, authority, harvesting, reciprocity, consistency, social proof, scarcity, deadlines, binary) | initialCodex 9-18 | Brown (levers, ladders, deadlines); Black M4 P1 as the group view | HOMED | The point-back rule names only five Cialdini entries; 9, 10, 12, 17 and 18 need it too or they re-teach Brown. |
| 117 | Greene's aggressor types as recognition patterns, never labels (codex 19-20: sophisticated passive aggression, envy as critique) | Bk5 P3; initialCodex 19-20 | Black M4 P3 | HOMED |  |
| 118 | Stepping outside the game: "Ah, scarcity" | Bk5.teachingBlocks items[1] | Black M4 P2 | HOMED |  |
| 119 | Dropping the rope: let a joke-insult hang and carry on | Bk5.teachingBlocks items[2] | Black M6 P2 (dropRope) | HOMED | White M4's answer to shaming is the prerequisite. |
| 120 | Declining the game openly: name the pressure, separate intent from impact | Bk5.teachingBlocks items[3] | White M6 (naming the pressure); Black M3 P4 (group) | HOMED |  |
| 121 | No-sell boundary: zero reasons | Bk5.teachingBlocks items[4] | White M5 (plain no) | HOMED | Pointer; capstone t5 pass line uses it. |
| 122 | Stay present to real danger; document; outside support | Bk5.teachingBlocks items[5]; P2 layer1 | White M6 (limits); Black M4 P2 | HOMED |  |
| 123 | Your temptation: notice your own pull to use the move | Bk5.teachingBlocks items[6]; grid Opportunist guard | Black M4 P1 (temptation field) | HOMED |  |
| 124 | Drill: one codex entry a day | Bk5.sourceDrills.daily | Black M4 P1 (codex deliverable) | HOMED |  |
| 125 | Drill: drop-the-rope role-play | Bk5.sourceDrills.office | Black M6 P2; capstone t5 | HOMED |  |
| 126 | Drill: notice influence in close relationships (guilt, sulking, strategic warmth) and decline it warmly | Bk5.sourceDrills.personal | White M6 (personal-life scripts) | HOMED | Spotting in personal life stays in the belts, as ruled. |
| 127 | Deliverable: complete codex, 20+ entries, six fields, name-the-game scripts (Toolkit #2) | Bk5.deliverableName/Hint | Black M4 P1; M6 P1 Toolkit (codex counters) | HOMED |  |
| 128 | Codex explorer ("Master Codex (29)") | BlackBeltCodexExplorer; Bk5 P3 practice | Black M4 P1 | HOMED | The map says 20 entries; the explorer shows 29 (see Outside my assignment). |
| 129 | Drop-the-rope trainer and "Name the Game" linter | DropRopeTrainerWidget; Bk5.assembly[3] | Black M6 P2 | HOMED | No linter component exists; label only. |
| 130 | Inoculation: a weakened dose plus a refutation | Bk5 P2 | Black M4 P2 | HOMED |  |
| 131 | Prebunking games and videos | Bk5 P2 | Black M4 P2 | HOMED |  |
| 132 | Persuasion knowledge model (Friestad and Wright) | Bk5 P2 lens card | Black M4 P2 by KEEP | HOMED | Not named in the map; sits only in the lens card. |
| 133 | Recognize, reframe, respond | Bk5 P2 tables | Black M4 P2 | HOMED |  |
| 134 | Inoculation limits: effects fade, media-based, recognition is not resistance | Bk5 P2 Limit, layer1 | Black M4 P2 | HOMED |  |
| 135 | Greene evidence: popular synthesis; the main risk is typing people | Bk5 P3 Limit | Black M4 P3 | HOMED |  |
| 136 | No verdict on someone's soul needed; respond to what they do | Bk5 P3 layer3 | White M6 (judge actions, not intentions) | HOMED | Pointer. |
| 137 | Hughes' eight-step Ellipsis sequence | DOJO_EXTENDED_PARTS.Bk5 P4 | Black M4 P4 | HOMED |  |
| 138 | Early chain-breaks at steps 2-4: serialization, written terms, constraint verification, decisions offline | DOJO_EXTENDED_PARTS.Bk5 P4 | Black M4 P4 | HOMED |  |
| 139 | Overload freeze, confusion, emotive fractionation, fatigue; rebound scrutiny; 90-minute firewall | DOJO_EXTENDED_PARTS.Bk5 P4 | Black M4 P4 | HOMED |  |
| 140 | Gaslighting, willpower drain, spatial engineering; change the room's geometry | DOJO_EXTENDED_PARTS.Bk5 P4 | Black M4 P4 | HOMED |  |
| 141 | No binding commitment inside overload, fatigue or time compression; office and personal transfers; bias blind spot | DOJO_EXTENDED_PARTS.Bk5 P4 operationalRule, transfers, commonTrap | Black M4 P4 | HOMED |  |
| 142 | Bk5 P4 epistemic check (inoculation, working memory) | DOJO_EXTENDED_PARTS.Bk5 P4 epistemicNote | Black map DROP | DROP-OK |  |
| 143 | TP1-W35-48 early chain-break and 90-minute firewall drill | DOJO_WEEK_LAB_ENHANCEMENTS.Bk5 | Black M4 P4 | HOMED |  |
| 144 | Epistemic reference: MKUltra/MONARCH, conversational hypnosis and fractionation, creating parts, covert amnesia | BLACK_BELT_EXTREME_EPISTEMIC_REFERENCE | Black map DROP | DROP-OK | Its surviving lines (overload freeze, take notes in writing) already sit in Bk5 P4. |
| 145 | Change what a stuck conversation is about; accept what cannot be solved | Bk6.lead | Black M5 | HOMED |  |
| 146 | Support a close friend's growth from the inside; "the fourth stage of the friendship arc" | Bk6.lead; Bk6.teachingBlocks[0] | Sanctuary L4 | HOMED |  |
| 147 | Guardrail: reframing to avoid a decision someone needs | Bk6.guardrail; P2 layer1Table | Black M5 P1 | HOMED |  |
| 148 | Questioning the premise ("maybe the question isn't whether, but what we're each afraid of"), then land one concrete next step | Bk6.teachingBlocks items[0]; grid Construct-Aware steer | none named | NO-HOME | Module-level block; no M5 part names it. Codex entry 18's remedy relies on it. |
| 149 | The systemic reset: redesign the process together | Bk6.teachingBlocks items[1]; P2 layer1Table | Black M5 P1 (old Bk6 P2 KEEP) | HOMED |  |
| 150 | Willingness to walk away; "embracing the void"; a written walk-away line | Bk6.teachingBlocks items[2] | Brown M5 P4 (taught); Black M5 P1 (several parties) | HOMED |  |
| 151 | Kegan mirror: name a friend's competing commitment when asked | Bk6.teachingBlocks items[3]; P1 | Sanctuary S4.1 | HOMED | MOVE confirmed in S4.1. |
| 152 | Double-loop friendship: redesign the friendship together | Bk6.teachingBlocks items[3]; Bk6.sourceDrills.personal | Sanctuary S4.2 | HOMED | The Black map lists no move for it; Sanctuary takes it from the Nov outline. |
| 153 | Consent first: ask before naming a friend's pattern | Bk6.teachingBlocks items[4]; P1 layer1 | Sanctuary S4.1 | HOMED | Not named in S4.1; travels with Kegan P1. |
| 154 | Drill: daily premise questions | Bk6.sourceDrills.daily | none | NO-HOME | Goes with the premise row above. |
| 155 | Drill: premise audit of three long-running arguments | Bk6.sourceDrills.office | none | NO-HOME |  |
| 156 | Drill: one double-loop friendship conversation, or a requested Kegan mirror | Bk6.sourceDrills.personal | Sanctuary S4.1 / S4.2 | HOMED |  |
| 157 | Deliverable: one dissolved deadlock, written up | Bk6.deliverableName/Hint | Black M6 P1 Toolkit | HOMED | The Toolkit lists walk-away lines, not deadlock write-ups; name it. |
| 158 | Deadlock Reset & Consent-Gated Mirror Studio | Bk6.assembly[3] | none | NO-HOME | Label only; no component. Mirror half would be Sanctuary, reset half Black M5. |
| 159 | M12 Full-Pipeline Safeguard Governor (trust and agency index, decay-lag warning) | DOJO_WEEK_LAB_ENHANCEMENTS.Bk6.simulatorIds; M12Simulator | none | NO-HOME | Shows on Bk6; no map mentions it. |
| 160 | Kegan's holding environment: confirm, contradict, continue | Bk6 P1 | Sanctuary S4.1 | HOMED | MOVE confirmed: S4.1 lists "IN<- Black old Bk6 P1". |
| 161 | Kegan mirror at work (a colleague or mentee asks for honest reflection) | Bk6 P1 layer2.office | none | NO-HOME | The work version is lost when P1 moves; drop it on purpose or keep one line in M5. |
| 162 | Knowing when to mirror and when simply to be with a friend | Bk6 P1 layer3 | Sanctuary S1.4 / S4.4 | HOMED | No I-Thou wording. |
| 163 | BATNA: write it, improve it, know theirs, check offers against it | Bk6 P2 | Brown M5 P4; Black M5 P1 (several parties) | HOMED | Brown's map says "Black Module 6" uses it; Black puts it in M5 P1. |
| 164 | Deadlock landing gear: pair every reframe with one concrete next step; never bluff a walk-away | Bk6 P2 layer1, rule | Black M5 P1 | HOMED |  |
| 165 | Hold a clear threshold with openness to a better option | Bk6 P2 layer3 | Black M5 P1 by KEEP | HOMED |  |
| 166 | Shapiro's five pillars of identity (beliefs, rituals, allegiances, values, meaningful experiences) | Bk6 P3; Bk6.teachingBlocks items[3] | Black M5 P2 and Sanctuary S4.1 ("BRAVE mapping") | TWICE | Both plan to teach the pillars; S4.1 has no point-back. |
| 167 | A deadlock guards something sacred; acknowledging it can dissolve the deadlock | Bk6 P3 | Black M5 P2 | HOMED |  |
| 168 | Protect what is sacred to your close friends | Bk6 P3 layer2.personal | Black M5 P2 by KEEP; Sanctuary S4.1 | RULE-BREAK | A bonding example inside a belt part if kept; Sanctuary has it. |
| 169 | Honoring identity lowers defensiveness | Bk6 P3 layer3 | Brown M6 P3 (Hicks) | HOMED | Pointer. |
| 170 | Handler's Code as stewardship | DOJO_EXTENDED_PARTS.Bk6 P4 | Black M5 P4 | HOMED |  |
| 171 | Evergreen Safeguard: four hard boundaries | DOJO_EXTENDED_PARTS.Bk6 P4 | Black M5 P4 | HOMED |  |
| 172 | Paternalistic override and operator drift | DOJO_EXTENDED_PARTS.Bk6 P4 | Black M5 P4 | HOMED |  |
| 173 | Reputational and trust-decay lag; the transcript test; office transfer; common trap | DOJO_EXTENDED_PARTS.Bk6 P4 | Black M5 P4 | HOMED |  |
| 174 | "Sanctuary firewall": leave profiling outside your front door, I-Thou presence | DOJO_EXTENDED_PARTS.Bk6 P4 personalTransfer | Black M5 P4 by KEEP; Sanctuary S1.4 teaches the switch | RULE-BREAK | Shows I-Thou wording and re-teaches S1.4; replace with a one-line pointer. |
| 175 | Bk6 P4 epistemic check (iterated games, ABI trust, moral licensing) | DOJO_EXTENDED_PARTS.Bk6 P4 epistemicNote | Black map DROP | DROP-OK |  |
| 176 | TP1-W50-52 "Iron Chef" multi-skill capstone drill | DOJO_WEEK_LAB_ENHANCEMENTS.Bk6 | Black M5 P4 | HOMED |  |
| 177 | Seam: change your own move first; name aloud only what the room can hold | seams[4] | Black M3 P4 | HOMED |  |
| 178 | Seam: gate openness by pattern and safety; confidant depth only past the safety and consent gate | seams[5] | Sanctuary Overview ("when to use which") | HOMED |  |
| 179 | Seam: separate premises you can change from constraints you cannot | seams[6] | none | NO-HOME | Depends on "questioning the premise". |
| 180 | Steering scenarios 1-3: office triangle, overfunctioning rescue, low-readiness room | steeringScenarios[0-2]; SteeringSimulatorWidget | Black M6 P2 | HOMED |  |
| 181 | Steering scenario 4: a friend asks you to carry a complaint about a mutual friend | steeringScenarios[3] | Black M6 P2 and Sanctuary S4.3 (de-triangulation) | TWICE | Sanctuary took personal triangles; Black's map says triangles at work. |
| 182 | Drop-the-rope deck: flattery then a lopsided ask, shifting goalposts, manufactured urgency, score-keeping guilt, off-record pressure | dropRope | Black M6 P2 | HOMED |  |
| 183 | Grid steer column by action logic | gridStages[].steer | Black M6 P3 ("grid stages as a facilitation sequence") | HOMED | The grid runs by action logic, not as a sequence; the writer needs a clearer brief. |
| 184 | Grid guard column by action logic (strike first, appease, prove, contract, excuse, name the game, relaxed presence) | gridStages[].guard | Black M6 P3 and White M2 P3 (Guard Grid) | TWICE | White already teaches how each action logic meets manipulation. |
| 185 | Grid bridges and dm columns: each action logic paired with a DMIS position ("room analogy") | gridStages[].bridges, .dm | Black M6 P3 (content KEEP) | NO-HOME | Contradicts the belt's own correction (row 11) and carries ASK 1 identity lines; the map does not decide it. |
| 186 | Module diagrams Bk1Model to Bk6Model | BlackBeltModels.jsx | none | NO-HOME | White got one diagram per part; Bk3Model follows ASK 1; Bk6Model mixes in the confidant ecosystem. |
| 187 | Capstone: five tests with observable pass criteria | capstone.intro | Black Capstone | HOMED |  |
| 188 | Test 1, the room read (before, after, systems map, checked against another view) | capstone.tests[0]; gauntlet g1 | Black Capstone t1 (M1) | HOMED |  |
| 189 | Test 2, "office dojo, live": name a dynamic, propose a frame, land a next step | capstone.tests[1]; gauntlet g2 | Black Capstone t2 ("a live room at work") | HOMED |  |
| 190 | Test 3, "personal dojo, live": confidant conversation or a requested Kegan mirror | capstone.tests[2] | Sanctuary S4.1 (practice with markers) | HOMED | MOVE confirmed in S4.1 and in Sanctuary's Capstone section. |
| 191 | Gauntlet g3, the same confidant test | gauntletCriteria[2] | Black M6 P4 (gauntletCriteria KEEP) and Sanctuary S4.1 | TWICE | The map keeps every gauntlet line while moving t3. |
| 192 | Test 4, the bridge, live: room read, translated proposal, sequence respected | capstone.tests[3]; gauntlet g4 | Black Capstone t4 (broker test, M2) | HOMED | The "bridge statement honored" clause has no home; the Spain example is tailored. |
| 193 | Test 5, the game rehearsed: drop-the-rope with five codex tactics, run with Claude | capstone.tests[4]; gauntlet g5 | Black Capstone t5 (M6) | HOMED |  |
| 194 | Capstone debrief: bridge or code-switcher; where detachment helped or missed something; what the room taught you | capstone.debriefPrompt | none | NO-HOME | White kept its debrief explicitly; Black's map is silent. |
| 195 | Toolkit piece: the frame audit (pre-meeting checklist) | capstone.extra[0] | Black M6 P1 (room reads) | HOMED |  |
| 196 | Toolkit piece: the name-the-game scripts | capstone.extra[0] | Black M6 P1 | HOMED |  |
| 197 | Toolkit piece: the post-mortem systems map | capstone.extra[0] | Black M6 P4 | HOMED |  |
| 198 | After Black Belt: the weekly look at the grid | capstone.extra[1] | none | NO-HOME |  |
| 199 | After Black Belt: walk the closeness track ("the I-Thou track") | capstone.extra[1]; capstone.layer3Deepening | none | NO-HOME | A one-line pointer to Sanctuary is fine; the I-Thou name must not show. |
| 200 | After Black Belt: teaching (walk someone through White Belt; explaining is the test) | capstone.extra[1] | none | NO-HOME | Also carries martial-arts wording. |
| 201 | Capstone layer 1/2/3 restatements | capstone.layer1Mechanism, layer2Execution, layer3Deepening | Black map DROP (layer headings, pairings) | DROP-OK |  |
| 202 | Honoring the ecosystem: translate care into a form a friend can take in | sanctuaryL4Pairing S4.1 | Sanctuary S4.1 | HOMED | Black DROPs the card; Sanctuary already has it. |
| 203 | Constructive marginality in friendship | sanctuaryL4Pairing S4.1 | Sanctuary S4.3 | HOMED | If ASK 1 goes to DROP, S4.3 uses the term with nothing teaching it. |
| 204 | Differentiation of self; a non-anxious presence in a family storm | sanctuaryL4Pairing S4.1 | Sanctuary S4.3 | HOMED |  |
| 205 | De-triangulation | sanctuaryL4Pairing S4.1 | Sanctuary S4.3 | HOMED |  |
| 206 | Reading the dance; naming as love; the shared design problem | sanctuaryL4Pairing S4.2 | Sanctuary S4.2 | HOMED |  |
| 207 | Schismogenesis, symmetrical and complementary | sanctuaryL4Pairing S4.2 | Sanctuary S4.2 | HOMED |  |
| 208 | Warm data | sanctuaryL4Pairing S4.2 | Sanctuary S4.2 | HOMED |  |
| 209 | Compassionate detachment; letting go of your agenda for them | sanctuaryL4Pairing S4.3 | Sanctuary S4.4 | HOMED |  |
| 210 | The naked boundary, again | sanctuaryL4Pairing S4.3 | Sanctuary S3.2 (named in S4.4) | HOMED |  |
| 211 | The complex domain (Cynefin: probe, sense, respond) | sanctuaryL4Pairing S4.3 | Sanctuary S4.4 | HOMED |  |
| 212 | The Unitive stance as contemplative practice | sanctuaryL4Pairing S4.3 | Sanctuary S4.4 | HOMED |  |
| 213 | Markers for each L4 module | sanctuaryL4Pairing.modules[].marker | Sanctuary Practice (markers) | HOMED |  |
| 214 | Cautions: the playbook trap, consent to depth, the linear ladder myth, cultural and neurodivergent differences, acceptance is not tolerating harm | sanctuaryL4Pairing.keyCautions[0-4] | Sanctuary Overview cautions | HOMED |  |
| 215 | Cautions: contemplative claims are stances; two authors not in the notebook | sanctuaryL4Pairing.keyCautions[5-6] | Sanctuary NOTE | DROP-OK |  |

## Problems

Only the rows that are not HOMED or DROP-OK. The suggested homes are my suggestions, not decisions.

- **#5 NO-HOME**: Pocket card cues: read the room before the person; name the pattern, not the person; offer a better game. Suggestion: Restate the three cues under the new belt question in the Overview, or list the pocket card as DROP.
- **#6 NO-HOME**: Pocket card back: "Am I a bridge here, or a code-switcher?". Suggestion: DROP with ASK 1's identity material, or hand it to Sanctuary S4.3 if ASK 1 goes there.
- **#11 NO-HOME**: Correction: no source equates a Defense culture with the Opportunist stage. Suggestion: Add to Black's Dropped list as NOTE, and decide the gridStages dm/bridges columns with it (row 185).
- **#14 NO-HOME**: "What you bring": a lifetime between cultures, interpreting as brokerage, Zen/SGI detachment (also Bk2 "interpreting is brokerage at the sentence level"). Suggestion: Add to Black's Dropped list (tailored to Gus; the writing standard says examples fit the authors, not him).
- **#16 NO-HOME**: Edge: the Observer fallback in groups (watching the system, never stepping in). Suggestion: Black M1 P4 (reading the floor), one paragraph with a pointer to White M2; or DROP as tailored.
- **#20 NO-HOME**: Lens cards per part (author, why here, native use, limit). Suggestion: Add "lens cards: NOTE; each Limit becomes one plain evidence line in its part" to Black's Dropped list.
- **#26 RULE-BREAK**: Script lines: confidant / Kegan mirror in four registers; "ask permission before a confidant mirror". Suggestion: Move the confidant lines and the mirror-consent note to Sanctuary S4.1; keep only reframe, downshift, exit-game and no-sell lines in Black.
- **#31 NO-HOME**: Torbert on culture: conventional logics value similarity, postconventional value difference. Suggestion: One line in Black M1 P1, pointing back to White M2 action logics; or NOTE.
- **#33 NO-HOME**: The real meeting: the agenda hides a status dispute; three conversations at group scale. Suggestion: Black M1 P4 (reading the floor), with a one-line pointer to Sanctuary S2.3 for the three conversations.
- **#34 NO-HOME**: Reading the culture you come from (family, school, church, country hold positions too). Suggestion: One worked example in Black M1 P1 (a family or community room read with the same positions).
- **#35 NO-HOME**: Drill: room scan (three words on entering: position, who holds the floor, real conversation). Suggestion: Black M1 practice (a field drill feeding capstone t1).
- **#36 NO-HOME**: Drill: institutional audit of your own team (position, rewarded behaviours, unsayable truths). Suggestion: Black M1 P2 practice line.
- **#37 NO-HOME**: Drill: audit one social circle or family system the same way, with compassion. Suggestion: Black M1 practice, personal-life room (fits the new capstone's personal-life room).
- **#39 NO-HOME**: Safety-by-candor radar (four zones: learning, apathy, anxiety, comfort). Suggestion: Black M1 P3 tool, relabelled without DMIS words; or DROP on purpose.
- **#54 NO-HOME**: Virtual third culture: a shared space that belongs to neither side. Suggestion: Black M2 P3 (the broker builds the shared space), one paragraph.
- **#55 NO-HOME**: Platinum Rule at group level. Suggestion: One line in Black M2 P2, or DROP.
- **#56 NO-HOME**: Drill: three-dialect rewrite (one idea for a Defense, a Minimization and an Adaptation room). Suggestion: Black M2 P2 practice line.
- **#58 NO-HOME**: Drill: ask a friend from another background about their culture's rules and translate one habit. Suggestion: Sanctuary S2.3 (empathy across difference) if it is about the friend; Black M2 practice if it is about brokering.
- **#75 NO-HOME**: Language-selves integrated: who chooses between the English and the Spanish self; anchor one commitment in every reveal. Suggestion: Decide with ASK 1: Sanctuary S4.3 next to bicultural identity, or DROP.
- **#78 NO-HOME**: Belonging you bring: at the fourth order, belonging is brought to a room, not taken from it. Suggestion: Sanctuary S4.3 with the bridge-self material (ASK 1), or DROP; add it to S4.3's ASK 1 list by name.
- **#79 NO-HOME**: Drill: "who's answering?" choose your language-self on purpose once a day. Suggestion: Sanctuary S4.3 practice if ASK 1 sends the material there, else DROP.
- **#81 NO-HOME**: Deliverable: the bridge statement (EN and ES: what you carry, translations you drop, one sentence of belonging). Suggestion: Decide with ASK 1: a Sanctuary journal prompt in S4.3, or DROP; then strip it from capstone t4 and gauntlet g4.
- **#82 NO-HOME**: Translation Tax Auditor lab. Suggestion: DROP the label; the audit itself is Black M2 P4.
- **#95 NO-HOME**: Drill: daily pattern note (one pattern, one tentative sentence). Suggestion: Black M3 practice line.
- **#96 NO-HOME**: Drill: tentative reframing drill (mark covert power moves in a meeting, script three namings). Suggestion: Black M3 P4 practice (it is the drill behind naming aloud).
- **#148 NO-HOME**: Questioning the premise ("maybe the question isn't whether, but what we're each afraid of"), then land one concrete next step. Suggestion: Black M5 P1 or P3 (deadlock), with a pointer to Black M3 P2 (double loop).
- **#154 NO-HOME**: Drill: daily premise questions. Suggestion: Black M5 practice, with the premise row.
- **#155 NO-HOME**: Drill: premise audit of three long-running arguments. Suggestion: Black M5 practice, with the premise row.
- **#158 NO-HOME**: Deadlock Reset & Consent-Gated Mirror Studio. Suggestion: DROP the label; reset content is Black M5 P1, mirror content Sanctuary S4.1.
- **#159 NO-HOME**: M12 Full-Pipeline Safeguard Governor (trust and agency index, decay-lag warning). Suggestion: Black M5 P4 tool (it illustrates the Evergreen Safeguard), or DROP on purpose.
- **#161 NO-HOME**: Kegan mirror at work (a colleague or mentee asks for honest reflection). Suggestion: DROP on purpose, or one line in Black M5 P4 (stewardship) without the friendship frame.
- **#166 TWICE**: Shapiro's five pillars of identity (beliefs, rituals, allegiances, values, meaningful experiences). Suggestion: Teach the pillars once in Black M5 P2; Sanctuary S4.1 points back and keeps only using them to know a friend.
- **#168 RULE-BREAK**: Protect what is sacred to your close friends. Suggestion: Replace with a deadlock example in Black M5 P2; the friendship use stays in Sanctuary S4.1.
- **#174 RULE-BREAK**: "Sanctuary firewall": leave profiling outside your front door, I-Thou presence. Suggestion: Black M5 P4 keeps a one-line pointer to Sanctuary S1.4, without I-Thou wording.
- **#179 NO-HOME**: Seam: separate premises you can change from constraints you cannot. Suggestion: Black M5, with the premise row.
- **#181 TWICE**: Steering scenario 4: a friend asks you to carry a complaint about a mutual friend. Suggestion: Keep scenarios 1 to 3 in Black M6 P2; move scenario 4 to Sanctuary S4.3, or reword it as a work triangle.
- **#184 TWICE**: Grid guard column by action logic (strike first, appease, prove, contract, excuse, name the game, relaxed presence). Suggestion: Black M6 P3 points back to White M2 P3 and adds only the room-scale move per logic.
- **#185 NO-HOME**: Grid bridges and dm columns: each action logic paired with a DMIS position ("room analogy"). Suggestion: DROP the dm and bridges columns (the pairing has no source), or NOTE them.
- **#186 NO-HOME**: Module diagrams Bk1Model to Bk6Model. Suggestion: Name one diagram per part in each Black module, as White now has; Bk3Model follows ASK 1.
- **#191 TWICE**: Gauntlet g3, the same confidant test. Suggestion: Keep gauntlet g1, g2, g4 (without the bridge statement) and g5; replace g3 like t3.
- **#194 NO-HOME**: Capstone debrief: bridge or code-switcher; where detachment helped or missed something; what the room taught you. Suggestion: Black M6 P4 (post-mortem), without the bridge-or-code-switcher line.
- **#198 NO-HOME**: After Black Belt: the weekly look at the grid. Suggestion: NOTE or DROP (app routine, not belt teaching).
- **#199 NO-HOME**: After Black Belt: walk the closeness track ("the I-Thou track"). Suggestion: One-line pointer to Sanctuary in Black's Overview or M6 P4, without the I-Thou name.
- **#200 NO-HOME**: After Black Belt: teaching (walk someone through White Belt; explaining is the test). Suggestion: Black M6 P4 closing line in plain words, or DROP.

## Move and arrival checks

Black MOVE out, checked against the receiving map:
- Old Bk4 P1 differentiation of self within a family, MOVE to Sanctuary L4: arrives (S4.3 "IN<- Black old Bk4 P1").
- Old Bk6 P1 Kegan's holding environment, MOVE to Sanctuary L4: arrives (S4.1 "IN<- Black old Bk6 P1").
- Capstone t3 confidant and Kegan mirror, MOVE to Sanctuary L4: arrives (S4.1 and Sanctuary Capstone). But gauntlet g3 stays in Black (row 191).
- Old Bk3 bridge self (ASK 1), MOVE to Sanctuary or DROP: Sanctuary S4.3 is ready to receive the three named frameworks (conditional line, plus Sanctuary ASK 5). Not listed there: language-selves, belonging you bring, the bridge statement, the "who's answering?" drill (rows 75, 78, 79, 81).
- Sanctuary L4 pairing cards, DROP from Black: every idea on them already has a Sanctuary home (rows 202-215).
- Not a listed move but moving in practice: old Bk5 P1 Cialdini. Black never says where it goes; Brown M6 P1 teaches Cialdini as NEW, not as IN<- old Bk5 P1 (row 114).

Black IN, checked against the sending map:
- M2 P4 Wierzbicka key words, labs.br3Words, BrownBr3KeywordsLab, from old Brown Br3 P2: sent (Brown Module 3 "MOVE to Black Module 2").
- M2 P4 translation-tax audit from old Brown Br3: sent (Brown: "MOVE to Black (bridge material, see Black map)"). Old Bk3 teaches the same audit; both land in M2 P4, one home.
- M2 P3 broker use of the in-between position, from old Bk3: internal to Black; consistent.
- M1 P4 "built from Blue's room-read material" (and the Overview prerequisite "room read basics (Blue)"): NOT sent. Neither the Blue map nor blue-belt-moves lists any room-read material, for Black or anyone. The writer of M1 P4 will find nothing to pull from Blue.
- M4 P1 point-back to Brown M6 P1 (Cialdini): Brown plans it (both maps hang it on their ASK 2).
- M5 P1 point-back to Brown M5 P4 (BATNA): Brown plans it, but Brown says "Black Module 6 uses the walk-away line"; Black puts it in Module 5 Part 1. Numbering mismatch.
- M3 P3 "builds on Brown Module 2 Part 2": Brown plans it, but Brown says "Black Module 4 builds on it"; Black's module is 3. Numbering mismatch.
- M5 P3 uses Blue's core concerns (Blue M5 P2) and Brown's answering moves (Brown M4 P2): both present.
- Inbound that Black does not list (UNRECEIVED, not old Black content so not in the table): Sanctuary's "Moved out" sends Supercommunicators' group material (quiet negotiation, two logics of decision, the jury room, sharing goals before a meeting, contact across groups, the five preparation questions and others) to "Brown Modules 4 and 5 and Black Modules 2 and 5 (see the ledger)". The Black map names none of it.

## Outside my assignment, noticed

- UNIFIED_CODEX_ADDITIONS in chaseHughesIntegration.js adds codex entries 21-29 to the Black codex (the explorer reads "Master Codex (29)"). The Black map keeps "initialCodex (20 entries)" and never mentions the nine additions, several of which are Blue reading items (stress cluster, micro-contempt, decision map) or Brown items (embedded commands, presuppositions, bracketing). Whoever owns that file should ledger them.
- BELT_STAGE_FOR_BLACK_CODEX_ID tags codex entries by belt (for example entry 1 as Blue, 13/15/16 as Black). Those tags disagree with the new plan (Cialdini entries are Brown). Not a teaching idea; flagged so the codex filter is updated.

## Counts by status

- HOMED: 160
- DROP-OK: 11
- NO-HOME: 37
- TWICE: 4
- UNRECEIVED: 0
- RULE-BREAK: 3
- Total rows: 215
- Rows carrying HOMED-IF-ASK1: 14
