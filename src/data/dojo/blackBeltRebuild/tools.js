// Practice tools per Black Belt part: drills, scripts (three registers) and field drills.
export const BLACK_PART_TOOLS = {
  "Bk1": {
    "P1": {
      "drill": {
        "title": "Which move fits the room?",
        "intro": "Each scene shows a group handling a difference. Read the room's position, then pick the line that moves it one step, or recognize what is being done with its position.",
        "items": [
          {
            "scene": "In a merger integration meeting, an engineer from the acquired Lisbon team explains that her team reviews designs aloud before writing them up. The US lead says, “We're all one team now, let's not overcomplicate it,” and moves to the next item. Three Lisbon engineers look down at the table. You are running the next item on the agenda.",
            "options": [
              "“Let's go back to that. Why is the Lisbon way better?”",
              "“We are one team, and right now we have two review methods. Can we pick one for this project on purpose?”",
              "Move on, and raise it with the Lisbon lead privately later"
            ],
            "answer": 1,
            "why": "The room is in Minimization and needs cultural self-awareness: both methods named as methods, the unity kept. Arguing that the other way is better sets up two camps, which the room hears as an attack. Moving on confirms that the difference cannot be said in the meeting, and the Lisbon engineers will take their decisions to side conversations."
          },
          {
            "scene": "At a family meeting about your father's care, your sister-in-law suggests an assisted-living residence near her home. Your brother says to the table, “Her people put their parents in homes. That's just how they are.” Two cousins nod. The option, which might suit your father well, is about to be dropped.",
            "options": [
              "Correct him: “That's an unfair generalization about her culture.”",
              "Say nothing, to keep the peace",
              "“Leave aside where the idea came from. Does assisted living give Dad what he needs?”"
            ],
            "answer": 2,
            "why": "This is a Defense room, where an idea is judged by the camp it came from. Moving the proposal back onto shared ground lets it be judged on its merits. Correcting the stereotype head-on is heard as an attack on your brother's side and hardens the camps. Silence lets the label kill the option."
          },
          {
            "scene": "A logistics team is scheduling a joint launch with a partner in Riyadh for a Friday. A coordinator mentions the day, and the manager says, “Let's not get into all that, we have a deadline.” The room returns to the shipping schedule. You know the partner's office will be closed that day.",
            "options": [
              "“Friday is their weekend, so anything we need from them has to land by Wednesday.”",
              "A short explanation of the Gulf workweek and its history",
              "“We need to be more culturally sensitive about these things.”"
            ],
            "answer": 0,
            "why": "A Denial room treats culture as irrelevant and can only take in simple, concrete categories tied to the task. A date and a consequence cannot be waved off as soft. Background and nuance are noise at this position, and an abstract appeal to sensitivity is exactly what the manager has just dismissed."
          },
          {
            "scene": "Your department head opens a quality review by saying, “The Singapore office would never ship something this sloppy.” Your team bristles. Two people start listing Singapore's own past mistakes under their breath. The head turns to you for a response.",
            "options": [
              "“Our standards are every bit as high as theirs.”",
              "Agree, to show you take quality seriously",
              "“Which of their practices would have caught this? I'd like to look at it.”"
            ],
            "answer": 2,
            "why": "Idealizing an outside group to shame your own is reversal, still a two-camp structure. Asking for the specific practice turns a status attack into a method question the room can work on. Defending your team enters the polarity from the other side. Agreeing accepts the premise that your group is the inferior camp."
          },
          {
            "scene": "A friend group from three countries is planning a week abroad together. For an hour they have discussed, with real curiosity and respect, how each of them usually plans a trip: fully booked in advance, loosely, or day by day. Nobody has disagreed. Nothing has been decided, and the flights go up in price tomorrow.",
            "options": [
              "“Every way here makes sense. For this trip cost matters most, so let's book the cheapest workable plan now and do it differently next time.”",
              "Suggest everyone take more time to understand each other's styles",
              "Book your own preferred plan and send the link"
            ],
            "answer": 0,
            "why": "The group is in Acceptance: it sees the differences as real and coherent and is stuck on how to choose. It needs a criterion that lets it commit without declaring one style correct. More understanding feeds the paralysis. Booking your own plan skips the group and turns a planning problem into a status problem."
          },
          {
            "scene": "At a neighborhood association meeting, a resident who moved from abroad last year points out that the building notices are only posted in English. The president says warmly, “We're all neighbors here. We don't divide people up,” and the others nod. The topic is closed and the next item begins.",
            "options": [
              "A Defense attack on the newcomer",
              "A Minimization move that sounds inclusive and works to close the topic",
              "An Adaptation room adjusting smoothly to a new member"
            ],
            "answer": 1,
            "why": "The president asserts a shared identity in a way that makes the practical difference unsayable. There is no us-and-them hostility, so it is not Defense, and nothing about the notices changed, so it is not Adaptation. The counter keeps the unity and restates the difference as a task: which languages, and who posts them."
          }
        ]
      },
      "scripts": [
        {
          "title": "Keep the unity, keep the difference",
          "situation": "Someone closes a discussion of a real difference with an appeal to being one team.",
          "move": {
            "en": "“We are one team, and this team has two ways of making this decision. I'd like us to pick one on purpose.”",
            "rio": "“Somos un solo equipo, y este equipo tiene dos maneras de decidir esto. Me gustaría que elijamos una a propósito.”",
            "es": "“Somos un solo equipo, y este equipo tiene dos formas de decidir esto. Me gustaría que eligiéramos una a conciencia.”"
          },
          "why": "It accepts the unity the room values, so it cannot be heard as divisive, and turns the difference into a practical choice the room can make.",
          "counter": "If this line is used to reopen a decision that was already settled, ask which option the speaker proposes and by when, so the reopening has to carry its own cost."
        },
        {
          "title": "Back to shared ground",
          "situation": "A proposal is being dismissed because of the group it came from.",
          "move": {
            "en": "“Leave aside where it came from for a moment. Does it get us to March?”",
            "rio": "“Dejemos de lado de dónde viene por un momento. ¿Nos sirve para llegar a marzo?”",
            "es": "“Dejemos a un lado de dónde viene, un momento. ¿Nos sirve para llegar a marzo?”"
          },
          "why": "In a Defense room the threat has to drop before difference can be discussed; a shared goal lets the idea be judged without anyone defending a camp.",
          "counter": "If someone uses shared ground to brush past a real cost to one group, name the cost in concrete terms: who loses what, and when."
        },
        {
          "title": "Our way is a choice",
          "situation": "A room treats its own working habit as the only normal one.",
          "move": {
            "en": "“Our habit is to write everything down first. That works for us, and it's a choice. Their habit puts the argument first. Which fits this decision?”",
            "rio": "“Nuestra costumbre es escribir todo primero. A nosotros nos funciona, y es una elección. Ellos discuten primero. ¿Cuál le sirve más a esta decisión?”",
            "es": "“Nuestra costumbre es ponerlo todo por escrito primero. Nos funciona, y es una elección. Ellos prefieren debatir antes. ¿Cuál encaja mejor con esta decisión?”"
          },
          "why": "It makes the dominant group's culture visible as a culture, which is the step a minimizing room has not taken, without criticizing it.",
          "counter": "If someone uses this framing to relitigate every habit, agree on which decisions are worth choosing deliberately and leave the rest as they are."
        },
        {
          "title": "A criterion to choose",
          "situation": "A respectful group is stuck because every approach on the table makes sense.",
          "move": {
            "en": "“Both approaches make sense. For this one, speed matters more than consensus, so let's write first and argue in review.”",
            "rio": "“Las dos maneras tienen sentido. Para esto pesa más la velocidad que el consenso, así que escribamos primero y discutamos en la revisión.”",
            "es": "“Los dos enfoques tienen sentido. Aquí importa más la rapidez que el consenso, así que escribamos primero y discutamos en la revisión.”"
          },
          "why": "An Acceptance room needs grounds to commit that do not require declaring one frame objectively right; a stated criterion supplies them.",
          "counter": "If a criterion is chosen to favor one side every time, ask to rotate the criterion across decisions, or to name it before the options are on the table."
        },
        {
          "title": "Say what she would want",
          "situation": "In a family decision, one relative claims everyone already knows what the absent person would want.",
          "move": {
            "en": "“I think we all want what Mom would want. Let's each say what we think that is, before we decide.”",
            "rio": "“Creo que todos queremos lo que mamá querría. Digamos cada uno qué pensamos que es, antes de decidir.”",
            "es": "“Creo que todos queremos lo que querría mamá. Que cada uno diga qué cree que es, antes de decidir.”"
          },
          "why": "It keeps the unity and asks for the content, which is exactly where the relatives disagree.",
          "counter": "If this is used to stall a decision indefinitely, set the round with a limit: one sentence each, then a decision tonight."
        }
      ],
      "fieldDrills": [
        {
          "title": "The difference log",
          "task": "For two weeks, each time a difference surfaces in a group you belong to, in method, nationality, generation or function, write the sentence that came right after it and who spoke next. At the end, place each group on the six positions and mark the single sentence that was your strongest evidence."
        },
        {
          "title": "One step, not two",
          "task": "Pick one room whose position you have logged. Write a proposal you need to make there, pitched at the room's current position plus one step, using the moves for that position. Use it in the room this week. Record the reaction, and whether anyone repeated your words."
        },
        {
          "title": "The gap check",
          "task": "Ask two members of one group, separately, how well the group handles a specific difference. Compare their answers with your log of what actually happens when that difference comes up. Write down the size of the gap between how the group describes itself and how it behaves."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Which level, and which move?",
        "intro": "Each scene shows a group's culture at work. Decide which level the evidence belongs to, find the assumption, or pick the move that works with it.",
        "items": [
          {
            "scene": "You join a consulting firm whose handbook describes an open-door policy. Every partner's door is in fact open all day, yet in three weeks you have not seen a single associate walk in. You want to know what the firm actually assumes about approaching partners. What is your best evidence?",
            "options": [
              "The open-door policy in the handbook",
              "The office layout and the open doors",
              "What happened the last time an associate walked into a partner's office unannounced"
            ],
            "answer": 2,
            "why": "The handbook is an espoused value and the open doors are an artifact; both are consistent with opposite assumptions. A breach, and the group's reaction to it, is where an assumption becomes visible. Find the last associate who walked in and what was said to them afterward."
          },
          {
            "scene": "Your company's values poster says “Fail fast.” The last two managers whose pilot projects failed were moved into smaller roles within the quarter, and nobody has mentioned them since. You need approval for a risky pilot that may well fail.",
            "options": [
              "Pitch a staged plan that limits any visible failure, with a senior sponsor, and describe it as learning fast",
              "Pitch it as the purest example of the company's fail-fast value",
              "Open the meeting by pointing out that the company punishes failure"
            ],
            "answer": 0,
            "why": "Frame the proposal in the assumption, that visible failure is punished, and dress it in the espoused value. Trusting the poster walks you into the assumption unprotected. Exposing the contradiction is normative leverage, and using it before you need it costs you the room's goodwill for no gain."
          },
          {
            "scene": "Your family's group chat says everyone has a say in where the holidays are held. In practice, the plan is announced by your eldest sister the day after she speaks to your mother. You would like this year's gathering in your city instead of hers.",
            "options": [
              "Propose your city in the group chat and ask for a vote",
              "Raise it with your mother and eldest sister first, then bring it to the chat",
              "Point out in the chat that the process isn't really democratic"
            ],
            "answer": 1,
            "why": "The assumption is that decisions route through your mother via your sister. Working through that channel gives the proposal a chance. Proposing in the open chat breaches the route and invites a cold silence. Calling out the process attacks the assumption directly and makes the venue a fight about loyalty."
          },
          {
            "scene": "In a project review, a peer says, “We're a feedback culture here, so I'll be blunt,” and then tells the room your analysis is amateurish, without naming a single section or figure. The director says nothing. Everyone looks at you.",
            "options": [
              "Thank them and accept the criticism, to show you embody the culture",
              "“This isn't feedback, it's an attack.”",
              "“Feedback's welcome. Which section, and what would you change?”"
            ],
            "answer": 2,
            "why": "The espoused value is being used as a shield for an attack that could not otherwise be justified. Accepting the value and applying it evenly, by asking for specifics, removes the shield. Thanking them rewards the move. Calling it an attack sounds like rejecting the value itself, which the room cannot be seen to do."
          },
          {
            "scene": "A new member of your neighborhood association emailed the city directly about a dangerous pothole. Since then the board has been noticeably cool toward her, and at the last meeting her suggestion was passed over without comment. She asks you what she did wrong. Nobody has told her anything.",
            "options": [
              "“Here, issues usually go through the board president first. Let's ask him how he'd like to take it to the city.”",
              "“Nobody minds, you're imagining it.”",
              "“Keep emailing the city. They can't stop you.”"
            ],
            "answer": 0,
            "why": "She has breached an unstated rule about who speaks for the association, and the coolness is the group's enforcement. Naming the rule and offering a route back gives her what insiders know. Denying it leaves her to breach it again. Encouraging defiance turns a procedural mistake into a standing conflict."
          },
          {
            "scene": "A manager joins a new team from a company where meetings were loud debates. In her first three meetings, nobody argues with anything she proposes, and nobody asks a question. She tells her director the team is fully aligned behind her plan. What has she done?",
            "options": [
              "She has read an artifact as if it interpreted itself",
              "She has confused an espoused value with an assumption",
              "She has read the room correctly"
            ],
            "answer": 0,
            "why": "Silence is an artifact, and its meaning depends on the room's assumptions: agreement, deference to a new boss, fear, or private disagreement routed elsewhere. She supplied the meaning from her old culture, where silence would have meant consent. No espoused value is involved yet."
          }
        ]
      },
      "scripts": [
        {
          "title": "Ask for the rule before you need it",
          "situation": "You are new to a group and about to take a proposal through it.",
          "move": {
            "en": "“Before I take this to the steering group, how do proposals usually get there?”",
            "rio": "“Antes de llevar esto al comité, ¿cómo suelen llegar las propuestas ahí?”",
            "es": "“Antes de llevar esto al comité de dirección, ¿cómo suelen llegar allí las propuestas?”"
          },
          "why": "It surfaces the unwritten route before you breach it, and insiders usually answer a sincere process question generously.",
          "counter": "If insiders keep their rules unstated so they can enforce them on you, ask the question in writing, so a later “everyone knows” has a record against it."
        },
        {
          "title": "Apply the value evenly",
          "situation": "Someone uses one of the group's stated values to justify an attack.",
          "move": {
            "en": "“Feedback's welcome. Let's do it the way we'd want it done to any of us, with the specifics.”",
            "rio": "“Bienvenido el feedback. Hagámoslo como nos gustaría que nos lo hicieran a cualquiera, con lo concreto.”",
            "es": "“Bienvenidas las críticas. Hagámoslo como querríamos que nos lo hicieran a cualquiera, con ejemplos concretos.”"
          },
          "why": "It accepts the value, so you cannot be cast as rejecting it, and applies its own standard to the attacker.",
          "counter": "If someone answers your criticism this way, give the specifics at once; a concrete point cannot be turned back into a matter of tone."
        },
        {
          "title": "Name the stated value",
          "situation": "The group says it values something its behavior discourages, and you need to use the gap.",
          "move": {
            "en": "“We've said we want risks raised early. Here's one.”",
            "rio": "“Dijimos que queríamos que los riesgos se plantearan temprano. Acá hay uno.”",
            "es": "“Dijimos que queríamos que los riesgos se plantearan pronto. Aquí hay uno.”"
          },
          "why": "A group cannot easily argue against its own stated ideal in front of itself, so the value carries your point.",
          "counter": "If someone uses a stated value to force your hand, agree with the value and ask what applying it would require of everyone, not only of you."
        },
        {
          "title": "Ask an insider about an artifact",
          "situation": "You see a habit in a group and want the assumption behind it.",
          "move": {
            "en": "“Why does the review always start with the cost numbers? I'd like to understand how that started.”",
            "rio": "“¿Por qué la revisión siempre arranca con los números de costos? Me gustaría entender de dónde viene.”",
            "es": "“¿Por qué la revisión siempre empieza con las cifras de costes? Me gustaría entender de dónde viene.”"
          },
          "why": "Insiders explaining a concrete artifact run into the reasons they never had to state, which is where assumptions surface.",
          "counter": "If someone questions your group's habits this way to undermine them, answer with the problem the habit solved and ask what they would put in its place."
        }
      ],
      "fieldDrills": [
        {
          "title": "Five, three, one",
          "task": "For one group at work and one in your personal life, write five artifacts in neutral, observational language, three espoused values in the group's own words, one contradiction between them, and the one assumption that would explain it. Then write what breach would test it."
        },
        {
          "title": "The newcomer's corrections",
          "task": "The next time someone new joins a group you belong to, keep a log of every correction they receive in their first two weeks, spoken or unspoken: a look, a joke, a private word. Beside each, write the assumption it enforces."
        },
        {
          "title": "Primary signals",
          "task": "For your own team, write what the most senior person asked about first in the last three reviews, who was last praised or promoted and for what, and how the last piece of bad news was received. Write the assumption those signals teach, and compare it with the team's stated values."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Read the safety, pick the move",
        "intro": "Each scene shows how much a group lets people say. Read the zone, recognize counterfeit safety, or choose a move sized to the room.",
        "items": [
          {
            "scene": "At the end of a sprint review, the manager asks, “Any concerns?” and waits about a second. Nobody speaks, and she closes the meeting. Ten minutes later, three of the engineers are in a side chat discussing a dependency they all think will slip.",
            "options": [
              "A learning zone: the team handled it efficiently",
              "A comfort zone: the team likes each other too much to argue",
              "Low safety: the real discussion moved to the meeting after the meeting"
            ],
            "answer": 2,
            "why": "A concern that exists, is withheld when invited, and surfaces in a side channel is the signature of low safety. The official meeting was not safe enough to hold the discussion. Nothing suggests warmth is the reason; the silence followed an invitation, which points to the cost of speaking."
          },
          {
            "scene": "Your team works under hard targets, and errors tend to be hidden until they blow up. You are a peer, not the lead. Last sprint you misjudged a dependency, and nobody else knows. You want the team to start flagging risks earlier.",
            "options": [
              "Say nothing about your own error, so your standing stays intact",
              "Go first: “I got the dependency wrong last sprint, so I'd like a second pair of eyes on this one.”",
              "Give the team a short talk about why psychological safety matters"
            ],
            "answer": 1,
            "why": "This is the anxiety zone: high standards, low safety. A small, concrete admission from a peer lowers the cost for the next person without asking anyone to take a large risk. Staying silent keeps the zone as it is. A talk about safety is an announcement, and announcements do not change a room's belief about the price of speaking."
          },
          {
            "scene": "Your director announced a “blame-free” retrospective last month. In it, a junior analyst admitted skipping a check. Two weeks later the director cited the incident in the analyst's performance review. The next retrospective is tomorrow, and you have something to raise.",
            "options": [
              "Make a small disclosure and watch what the group does with it",
              "Disclose your biggest error, to model the openness the director asked for",
              "Skip the retrospective"
            ],
            "answer": 0,
            "why": "The invitation has already proved counterfeit once. A small disclosure tests whether that has changed at a cost you can afford. A large disclosure trusts an announcement the director's own behavior has contradicted. Skipping forfeits the chance to raise what matters and teaches nothing about the room."
          },
          {
            "scene": "Your neighborhood association has had the same treasurer for twelve years. Nobody ever questions the figures, and the reserve fund looks lower than you expected. You think several others share your confusion but nobody wants to be the one to ask.",
            "options": [
              "“Is there something in the reserve fund we're not being told?”",
              "Ask the other members privately whether they have doubts too",
              "“I don't fully follow the reserve fund numbers. Could we walk through them?”"
            ],
            "answer": 2,
            "why": "The ignorant-sounding question is the lowest-risk form of voice and the one least likely to be heard as an accusation, and it asks what others are holding. The first option is heard as an accusation and forces the treasurer to defend his face. Polling privately builds a faction, which moves the issue into side channels."
          },
          {
            "scene": "Chairing a decision meeting, your director says, “Any objections? No? Then we're agreed,” after barely a pause. You know at least two people in the room disagree; they told you so before the meeting. The director is about to move on.",
            "options": [
              "“I'm not sure silence means agreement here. Can we take a quick round, one sentence each?”",
              "Stay quiet, since the others chose not to speak",
              "“Actually, Priya and Tom both disagree with this.”"
            ],
            "answer": 0,
            "why": "Silence produced by a low-safety climate is being converted into consent. A round lowers the cost of voice for everyone at once and lets the dissenters speak for themselves. Staying quiet lets the conversion stand. Naming the dissenters spends their standing without their permission."
          },
          {
            "scene": "Five friends are splitting the cost of a holiday rental. You think the split overcharges the two people taking the smallest rooms, and you say so. One friend replies, “Honestly, you're making this feel really unsafe for everyone.” The group goes quiet.",
            "options": [
              "Apologize and drop the point",
              "“I want this to be a group where anyone can disagree, me included. That's what I'm doing. Can we look at the split?”",
              "“That's a manipulative thing to say.”"
            ],
            "answer": 1,
            "why": "Safety language is being used to buy comfort: the absence of challenge. Separating the two keeps the safety the friend invoked and returns to the substance. Apologizing teaches the group that the phrase ends disagreement. Calling it manipulation escalates to a fight about character and abandons the split."
          }
        ]
      },
      "scripts": [
        {
          "title": "Go first",
          "situation": "A team hides mistakes, and you want to make admitting them cheaper.",
          "move": {
            "en": "“I got the dependency wrong last sprint, so I'd like a second pair of eyes on this one.”",
            "rio": "“La vez pasada me equivoqué con la dependencia, así que me vendría bien que alguien más mire esto.”",
            "es": "“En el último sprint me equivoqué con la dependencia, así que me vendría bien que alguien más le echara un ojo a esto.”"
          },
          "why": "A small, concrete admission lowers the price of the next one, and pairing it with a request makes it useful rather than confessional.",
          "counter": "If someone's admission is a setup, a confession offered to extract a bigger one from you, match its size and no more."
        },
        {
          "title": "The basic question",
          "situation": "You suspect a shared assumption is wrong and others are holding the same doubt.",
          "move": {
            "en": "“Can I check something basic? Are we assuming the vendor can deliver by May?”",
            "rio": "“¿Puedo chequear algo básico? ¿Estamos dando por hecho que el proveedor entrega en mayo?”",
            "es": "“¿Puedo comprobar algo básico? ¿Estamos dando por hecho que el proveedor entrega en mayo?”"
          },
          "why": "It accepts the small risk of looking ignorant to surface an assumption, which is the cheapest form of voice in a cautious room.",
          "counter": "If someone uses “just a basic question” to undermine you in public, answer it directly and briefly; a clean answer removes the insinuation."
        },
        {
          "title": "Don't convert the silence",
          "situation": "A chair is about to treat a silent room as unanimous.",
          "move": {
            "en": "“I'm not sure silence means agreement here. Can we take a quick round, one sentence each?”",
            "rio": "“No estoy seguro de que el silencio signifique que estamos de acuerdo. ¿Hacemos una ronda rápida, una frase cada uno?”",
            "es": "“No tengo claro que el silencio signifique acuerdo. ¿Hacemos una ronda rápida, una frase cada uno?”"
          },
          "why": "A round lowers the cost of speaking for everyone at once and stops a climate of fear from being recorded as consent.",
          "counter": "If you are chairing and someone uses rounds to stall every decision, set the format at the start: one round, then a decision."
        },
        {
          "title": "Thank the bearer",
          "situation": "Someone has just raised bad news in a meeting.",
          "move": {
            "en": "“Thanks for raising that now rather than after launch. That's exactly when we need to hear it.”",
            "rio": "“Gracias por plantearlo ahora y no después del lanzamiento. Es justo cuando lo necesitamos saber.”",
            "es": "“Gracias por decirlo ahora y no después del lanzamiento. Es justo cuando necesitamos saberlo.”"
          },
          "why": "The response to the first act of voice teaches everyone else its price; public thanks sets the price low.",
          "counter": "If public thanks is followed by private punishment, note it; the gap between the two is the real reading of the room."
        },
        {
          "title": "Safety is not comfort",
          "situation": "Your legitimate challenge is answered with the claim that you are making the room unsafe.",
          "move": {
            "en": "“I want this to be a room where anyone can disagree, me included. That's what I'm doing.”",
            "rio": "“Quiero que este sea un espacio donde cualquiera pueda no estar de acuerdo, yo incluido. Es lo que estoy haciendo.”",
            "es": "“Quiero que aquí cualquiera pueda discrepar, yo también. Es justo lo que estoy haciendo.”"
          },
          "why": "It keeps the value the other person invoked and separates it from the absence of challenge.",
          "counter": "If you feel unsafe and want to say so, name the specific behavior, not the climate, so the remark cannot be read as a way to end disagreement."
        }
      ],
      "fieldDrills": [
        {
          "title": "The two-axis log",
          "task": "For two weeks, rate every meeting you attend on safety and on accountability, one to five each, using the radar. Beside each rating write the behavior that justifies it: a question asked or withheld, a disagreement and its response, the silence after an invitation."
        },
        {
          "title": "The first dissent",
          "task": "In five meetings, note the first time anyone disagrees with the most senior person present, and write down exactly what happens in the next thirty seconds: the senior person's words and face, the room's reaction, and what the next speaker did. Compare the five."
        },
        {
          "title": "One small move a week",
          "task": "Once a week for a month, make one move sized to a room's zone: a small admission, a basic question, public thanks for bad news, a specific opening for a quiet person. Predict the reaction first, then record what happened."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Read the floor",
        "intro": "Each scene puts you in a room where power, alliances or the real decision are not where the agenda says. Find them, or pick the move that works with them.",
        "items": [
          {
            "scene": "In a budget meeting, the VP of Finance holds the title and runs the agenda. After each proposal, though, most of the room glances at the head of sales, who says very little. Her word “runway,” used once early on, appears in three later contributions from other people.",
            "options": [
              "The VP of Finance, who holds the formal authority",
              "The head of sales, who collects the glances and the echoes",
              "Whoever has spoken the most"
            ],
            "answer": 1,
            "why": "Where the attention pass and the echo pass disagree with the authority pass, attention and echoes are the better guide to who will decide. The room checks the head of sales' face and adopts her words. The VP holds the gavel; speaking time measures activity, not power."
          },
          {
            "scene": "A proposal you oppose is approved in four minutes. Speakers went in what looked like a set order, nobody asked the obvious question about cost, and the director quoted figures that were never circulated. The chair is moving to the next item.",
            "options": [
              "“Is this still open, or are we confirming a direction?”",
              "Argue harder on the merits",
              "Say nothing now and lobby people one by one afterward"
            ],
            "answer": 0,
            "why": "The signs point to a meeting ratifying a decision made elsewhere. Asking openly gets a truthful answer that saves a wasted argument, or an evasive one that tells you where to move your effort. Arguing the merits fights a decision that is not being made here. Silent lobbying leaves the record saying you agreed."
          },
          {
            "scene": "Your family meets on Sunday to decide whether to sell your late grandmother's house. Your eldest brother will chair. Your aunt, the executor, rarely speaks, but you have noticed everyone glances at her before agreeing to anything. You want to keep the house for a year.",
            "options": [
              "Make your case strongly at the meeting",
              "Text your cousins beforehand to line up a majority",
              "See your aunt alone beforehand and ask what would worry her about waiting"
            ],
            "answer": 2,
            "why": "Your aunt is the decider and the veto player. Asking for her concerns privately lets you shape a version she can accept, so she is not ambushed on Sunday. Making the case cold at the meeting ignores where the decision lives. A text majority manufactures consensus and invites her to veto it."
          },
          {
            "scene": "In a planning meeting, a colleague announces, “The CEO wants this done by the second quarter,” and the room immediately stops debating scope. You have never heard this from the CEO, and the colleague has a stake in the faster timeline.",
            "options": [
              "“Are you sure that's what she said?”",
              "“Good to know. What did she say about scope? I want to make sure we hit what she has in mind.”",
              "Accept it and adjust the plan"
            ],
            "answer": 1,
            "why": "Borrowed authority holds up only while nobody asks for its details. A friendly question about specifics tests it without accusing anyone. Questioning the colleague's honesty makes it a fight about character. Accepting it lets a claimed instruction decide the scope."
          },
          {
            "scene": "Two managers who usually disagree speak one after the other. The first raises a risk in the new vendor's contract, the second agrees at once in almost the same words, and a third asks, “So should we pause the contract?” The three had lunch together that day. Five people have not spoken.",
            "options": [
              "Spontaneous consensus that the room should accept",
              "The chair's decision, delivered through others",
              "A sequenced alliance; ask to hear from the people who haven't spoken"
            ],
            "answer": 2,
            "why": "Sequencing, shared vocabulary and an apparently neutral setup question are the marks of a pre-arranged alliance. Hearing from the silent members tests whether the alliance's view is the room's. Taking it as spontaneous consensus lets three people speak for eight. Nothing indicates the chair arranged it."
          },
          {
            "scene": "Your neighborhood association voted, after a heated debate, to ban parking on the green. A week later, at a member's barbecue, three board members agree to “revisit the details,” which in practice reverses the vote. You were in the majority.",
            "options": [
              "“I understood the vote as no parking on the green. If that's changed, let's put it back on the agenda for the next meeting.”",
              "Accept it, since the barbecue was informal",
              "Hold your own gathering to reverse it back"
            ],
            "answer": 0,
            "why": "The real meeting after the meeting is reversing a decision made with witnesses. Returning it to a formal channel with a record makes the reversal visible and puts it where everyone can speak. Accepting it teaches the board that votes can be undone in corridors. A rival gathering escalates the side channel instead of closing it."
          }
        ]
      },
      "scripts": [
        {
          "title": "Ask who else needs to be comfortable",
          "situation": "You are not sure who actually decides or who can block.",
          "move": {
            "en": "“Who else needs to be comfortable with this before it moves?”",
            "rio": "“¿Quién más tiene que estar cómodo con esto antes de que avance?”",
            "es": "“¿Quién más tiene que verlo con buenos ojos antes de que salga adelante?”"
          },
          "why": "The answers, and the glances that come with them, usually name the decider and the veto players.",
          "counter": "If someone asks you this to map your organization for their own lobbying, name the formal process and keep the informal one to yourself."
        },
        {
          "title": "Pre-wire for concerns",
          "situation": "A decision that matters to you is coming to a formal meeting.",
          "move": {
            "en": "“Before Thursday, I'd like to hear what would worry you about this.”",
            "rio": "“Antes del jueves, me gustaría escuchar qué te preocuparía de esto.”",
            "es": "“Antes del jueves, me gustaría saber qué te preocuparía de esto.”"
          },
          "why": "Asking for concerns rather than support lets the decider shape the proposal, so nothing ambushes them in public.",
          "counter": "If you learn a decision was pre-wired without you, ask the decider directly what concerns they heard and whether yours can still be weighed."
        },
        {
          "title": "Still open, or confirming?",
          "situation": "A meeting looks as if it is ratifying a decision made elsewhere.",
          "move": {
            "en": "“Is this still open, or are we confirming a direction?”",
            "rio": "“¿Esto todavía está abierto, o estamos confirmando un rumbo?”",
            "es": "“¿Esto sigue abierto, o estamos confirmando una decisión ya tomada?”"
          },
          "why": "A truthful answer saves a wasted argument; an evasive one tells you to move your effort to whoever made the decision.",
          "counter": "If you are presenting a settled decision and are asked this, say so plainly; a disguised decision costs more trust than an announced one."
        },
        {
          "title": "Back to the channel with witnesses",
          "situation": "A decision made in a meeting is being reversed in side conversations.",
          "move": {
            "en": "“I understood Thursday's decision as the west office. If that's changed, let's put it back on the agenda.”",
            "rio": "“Entendí que el jueves se decidió la oficina oeste. Si eso cambió, volvamos a ponerlo en el orden del día.”",
            "es": "“Entendí que el jueves se decidió la oficina oeste. Si eso ha cambiado, volvamos a ponerlo en el orden del día.”"
          },
          "why": "It makes the reversal visible and moves it back to where everyone can speak, without accusing anyone.",
          "counter": "If a decision you lost is being enforced against new facts, bring the facts to the formal channel yourself rather than to the corridor."
        },
        {
          "title": "Test borrowed authority",
          "situation": "Someone invokes a senior person's wishes to end a debate.",
          "move": {
            "en": "“Good to know. What did she say about scope? I want to make sure we hit what she has in mind.”",
            "rio": "“Bueno saberlo. ¿Qué dijo del alcance? Quiero asegurarme de que le acertemos a lo que ella tiene en mente.”",
            "es": "“Bien saberlo. ¿Qué dijo del alcance? Quiero asegurarme de que damos con lo que tiene en mente.”"
          },
          "why": "Borrowed authority survives only without details; a cooperative question for specifics tests it without accusing anyone.",
          "counter": "If you are relaying a senior person's wishes, bring their words in writing, so the question has an answer."
        }
      ]
    }
  },
  "Bk2": {
    "P1": {
      "drill": {
        "title": "Which lure is pulling?",
        "intro": "Each scene shows a group starting to split. Pick the lure at work, or the move that fits what Part 1 teaches.",
        "items": [
          {
            "scene": "Every quarter, finance and operations argue at the forecast review. In March it was headcount, in June travel, in October the inventory reserve. Each time operations says finance never trusts their numbers, finance says operations never documents anything, and the meeting ends with the CFO deciding alone. Both teams agree it is a pointless ritual.",
            "options": [
              "Vertigo",
              "Repetition compulsion",
              "A taboo"
            ],
            "answer": 1,
            "why": "The content changes every quarter and the shape never does, which is the mark of repetition compulsion. Knowing it is pointless has not stopped it. Vertigo is the swirl inside one fight, not the return of the same fight, and nothing here is unspeakable."
          },
          {
            "scene": "Four siblings meet to decide how to pay for their mother's care. Every proposal stalls after a few minutes. Nobody mentions that the eldest brother borrowed a large sum from their mother two years ago and has not repaid it, though everyone at the table knows.",
            "options": [
              "Identity politics",
              "Vertigo",
              "A taboo"
            ],
            "answer": 2,
            "why": "The unrepaid loan is the thing that cannot be said, and its silence blocks every proposal. That is a taboo: a prohibition, an implied punishment for breaking it, and something it protects. The first move is a safe zone with agreed bounds, not a public accusation."
          },
          {
            "scene": "Before merger talks, a vice president tells his engineering team, “They want to turn us into them. We're the people who built this product.” The next day he asks the team to keep their old review process and ignore the new joint one. Several engineers who liked the joint process stop speaking up.",
            "options": [
              "Identity politics",
              "An assault on the sacred",
              "Repetition compulsion"
            ],
            "answer": 0,
            "why": "He positioned the team's identity against the other company to win loyalty for a request about process, which is identity politics, with him as the identity shaper. The silence of those who disagree is the price. The joint process threatens nothing sacred; it was cast that way."
          },
          {
            "scene": "Forty minutes into a board meeting, two directors are re-arguing an acquisition from ten years ago. Nobody has looked at the agenda, and the chair notices that a twenty-minute item has taken almost an hour. You are the only person not yet involved in the exchange.",
            "options": [
              "Say, “We're all in vertigo right now”",
              "Push through to a vote before tempers rise further",
              "Propose a ten-minute break, then restate the shared aim"
            ],
            "answer": 2,
            "why": "Time has collapsed and an old grievance is being pulled into the present, the signs of vertigo. A break widens time and the restated aim jolts the room. Announcing the label sounds like an accusation, and a vote taken in vertigo will not hold."
          },
          {
            "scene": "At a neighborhood association, newer residents propose replacing the old community garden with a playground. Several longtime members refuse to discuss cost or design at all and say the proposal shows the newcomers have no respect for what the neighborhood is.",
            "options": [
              "An assault on the sacred",
              "A taboo",
              "Vertigo"
            ],
            "answer": 0,
            "why": "The garden is being treated as exempt from trade-offs, and the outrage is at the proposal itself, not its terms: the signs of an assault on the sacred. Module 5 Part 2 teaches negotiating around sacred values; here the read tells you not to argue cost yet."
          },
          {
            "scene": "Legal and Sales have fought over contract terms for three quarters, and each side now jokes about the other in its own meetings. You are about to open a joint session and want one sentence that builds a shared identity without asking either group to give up its own. Which line does it?",
            "options": [
              "“From now on there's no Sales or Legal, just one team.”",
              "“Legal needs to start thinking like Sales.”",
              "“Legal stays Legal and Sales stays Sales, and both of us have to keep this client.”"
            ],
            "answer": 2,
            "why": "The third line is a dual identity: each group keeps its own and adds a shared stake. The first erases both identities, which people resist, like the alien's demand. The second asks one group to become the other, which starts the tribes effect rather than loosening it."
          }
        ]
      },
      "scripts": [
        {
          "title": "Chisel at a taboo",
          "situation": "A tense meeting is ending and something important has clearly gone unsaid.",
          "move": {
            "en": "“Before we close, I wonder if each of us could say one thing we thought of saying today and didn't.”",
            "rio": "“Antes de cerrar, ¿se animan a que cada uno diga una cosa que pensó decir hoy y no dijo?”",
            "es": "“Antes de terminar, ¿os parece que cada uno diga una cosa que pensó decir hoy y no dijo?”"
          },
          "why": "It invites the unsaid without forcing anyone to break the taboo first, and spreads the risk across the whole room.",
          "counter": "If the line is used to corner you, answer with something true and small, and ask to take the larger point to a private conversation with agreed bounds."
        },
        {
          "title": "Name a dual identity",
          "situation": "Two groups are fighting and each fears being absorbed by the other.",
          "move": {
            "en": "“Legal stays Legal and Sales stays Sales. We're both the team that has to keep this client.”",
            "rio": "“Legales sigue siendo Legales y Ventas sigue siendo Ventas. Pero los dos somos el equipo que tiene que retener a este cliente.”",
            "es": "“Legal sigue siendo Legal y Ventas sigue siendo Ventas. Pero los dos somos el equipo que tiene que conservar a este cliente.”"
          },
          "why": "It adds a shared stake without asking either group to give up its identity, which avoids the resistance a single erasing we provokes.",
          "counter": "If someone offers a we that erases your group, accept the shared stake and name your group's role in it plainly."
        },
        {
          "title": "Return the issue to its size",
          "situation": "A practical question has been turned into a test of a group's identity.",
          "move": {
            "en": "“I'm not asking anyone to stop being an engineer. I'm asking about the date.”",
            "rio": "“No le estoy pidiendo a nadie que deje de ser ingeniero. Estoy preguntando por la fecha.”",
            "es": "“No le pido a nadie que deje de ser ingeniero. Pregunto por la fecha.”"
          },
          "why": "It separates the identity from the issue, which lowers the threat that set off the tribes effect.",
          "counter": "When your own request is recast as an attack on who a group is, restate the request in its smallest concrete form and ask for a yes or no on that."
        },
        {
          "title": "Fast-forward out of vertigo",
          "situation": "A room has been swirling around an old grievance and has lost track of time.",
          "move": {
            "en": "“It's two years from now and this worked. What did we decide today?”",
            "rio": "“Imaginemos que pasaron dos años y esto salió bien. ¿Qué decidimos hoy?”",
            "es": "“Imaginad que han pasado dos años y esto ha salido bien. ¿Qué decidimos hoy?”"
          },
          "why": "It widens the room's sense of time and points attention at a shared future instead of a contested past.",
          "counter": "If someone uses a rosy future to rush you past a real objection, agree on the future and ask what has to be true about the objection for it to happen."
        }
      ],
      "fieldDrills": [
        {
          "title": "The lure log",
          "task": "For one week, in every meeting or group conversation with two or more groups in it, write down any lure you see, the exact moment and the words that showed it. At the end of the week, count which lure appeared most and in which setting, and pick the one you will practice countering next week."
        },
        {
          "title": "Map one cycle",
          "task": "Choose one fight that keeps returning between two groups you know, at work or in your personal life. Draw its TCI map: the trigger, the cycle of discord step by step, and the impact. Give it a neutral name, and mark the single link where a different action from you could change the sequence."
        },
        {
          "title": "One contact move",
          "task": "Find one place where two groups you belong to or work with rarely meet. Arrange one piece of contact that meets the conditions: equal status in the setting, a common goal, cooperation rather than competition. Afterward, note what changed in how the two groups talked about each other."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Where the meaning lives",
        "intro": "Each scene shows two systems of context or time meeting. Pick the reading or the move that fits what Part 2 teaches.",
        "items": [
          {
            "scene": "On a joint-venture steering committee, the local partner's managing director says the proposed reporting schedule “may be a little ambitious for our team,” and his two directors look down at the table. The visiting side's project lead types “concern on schedule, follow up” and moves to the next item.",
            "options": [
              "Record a concern and move on",
              "Hear a likely no and ask which version would work",
              "Ask him to say plainly whether he agrees"
            ],
            "answer": 1,
            "why": "In a high-context room a polite difficulty, delivered with the team looking down, is often a no. Recording it as a concern sets up a missed schedule and a charge of bad faith. Demanding a plain yes or no in front of his team costs him face and gets you a polite non-answer."
          },
          {
            "scene": "You arrive in another country for a week of negotiation over a distribution deal. At the airport your host greets you warmly, asks about your flight and, before you reach the car, asks when your return flight leaves so they can plan the visit properly.",
            "options": [
              "“We've set aside the time this needs.”",
              "Give the exact time so they can plan",
              "Say you can stay as long as it takes"
            ],
            "answer": 0,
            "why": "Your departure time is your deadline, and a host who knows it can fill your days and start the real talks at the end. The first answer is courteous and reveals nothing. Offering to stay indefinitely is a bluff that may be called and weakens your own schedule."
          },
          {
            "scene": "Two families from different countries are planning a wedding. One family's guests replied by the date on the invitation; the other's confirm when they know which relatives are coming. The caterer needs final numbers in two weeks, and the couple is caught between the two mothers.",
            "options": [
              "Insist everyone follow the date on the invitation",
              "Let each family run its own way",
              "Set one shared rule with a reason both families can see"
            ],
            "answer": 2,
            "why": "A rule tied to the caterer's deadline, which both families can accept, is a third culture: it belongs to neither side. Imposing one family's time makes the other carry the cost. Letting each run its own way leaves the caterer without numbers."
          },
          {
            "scene": "At a first meeting with the owner of a family-owned exporter in Valencia, an American manager presents a forty-page draft agreement. The owner thanks him, sets it to one side, says, “Lo estudiaremos,” and asks about his flight and where he is staying.",
            "options": [
              "Agreement in principle",
              "A polite deferral: the draft came too early",
              "A request for a shorter document"
            ],
            "answer": 1,
            "why": "The draft arrived before any relationship existed, and the owner moved the conversation back to the person. “We will study it,” with the document set aside, is a polite deferral. Reading it as agreement sets up a surprise later, and nothing in the scene suggests length was the problem."
          },
          {
            "scene": "A mixed team agreed the client file was due Friday. The Chicago members delivered at five p.m. Friday, Chicago time. The Madrid members thought Friday meant sometime that week and planned to finish Monday. The client, in Madrid, expected it Friday morning.",
            "options": [
              "A shared rule defining Friday: hour, time zone, commitment",
              "Telling the Madrid team to be more punctual",
              "Moving all deadlines to Thursday"
            ],
            "answer": 0,
            "why": "The team agreed on a word, not a time. Defining it as the team's own rule fixes the cause. Blaming one side treats one time system as correct, and an earlier deadline only moves the same misunderstanding a day earlier."
          },
          {
            "scene": "A cousin in the family group chat answers every proposed date for the summer reunion with a single word, “vemos.” The venue needs a deposit by Sunday, three other relatives are waiting to hear whether his branch of the family is coming, and the chat is starting to get tense.",
            "options": [
              "Read it as a yes",
              "Book without them",
              "Ask, “What would you need to know to confirm by Sunday?”"
            ],
            "answer": 2,
            "why": "“Vemos” commits to nothing, so reading it as a yes or booking without them are both guesses that someone will resent. Turning the ambiguity into a checkable step keeps the relationship intact and gets an answer by the date the venue actually needs."
          }
        ]
      },
      "scripts": [
        {
          "title": "The sequence check",
          "situation": "You are opening a meeting with people whose way of working you do not yet know.",
          "move": {
            "en": "“How would you like to use today: hear where everyone stands first, or go straight to the draft?”",
            "rio": "“¿Cómo prefieren usar el día de hoy: primero escuchar dónde está parado cada uno, o ir directo al borrador?”",
            "es": "“¿Cómo preferís que usemos hoy: primero ver dónde está cada uno, o ir directamente al borrador?”"
          },
          "why": "It lets each side choose the order without having to name a cultural preference, so nobody's system is treated as the default.",
          "counter": "If someone uses the question to delay business indefinitely, accept their order and attach a time: “Then let's start there and turn to the draft at eleven.”"
        },
        {
          "title": "Translate context aloud",
          "situation": "A high-context participant has said no politely and the low-context side has not heard it.",
          "move": {
            "en": "“When they said it may be ambitious, I'd hear that as: not this version. Let's ask what version would work.”",
            "rio": "“Cuando dijeron que puede ser ambicioso, yo lo escucharía como: esta versión no. Preguntemos qué versión sí les sirve.”",
            "es": "“Cuando han dicho que puede ser ambicioso, yo lo entendería como: esta versión no. Preguntemos qué versión sí les encaja.”"
          },
          "why": "It carries the meaning across without forcing the speaker to say a public no, and turns the refusal into a search for an option.",
          "counter": "If someone reinterprets your words for others, restate your own meaning in one plain sentence: “To be clear, I'm open to a version with a later date.”"
        },
        {
          "title": "Relationship time with a next step",
          "situation": "Your counterpart wants to continue over dinner and you need the work to keep moving.",
          "move": {
            "en": "“I'd be glad to continue over dinner. Could we agree that by the end of next week our teams will have exchanged comments on the draft?”",
            "rio": "“Con gusto seguimos en la cena. ¿Podemos acordar que para fin de la semana que viene los equipos ya se hayan pasado los comentarios del borrador?”",
            "es": "“Con mucho gusto seguimos en la cena. ¿Podemos quedar en que, para finales de la semana que viene, los equipos ya se hayan intercambiado los comentarios del borrador?”"
          },
          "why": "It accepts the relationship time the other side needs and anchors one checkable step, so time is not spent against you.",
          "counter": "If the dinner keeps replacing the work, name it lightly and ask for the step: “I've enjoyed these dinners. What would let us send comments by Friday?”"
        },
        {
          "title": "Define the deadline",
          "situation": "A mixed team is about to agree a deadline that each side will read differently.",
          "move": {
            "en": "“Can we agree what Friday means for us? I'd suggest the file is with the client by five, Madrid time, and anyone who sees it slipping says so by Wednesday.”",
            "rio": "“¿Podemos acordar qué significa ‘viernes’ para nosotros? Propongo que el archivo esté con el cliente a las cinco, hora de Madrid, y que quien vea que se atrasa lo avise el miércoles.”",
            "es": "“¿Podemos acordar qué significa ‘viernes’ para nosotros? Propongo que el archivo esté en manos del cliente a las cinco, hora de Madrid, y que quien vea que se retrasa lo diga el miércoles.”"
          },
          "why": "It turns a word each time system reads differently into a third-culture rule the team owns, with an early warning built in.",
          "counter": "If someone holds you to a deadline nobody defined, ask for the definition before accepting the charge: “What time and zone did you understand?”"
        },
        {
          "title": "Make ambiguity checkable",
          "situation": "You keep getting warm, vague answers that commit to nothing.",
          "move": {
            "en": "“What would need to happen for this to move by the thirtieth?”",
            "rio": "“¿Qué tendría que pasar para que esto avance antes del 30?”",
            "es": "“¿Qué tendría que pasar para que esto avance antes del día 30?”"
          },
          "why": "It respects the indirect style while asking for a condition and a date, which turns deniable ambiguity into something you can follow up.",
          "counter": "If you are pressed for a date you cannot yet give, name the condition instead: “Once the director has seen it, I can give you a date.”"
        }
      ],
      "fieldDrills": [
        {
          "title": "Where the meaning lived",
          "task": "After three meetings this week, write for each where the meaning lived: in the documents and words, or in who was present, who sat where and what was left unsaid. Note one message you would have missed by reading only the minutes, and one you may have invented by reading too much into context."
        },
        {
          "title": "One third-culture rule",
          "task": "Pick a mixed group you belong to, at work or in your personal life. Find one thing its members handle differently: what a deadline means, how fast a message needs an answer, whether silence counts as agreement. Propose one rule, worded as the group's own, and record whether it held two weeks later."
        },
        {
          "title": "Ask the sequence question",
          "task": "In one meeting where you are unsure how people want to proceed, ask the sequence question before anything else. Write your predicted answer first. Afterward, note what they chose, how the meeting ran, and whether anyone thanked you or looked surprised."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Standing between groups",
        "intro": "Each scene puts you or someone else between two groups. Pick the position, the choice or the line that fits what Part 3 teaches.",
        "items": [
          {
            "scene": "Engineering and Marketing are stuck on a launch date. You have heard both sides privately: Engineering fears shipping a product that crashes; Marketing fears missing a trade show that drives half the year's leads. You get one turn to speak in the joint meeting.",
            "options": [
              "“Marketing is right, but let's give Engineering something.”",
              "“We both need this launch to work. Engineering needs it stable; Marketing needs it shown at the trade show. I propose a stable demo build for the show and general release two weeks later. I'll draft the plan with both leads by Thursday.”",
              "“Let's each explain our position once more.”"
            ],
            "answer": 1,
            "why": "The second line is a bridge statement: shared stake, each side's need, a proposal that answers both, your role and a next step. The first takes a side and offers a concession, a fake bridge. The third repeats the positions and invites the same fight."
          },
          {
            "scene": "A procurement manager decides which vendor proposals ever reach the engineering team. Vendors complain that they cannot get a meeting with any engineer, and the engineers learn about new products only through her monthly summaries, which she writes and circulates herself. Which position between groups does she hold?",
            "options": [
              "Gatekeeper",
              "Representative",
              "Liaison"
            ],
            "answer": 0,
            "why": "She belongs to the receiving group and controls what enters it from outside, the gatekeeper's position. A representative carries their own group's message out, and a liaison belongs to neither group. Her power and the vendors' resentment both come from the gate."
          },
          {
            "scene": "Your company is buying forty delivery vans. Two dealers are competing for the order, and each has asked you, more than once, what the other is offering. A colleague who wants the process to feel friendly suggests introducing the two dealers so they can coordinate delivery schedules.",
            "options": [
              "Introduce them to coordinate",
              "Keep them bidding separately",
              "Ask them to agree a common price"
            ],
            "answer": 1,
            "why": "This is the classic case for keeping the hole open: two parties who want the same order, played against each other, is the third who benefits. Introducing them or inviting a common price closes the hole and hands them the leverage you hold."
          },
          {
            "scene": "Your aunt insists that all messages between you and your cousin about selling the family cabin go through her. Her summaries make each of you sound more unreasonable than you remember being, and you have not spoken to your cousin directly in months.",
            "options": [
              "Keep relaying through her to avoid offense",
              "Accuse her of distorting the messages",
              "Propose one call with all three of you, “so nothing gets lost”"
            ],
            "answer": 2,
            "why": "An intermediary who keeps a hole open may be serving both sides or living off the gap. A practical request for direct contact closes it without accusation and lets you compare what your cousin says with what you were told. An accusation hardens her position."
          },
          {
            "scene": "You are carrying Legal's concern into a weekly sales meeting, because you are the one person both departments still talk to. As soon as you mention unlimited liability, the head of Sales snaps, in front of the team, that you have obviously gone over to Legal's side.",
            "options": [
              "“Let me put Legal's view in our terms. This is their view, not yet mine.”",
              "“I agree with Legal completely.”",
              "“Don't shoot the messenger.”"
            ],
            "answer": 0,
            "why": "Saying whose view you are speaking separates you from the message and keeps its owner responsible for it, while the restatement in Sales' terms makes it hearable. Agreeing outright makes you a member of the other side. The cliché sounds defensive and carries nothing across."
          },
          {
            "scene": "A neighborhood association is split between homeowners worried about noise and renters who want a say in a street festival. As the person both groups talk to, you open the meeting. Which question comes first in the collaborative decision frame?",
            "options": [
              "“Which option do you all prefer?”",
              "“Let's vote now and move on.”",
              "“What does a good answer have to protect for each of you?”"
            ],
            "answer": 2,
            "why": "The frame starts with what each side needs the answer to protect, before any option is argued. Asking for preferences invites each group to defend its own plan, and a quick vote decides before anyone has heard the other side's concern."
          }
        ]
      },
      "scripts": [
        {
          "title": "The bridge statement",
          "situation": "Two groups are deadlocked in a room and you are the person both will listen to.",
          "move": {
            "en": "“We're all trying to keep this client. Legal needs the exposure capped at a number the CFO can defend; Sales needs the client's yes by Friday. I propose a cap tied to our insurance coverage. I'll draft the clause with Legal; I won't relay objections back and forth, so bring them to this room. Legal and I send the draft by two.”",
            "rio": "“Todos queremos retener a este cliente. Legales necesita un tope de responsabilidad que el CFO pueda defender; Ventas necesita el sí del cliente para el viernes. Propongo un tope atado a la cobertura de nuestro seguro. Yo redacto la cláusula con Legales; no voy a llevar y traer objeciones, así que tráiganlas a esta mesa. Legales y yo mandamos el borrador antes de las dos.”",
            "es": "“Todos queremos conservar a este cliente. Legal necesita un tope de responsabilidad que el director financiero pueda defender; Ventas necesita el sí del cliente antes del viernes. Propongo un tope vinculado a la cobertura de nuestro seguro. Yo redacto la cláusula con Legal; no voy a hacer de correveidile con las objeciones, así que traedlas a esta mesa. Legal y yo enviamos el borrador antes de las dos.”"
          },
          "why": "It names the shared stake, carries each need across in the other side's terms, offers one option that answers both, and makes the broker's role and limit visible.",
          "counter": "If someone offers you a bridge, check whether both needs are stated in each other's terms and whether the proposal costs their own side anything; if not, it is a fake bridge."
        },
        {
          "title": "Say whose view it is",
          "situation": "You are about to carry one group's concern into the other group's room.",
          "move": {
            "en": "“Let me put Legal's concern in our terms. This is their view, not yet mine.”",
            "rio": "“Déjenme traducir la preocupación de Legales a nuestro idioma. Es la visión de ellos, todavía no la mía.”",
            "es": "“Dejadme traducir la preocupación de Legal a nuestros términos. Es su visión, todavía no la mía.”"
          },
          "why": "It separates the carrier from the message, so the receiving room argues with the concern rather than with you, and the message's owner stays responsible for it.",
          "counter": "If someone presents a view as only a relay, ask where they stand: “Understood that's their view. What's yours?”"
        },
        {
          "title": "Frame the decision first",
          "situation": "Two groups are about to argue for their own options before agreeing what the decision is for.",
          "move": {
            "en": "“Before we look at options: what does a good answer have to protect for each of your teams, and who makes the final call?”",
            "rio": "“Antes de ver opciones: ¿qué tiene que cuidar una buena respuesta para cada uno de sus equipos, y quién toma la decisión final?”",
            "es": "“Antes de ver opciones: ¿qué tiene que proteger una buena respuesta para cada uno de vuestros equipos, y quién toma la decisión final?”"
          },
          "why": "Agreeing on what each side needs protected before options appear lets the groups shape options to each other instead of defending their own.",
          "counter": "If someone frames criteria that only their option can meet, add your side's criterion before any option is discussed."
        },
        {
          "title": "Ask for direct contact",
          "situation": "Messages between you and another party keep arriving through an intermediary, already interpreted.",
          "move": {
            "en": "“Could we get everyone on one call this time, so nothing gets lost in the relay?”",
            "rio": "“¿Podemos hacer una sola llamada con todos esta vez, así no se pierde nada en el camino?”",
            "es": "“¿Podemos hacer una llamada con todos esta vez, para que no se pierda nada por el camino?”"
          },
          "why": "It closes the hole on a practical ground, without accusing the intermediary, and lets you check what you were told against the source.",
          "counter": "If you are the broker and someone asks this, agree gracefully; resisting direct contact is the clearest sign that you are living off the gap."
        }
      ],
      "fieldDrills": [
        {
          "title": "Map your holes",
          "task": "Sketch the clusters you deal with in one setting, at work or in your personal life, and mark the holes between them and where you stand. For each hole you span, write which of the five positions you hold, what you gain from it, and whether you keep it open by choice or by habit."
        },
        {
          "title": "Close one hole",
          "task": "Find one hole you have kept open out of habit, where two people or groups route everything through you. Introduce them directly on a practical matter and step back. Two weeks later, note what changed in your workload, your information and how each side treats you."
        },
        {
          "title": "Deliver a bridge statement",
          "task": "Write a five-part bridge statement for one real split you stand in. Read it aloud once alone, then deliver it at the next meeting or family conversation. Afterward, record what each side objected to, what survived, and whether anyone asked whose side you were on."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Words and the work",
        "intro": "Each scene turns on a word that does not cross or on translation work. Pick the reading, the kind or the line that fits what Part 4 teaches.",
        "items": [
          {
            "scene": "In a Madrid negotiation, an American vice president says, “Let's find a fair compromise on the minimums,” and the interpreter renders it as “un compromiso justo.” The Spanish director stiffens and says his company cannot commit to those figures. You are the interpreter. What repairs it?",
            "options": [
              "Translate the act: “Each side moves a little; we lower the minimum, you accept a review.”",
              "Repeat “compromiso” more slowly",
              "Apologize and move to the next topic"
            ],
            "answer": 0,
            "why": "Compromiso was heard as an obligation, so repeating the word only repeats the misfire. Translating the behavior, who gives what, carries the give-and-take meaning across in a form the director can accept. Moving on leaves both sides believing the other refused to meet halfway."
          },
          {
            "scene": "Your uncle proposes that you invest part of your savings in the restaurant he is opening. When you ask for a short written agreement on the amount and how it will be repaid, he waves it away: “Entre nosotros hay confianza, no hace falta firmar nada.” You want both the relationship and the terms.",
            "options": [
              "“Claro, tenés razón, confío en vos.”",
              "“Yo también valoro la confianza. Ponerlo por escrito es lo que la cuida si algo cambia.”",
              "“Sin contrato no hay trato.”"
            ],
            "answer": 1,
            "why": "Confianza is being used to avoid terms. The second line honors the value he invoked and recasts the paper as its protection, so asking for terms no longer reads as distrust. Agreeing gives up the terms, and the flat ultimatum treats his appeal to the relationship as an insult."
          },
          {
            "scene": "In a client meeting in Seville, your colleague makes a joke in English about the weather. The Spanish client smiles politely. Nobody asks for help, but you quickly explain the joke to the client in Spanish, then explain the client's polite reply back to your colleague, and the meeting loses its thread.",
            "options": [
              "Required",
              "Chosen",
              "Reflexive"
            ],
            "answer": 2,
            "why": "Nobody asked, the meeting did not need it, and both people could have managed without you: reflexive translation. It costs your attention and keeps both sides dependent on you. Required work is what the meeting fails without; chosen work is done on purpose for a gain."
          },
          {
            "scene": "In a contract meeting where nobody else speaks both languages, the other side's owner needs to understand the termination clause before signing. You render it from English into Spanish, sentence by sentence, and check that each condition has been understood before going on. Which kind of translation is this?",
            "options": [
              "Required",
              "Chosen",
              "Reflexive"
            ],
            "answer": 0,
            "why": "The meeting cannot proceed without it and the terms depend on it, so it is required. Do it fully, cleanly and without apology. Calling it a favor or doing it hastily as if it were optional undervalues the work and risks the terms."
          },
          {
            "scene": "Your manager stops by your desk and says, “You speak their language. Can you just smooth it over with the Madrid team about the delay?” The delay was the manager's own decision, the Madrid team learned about it from the client, and they are upset.",
            "options": [
              "“Sure, I'll handle it.”",
              "“I'm glad to interpret on the call. The message itself should come from you.”",
              "“That's not my job.”"
            ],
            "answer": 1,
            "why": "The request parks both the message and the blame on you. The second line keeps the required part, interpreting, and returns the rest to its owner. Agreeing takes on the tax and the blame; the flat refusal gives up a chance to help on your terms."
          },
          {
            "scene": "Near the end of a pricing discussion for a two-year service contract, the buyer leans back, smiles and says, “Just be fair with us on the price.” It is the third time she has used the word, and she has not yet named a number of her own.",
            "options": [
              "“When you say fair, what would that look like on the numbers?”",
              "“We're always fair with our clients.”",
              "Lower the price to show good faith"
            ],
            "answer": 0,
            "why": "Fair is a value word being used as leverage, and it means whatever standard she has in mind. Unpacking it into numbers turns the lever into a position you can negotiate. Defending your fairness or conceding in advance both accept a standard she has never stated."
          }
        ]
      },
      "scripts": [
        {
          "title": "The key-word check",
          "situation": "A value word the deal depends on may mean different things to the two sides.",
          "move": {
            "en": "“Just so we're using the word the same way: when we say commitment, do we mean a firm promise on the volumes, or a target we review together?”",
            "rio": "“Para asegurarnos de que usamos la palabra igual: cuando decimos compromiso, ¿hablamos de algo firme sobre los volúmenes, o de un objetivo que revisamos juntos?”",
            "es": "“Para asegurarnos de que usamos la palabra igual: cuando decimos compromiso, ¿hablamos de algo firme sobre los volúmenes, o de un objetivo que revisamos juntos?”"
          },
          "why": "It turns a word both sides assume they share into a behavior both can check, before the difference surfaces later as a broken promise.",
          "counter": "If someone uses the check to reopen a settled point, restate the behavior already agreed and ask whether anything has changed."
        },
        {
          "title": "Honor confianza, keep the terms",
          "situation": "A counterpart appeals to trust or closeness to avoid putting terms in writing.",
          "move": {
            "en": "“I value the trust too. Writing it down is how we protect it when people change roles.”",
            "rio": "“Yo también valoro la confianza. Ponerlo por escrito es lo que la cuida si cambian las personas.”",
            "es": "“Yo también valoro la confianza. Dejarlo por escrito es lo que la protege si cambian las personas.”"
          },
          "why": "It accepts the value the other side invoked and recasts the document as serving it, so asking for terms no longer reads as distrust.",
          "counter": "If someone treats your appeal to the relationship as evasion, put one concrete term in writing yourself and offer it as a gesture."
        },
        {
          "title": "Unpack fair",
          "situation": "Someone keeps appealing to fairness without saying what it means.",
          "move": {
            "en": "“When you say fair, what would that look like on the numbers?”",
            "rio": "“Cuando decís justo, ¿cómo se vería eso en los números?”",
            "es": "“Cuando dices justo, ¿cómo se vería eso en los números?”"
          },
          "why": "It turns an undefined moral standard into a position you can negotiate, without arguing about whether you are fair.",
          "counter": "If your own appeal to fairness is unpacked, have a standard ready: a market rate, a precedent or a rule both sides recognize."
        },
        {
          "title": "Return the message to its owner",
          "situation": "Someone asks you to carry their difficult message because you speak the other side's language.",
          "move": {
            "en": "“I'm glad to interpret on the call. The message itself should come from you.”",
            "rio": "“Con gusto interpreto en la llamada. Pero el mensaje tiene que venir de vos.”",
            "es": "“Con gusto interpreto en la llamada. Pero el mensaje tiene que venir de ti.”"
          },
          "why": "It keeps the required translation and declines the reflexive part, so the message and any blame stay with the person who owns them.",
          "counter": "If someone returns a message to you that is yours to deliver, accept it and deliver it yourself."
        }
      ]
    }
  },
  "Bk3": {
    "P1": {
      "drill": {
        "title": "Spot the triangle, find the step out",
        "intro": "Each scene shows tension between two people reaching a third. Decide what is happening or which move steps out of the triangle while keeping contact with both.",
        "items": [
          {
            "scene": "An hour before a sprint review, a colleague messages you: “Carlos is dropping the ball on the data pipeline again, and everyone knows it. Can you back me up when I bring it up?” You have noticed the delays too, but you have never spoken to Carlos about them.",
            "options": [
              "“Sure, I've seen it too. Let's raise it together in the review.”",
              "“I don't want to get in the middle between you two. Have you flagged the dependency with Carlos directly? If it's still stuck, I'm glad to be there when you look at it together.”",
              "“You're triangulating me, and I'm not going to play along.”"
            ],
            "answer": 1,
            "why": "The request asks you to supply one side of a triangle so that a two-person dispute arrives with a majority formed. The second option declines the position, redirects to direct contact and stays available to both. Joining turns a workflow issue into an ambush. Naming the colleague's move in clinical terms is an accusation that hardens the pattern."
          },
          {
            "scene": "Every time ownership of the weekly client summary comes up, your team goes quiet and looks at you. You have written it for five weeks running, and two colleagues who are in a running dispute about its format have stopped contributing to it at all.",
            "options": [
              "“I've covered the summary for five weeks and I'm stepping back from it this cycle. Who's taking it for Friday?”",
              "“I'll put it together tonight so we don't miss it.”",
              "Say nothing and let Friday's deadline pass without a summary."
            ],
            "answer": 0,
            "why": "You are the overadequate third party absorbing work that a conflicted pair has left undone, which removes the pressure for them to settle their dispute. The first option changes your own part plainly, without lecturing. Volunteering again keeps the pattern running. Letting the deadline fail silently is withdrawal, another predictable move that leaves the triangle intact."
          },
          {
            "scene": "On your condominium board, two members have disagreed for a year about which contractor should repair the roof. Before each meeting, both call you, the treasurer, to explain why the other is being unreasonable, and you have been agreeing with each in turn to keep the peace.",
            "options": [
              "Keep agreeing with both privately; the vote will sort it out",
              "Pick the stronger argument and tell the other member they are wrong",
              "Tell both: “I'll vote on the bid at the meeting. I'd like you two to put your numbers side by side there.”"
            ],
            "answer": 2,
            "why": "Agreeing with each in private is the triangle that keeps the feud alive, because each member leaves the call with an ally. Siding with one moves you inside the conflict. The third option declines the private position, takes an I-position about your own vote and sends the dispute back to the pair, in the room, where it can be settled."
          },
          {
            "scene": "Over a month, your team's weekly meetings have grown quieter, two people now eat lunch apart from everyone else, and you have heard three different stories about the new manager from people who were not in the room when the manager said anything. The project itself is on schedule.",
            "options": [
              "Nothing is wrong; the project is on schedule",
              "The language of the triangles is rising: tension is moving through the team even though the work looks fine",
              "The new manager is the problem and should be raised with their boss"
            ],
            "answer": 1,
            "why": "Silence, cliques and talk about an absent person rising together against the team's baseline is the cluster the theory calls the language of the triangles. Its content matters less than its frequency. An on-schedule project does not rule it out. Taking the stories to the manager's boss would be one more triangle, built on hearsay."
          },
          {
            "scene": "Two dispatch coordinators keep clashing over a shift rota. The director moves one of them to another depot. A month later, two other coordinators are fighting over the same rota. You know that the director and the finance controller have disagreed for months about staffing budgets and never discuss it openly.",
            "options": [
              "The tension likely lives in the director and controller pair and is being acted out lower down through interlocking triangles",
              "The rota is badly designed and needs replacing",
              "The coordinators are difficult people who should be managed out"
            ],
            "answer": 0,
            "why": "Removing one of a warring pair and seeing the same fight break out in a new pair is the signature of interlocking triangles: the conflict was treated where it showed, not where it lived. The rota may need work, but a fresh pair fighting over it points upward. Blaming the coordinators repeats the transfer."
          },
          {
            "scene": "In your neighborhood association, you have stopped passing one member's criticisms of the president along to the president. Within a week the member says, “You used to keep us in the loop. You've become very guarded lately,” and stops inviting you to the coffee before meetings where the complaints used to be traded.",
            "options": [
              "Go back to relaying; the cost is too high",
              "Stay friendly and available to both, keep your position calmly and do not argue about it",
              "Tell the other members what this member has been saying about the president, so you have allies"
            ],
            "answer": 1,
            "why": "This is the predicted push to change back: the remaining two draw closer and alternately reproach and court the person who stepped out. Holding a calm position for some days without counterattacking or withdrawing is what lowers the intensity. Recruiting allies forms a tighter group inside the old one, which is a new triangle of its own."
          }
        ]
      },
      "scripts": [
        {
          "title": "Declining the recruit",
          "situation": "A colleague asks you to back them up against a third person in an upcoming meeting.",
          "move": {
            "en": "I don't want to get in the middle between you two. Have you raised it with them directly? If it's still stuck after that, I'm glad to be in the room when you both look at it.",
            "rio": "No me quiero meter en el medio entre ustedes dos. ¿Ya lo hablaste directamente con él? Si después sigue trabado, con gusto estoy cuando lo vean juntos.",
            "es": "No quiero meterme en medio entre vosotros dos. ¿Lo has hablado directamente con él? Si después sigue atascado, con mucho gusto estaré cuando lo veáis juntos."
          },
          "why": "It declines the side position without judging either person, redirects to direct contact and keeps you available to both, which is the structure of detriangling.",
          "counter": "If someone declines your recruit this way, take the hint and go to the person directly; pushing harder for a second ally makes the triangle visible to everyone."
        },
        {
          "title": "Refusing the go-between",
          "situation": "Your manager asks you to have a word with a peer the manager will not confront.",
          "move": {
            "en": "I'd rather not carry this one. It'll land better coming from you, and I'm happy to help you think through how to put it.",
            "rio": "Prefiero no ser yo quien se lo lleve. Va a caer mejor si viene de vos, y te ayudo con gusto a pensar cómo planteárselo.",
            "es": "Prefiero no ser yo quien se lo traslade. Le llegará mejor si viene de ti, y con gusto te ayudo a pensar cómo planteárselo."
          },
          "why": "It returns the conversation to the person who owns it while offering real help, so the refusal reads as support rather than resistance.",
          "counter": "When someone keeps sending messages through you, ask for the direct conversation: “I'd rather hear that from them. Could you ask them to come and see me?”"
        },
        {
          "title": "The complaint taken upward",
          "situation": "You learn that a colleague raised a concern about your work with your shared boss instead of with you.",
          "move": {
            "en": "I heard there's a concern about my handoffs. I'd rather hear it from you, so I can fix what needs fixing.",
            "rio": "Me llegó que hay una preocupación con mis entregas. Prefiero escucharla de vos, así arreglo lo que haya que arreglar.",
            "es": "Me ha llegado que hay una preocupación con mis entregas. Prefiero oírla de ti, así puedo arreglar lo que haga falta."
          },
          "why": "Going to the colleague rather than the boss refuses the outsider position the triangle assigned you, without accusing anyone of going behind your back.",
          "counter": "If someone answers your upward complaint by coming to you directly, take the conversation; it is the cheapest way out of the triangle you started."
        },
        {
          "title": "The I-position in a dispute between two others",
          "situation": "Two board or committee members each lobby you privately before a vote.",
          "move": {
            "en": "I'll decide at the meeting, on what's said there. I'd like the two of you to put your numbers side by side in front of everyone.",
            "rio": "Lo voy a decidir en la reunión, con lo que se diga ahí. Me gustaría que ustedes dos pongan sus números uno al lado del otro delante de todos.",
            "es": "Lo decidiré en la reunión, con lo que se diga allí. Me gustaría que vosotros dos pongáis vuestros números uno al lado del otro delante de todos."
          },
          "why": "It states your own position and what you will do without judging either member, and sends the dispute back to the pair in the place where it can be settled.",
          "counter": "If a member answers your lobbying with an I-position, stop lobbying; making your case in the room is now the only route that is not visibly a side deal."
        }
      ],
      "fieldDrills": [
        {
          "title": "Triangle log",
          "task": "For two weeks, log every time you hear about someone who is not present or are asked to carry, back or rule on something between two others. Write who, about whom, and your position. Count the entries each week against the week before, then draw the triangles you found."
        },
        {
          "title": "One step out",
          "task": "Choose one triangle from your log. Privately plan one change in your own part, such as declining one message or stopping one rescue, and make it without announcing it. Write the change-back you expect, then record what you heard and how many days it took to fade."
        },
        {
          "title": "Third party on purpose",
          "task": "Find one stuck two-person dispute where you have no stake. Stay in contact with both people for two weeks, take no side, keep your comments casual and use one reversal if a moment becomes overserious. Record any change in how the two speak to each other."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Which loop is this room in?",
        "intro": "Each scene shows a group working on a problem. Decide which loop it is stuck in, what it needs, or how to answer a move that keeps you in the wrong loop.",
        "items": [
          {
            "scene": "A sales team has missed its quarterly target twice. At the third planning meeting, the director proposes more calls per rep, longer hours and a new script. Two reps mention, after the meeting, that most of their accounts no longer have budget for the product. Nobody says this in the room.",
            "options": [
              "The room is stuck in the single loop; it needs a double-loop question about the target and the market",
              "The room is doing double-loop learning by changing the script",
              "The room needs a triple-loop question about the director's leadership"
            ],
            "answer": 0,
            "why": "More calls, longer hours and a new script are three variations of one strategy for hitting an unexamined target, and a tactic failing twice is the cue for a whether question. Changing the script is still single-loop. The corridor comment about budgets is the undiscussable the double-loop question has to reach."
          },
          {
            "scene": "At a car dealership, after the test drive, the salesperson says warmly, “You're going to love this car. Let's go over financing terms and a delivery date so we can get the paperwork started today.” You have not agreed to the price.",
            "options": [
              "Go through the financing to show good faith, then raise price at the end",
              "“Before we work out how, I want to settle whether. The price isn't agreed yet. What happens on your side if I don't sign today?”",
              "Accuse them of trying to trap you into a deal"
            ],
            "answer": 1,
            "why": "The salesperson is keeping you in the single loop, solving implementation on a purchase you never agreed to, and sweetening it with enthusiasm. Stepping up a loop out loud puts the whether back on the table and invites them to make their urgency explicit. Working the details concedes the goal; an accusation turns a move into a fight."
          },
          {
            "scene": "A product team missed its launch date by three weeks. At the review, the lead proposes discussing whether the launch date was ever realistic and whether the product strategy is right, before going through what went wrong in the last six weeks. Nobody raised doubts about the date while the work was under way.",
            "options": [
              "Genuine double-loop learning",
              "Triple-loop attention to the room",
              "Possibly a double-loop question used to avoid accountability"
            ],
            "answer": 2,
            "why": "A whether question raised only after a failure, with no new information, can be a way of escaping the how. Genuine double-loop questions tend to come before the failure or bring evidence. The test is to ask what is new: if nothing is, go through the six weeks first and question the date afterward."
          },
          {
            "scene": "A friend group planning a weekend away has traded sixty messages about dates. One member keeps proposing weekends that suit no one else. You suspect the real issue is that the trip as planned costs more than that member can afford, and the group never talks about money.",
            "options": [
              "Propose a polling app to find dates faster",
              "“Before we pick dates, should we agree on a budget ceiling? Everyone can send me theirs privately and I'll post the lowest.”",
              "Ask the member directly in the group chat whether they can afford it"
            ],
            "answer": 1,
            "why": "Better date-finding is single-loop work on the wrong problem. The second option changes what the group is solving and builds a way around the undiscussable without exposing anyone. Asking one person about money in front of everyone names the undiscussable at the cost of that person's face."
          },
          {
            "scene": "In a two-hour budget meeting, everyone has been working through one spreadsheet line by line for forty minutes. No one has mentioned the customers the budget serves, and two people have checked their phones repeatedly. The chair asks for any comments.",
            "options": [
              "“Can I check what we're attending to? We've been in the spreadsheet for forty minutes and haven't mentioned the customers once. Is that where we want the hour to go?”",
              "Suggest working faster through the remaining lines",
              "Raise a correction on line 14"
            ],
            "answer": 0,
            "why": "The room's attention has narrowed, which is when a triple-loop question helps: it asks what the group is attending to and what it has stopped seeing. Speeding up and correcting a line are single-loop moves inside the same narrowed attention."
          },
          {
            "scene": "Your manager tells your team: “I want candor in these meetings.” The last person who openly questioned a target was moved off the account a month later, and nobody has mentioned it since. In today's meeting, everyone agrees with the new targets in silence, then two people complain about them at lunch.",
            "options": [
              "The team has accepted the targets",
              "A defensive routine: an inconsistent message whose inconsistency cannot be discussed",
              "The manager is lying and should be confronted in the meeting"
            ],
            "answer": 1,
            "why": "Asking for candor while penalizing it is a mixed message, and the silence shows its inconsistency has become undiscussable. Silent agreement is not acceptance. Confronting the manager in the room would test the routine at maximum risk; the double-loop conversation about it is usually best had privately with the person who can change it."
          }
        ]
      },
      "scripts": [
        {
          "title": "Step up a loop",
          "situation": "You are being asked to work out how before anyone has agreed whether.",
          "move": {
            "en": "Before we work out how, I want to check whether. What happens if we don't do this by Friday?",
            "rio": "Antes de ver cómo lo hacemos, quiero chequear si lo vamos a hacer. ¿Qué pasa si no lo tenemos para el viernes?",
            "es": "Antes de ver cómo lo hacemos, quiero comprobar si lo vamos a hacer. ¿Qué pasa si no está para el viernes?"
          },
          "why": "It names the level the conversation has skipped and asks for the consequence, which forces the goal to be stated and justified rather than assumed.",
          "counter": "If someone steps up a loop on you, answer the whether plainly and briefly, then return to the how; evading it makes the goal look weaker than it is."
        },
        {
          "title": "Invite the goal into the open",
          "situation": "A superior presses you to keep going toward a goal you think has become unsafe or unwise.",
          "move": {
            "en": "I'm not sure how much rides on finishing today, for you and for the company. We can keep going a while, but I doubt we'll get there. Do you want to stay and watch this with me, or leave the call to my judgment?",
            "rio": "No tengo claro cuánto se juega en terminar hoy, para vos y para la empresa. Podemos seguir un rato, pero dudo que lleguemos. ¿Querés quedarte a seguirlo conmigo o lo dejás a mi criterio?",
            "es": "No tengo claro cuánto está en juego en terminar hoy, para ti y para la empresa. Podemos seguir un rato, pero dudo que lleguemos. ¿Quieres quedarte a seguirlo conmigo o lo dejas a mi criterio?"
          },
          "why": "It neither confronts nor complies: it asks the superior to make the goal explicit, puts your own priority beside it and offers them as much influence as they want.",
          "counter": "When a report answers pressure this way, state the stakes honestly and decide whether to stay; vague insistence now reads as asking them to own your risk."
        },
        {
          "title": "Stop relitigating the goal",
          "situation": "Someone reopens a settled decision at every meeting to stall it.",
          "move": {
            "en": "We set this target in March. Is there something new that changes it? If not, I'd like to stay on how.",
            "rio": "Este objetivo lo definimos en marzo. ¿Hay algo nuevo que lo cambie? Si no, me gustaría que sigamos con el cómo.",
            "es": "Este objetivo lo fijamos en marzo. ¿Hay algo nuevo que lo cambie? Si no, me gustaría que sigamos con el cómo."
          },
          "why": "It separates a genuine double-loop question, which brings new information, from a stall, which does not, and gives the person a fair way to show which one theirs is.",
          "counter": "If your whether question is met this way, bring the new information in one sentence; if you have none, let it go and raise it later when you do."
        },
        {
          "title": "Check the room's attention",
          "situation": "A meeting has narrowed onto one detail and lost sight of what it is for.",
          "move": {
            "en": "Can I check what we're paying attention to? We've been on this sheet for forty minutes and haven't mentioned the customer once.",
            "rio": "¿Puedo chequear en qué estamos poniendo la atención? Hace cuarenta minutos que estamos con esta planilla y no nombramos al cliente ni una vez.",
            "es": "¿Puedo comprobar en qué estamos poniendo la atención? Llevamos cuarenta minutos con esta hoja y no hemos mencionado al cliente ni una vez."
          },
          "why": "It is a triple-loop question in plain words: it describes what the room is attending to, checkably, and lets the room decide whether to keep doing it.",
          "counter": "If the question is used to derail a detail that genuinely matters, agree with the aim and name the stake: “Fair, and this line decides the customer's price, so I'd like ten more minutes.”"
        }
      ],
      "fieldDrills": [
        {
          "title": "Three loops on paper",
          "task": "List half a dozen incidents with a person or group that ended badly, including one that will recur. Take one and write the single-loop change, the double-loop change and what you would have needed to attend to in the moment. Speak the alternative line aloud until it comes without hesitation."
        },
        {
          "title": "Loop tagging",
          "task": "In three meetings where you have little at stake, tag the talk every ten minutes as how, whether or attention. Mark each time the room reaches for the same tactic a third time, and note whether anyone asked a whether question and what happened when they did."
        },
        {
          "title": "The last thing",
          "task": "Pick one situation you have tried several times to resolve. Write the last thing you would ordinarily do in it, then write what your current action-logic says is wrong with that move. Decide whether to try it, and record the result if you do."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "More of the same, or a change of game?",
        "intro": "Each scene shows a problem and what has been tried. Decide whether the solution is feeding the problem, which move changes the game, or how to answer a frame used on you.",
        "items": [
          {
            "scene": "A software team keeps missing deadlines. Over two months the manager has added a daily status meeting, then a second weekly review, then a reporting template everyone must fill in on Fridays. Each addition takes time from the work itself, the team now spends about six hours a week reporting, and the misses have increased.",
            "options": [
              "Add a stricter template with fewer fields",
              "Cancel the status meetings and ask each person for one written line a day on what is blocking them",
              "Replace the team lead"
            ],
            "answer": 1,
            "why": "Every attempted solution so far is more oversight, and the oversight is consuming the time the work needs. The second option is a 180-degree turn that removes the hour and changes what the manager sees. A tighter template is more of the same; replacing the lead treats a person as the cause of a loop the solutions built."
          },
          {
            "scene": "At three monthly family meetings about their mother's care, three siblings have argued about who visits most. Each meeting ends with a more detailed visiting schedule, color-coded by sibling, and each new version reopens the fairness argument the following month. Their mother's actual needs have barely been discussed since the first meeting.",
            "options": [
              "Build a shared spreadsheet that counts visits automatically",
              "Let the sibling who visits most make the schedule",
              "“Let's stop counting visits. What does Mom need each week, and which of those can each of us actually do?”"
            ],
            "answer": 2,
            "why": "The schedule is the attempted solution, and each revision feeds the contest about fairness. Changing what the meeting is about, from counting visits to meeting needs, is second-order: visits follow as a consequence and the contest loses its object. A better counter or a new scheduler are more of the same."
          },
          {
            "scene": "A department head announces at an all-hands: “I want everyone to take more initiative without waiting to be told.” The next week, two analysts who changed a client report on their own judgment are asked in the team meeting why they had not checked first. Since then, people have started asking whether they may take initiative.",
            "options": [
              "A be-spontaneous paradox: a demand for something that cannot happen on demand, judged in a way that defeats it",
              "A clear instruction that people failed to follow",
              "A reframe of the team's role"
            ],
            "answer": 0,
            "why": "Initiative demanded and then judged for not being checked cannot be satisfied: complying is obedience, acting freely is disobedience. The useful answer turns the demand into something concrete and first-order, for example asking which decisions people may make without checking and up to what amount."
          },
          {
            "scene": "On Thursday afternoon your manager says that working this Saturday is a great chance to be seen by the leadership team, who will review the launch on Monday morning. Nothing about the work itself has changed since last week. It is eight unpaid hours, you had plans, and you have not yet answered.",
            "options": [
              "Accept, since visibility matters for promotion",
              "Restate the facts in the old frame: “Set aside the visibility. It's eight unpaid hours on a Saturday. Is that what we're agreeing to?”",
              "Tell the manager the request is manipulative"
            ],
            "answer": 1,
            "why": "The reframe changes the meaning of the hours without changing the hours. Restating the facts in the old frame shows what the new frame is asking you to give and lets you decide on that. Accepting on the new frame's terms concedes without deciding; calling it manipulative attacks the person instead of examining the frame."
          },
          {
            "scene": "A planning committee keeps reopening a vendor decision it made two months ago. At each meeting the sponsor arrives with more slides defending the decision, and each defense draws a longer challenge from the same two members. Other agenda items are now being pushed to the following month.",
            "options": [
              "Prepare a stronger presentation of the original reasons",
              "Ask the chair to rule further discussion out of order",
              "Stop defending and ask the room what it would need to leave the decision settled for six months"
            ],
            "answer": 2,
            "why": "Defending harder is the attempted solution, and each defense invites a longer challenge. Asking for the conditions of settlement moves the room from relitigating into setting terms, a different game. A stronger presentation is more of the same; a ruling suppresses the challenge without changing the pattern and usually returns it in the corridor."
          },
          {
            "scene": "After a long test drive, a car salesperson who has been friendly all afternoon says quietly: “Honestly, I'm not sure this model is right for you yet. Maybe take a few days.” You came in undecided, and you find yourself explaining why the car suits your commute, your family and your budget.",
            "options": [
              "A one-down, go-slow position that makes you argue for the purchase",
              "A sincere attempt to lose the sale",
              "An anchor on price"
            ],
            "answer": 0,
            "why": "Restraint removes the pressure you were braced against and leaves you to supply the case for buying, which commits you more than any pitch could. Notice who is now selling. The counter is to take the advice literally: thank them, take the few days and decide away from the lot."
          }
        ]
      },
      "scripts": [
        {
          "title": "List what we have tried",
          "situation": "A group keeps applying variations of one fix to a recurring problem.",
          "move": {
            "en": "Before we try something else, can we list what we've already tried? I think it may all be one idea in different forms.",
            "rio": "Antes de probar otra cosa, ¿podemos hacer la lista de lo que ya probamos? Me parece que puede ser todo la misma idea con distinta forma.",
            "es": "Antes de probar otra cosa, ¿podemos hacer una lista de lo que ya hemos probado? Creo que puede ser todo la misma idea con distinta forma."
          },
          "why": "Listing the attempted solutions is the step that exposes more of the same, and it invites the group to see the pattern for itself instead of being told.",
          "counter": "If someone lists your attempted solutions back to you, accept the list before defending any item on it; the pattern is easier to change once it is agreed."
        },
        {
          "title": "Change what the meeting is about",
          "situation": "A group keeps re-fighting fairness through an ever more detailed plan.",
          "move": {
            "en": "Let's stop counting who does what. What's actually needed each week, and which of those can each of us really do?",
            "rio": "Dejemos de contar quién hace qué. ¿Qué hace falta de verdad cada semana, y qué de eso puede hacer cada uno?",
            "es": "Dejemos de contar quién hace qué. ¿Qué hace falta de verdad cada semana, y qué parte puede asumir cada uno?"
          },
          "why": "It moves the group from a contest the plan keeps feeding to a question the plan can answer, so the schedule becomes a consequence rather than the battleground.",
          "counter": "If a reframe like this is used to quietly shift more of the load to you, accept the new question and answer it with your own limits stated first."
        },
        {
          "title": "Restate the facts in the old frame",
          "situation": "Someone presents a cost to you as an opportunity or a gift.",
          "move": {
            "en": "Setting aside how we're describing it: it's eight unpaid hours on a Saturday. Is that what we're agreeing to?",
            "rio": "Más allá de cómo lo estamos planteando: son ocho horas sin pagar un sábado. ¿Es eso lo que estamos acordando?",
            "es": "Dejando aparte cómo lo estamos planteando: son ocho horas sin cobrar un sábado. ¿Es eso lo que estamos acordando?"
          },
          "why": "A reframe changes meaning without changing facts; stating the facts plainly lets you decide on them rather than on the new meaning.",
          "counter": "If your reframe is answered this way, concede the facts openly and argue for them as they are; defending the label makes the offer look like a trick."
        },
        {
          "title": "Ask for something outside the class",
          "situation": "Every option offered to you is a variation of one variable.",
          "move": {
            "en": "All three of these are about the delivery date. What if the scope changed instead?",
            "rio": "Las tres opciones son sobre la fecha de entrega. ¿Y si lo que cambia es el alcance?",
            "es": "Las tres opciones van sobre la fecha de entrega. ¿Y si lo que cambia es el alcance?"
          },
          "why": "Naming the class the options share reveals that they are first-order variations and opens a second-order alternative the menu left out.",
          "counter": "If your options are challenged this way, ask what the other side would put in the scope; you learn their real priority even if the date stays the lever."
        }
      ],
      "fieldDrills": [
        {
          "title": "Attempted-solutions log",
          "task": "For two weeks, track one recurring problem. Each time it appears, write what was done about it and by whom, and mark whether it was a variation of something already tried. At the end, count how many distinct strategies were really used."
        },
        {
          "title": "The four steps",
          "task": "Write one recurring problem in four steps: a concrete definition, the list of attempted solutions, a small change you would recognize, and a plan that is a 180-degree turn from the most-used solution. Predict the result, carry it out, and record what happened."
        },
        {
          "title": "Reframe collection",
          "task": "Collect three reframes used on you this week, at work, in a shop or in a family or community group. For each, write the old frame, the new one and what the new one asked you to give. Mark which you accepted and whether you would accept it again."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Name it, or answer it",
        "intro": "Each scene shows a room caught in a pattern, or a pattern named against you. Choose the naming that the room can use, or the counter that keeps you out of the dock.",
        "items": [
          {
            "scene": "Forty minutes into a review of third-quarter delays, two managers are trading polite blame about a dependency and a moving specification. The rest of the room has gone quiet. The next milestone is in ten days and has no owner for its final sign-off.",
            "options": [
              "“You two are being defensive, and it's wasting everyone's time.”",
              "“Can I say what I'm noticing? We've spent most of the hour on July and almost none on the twelfth. I've been part of that too. Does that match what others see, or is there a blocker to clear first?”",
              "Stay silent and raise it with your manager afterward"
            ],
            "answer": 1,
            "why": "The second option describes behavior anyone can check, links it to what the room is for, includes the speaker and invites correction. The first diagnoses two people in front of their peers and will be resisted. Silence is safe, but triangling the issue to your manager afterward adds a pattern rather than removing one."
          },
          {
            "scene": "In a tense budget meeting, a colleague says: “I notice that every time we get close to a decision, Jordan raises a new risk.” You are Jordan. You have raised three risks today, and you believe two of them are serious.",
            "options": [
              "“That's unfair, and frankly it's a cheap shot.”",
              "Withdraw the risks to keep the meeting moving",
              "“Fair: I've raised three today. I'd like the room to tell me whether they're real. If not, I'll drop them. I think we haven't agreed how much risk we accept.”"
            ],
            "answer": 2,
            "why": "The naming singles out a person under cover of describing a pattern. The third option accepts the observable part, declines the attribution and widens the pattern back to the system. Protesting proves the namer's point in the room's eyes; withdrawing gives up two serious risks to escape a frame."
          },
          {
            "scene": "A project room is hot: two leads have raised their voices twice, and a director is visibly irritated. You can see the pattern clearly: the same handoff dispute has come up at four meetings, each time ending in blame. You are a mid-level analyst.",
            "options": [
              "Name the four-meeting blame cycle directly and in full",
              "State your own position and one step: “I'd like us to leave today with one owner for the handoff.”",
              "Use the room's attention to explain how triangles work"
            ],
            "answer": 1,
            "why": "In a hot room, a full naming is larger than the room can hold and will trigger the defense it describes, especially from someone with less standing. The lowest dose, your own position and a practical step, changes the conversation without diagnosing anyone. Teaching the theory in the moment is the most heavy-handed naming of all."
          },
          {
            "scene": "In a leadership meeting, the group agrees: “Either we ship to the client on Friday or we lose the account.” The team cannot finish everything by Friday, the weekend has already been discussed, and nobody has spoken to the client since the plan was set three weeks ago.",
            "options": [
              "“Is it definitely Friday or nothing? Has anyone asked the client what a partial delivery on Friday would mean to them?”",
              "Agree and ask the team to work the weekend",
              "Argue that the account is not worth keeping"
            ],
            "answer": 0,
            "why": "The two-option frame is a premise, a belief about the client that can be tested with one call. Questioning it is the double-loop move made aloud. Working the weekend is more of the same inside the premise; arguing about the account's value opens a fight the evidence does not yet support."
          },
          {
            "scene": "Four siblings settling their father's estate have spent three video calls on whether to sell the family house this year or keep it. Each call drifts, within twenty minutes, to who did more for their father while he was ill, and ends without a decision on the house.",
            "options": [
              "Point out which sibling actually did the most, so the argument can end",
              "“Every time we get near the price, we end up on who did more for Dad. Can we give that its own call, and settle the house tonight? And is selling this year or keeping it really the only choice?”",
              "Suggest a lawyer decide for everyone"
            ],
            "answer": 1,
            "why": "The second option names the pattern as something the group does, proposes a step that separates the two questions, and questions a premise the group has accepted. Ruling on who did most takes a side in the contest. Handing the decision to a lawyer triangles in an outsider before the family has tried to settle it."
          },
          {
            "scene": "Ten minutes into a heated discussion at your residents' association about a missed fire-safety inspection, the board chair says: “This is getting emotional. Let's take it offline.” You believe that if it leaves the meeting it will not be discussed again before the inspector returns.",
            "options": [
              "Agree; the chair decides what gets discussed",
              "Insist on continuing now, louder",
              "“Fine, if we can meet on Thursday at seven with the same people, before the inspector comes back.”"
            ],
            "answer": 2,
            "why": "A premature move to take it offline uses process to bury content. Accepting the move while fixing a time, a place and the same people keeps the issue alive without fighting the chair's authority in public. Agreeing loses it; pushing harder now turns the discussion into the emotional scene the comment described."
          }
        ]
      },
      "scripts": [
        {
          "title": "The four-part naming",
          "situation": "A room keeps repeating a pattern that is costing it what it came to do.",
          "move": {
            "en": "Can I say what I'm noticing? We've spent most of the hour on what slipped and almost none on the next milestone. I've been part of that too. Does that match what you're seeing, or is there something we need to clear first?",
            "rio": "¿Puedo decir lo que estoy viendo? Llevamos casi toda la hora con lo que se atrasó y casi nada con el próximo hito. Yo también estuve en eso. ¿Les parece que es así, o hay algo que tenemos que destrabar primero?",
            "es": "¿Puedo decir lo que estoy notando? Llevamos casi toda la hora con lo que se retrasó y casi nada con el siguiente hito. Yo también he estado en eso. ¿Os parece que es así, o hay algo que tengamos que desbloquear primero?"
          },
          "why": "It describes checkable behavior, links it to the room's purpose, includes the speaker and invites correction, so no one is placed on trial and the room can own the revised reading.",
          "counter": "If a naming like this is aimed at a room you are steering on purpose, agree with the observation and state your purpose openly; denying a visible pattern costs more than admitting it."
        },
        {
          "title": "Question the premise",
          "situation": "A group has accepted a two-option frame that no one has tested.",
          "move": {
            "en": "Is it definitely one or the other? Has anyone checked what a partial delivery would mean to them?",
            "rio": "¿Seguro que es una cosa o la otra? ¿Alguien chequeó qué significaría para ellos una entrega parcial?",
            "es": "¿Seguro que es una cosa o la otra? ¿Alguien ha comprobado qué supondría para ellos una entrega parcial?"
          },
          "why": "It treats the frame as a belief that can be tested rather than a fact, and points to the single check that would test it.",
          "counter": "If your either-or is questioned, separate premise from constraint out loud: if it is fixed, say who fixed it and how you know; if not, agree to check."
        },
        {
          "title": "Accept the observation, decline the attribution",
          "situation": "Someone names a pattern in a way that singles you out.",
          "move": {
            "en": "Fair: I've raised three risks today. I'd like the room to tell me if they're real. If not, I'll drop them. I think the real gap is that we haven't agreed how much risk we accept.",
            "rio": "Es justo: hoy planteé tres riesgos. Me gustaría que el grupo me diga si son reales. Si no, los dejo. Creo que lo que falta es acordar cuánto riesgo estamos dispuestos a asumir.",
            "es": "Es justo: hoy he planteado tres riesgos. Me gustaría que el grupo me diga si son reales. Si no, los retiro. Creo que lo que falta es acordar cuánto riesgo estamos dispuestos a asumir."
          },
          "why": "It concedes the checkable part, refuses the implied motive, hands judgment to the room and widens a one-person naming back to the system.",
          "counter": "If you named a pattern and the person answers this way, take the wider frame they offer; pressing the personal version now makes you the one being watched."
        },
        {
          "title": "Answer “take it offline”",
          "situation": "An important issue is about to be moved out of the meeting and lost.",
          "move": {
            "en": "Fine, if we can do it tomorrow at nine with the same people, before the report goes out.",
            "rio": "Dale, siempre que lo hagamos mañana a las nueve, con la misma gente, antes de que salga el informe.",
            "es": "Vale, siempre que lo hagamos mañana a las nueve, con las mismas personas, antes de que salga el informe."
          },
          "why": "It accepts the senior person's process move while attaching a time, a place and the same people, so the content cannot be quietly buried.",
          "counter": "If you suggested taking something offline and get this answer, agree to the time; refusing it shows the move was meant to end the issue."
        },
        {
          "title": "Separate the two questions",
          "situation": "A family or community group keeps drifting from a decision into an old grievance.",
          "move": {
            "en": "Every time we get near the price, we end up on who did more. Can we give that its own call and settle the house tonight?",
            "rio": "Cada vez que nos acercamos al precio, terminamos en quién hizo más. ¿Lo hablamos en otra llamada aparte y hoy cerramos lo de la casa?",
            "es": "Cada vez que nos acercamos al precio, acabamos en quién hizo más. ¿Lo dejamos para otra llamada aparte y hoy cerramos lo de la casa?"
          },
          "why": "It names the drift as something the group does, honors the grievance with its own time and protects the decision from it.",
          "counter": "If your grievance is parked this way and you need it heard, accept the separate call and fix its date now, so parking it does not become burying it."
        }
      ]
    }
  },
  "Bk4": {
    "P1": {
      "drill": {
        "title": "Which family is working the room?",
        "intro": "Each scene shows a move made in front of a group. Pick the family it belongs to, or the room-level counter that fits.",
        "items": [
          {
            "scene": "In a project review with nine people, a director says the client's CEO and \"pretty much everyone on their side\" love the new timeline. No one speaks for several seconds. The director says, \"Great, so we're aligned,\" and moves on. Afterward, two team leads tell you they thought the timeline was impossible.",
            "options": [
              "The room as jury",
              "The room as evidence",
              "The room as binding"
            ],
            "answer": 1,
            "why": "The claim of outside agreement, followed by silence read as assent, turns the group's apparent opinion into the argument. That is social proof manufactured in the room, helped by pluralistic ignorance. Nobody was judged for a tone, and no small agreement was being escalated. The counter asks for the source by name and gathers positions one by one."
          },
          {
            "scene": "At a family dinner about who will host the holidays, your cousin says, \"Before we start, can we all agree that Grandma's comfort comes first?\" Everyone nods. Ten minutes later she says, \"So since Grandma's comfort comes first, it has to be my house, it's the only one with no stairs.\" Your apartment also has no stairs.",
            "options": [
              "The room on the clock",
              "The room as binding",
              "The off-stage moves"
            ],
            "answer": 1,
            "why": "A small public yes was taken first, and the real proposal arrived as its consistent next step. That is the compliance ladder in a group, binding through public commitment. There is no deadline and nothing was arranged beforehand. The counter keeps the first agreement at its actual size: Grandma's comfort comes first, and that is a separate question from whose house."
          },
          {
            "scene": "A procurement manager raises a data-security concern for the second time in a steering meeting. The sponsor says, warmly, \"Here comes our compliance police,\" and the room laughs. When she continues, he sighs that he is always made the bad guy for trying to move fast.",
            "options": [
              "Defend her tone and explain why the concern is fair",
              "Laugh along to keep the room calm, then raise it privately",
              "Return the room to its task in one line: the open question is the audit clause"
            ],
            "answer": 2,
            "why": "The shaming joke and the victim stance are aimed at the onlookers, who now judge her tone instead of the issue. Defending her tone performs exactly the trial the move set up. Laughing along co-signs the judgment. A one-line return to the substance answers the room's task and gives the jury nothing to rule on."
          },
          {
            "scene": "Two departments are told there is one remaining slot in next quarter's IT build and that whichever submits a signed scope first gets it. Both department heads start drafting that afternoon, skipping their usual review with finance, and each tells their team the other department is already halfway done.",
            "options": [
              "The room on the clock",
              "The room as evidence",
              "The room as jury"
            ],
            "answer": 0,
            "why": "Scarcity in a group sets members against each other, and each hurries to commit before the other. The pressure is time and competition, not opinion or judgment of anyone's character. The counter slows both at once: the two heads ask together what the slot actually requires and whether a second slot exists, which spreads the cost of slowing down."
          },
          {
            "scene": "Your neighborhood association votes to approve a contractor. At the meeting, everyone who spoke supported him. Over the next week you learn that the board president had called three members beforehand to say that opposing the contractor would \"make things awkward\" with his family, who live on the block.",
            "options": [
              "The room as binding",
              "The off-stage moves",
              "The room on the clock"
            ],
            "answer": 1,
            "why": "The pressure was applied one member at a time, outside the room, and arrived at the meeting dressed as consensus. That is covert intimidation run off-stage. The meeting itself contained no small yeses being escalated and no cutoff. The counter is a written record of the decision and its reasons, and private questions to members whose position changed after the calls."
          },
          {
            "scene": "In a strategy offsite, the proposer reads back phrases colleagues used in the morning session: \"As Laura said, we're too slow, and as the team agreed, the old process is broken.\" Then he presents his reorganization as what everyone has been asking for. Laura frowns but stays quiet.",
            "options": [
              "Ask for a vote right away",
              "Return the phrase to its owner: saying the process is slow is not endorsing this reorganization",
              "Point out that he is manipulating the group"
            ],
            "answer": 1,
            "why": "Linguistic harvesting makes objecting feel like disowning your own words in public. Returning the phrase to its original size separates the group's words from the proposal. An immediate vote locks in the harvested agreement. Calling it manipulation turns a pattern into an accusation against a person, which costs more than it gains."
          }
        ]
      },
      "scripts": [
        {
          "title": "Return the room to its task",
          "situation": "A joke or a victim stance has turned the room's attention from the issue to your tone.",
          "move": {
            "en": "Happy to come back to my tone afterward. Right now the open question is whether the platform covers the compliance modules.",
            "rio": "Después vemos mi tono, no hay drama. Ahora lo que tenemos abierto es si la plataforma cubre los módulos de compliance.",
            "es": "Luego hablamos de mi tono, sin problema. Ahora mismo lo que está abierto es si la plataforma cubre los módulos de cumplimiento."
          },
          "why": "It refuses the trial the move set up and gives the onlookers a task instead of a verdict to reach.",
          "counter": "If someone returns you to the task this way, answer the substance; pressing the tone point now makes you the one stalling the room."
        },
        {
          "title": "Ask for the consensus by name",
          "situation": "Someone claims that everyone upstairs, or everyone else in the family, already agrees.",
          "move": {
            "en": "Which people specifically, and did they see the cost figures?",
            "rio": "¿Quiénes exactamente? ¿Y vieron los números de costos?",
            "es": "¿Quiénes en concreto? ¿Y han visto las cifras de costes?"
          },
          "why": "It separates the evidence from the room, so the silence after the claim stops counting as agreement.",
          "counter": "If your own claim of support is questioned this way, name the people and what they saw; a vague answer will cost you more than the question did."
        },
        {
          "title": "Keep the small yes small",
          "situation": "A group has agreed to a general principle, and a specific proposal is now arriving as its consistent next step.",
          "move": {
            "en": "Yes, onboarding is failing. That's a separate question from whether this vendor fixes it.",
            "rio": "Sí, el onboarding está fallando. Pero eso es una cosa, y si este proveedor lo arregla es otra.",
            "es": "Sí, la incorporación está fallando. Pero eso es una cosa y que este proveedor lo solucione es otra."
          },
          "why": "It holds the first agreement at its actual size before the next rung arrives.",
          "counter": "If you are building agreement in steps and someone splits it this way, argue the specific proposal on its merits rather than leaning on the principle."
        },
        {
          "title": "Slow the room for everyone",
          "situation": "A deadline or a forced choice is being enforced by the group's impatience.",
          "move": {
            "en": "What actually changes if we decide on Monday instead of today? Let's take five minutes on alternatives, then decide.",
            "rio": "¿Qué cambia en concreto si lo decidimos el lunes y no hoy? Démosle cinco minutos a otras opciones y después decidimos.",
            "es": "¿Qué cambia realmente si lo decidimos el lunes en vez de hoy? Dediquemos cinco minutos a alternativas y luego decidimos."
          },
          "why": "It asks the constraint question aloud and time-boxes the reopening, so slowing down costs the room little and no one person carries it.",
          "counter": "If your deadline is questioned this way and it is real, state exactly what happens at the cutoff; if it is not, expect the question to expose it."
        }
      ],
      "fieldDrills": [
        {
          "title": "One meeting, five families",
          "task": "In your next meeting with at least five people, keep a tally under five headings: jury, evidence, binding, clock, off-stage. Log each move with its exact words and who made it. Afterward, note who benefited from the room's final position and write the one sentence that would have answered each move at the level of the room."
        },
        {
          "title": "Find the off-stage meeting",
          "task": "Before one group decision at work or in your family this month, ask two members privately where they stand. After the decision, compare their private positions with what they said in the room. Where they differ, ask what changed, and write down whether an off-stage move explains it."
        },
        {
          "title": "Add the group field",
          "task": "Open the codex explorer and write the group effect for five entries you have seen used in the last month: the family, the group process it recruits and the room-level counter. Add one new entry of your own from a group you belong to, with all six fields filled in."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Build and spot the inoculation",
        "intro": "Each scene involves warning a group before pressure arrives, or being on the receiving end of such a warning. Pick the line or the reading that fits.",
        "items": [
          {
            "scene": "A union negotiating committee will meet management tomorrow. The lead negotiator expects management to say the plant will close unless the wage freeze is accepted, as they said three years ago before signing a raise. She wants to prepare the committee tonight.",
            "options": [
              "\"Management is lying, and we all know it.\"",
              "\"Tomorrow we'll hear that the plant closes without a freeze. We heard that three years ago, before a raise. If it comes up, ask for the closure analysis in writing.\"",
              "\"Let's go over all the reasons our position is strong.\""
            ],
            "answer": 1,
            "why": "This line forewarns, states the weakened dose in management's likely words, refutes it with the committee's own history and hands out a response line. Calling management liars attacks people and invites a fight. Listing supportive reasons is the supportive defense, which the research found barely protects against a strong attack."
          },
          {
            "scene": "Before a board meeting, a finance director tells the board: \"Someone may argue for moving the reserves into the new fund. Some of you might find it attractive.\" She says nothing more. At the meeting, the proposal is made persuasively, and two board members change their minds.",
            "options": [
              "She warned too early",
              "She gave threat and forewarning but no refutation or response line",
              "She should have named who would make the proposal"
            ],
            "answer": 1,
            "why": "Forewarning and threat raise motivation, but without a refutation the board had nothing rehearsed to say when the strong argument arrived. Timing was not the problem: a little time helps protection form. Naming the person would have turned a warning about a move into an attack on a colleague."
          },
          {
            "scene": "Before a call about your mother's savings, your brother texts the other siblings, leaving you off the thread: \"Expect the usual speech about hiring a financial adviser. Overcomplicating things, as always.\" On the call, when you suggest an adviser, two sisters exchange smiles before you finish.",
            "options": [
              "Repeat the adviser argument more forcefully",
              "Drop the subject to keep the peace",
              "Name it lightly and give a version they weren't given: what a one-hour review would cost and what it would check"
            ],
            "answer": 2,
            "why": "The room was inoculated against a weak version of your case. Naming it lightly makes the preview visible, and a concrete version they did not hear does not fit their rehearsed dismissal. Repeating the same argument louder plays into the preview. Dropping it lets the inoculation win without a hearing."
          },
          {
            "scene": "A hospital council is told the morning of a vendor pitch: \"They will mention other hospitals. Ask which units and what changed after six months.\" The vendor's second visit is set for five weeks later, and the council lead wonders whether to say anything again before it.",
            "options": [
              "Give a one-line booster before the second visit",
              "Say nothing, since the council was already warned",
              "Give a longer warning covering every tactic the vendor might use"
            ],
            "answer": 0,
            "why": "Inoculation fades over weeks, so a one-line reminder of the move and the response restores it. Assuming the first warning still holds ignores the decay. Warning against everything makes the room rigid and suspicious, and may turn that suspicion on the person doing the warning."
          },
          {
            "scene": "A team lead prepares her team for a reorganization announcement by saying: \"Leadership will say this is about efficiency. Don't believe anything they tell you.\" In the announcement meeting, the team rejects every point, including a training budget they had asked for.",
            "options": [
              "The inoculation was too weak",
              "She over-warned, and the room dismissed true and useful information along with the pressure",
              "The team was not forewarned enough"
            ],
            "answer": 1,
            "why": "Inoculation is neutral about truth. A blanket instruction to disbelieve makes a room rigid, so it rejects sound points along with the pressure. The fix is to inoculate against the two or three specific moves expected and leave the rest of the meeting open. The dose was not weak; it was indiscriminate."
          }
        ]
      },
      "scripts": [
        {
          "title": "Inoculate against claimed consensus",
          "situation": "Before a meeting where the other side is likely to say that everyone else has already signed.",
          "move": {
            "en": "At some point we'll hear that every other unit has already moved to them. That tells us about their needs, not ours. If it comes up, let's ask what the others were using before.",
            "rio": "En algún momento nos van a decir que todas las otras áreas ya se pasaron con ellos. Eso habla de lo que necesitaban ellos, no nosotros. Si sale, preguntemos qué usaban antes.",
            "es": "En algún momento nos dirán que todas las demás unidades ya se han pasado a ellos. Eso dice algo de sus necesidades, no de las nuestras. Si sale, preguntemos qué usaban antes."
          },
          "why": "It forewarns, gives the weakened dose in the other side's likely words, refutes it and hands everyone a response line.",
          "counter": "If you arrive and your consensus point meets a rehearsed question, answer it with specifics about comparable units rather than repeating the claim."
        },
        {
          "title": "Inoculate against the tonight-only deadline",
          "situation": "Before a family call or a negotiation where a same-day decision will be pressed.",
          "move": {
            "en": "Someone's going to say we have to decide tonight. Nothing about this changes by next week. If it comes up, let's ask what actually happens if we wait.",
            "rio": "Alguien va a decir que tenemos que decidir esta noche. Nada de esto cambia de acá a la semana que viene. Si sale, preguntemos qué pasa en concreto si esperamos.",
            "es": "Alguien va a decir que hay que decidirlo esta noche. Nada de esto cambia de aquí a la semana que viene. Si sale, preguntemos qué pasa realmente si esperamos."
          },
          "why": "It gives the group the deadline in weakened form and a shared question that spreads the cost of slowing down.",
          "counter": "If your real deadline meets this question, state the concrete consequence at the cutoff; a real constraint survives being asked about."
        },
        {
          "title": "Booster before the second session",
          "situation": "A group was inoculated weeks ago and is about to meet the same pressure again.",
          "move": {
            "en": "Quick reminder before they come in: if we hear about the other hospitals again, same question, which units and what changed.",
            "rio": "Un recordatorio rápido antes de que entren: si vuelven con lo de los otros hospitales, la misma pregunta, qué unidades y qué cambió.",
            "es": "Un recordatorio rápido antes de que entren: si vuelven con lo de los otros hospitales, la misma pregunta, qué unidades y qué cambió."
          },
          "why": "Protection fades over weeks; one line restores it without reopening the whole argument.",
          "counter": "If you meet a room that has been boosted, change the form of your argument rather than its volume."
        },
        {
          "title": "Name the preview",
          "situation": "A room seems to have been told in advance what you would argue.",
          "move": {
            "en": "I suspect you've heard my case already, so let me skip that part and give you the piece you haven't heard.",
            "rio": "Me imagino que ya les contaron lo que voy a decir, así que me salteo esa parte y les cuento lo que todavía no escucharon.",
            "es": "Supongo que ya os han contado lo que voy a decir, así que me salto esa parte y os cuento lo que aún no habéis oído."
          },
          "why": "It turns a hidden frame into an open one and sets up a version that the rehearsed refutation does not fit.",
          "counter": "If you prepared the room and the other side names your preview, concede the obvious and engage the new material on its merits."
        }
      ],
      "fieldDrills": [
        {
          "title": "Three inoculations",
          "task": "Write five-part inoculations, four sentences or fewer each, for three pressures that recur in your groups: one at work, one in your family, one with a service provider. Say each aloud until it takes under a minute. Use one before a real meeting this month and record whether the move arrived and whether anyone used the response line."
        },
        {
          "title": "Spot a preview",
          "task": "For two weeks, listen for \"Some people will tell you...\" or \"You'll hear that...\" in meetings, pitches, news and group chats. Each time, write the weakened version that followed, the refutation offered and how a strong version of the same argument would differ from what was previewed."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Which type is working the group?",
        "intro": "Each scene shows a pattern of behavior in a group organized around a leader or a family figure. Pick the type it most resembles, or the counter the type calls for.",
        "items": [
          {
            "scene": "A new chief of staff is tirelessly efficient, does the CEO's least glamorous tasks and works late whenever the board chair is in the building. Colleagues find him friendly, but ideas from their memos keep reappearing under his name in the chair's briefings.",
            "options": [
              "The Gatekeeper",
              "The Intriguer",
              "The Mirrorer"
            ],
            "answer": 1,
            "why": "Loyal and efficient on the surface, playing to a more powerful second leader, and quietly taking others' work: that is the Intriguer. The Gatekeeper adores the leader and wants exclusive access, not the top job. The Mirrorer reflects people's moods and ideas back to them and stays unthreatening to colleagues."
          },
          {
            "scene": "In a hospital department, a nurse often mentions, with apparent concern, that she heard a colleague might be leaving because of \"some trouble.\" Soon the whole unit is anxious about rumors, and the nurse tells the director she is shocked by how disloyal some people have become.",
            "options": [
              "The Stirrer",
              "The Court Jester",
              "The Status Fiend"
            ],
            "answer": 0,
            "why": "Spreading innuendo about one colleague, infecting the group with anxiety and posing as indignant about others' disloyalty is the Stirrer's pattern. The Jester has licence to mock but no stake in turmoil. The Status Fiend fixes on rank and privileges and undermines peers over favoritism, not through vague anxiety."
          },
          {
            "scene": "Your aunt is always late to family events, with a detailed and sincere apology each time. Dinner waits for her, plans shift around her, and when your cousin once complained, your aunt said he was too uptight to understand how much she juggles.",
            "options": [
              "The sympathy strategy",
              "The dependency strategy",
              "The subtle-superiority strategy"
            ],
            "answer": 2,
            "why": "Chronic lateness with impeccable excuses that hold up the whole group, and recasting the challenger as rigid, is the subtle-superiority strategy. The sympathy strategy centers on permanent victimhood and drama. The dependency strategy builds reliance through attentiveness and then withdraws warmth."
          },
          {
            "scene": "A colleague is pleasant to everyone on the team. When you raise his missed handoffs privately, he goes silent, looks hurt and brings up a comment you made months ago that you cannot quite recall. When you mention your frustration to two teammates, they say he has always been lovely to them.",
            "options": [
              "Keep a written record of what happens at the time, stay calm and disengage",
              "Confront him in front of the team so others see the pattern",
              "Accept that you probably overreacted"
            ],
            "answer": 0,
            "why": "This is the blame-shifter, whose group form denies you sympathy because he is pleasant to everyone else. The counter is a contemporaneous record you can trust, calm, and disengagement. A public confrontation plays to his strength in the drama. Accepting the blame is exactly what the strategy is designed to produce."
          },
          {
            "scene": "A board member praises a rival's proposal at length, then adds that of course people will say it mainly benefits the rival's own division, though he personally would never suggest that. Several members look at the rival differently for the rest of the meeting.",
            "options": [
              "The insinuating-doubt strategy",
              "The passive-tyrant strategy",
              "The Shadow Enabler"
            ],
            "answer": 0,
            "why": "Faint praise that repeats the charge while appearing to defend the target is insinuating doubt, and its target is the listening group. The passive tyrant is an impossible-to-please boss. The Shadow Enabler draws out a leader's hidden impulses and offers to act on them."
          },
          {
            "scene": "A new operations director keeps praising your work in private, but after your project delivers strong results you are moved to a smaller role for reasons that never quite add up. People who worked under her before tell you two others had the same experience.",
            "options": [
              "Push harder for visible credit so the record speaks for you",
              "Defer, make her look good and let your ideas appear as hers until your position is secure",
              "Go over her head to her manager immediately"
            ],
            "answer": 1,
            "why": "The track record of unexplained demotions after success marks the Insecure Master. The counter the account gives is to defer, make the boss look good and let ideas appear as theirs. More visible credit triggers the insecurity again. Going over her head attacks someone whose position gives her the power to retaliate."
          }
        ]
      },
      "scripts": [
        {
          "title": "Stop the rumor with you",
          "situation": "Someone passes you a rumor about a colleague or relative \"just so you know.\"",
          "move": {
            "en": "Thanks. I'd rather hear it from her if there's something going on.",
            "rio": "Gracias. Si pasa algo, prefiero que me lo cuente ella.",
            "es": "Gracias. Si pasa algo, prefiero que me lo cuente ella."
          },
          "why": "A Stirrer needs relays; declining to relay, without disrespect, ends the chain at you and gives no offense to retaliate against.",
          "counter": "If a rumor you passed on is stopped this way, drop it; pressing it marks you as its source."
        },
        {
          "title": "Answer faint praise in kind",
          "situation": "Someone praises you in a meeting while slipping in an insinuation.",
          "move": {
            "en": "Thank you, that's generous. And yes, it helps my division too, which is part of why it works.",
            "rio": "Gracias, muy amable. Y sí, también le sirve a mi área, que es justamente por qué funciona.",
            "es": "Gracias, muy amable. Y sí, también beneficia a mi área, que es precisamente por lo que funciona."
          },
          "why": "It shows the insinuation had no effect and turns the implied charge into an open, unremarkable fact.",
          "counter": "If your insinuation is met with calm agreement, the room has seen it fail; do not repeat it."
        },
        {
          "title": "Hold the record with a blame-shifter",
          "situation": "A complaint you raised has been turned into a discussion of your past behavior.",
          "move": {
            "en": "I may have said that, and I'm sorry if it landed badly. The handoff on Tuesday still didn't happen, and I need it by Thursday.",
            "rio": "Puede ser que lo haya dicho, y si cayó mal, perdón. Igual la entrega del martes no se hizo, y la necesito para el jueves.",
            "es": "Puede que lo dijera, y si sentó mal, lo siento. Aun así, la entrega del martes no se hizo y la necesito para el jueves."
          },
          "why": "It accepts a fair share calmly, which denies the drama, and returns to the recorded fact.",
          "counter": "If your old grievance is acknowledged and the original issue returned to, answer the original issue."
        }
      ],
      "fieldDrills": [
        {
          "title": "Map one court",
          "task": "Choose one group organized around a leader or a dominant family figure. Draw the leader at the center and each regular member by closeness. For anyone showing a type, write two supporting behaviors and one that would disconfirm it. Mark who controls access and where rumors start. Revisit the map in a month and correct it."
        },
        {
          "title": "Watch one strategy for two weeks",
          "task": "Pick one passive-aggressive strategy you suspect is running in a group you belong to. For two weeks, log each instance at the time, with date, words and who was present. At the end, read the log and decide whether the rule of repetition is met, and which counter fits."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Which step, and where to break it?",
        "intro": "Each scene shows part of the eight-step sequence or one of its accelerants. Pick the step at work, or the break that fits.",
        "items": [
          {
            "scene": "Forty minutes into a seminar on retirement investing, the presenter tells a story about a friend who kept waiting for the right moment to invest and died with nothing to show for it. He adds that some people never act because they were never taught to trust themselves. No product has been priced yet.",
            "options": [
              "Delivery of Product",
              "Activate Scarcity",
              "Call to Action"
            ],
            "answer": 1,
            "why": "A regret story plus negative dissociation, aimed at hesitation, before any price or ask, is the scarcity step. Delivery of Product carries the offer itself through metaphor and friend stories. The Call to Action asks for the decision now, and nothing is being asked yet."
          },
          {
            "scene": "During a long contract session, the other side's lead suddenly says something that sounds profound but makes no sense, pauses, and then says clearly, \"So the simplest thing is to keep the penalty clause as drafted,\" and moves straight on to the next item.",
            "options": [
              "Ask to go back: \"Pause. Let's take the penalty clause on its own before we move on.\"",
              "Ask him to explain what he meant by the first statement",
              "Let it pass, since the clause can be renegotiated later"
            ],
            "answer": 0,
            "why": "Confusion followed by a clear suggestion and an immediate return to the topic is the manual's formula. Serializing the item pulls the suggestion out of the confusion and examines it alone. Asking about the confusing statement keeps you in the confusion. Letting it pass accepts the suggestion that was slipped in."
          },
          {
            "scene": "At a timeshare presentation, the presenter asks a husband, jokingly, \"So when Mark isn't being an engineer, what does Mark do to unwind?\" and later talks about how there's the cautious part of us and the part that knows what we really want.",
            "options": [
              "FIC and Follow",
              "Dissociation",
              "Install Compliance"
            ],
            "answer": 1,
            "why": "Getting a subject to speak of himself in the third person and suggesting separate parts of the self are the manual's conversational dissociation methods. FIC and Follow builds attention and physical following. Install Compliance is the final step, establishing a need to please the operator, and comes much later."
          },
          {
            "scene": "A vendor's day-long workshop runs past six. After hours of demos, the vendor lead says the launch pricing ends at eight tonight, that two other teams signed at this stage, and moves to stand beside your manager's chair while an assistant lays the contract on the table.",
            "options": [
              "Negotiate the price down before eight",
              "Say: \"We don't sign same-day. Send the terms and we'll answer by ten tomorrow.\"",
              "Ask for fifteen minutes to discuss as a team and then decide"
            ],
            "answer": 1,
            "why": "Fatigue, a same-day cutoff and spatial pressure at the close all point to the fatigue firewall: no binding commitment in the engineered room, after a long session. Negotiating the price accepts the deadline. Fifteen minutes in the same room, still tired and still under the cutoff, does not take the decision out of the room."
          },
          {
            "scene": "During a family meeting about a loan to a cousin, the cousin keeps steering everyone to stand and look at old photos he brought, asks your father to sit next to him, and times his request to the moment your father exhales after laughing.",
            "options": [
              "Step one: building focus and physical following",
              "Step six: deprogramming social rules",
              "An accelerant: overload"
            ],
            "answer": 0,
            "why": "Asking for small movements, arranging seating and speaking on the exhale are the following techniques of FIC and Follow. Deprogramming targets the rules a person usually applies. Overload uses demanding mental tasks. The early break is cheapest here: decline the follow and keep the discussion seated and concrete."
          },
          {
            "scene": "A recruiter for a coaching program spends an hour on gratitude, being looked after and the relief of letting go, asks about a happy childhood summer, and only then begins telling stories about a friend whose life changed after joining a program like this one.",
            "options": [
              "The sequence has moved from Surrender and Letting Go into Delivery of Product",
              "The sequence is at Call to Action",
              "This is emotive fractionation"
            ],
            "answer": 0,
            "why": "Gratitude, protection, letting go and light regression are step two; friend stories that carry the offer are step four. No action is being asked for yet, so it is not the call. Fractionation would cycle a state on and off with deliberate breaks, which this scene does not show."
          }
        ]
      },
      "scripts": [
        {
          "title": "Serialize the stack",
          "situation": "Several items, figures or confusing statements are being piled up before a decision.",
          "move": {
            "en": "Pause. There are three things on the table. Let's list them and take them in order.",
            "rio": "Pará un segundo. Hay tres cosas sobre la mesa. Hagamos la lista y vamos de a una.",
            "es": "Un momento. Hay tres cosas sobre la mesa. Hagamos una lista y vamos una por una."
          },
          "why": "Overload and confusion work by keeping working memory full; taking items one at a time empties it.",
          "counter": "If your items are serialized this way, go in order and make each case alone; resisting the list looks like hiding something."
        },
        {
          "title": "Verify the constraint",
          "situation": "A deadline is pressing the room to decide now.",
          "move": {
            "en": "Walk me through what actually happens at nine tonight if we haven't signed. Can you put that in writing?",
            "rio": "Explicame qué pasa en concreto a las nueve si todavía no firmamos. ¿Me lo podés mandar por escrito?",
            "es": "Explícame qué pasa exactamente a las nueve si todavía no hemos firmado. ¿Me lo puedes poner por escrito?"
          },
          "why": "A real constraint survives the question and the writing; a manufactured one changes shape.",
          "counter": "If your deadline is real and verified this way, describe the consequence plainly and put it in writing."
        },
        {
          "title": "The fatigue firewall",
          "situation": "A binding decision is being pressed late in a long session.",
          "move": {
            "en": "We don't sign same-day. Send the terms and we'll answer by ten tomorrow.",
            "rio": "Nosotros no firmamos en el día. Mandanos los términos y te respondemos mañana antes de las diez.",
            "es": "No firmamos el mismo día. Envíanos las condiciones y te respondemos mañana antes de las diez."
          },
          "why": "It takes the decision out of the engineered room, where fatigue and the accumulated sequence do most of their work, and states it as a standing rule rather than a judgment of this deal.",
          "counter": "If your counterpart invokes a firewall, agree the time for the answer and send the terms; pushing past it confirms their suspicion."
        },
        {
          "title": "Decline the follow",
          "situation": "Someone keeps asking for small movements, matching your posture or speaking on your exhale.",
          "move": {
            "en": "I'm fine here, thanks. Let me take a note of that before we go on.",
            "rio": "Estoy bien acá, gracias. Dejame anotar eso antes de seguir.",
            "es": "Estoy bien aquí, gracias. Déjame apuntar eso antes de seguir."
          },
          "why": "Staying put and writing changes the rhythm on your own timing, which breaks physical following at the cheapest point in the chain.",
          "counter": "If someone declines your lead this way, stop leading and return to the substance."
        }
      ]
    }
  },
  "Bk5": {
    "P1": {
      "drill": {
        "title": "Coalitions and the walk-away",
        "intro": "Each scene has three or more parties. Pick the reading or move that fits Part 1.",
        "items": [
          {
            "scene": "A seven-member condo board must approve a costly roof repair by majority. Three members are firmly for, three firmly against. The seventh has said little and is known to care mostly about keeping fees stable. The repair's sponsor is preparing a long technical presentation for the full meeting next week.",
            "options": [
              "Perfect the presentation for the full meeting",
              "Talk privately with the seventh member first about fees",
              "Lobby the three opponents one by one"
            ],
            "answer": 1,
            "why": "Under majority rule with a three-three split, the seventh member is pivotal, and the decision will turn on that person's interest, which is fees. A private conversation first lets the sponsor shape the proposal around it. The presentation addresses no one who is undecided, and the opponents are not pivotal."
          },
          {
            "scene": "Four companies are forming a consortium to bid on a port contract. Your company supplies the cranes. Two of the others have begun discussing a version of the bid that uses a rival crane maker. No one has said anything to you about it, but your contact at one partner has stopped returning calls.",
            "options": [
              "An exclusion threat is forming against you",
              "A blocking coalition is forming in your favor",
              "Nothing has changed in your alternatives"
            ],
            "answer": 0,
            "why": "A deal that could close without you worsens your alternative even if no one states it. That is the exclusion threat. The silence is a sign that your second inventory entry, what happens if a deal forms without you, has just changed. Nothing about the scene suggests anyone is blocking on your behalf."
          },
          {
            "scene": "Three siblings own their late father's fishing boat. One calls you, the third, and says: \"Look, Marta and I have already agreed to sell to the marina. You're the last holdout, so let's just get it done this week.\" You have not heard from Marta in a month.",
            "options": [
              "Agree, since a majority has formed",
              "Refuse outright to show you won't be pressured",
              "Say you'll answer once you've heard from Marta directly"
            ],
            "answer": 2,
            "why": "This is the claimed consensus. It tells you a winning coalition exists without you so that your only choice seems to be joining or being excluded. Verifying directly costs nothing and often reveals that the agreement is softer than described. Agreeing accepts an unverified claim; refusing outright treats a possibly false claim as true."
          },
          {
            "scene": "A landlord with twelve complaining tenants offers three of them, privately, a rent freeze if they drop their names from the group's letter about repairs. The tenants' group had never discussed what members should do if one of them was approached individually, and the three have not told the others.",
            "options": [
              "Divide and conquer",
              "Backward mapping",
              "A conditional withdrawal"
            ],
            "answer": 0,
            "why": "Picking off a coalition's members one at a time with side deals is divide and conquer. It works best when the coalition has no agreed rule against separate deals, which is exactly the gap here. Backward mapping is a sequencing plan; a conditional withdrawal is a walk-away move that names a term."
          },
          {
            "scene": "Your firm is one of five partners in a joint venture negotiating a new operating agreement. You can live with every clause except one on liability. Your alternative, leaving the venture, is acceptable but not attractive. You want the other four to understand where your line is without sounding as if you are threatening them all.",
            "options": [
              "\"If we can't agree, we'll sue.\"",
              "\"If the liability clause stays as written, we'll step out and the four of you can proceed.\"",
              "\"We'll sign whatever the majority wants.\""
            ],
            "answer": 1,
            "why": "A conditional withdrawal names the term that would make you leave and leaves the decision with the room. It shows the line without attacking anyone and signals that you will not block the others. The lawsuit is a threat that hardens everyone; the third line gives up your walk-away entirely."
          },
          {
            "scene": "A friend group of six is planning a trip abroad. Two want a beach, two want a city, and one will go along with whatever. The sixth, who is organizing and paying the deposits, has said they will only go if the trip is in June. A member who wants the beach is deciding whom to talk to first.",
            "options": [
              "The two who want a city",
              "The person who will go along with anything",
              "The organizer, whose June condition every plan must meet"
            ],
            "answer": 2,
            "why": "The organizer is pivotal: any plan needs that person, and their condition shapes every coalition. Backward mapping starts from the party whose yes is finally needed. Winning over the flexible member adds a vote that was never contested, and the city pair are opponents who cannot deliver the trip."
          }
        ]
      },
      "scripts": [
        {
          "title": "The exit with a no-block pledge",
          "situation": "You are leaving a multi-party deal and want the door left open without being blamed for its failure.",
          "move": {
            "en": "\"We've gone as far as we can on these terms. We're stepping out, and we won't stand in the way of whatever the rest of you decide.\"",
            "rio": "\"Llegamos hasta donde podíamos con estas condiciones. Nos bajamos, y no vamos a trabar lo que decidan ustedes.\"",
            "es": "\"Hemos llegado hasta donde podíamos con estas condiciones. Nos retiramos, y no vamos a bloquear lo que decidáis los demás.\""
          },
          "why": "It makes your exit credible while telling the others they will not pay for it, which keeps the relationship intact and the door open if they come back.",
          "counter": "When someone exits this way, ask what would bring them back before the room closes without them: \"What would have to change for you to stay in?\""
        },
        {
          "title": "The conditional withdrawal",
          "situation": "One term in a multi-party agreement is your line, and you want the whole room to know it.",
          "move": {
            "en": "\"If the indemnity clause stays as written, we'll withdraw, and the rest of you can go ahead without us.\"",
            "rio": "\"Si la cláusula de indemnidad queda como está, nos retiramos y ustedes pueden seguir sin nosotros.\"",
            "es": "\"Si la cláusula de indemnidad se queda tal cual, nos retiramos y vosotros podéis seguir sin nosotros.\""
          },
          "why": "It names the one term that matters, puts the decision in the room's hands and avoids a threat aimed at anyone in particular.",
          "counter": "Test whether the withdrawal is real by asking what they would do if the clause changed slightly: \"If we narrowed it to direct damages only, are you in?\""
        },
        {
          "title": "Verifying the claimed consensus",
          "situation": "Someone tells you everyone else has agreed and you are the last holdout.",
          "move": {
            "en": "\"Before I answer, I'd like to hear from the others how they see it.\"",
            "rio": "\"Antes de contestar, quiero escuchar a los demás y ver cómo lo ven ellos.\"",
            "es": "\"Antes de responder, me gustaría oír a los demás y saber cómo lo ven.\""
          },
          "why": "A consensus that exists survives a direct check; one that was manufactured to isolate you usually does not.",
          "counter": "If you are building consensus and someone asks this, let them check, and make sure the agreement you described is the one they will hear."
        },
        {
          "title": "The no-separate-deals rule",
          "situation": "You are part of a coalition about to negotiate with a stronger party.",
          "move": {
            "en": "\"Before we go in, let's agree: nobody signs anything separately, and any offer made to one of us gets shared with all of us.\"",
            "rio": "\"Antes de entrar, pongámonos de acuerdo: nadie firma nada por su cuenta, y cualquier oferta que le hagan a uno la compartimos con todos.\"",
            "es": "\"Antes de entrar, pongámonos de acuerdo: nadie firma nada por su cuenta, y cualquier oferta que le hagan a uno se comparte con todos.\""
          },
          "why": "It closes the gap that divide-and-conquer exploits and makes the coalition's walk-away as credible as its most patient member, not its weakest.",
          "counter": "Facing a coalition with this rule, negotiate with the group openly rather than picking off members, or change the structure so that you no longer need the whole coalition."
        }
      ],
      "fieldDrills": [
        {
          "title": "The party inventory",
          "task": "Choose one live decision with three or more parties. For each party, write what it does if no deal forms, what it does if a deal forms without it, and which parties it needs. Mark the pivotal party under the real decision rule. Revisit the inventory after the next meeting and note which entry changed."
        },
        {
          "title": "The backward map",
          "task": "For one decision you need at work, name the person whose yes finally decides it. Write whose views that person defers to, then whose views those people defer to. Hold your next conversation with the person at the far end of the map, to learn their interests, and record how the next conversation up the chain goes."
        },
        {
          "title": "A walk-away for a room",
          "task": "Rewrite one walk-away you hold as three coalition lines, each naming a coalition and your response if it forms. Decide who will see the walk-away: the whole room or only the pivotal party. Read the lines aloud once so they come out without heat."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Sacred values and taboo trades",
        "intro": "Each scene turns on something held sacred or framed as sacred. Pick the reading or move that fits Part 2.",
        "items": [
          {
            "scene": "A city council proposes paying families a cash settlement to relocate a small cemetery for a highway expansion. The families refuse, and their spokesperson says the offer itself was insulting. Council staff are puzzled, because the amount was well above market value for the land.",
            "options": [
              "The offer was too low",
              "The offer was a taboo trade-off",
              "The families are bluffing for more money"
            ],
            "answer": 1,
            "why": "Offering money for a sacred thing sets a sacred value against a secular one, which is a taboo trade-off. The comparison itself is the offense, so raising the amount tends to make things worse, not better. Nothing suggests the refusal is about price or a bluff."
          },
          {
            "scene": "In a hospital budget meeting, a clinical director says: \"Are you seriously telling me the spreadsheet matters more than patient safety?\" You had proposed moving two nurses from the day shift to nights, where incident reports have doubled. Everyone in the room turns to you for an answer.",
            "options": [
              "Defend the numbers in detail",
              "Withdraw the proposal to keep the peace",
              "Name safety as the shared value and ask which plan protects it better"
            ],
            "answer": 2,
            "why": "This is a forced taboo trade: answering on the numbers accepts the frame that you priced safety, and withdrawing lets the tactic work. Acknowledging the value and recasting the dispute as sacred against sacred, then moving to the practical question, refuses the frame without attacking anyone."
          },
          {
            "scene": "A union negotiator has described staffing ratios as \"sacred\" in every public session. In a private dinner with management, the same negotiator talks easily about trading a slightly lower ratio for a scheduling concession. Back in the plenary, the ratio is sacred again.",
            "options": [
              "The ratio is pseudosacred",
              "The ratio is sacred sacred",
              "The ratio is a routine trade-off for everyone"
            ],
            "answer": 0,
            "why": "A value held as inviolable in public and tradable in private is pseudosacred: sacred under some conditions and not others. Treat it with respect in public and explore the conditions privately. A sacred sacred value would not soften at dinner; a routine one would not be called sacred in public."
          },
          {
            "scene": "Two departments are merging. One has held a Friday afternoon review for twenty years, run by its founding director; the other thinks the meeting is a waste of time. The integration plan quietly drops it, and the first department's staff begin missing deadlines.",
            "options": [
              "An allegiance was threatened",
              "A ritual was threatened",
              "A belief was threatened"
            ],
            "answer": 1,
            "why": "The Friday review is a meaningful custom, a ritual in the five pillars. Dropping it without acknowledgment reads as an assault on the department's identity, and the missed deadlines are the protest. The founding director may carry allegiance too, but the thing removed was the ritual."
          },
          {
            "scene": "Two families planning a joint wedding disagree about whether the ceremony should include a ritual fire, which one family holds sacred and the other associates with something it finds troubling. The couple is tired of arguing and wants a solution both families can accept without either feeling defeated.",
            "options": [
              "Constructive ambiguity: a symbol each family can read in its own way",
              "Split the difference: half the ceremony with fire",
              "Let the larger family decide"
            ],
            "answer": 0,
            "why": "Constructive ambiguity gives each side an element it can interpret within its own framework, such as a candle flame that one family reads as fire and the other as a familiar church candle. Splitting a sacred thing insults both sides, and letting one family win leaves the other defeated."
          },
          {
            "scene": "A neighborhood association is deadlocked over whether to remove an old oak that longtime residents call sacred and an engineer says is breaking the sidewalk. At the second meeting, the chair wants to move toward a decision without anyone feeling their value was dismissed.",
            "options": [
              "Open with the cost of keeping the tree",
              "Call an immediate vote",
              "Ask what the tree stands for, then ask how to protect both it and the sidewalk's users"
            ],
            "answer": 2,
            "why": "Starting zoomed out, with what the tree means, acknowledges the sacred value; then a question about protecting two things everyone cares about recasts a taboo trade as a shared problem. Opening with cost repeats the taboo trade, and a vote before anyone feels heard tends to harden the losing side."
          }
        ]
      },
      "scripts": [
        {
          "title": "What feels most at stake",
          "situation": "You need to learn what a party holds sacred before a hard meeting.",
          "move": {
            "en": "\"Before we get into terms, what feels most at stake for you in this?\"",
            "rio": "\"Antes de entrar en las condiciones, ¿qué es lo que más sentís que está en juego para vos acá?\"",
            "es": "\"Antes de entrar en las condiciones, ¿qué es lo que más sientes que está en juego para ti en esto?\""
          },
          "why": "It asks about identity rather than position, and people are usually willing to talk about what they hold sacred once asked respectfully.",
          "counter": "If you are asked this and do not want to reveal a sacred value yet, answer with the practical stakes and hold the rest: \"Mostly the timeline. We can talk about the rest once we see where this is going.\""
        },
        {
          "title": "Acknowledging without conceding",
          "situation": "You must change something a group holds dear and want them to know you understand what it means.",
          "move": {
            "en": "\"I know how much the way you've always done this has meant to this team, and I'm not taking that lightly. I still need us to change the schedule, and I want your help doing it.\"",
            "rio": "\"Sé lo que significa para este equipo la forma en que siempre lo hicieron, y no lo tomo a la ligera. Igual necesito que cambiemos el cronograma, y quiero que me ayuden a hacerlo.\"",
            "es": "\"Sé lo que ha significado para este equipo la forma en que siempre lo habéis hecho, y no me lo tomo a la ligera. Aun así necesito que cambiemos el calendario, y quiero contar con vuestra ayuda.\""
          },
          "why": "Acknowledgment meets the identity concern without moving on the substance, which makes the change easier to accept.",
          "counter": "When someone acknowledges your value and then asks for the change, accept the acknowledgment and negotiate the change on its merits; the acknowledgment does not oblige you."
        },
        {
          "title": "Refusing the forced taboo trade",
          "situation": "Someone frames your routine proposal as putting a price on something sacred.",
          "move": {
            "en": "\"Patient safety is the reason we're all here. The question is which of these two plans protects it better, given what the money buys elsewhere.\"",
            "rio": "\"La seguridad de los pacientes es la razón por la que estamos todos acá. La pregunta es cuál de los dos planes la protege mejor, sabiendo lo que esa plata paga en otro lado.\"",
            "es": "\"La seguridad de los pacientes es la razón por la que estamos todos aquí. La pregunta es cuál de los dos planes la protege mejor, teniendo en cuenta lo que ese dinero paga en otro sitio.\""
          },
          "why": "It acknowledges the value, recasts the choice as sacred against sacred, and moves to the practical question, so the accusation has nothing to land on.",
          "counter": "If your sacred framing is turned this way, concede the shared value and test the practical claim: \"Agreed. Then show me how your plan covers the night shift.\""
        },
        {
          "title": "Inviting reinterpretation",
          "situation": "A party treats a tradition or principle as a fixed command that blocks every option.",
          "move": {
            "en": "\"What is this principle meant to protect? What would honoring it look like in this situation?\"",
            "rio": "\"¿Qué es lo que este principio busca proteger? ¿Cómo sería respetarlo en esta situación?\"",
            "es": "\"¿Qué pretende proteger este principio? ¿Cómo sería honrarlo en esta situación?\""
          },
          "why": "Reinterpretation cannot be imposed from outside; asking what the value is for lets the holder find a reading that permits action.",
          "counter": "If someone uses this to wear down a value you hold, answer the first question and decline the second: \"It protects X, and in this case honoring it means not doing this.\""
        }
      ],
      "fieldDrills": [
        {
          "title": "The five-pillar scan",
          "task": "Pick one group you belong to and one decision coming up in it. For each party, write one item under each of the five pillars that the decision could touch. Grade the most heated issue from important to sacred sacred, and write what evidence would change your grade."
        },
        {
          "title": "Split the bundle",
          "task": "Take one stuck dispute you know, at work or in your personal life. Write what each side holds sacred in it as precisely as you can. Then look for a way to separate the bundle so that each side keeps the whole of what it holds sacred, as sovereignty and ownership were separated. Write the option in two sentences."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Emotion in a stuck room",
        "intro": "Each scene is a room with several people. Pick the concern, the reading or the room-scale move that fits Part 3.",
        "items": [
          {
            "scene": "Two departments are negotiating a shared budget. Every proposal from one side is met with a longer restatement of the other side's case. Privately, members of each side admit the other has a point. Publicly, no one says so, and the meeting has run two hours over.",
            "options": [
              "Public merit, paired with holding your position",
              "A vote to end the deadlock",
              "More data to settle the facts"
            ],
            "answer": 0,
            "why": "Each side feels unheard, so each repeats its case louder. Naming the other side's merit in front of your own, while holding your position, removes the need to keep proving it. A vote leaves one side defeated, and more data does not address the appreciation concern driving the repetition."
          },
          {
            "scene": "A senior manager was left off the invitation to a cross-team planning session. The next month, approvals from that manager's group slow to a crawl, though no one can point to a refusal. The organizer of the session is puzzled by the delays.",
            "options": [
              "Status",
              "Affiliation",
              "Role"
            ],
            "answer": 1,
            "why": "Exclusion from a meeting someone expected to attend is a direct hit to affiliation, and in organizations it is often answered with quiet, legitimate-looking obstruction. Status may be bruised too, but the trigger was being left out. The fix is to include, or to inform in advance with a reason."
          },
          {
            "scene": "Four siblings meet about their mother's care. The one who lives nearby has done the daily caregiving for two years. Another arrives from out of town with a facility brochure and a cost spreadsheet and starts presenting. Within minutes the caregiver goes silent and then leaves the room.",
            "options": [
              "The caregiver is tired and needs a break",
              "The caregiver disagrees with the cost figures",
              "Autonomy and role were hit by a plan made without the caregiver"
            ],
            "answer": 2,
            "why": "A plan presented by the newcomer bypasses the caregiver's autonomy and takes over their role as the authority on daily needs, while their two years of work go unappreciated. Fatigue and cost disagreement may exist, but the timing points to the concerns. Consultation and a defined role would have prevented it."
          },
          {
            "scene": "In a supplier negotiation with several people on each side, the supplier's lead raises their voice, says your team has been disrespectful for months, and demands a price increase \"to make up for it.\" Your colleagues look ready to offer something just to calm the room.",
            "options": [
              "Answer the concern in public and hold the price",
              "Offer a small increase to restore calm",
              "Walk out to show you won't be bullied"
            ],
            "answer": 0,
            "why": "Rewarding a display of anger teaches that anger pays, and the room's discomfort makes the reward tempting. Answering the concern, acknowledging the frustration and its merit, while visibly holding the term, protects the price and shows everyone that anger will be heard but not paid for. Walking out escalates."
          },
          {
            "scene": "A neighborhood association meeting about new parking rules is heating up. The chair notices that two longtime residents are red-faced and talking over each other, that a newer resident has started packing up, and that the treasurer is staring at the table. Nothing has been decided.",
            "options": [
              "Push for a vote before people leave",
              "Call a short agreed break, framed as for everyone",
              "Ask the newer resident to stay and speak"
            ],
            "answer": 1,
            "why": "When several people's temperature is rising at once, a break framed as for everyone, with the instruction to think about ways forward rather than blame, lets the room cool before anything is decided. A vote taken in this state hardens positions, and singling out one person adds pressure."
          },
          {
            "scene": "A labor negotiation has stalled. The union president and the company's labor chief privately get along well but cannot be seen to. An adviser wants to build a working connection between the two sides without costing either leader standing with their own people.",
            "options": [
              "Publish a photo of the two leaders working together",
              "Form mixed subcommittees that brainstorm privately without commitments",
              "Seat everyone alternately at a round table"
            ],
            "answer": 1,
            "why": "Mixed private subcommittees link members as joint problem-solvers without anyone conceding anything or being seen to fraternize. The photo and the alternating seating both make closeness visible, which threatens each leader's affiliation with their own side; the mixed seating had already failed in exactly this situation."
          }
        ]
      },
      "scripts": [
        {
          "title": "Public merit, position held",
          "situation": "In a divided room, you want to name the other faction's merit in front of your own side without seeming to give in.",
          "move": {
            "en": "\"Your case is strong, and in your seat I'd be arguing exactly what you're arguing. In mine, I can't agree to it, and anyone in my seat would say the same. So let's find something both sides can take home.\"",
            "rio": "\"Tu planteo es sólido, y en tu lugar yo estaría diciendo exactamente lo mismo. En el mío, no lo puedo aceptar, y cualquiera en mi lugar te diría igual. Así que busquemos algo que ambas partes puedan llevarse.\"",
            "es": "\"Tu planteamiento es sólido, y en tu lugar yo defendería exactamente lo mismo. En el mío, no puedo aceptarlo, y cualquiera en mi lugar diría lo mismo. Así que busquemos algo que ambas partes puedan defender en casa.\""
          },
          "why": "It meets the other side's appreciation, asks for appreciation of your own constraints, and offers a joint role, so no one has to keep repeating their case.",
          "counter": "When this is said to you, accept the appreciation and answer the invitation, but test whether their constraint is real: \"What would your side need to see to accept a middle option?\""
        },
        {
          "title": "Answer the concern, hold the term",
          "situation": "Someone in a group meeting uses anger to push for a concession.",
          "move": {
            "en": "\"I can see how frustrating the delays have been for your team, and you have reason to be angry about the last two shipments. The price stays where it is. Let's talk about what we can do on the schedule.\"",
            "rio": "\"Entiendo lo frustrantes que fueron las demoras para tu equipo, y tienen razón en estar enojados por los dos últimos envíos. El precio queda como está. Hablemos de qué podemos hacer con los plazos.\"",
            "es": "\"Entiendo lo frustrantes que han sido los retrasos para tu equipo, y tenéis motivos para estar molestos por los dos últimos envíos. El precio se mantiene. Hablemos de qué podemos hacer con los plazos.\""
          },
          "why": "It treats the emotion as information about a real concern while showing the room that the display will not be paid for.",
          "counter": "If your frustration is answered this way, take the acknowledgment and move to what can change: \"Thank you. Then what can you commit to on the schedule?\""
        },
        {
          "title": "Informing the excluded",
          "situation": "You are leaving someone out of a meeting they might expect to attend.",
          "move": {
            "en": "\"I wanted you to hear it from me: Thursday's session is just the two leads, because we're working out the budget split first. I'll bring you the draft before anything is final.\"",
            "rio": "\"Quería que te enteraras por mí: la reunión del jueves es solo con los dos responsables, porque primero vamos a definir el reparto del presupuesto. Te paso el borrador antes de que haya algo cerrado.\"",
            "es": "\"Quería que lo supieras por mí: la reunión del jueves es solo con los dos responsables, porque primero vamos a cerrar el reparto del presupuesto. Te enseño el borrador antes de que haya nada definitivo.\""
          },
          "why": "Hearing about an exclusion in advance, with a reason and a promise of consultation, protects affiliation and autonomy far more than finding out afterward.",
          "counter": "If you are told this, ask for the consultation to be concrete: \"Good. When will I see the draft, and how will my comments be handled?\""
        },
        {
          "title": "Checking the trigger",
          "situation": "Someone in the room has gone quiet or flared and you are not sure why.",
          "move": {
            "en": "\"Before we go on, is there something I said or did that landed badly?\"",
            "rio": "\"Antes de seguir, ¿hay algo que dije o hice que te cayó mal?\"",
            "es": "\"Antes de seguir, ¿hay algo que haya dicho o hecho que te haya sentado mal?\""
          },
          "why": "It tests your guess about the concern instead of acting on an assumption, and it gives the person a way back into the conversation.",
          "counter": "If this is asked of you and you prefer not to answer in the room, name a time: \"Not now. Let's talk after the meeting.\""
        }
      ],
      "fieldDrills": [
        {
          "title": "The room concern scan",
          "task": "Before your next meeting with three or more people, write each person's and each faction's most likely concern to be hit, and by what: agenda, invitations, seating or order of speakers. Make one change to prevent the likeliest hit. Afterward, note which predictions came true."
        },
        {
          "title": "One public merit line",
          "task": "In your next disagreement involving several people, name one real merit in the other side's view aloud, in front of your own side, and in the same breath state your position. Watch whether the other side's next contribution is shorter or longer than before, and whether your own side reacts."
        },
        {
          "title": "The emergency plan",
          "task": "For the next tense group meeting on your calendar, write three lines in advance: who will call a break and with what words, what you will say to the person most likely to flare, and what you will do if someone walks out. Keep the card with you and note afterward which line you used."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "The long game",
        "intro": "Each scene unfolds over time. Pick the rule, the reading or the counter that fits Part 4.",
        "items": [
          {
            "scene": "A procurement committee has argued for six hours. At seven in the evening, an exhausted vendor representative says they will accept your terms just to finish. Your team is ready to sign. The deal will need the vendor's cooperation for three years of implementation.",
            "options": [
              "Sign now while they are willing",
              "Propose sleeping on the final terms and signing in the morning",
              "Add one more concession request while they are tired"
            ],
            "answer": 1,
            "why": "An agreement that one party feels was extracted by exhaustion is often reopened or quietly undermined, and this one depends on years of cooperation. Sleeping on it tests whether the deal survives a rested reading. Signing now or squeezing further trades durability for a few hours."
          },
          {
            "scene": "A manager who has studied influence for years notices that they now read their own team members' needs and hooks in every meeting, plan small steering moves with peers, and feel faint contempt for colleagues who are easy to persuade.",
            "options": [
              "This is the skill maturing",
              "This is the handler's code in action",
              "These are markers of operator drift"
            ],
            "answer": 2,
            "why": "Reading everyone, including partners, as subjects is generalization; contempt for easy targets is one of the drift markers. Both cost effectiveness with people the manager needs as allies. The handler's code concerns care for a subject one is responsible for, which is the opposite of this pattern."
          },
          {
            "scene": "A mentor in your professional association has become your only source of introductions, advice on your career and reassurance when you doubt yourself. Lately they have been pointing out, often, how limited your current job is, and describing a new venture of theirs as the way ahead.",
            "options": [
              "Fostered dependence and awakened discontent",
              "A normal mentoring relationship",
              "Protective authority used as the code intends"
            ],
            "answer": 0,
            "why": "A single source for several needs, plus a new dissatisfaction whose way out runs through that person, matches two long-game patterns. The counter is structural: add other sources, date the discontent, and test their account with people who have no stake. A mentor using protective authority would not route your future through their venture."
          },
          {
            "scene": "A handler has run a source for four years. The source is now more senior and has new access, but the handler still runs meetings the same way, makes the same requests and uses the same reassurances that worked in the first year. The source has started missing meetings.",
            "options": [
              "Keep pace with the subject's development",
              "Have backup plans three deep",
              "Commit everything to memory"
            ],
            "answer": 0,
            "why": "The code requires the relationship to change as the subject does. A senior source treated like a new recruit feels unseen and drifts away, which the missed meetings suggest. Backup plans and memorization are other lines of the code and do not answer what has gone wrong here."
          },
          {
            "scene": "A friend group has been recruited into a sales scheme. The person above them runs frequent calls that leave everyone anxious about their numbers and then relieved by encouragement. One friend asks you whether something is wrong, since no single call seemed manipulative.",
            "options": [
              "Nothing is wrong if no call was manipulative",
              "Log the arc of feelings across calls and read it monthly",
              "Confront the recruiter on the next call"
            ],
            "answer": 1,
            "why": "Mood sculpting shows in the arc, not in any one call. Logging the state before and after each interaction and reviewing the log over weeks makes the pattern visible. Judging call by call misses it, and a confrontation without evidence is easily turned back on the friend."
          }
        ]
      },
      "scripts": [
        {
          "title": "Sleep on the final terms",
          "situation": "A tired party is ready to agree to a deal that must last.",
          "move": {
            "en": "\"We're close. Let's sleep on the final terms and sign at nine tomorrow, so everyone signs something they're glad to have signed.\"",
            "rio": "\"Estamos cerca. Consultémoslo con la almohada y firmemos mañana a las nueve, así todos firman algo de lo que después no se arrepienten.\"",
            "es": "\"Estamos cerca. Vamos a consultarlo con la almohada y firmamos mañana a las nueve, para que todos firmen algo de lo que luego no se arrepientan.\""
          },
          "why": "It protects the agreement's durability and your reputation in a repeated game, at the cost of a few hours.",
          "counter": "If someone pushes you to sign tired, use the same line yourself; a party that refuses a night's delay on a long agreement is telling you something."
        },
        {
          "title": "Treating hesitation as information",
          "situation": "You are confident an outcome is good for someone and feel the urge to steer past their hesitation.",
          "move": {
            "en": "\"You seem unsure. What's giving you pause? I'd rather hear it now than have you carry it into the project.\"",
            "rio": "\"Te noto con dudas. ¿Qué es lo que te frena? Prefiero escucharlo ahora y no que lo arrastres al proyecto.\"",
            "es": "\"Te noto con dudas. ¿Qué es lo que te frena? Prefiero oírlo ahora a que lo arrastres al proyecto.\""
          },
          "why": "It answers the hesitation instead of steering around it, which prevents the later backlash that a bypassed objection produces.",
          "counter": "If your hesitation is being steered around, name it and slow the pace: \"I have a concern I want answered before we go further.\""
        },
        {
          "title": "Adding a second source",
          "situation": "You notice one person has become your only source for advice or reassurance on something important.",
          "move": {
            "en": "\"This is helpful. I'm going to run it past a couple of other people before I decide.\"",
            "rio": "\"Me sirve mucho. Lo voy a consultar con un par de personas más antes de decidir.\"",
            "es": "\"Me ayuda mucho. Voy a consultarlo con un par de personas más antes de decidir.\""
          },
          "why": "It breaks a fostered dependence without confrontation and tests the person's reaction; someone running a long game often resists the second opinion.",
          "counter": "If someone says this to you, encourage it; a protégé who checks your advice elsewhere is more durable than one who depends on you alone."
        }
      ]
    }
  },
  "Bk6": {
    "P1": {
      "drill": {
        "title": "Which section, and is it written well?",
        "intro": "Each scene gives you something you noticed or prepared for a recurring room. Choose where it belongs in the room file, or which version of the entry will still be useful in three months.",
        "items": [
          {
            "scene": "In the monthly operations review, with eight people around the table, you notice for the third meeting running that the regional director looks at the finance lead before answering any question about headcount, and that the finance lead answers first whenever the director hesitates. Nobody has ever mentioned it.",
            "options": [
              "Codex counters",
              "Room read",
              "Walk-away lines"
            ],
            "answer": 1,
            "why": "This is an observation about the floor: who defers to whom and where a decision may really sit. It belongs in the room read, dated and marked observed. It is not yet a tactic, so it has no codex entry, and it says nothing about your alternatives if the room fails."
          },
          {
            "scene": "You write two versions of an entry about a homeowners' association board. Version one: 'The treasurer is controlling and hides the numbers.' Version two: 'May 3 and June 7: treasurer circulated the budget at the meeting, not before; questions were deferred to next month both times.'",
            "options": [
              "Version one, because it is shorter",
              "Either, they say the same thing",
              "Version two, because it is dated behavior that can be checked"
            ],
            "answer": 2,
            "why": "Version two records behavior with dates, can be falsified (send the budget early and see what happens) and can be named later without accusation. Version one is a verdict about a person; it will bend every later observation toward itself and cannot be said aloud in the room."
          },
          {
            "scene": "Every time your company's engineering and sales leads meet, sales opens with a customer story and engineering answers by asking for a timeline and a risk estimate. You report partly to each, and you are drafting how to present a shared tool that both groups must agree to fund.",
            "options": [
              "Broker scripts",
              "Named patterns",
              "Room read only"
            ],
            "answer": 0,
            "why": "You are rendering one proposal in two groups' currencies, which is the broker script: the risk-and-timeline version for engineering, the customer version for sales, with words that need defining marked. The groups' differing currencies might also be noted in the read, but the work itself is a script."
          },
          {
            "scene": "In a family group chat about a parent's care, whenever cost comes up, one sibling messages you privately to complain about another sibling's share. You end up raising the complaint in the group on their behalf, the other sibling answers you rather than them, and the chat goes quiet for a week.",
            "options": [
              "Codex counters",
              "Named patterns",
              "Broker scripts"
            ],
            "answer": 1,
            "why": "This is a circuit no single person owns: complaint to you, you carry it to the group, the third sibling reacts. It is a triangle and belongs in named patterns, written as a sequence with your own part in it, which is the cheapest part to change."
          },
          {
            "scene": "Before a supplier negotiation with three of your company's divisions at the table, you write: 'If the three divisions can't agree a volume commitment by the 30th, we contract our division's share separately and revisit the joint deal next year.'",
            "options": [
              "Walk-away lines",
              "Codex counters",
              "The page before the room"
            ],
            "answer": 0,
            "why": "It states what you will do if the room produces nothing, in a room with several parties, in words you can say. That is a walk-away line. It may be copied onto the page for a specific meeting, but its home is section five, where it survives from meeting to meeting."
          },
          {
            "scene": "Your page for tomorrow's budget meeting has grown to four pages overnight: every question you think anyone might ask, a planned answer to each, the order in which you expect people to speak, and a scripted closing summary you intend to read out before the vote.",
            "options": [
              "Good: the more prepared, the better",
              "Too long: it scripts the meeting instead of preparing for it",
              "Too long: move it all into the room read"
            ],
            "answer": 1,
            "why": "The page is meant to be read in two minutes before you walk in: outcome, intelligence, process, language and the room check. Four pages predicting the order of speakers is a script, and a script makes you brittle when the room goes somewhere else. The standing material belongs in the file, not the page."
          }
        ]
      },
      "fieldDrills": [
        {
          "title": "Open the first room file",
          "task": "Choose the recurring room with the most at stake for you in the next two weeks. Open a file with the five sections and fill each from what you already know, marking every entry observed or inferred and adding a falsifier to each inference. Write the walk-away lines first, since they are the hardest. Date the file."
        },
        {
          "title": "Page, room, map",
          "task": "Before one meeting this week, fill a one-page plan: outcome, intelligence, process, language and the four frame-audit questions. Within three hours after it, draw the map: floor, real conversation, pattern, frame shifts, tactics and counters. Move at least two items from the map into the room file."
        },
        {
          "title": "A file in your personal life",
          "task": "Open a second file for a group decision outside work: an inheritance, a shared property, a neighborhood dispute, a family plan. Fill the five sections. Note one way this room differs from your work rooms in who decides and in which logic people argue."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Clean exit or rope pulled?",
        "intro": "Each scene puts covert pressure on you, usually in front of other people. Choose the reply that drops the rope: it keeps your position, takes no counter-tactic and leaves the room a next step.",
        "items": [
          {
            "scene": "In a project status meeting with five people present, a senior colleague turns to you and says, smiling: 'Well, if anyone can explain why this is late, it's you, since you're our expert on delays.' A couple of people laugh, and the room waits to see what you do.",
            "options": [
              "'That's not fair, and you know the delay came from your team.'",
              "A short pause, then: 'The delay's on the vendor's side. I'll have a revised date by Thursday.'",
              "Laugh along and change the subject."
            ],
            "answer": 1,
            "why": "The joke is built to make you defend yourself or strike back. The pause lets it hang, and the reply answers only the substance with a date. The first pulls the rope and costs your colleague face in public; the third withdraws and lets the label stand."
          },
          {
            "scene": "Four cousins are on a video call about whether to sell the lake cabin their grandmother left them. When you say you want a second valuation first, one cousin says: 'After all the years I handled the repairs, I'd think you'd at least back me on this.' The others go quiet.",
            "options": [
              "'You did handle them, and I'm grateful. I'm still not ready to set a price before the second valuation.'",
              "'I paid my share too, and I can show you the receipts.'",
              "'Fine, whatever you all decide.'"
            ],
            "answer": 0,
            "why": "The score-keeping lever asks you to treat a past favor as a present debt. The clean exit acknowledges the true part and leaves the answer unchanged. Listing your own contributions starts the contest the lever wanted, and giving in is the outcome it was built to produce."
          },
          {
            "scene": "A software vendor is on a call with your whole procurement team, and the revised figures arrived only this morning. Near the end, the account manager says: 'If we don't have your signature by four today, the pricing goes away and we'll have to move you to next quarter's schedule.'",
            "options": [
              "'Then we'll walk. We have other vendors.'",
              "'Okay, we'll sign.'",
              "'I notice we're being asked to sign before the revised figures are checked. We'll review tonight and confirm by ten tomorrow.'"
            ],
            "answer": 2,
            "why": "Naming the urgency neutrally and setting your own time drops the rope while keeping the deal alive. Threatening to walk is a counter-pressure that escalates the contest, and signing gives the deadline what it was built to extract, before you know whether it was real."
          },
          {
            "scene": "On Monday you confirmed by email that you would deliver a draft on Tuesday. In Wednesday's team meeting your manager says: 'I know we said the draft for Tuesday, but leadership actually meant the full client deck, so we're behind.' Everyone at the table looks at you.",
            "options": [
              "'Monday's email locked the draft for Tuesday. If we're expanding to the full deck, delivery moves to Thursday. Which do you prefer?'",
              "'That's moving the goalposts, and it's the third time this month.'",
              "'Sure, I'll stay late and get it done.'"
            ],
            "answer": 0,
            "why": "The clean exit moves the matter onto the record and offers a choice instead of a standoff. Naming the goalpost shift as a charge in front of the team costs your manager face and invites defense, and staying late rewards the shift and teaches the room it works."
          },
          {
            "scene": "While preparing a summary for the steering committee, a colleague stops by your desk and says quietly: 'Just between us, leave the compliance exception off the summary so we don't spook the committee.' Two other colleagues on the project will see the summary before it goes out.",
            "options": [
              "Leave it off this once and raise it next month.",
              "'I'm not comfortable leaving a material exception off. I'll include it neutrally with our mitigation note,' and follow up in writing.",
              "Forward the request to the committee chair with a note about your colleague's ethics."
            ],
            "answer": 1,
            "why": "Off-record pressure depends on staying off the record. The clean exit declines without accusation and puts the matter in writing neutrally. Complying makes you part of the omission, and the forward attacks the person rather than refusing the game, which turns a process issue into a feud."
          },
          {
            "scene": "In the team meeting, ownership of the monthly report comes up and the room falls silent, as it has every month since you started covering it four months ago. People look at their screens. After a few seconds, the chair looks directly at you.",
            "options": [
              "'I'll take it again, no problem.'",
              "Say nothing and let the report slip without warning anyone.",
              "'I've covered it the last four months and I'm stepping back this cycle. Who's taking it for the 30th?'"
            ],
            "answer": 2,
            "why": "The silence is a pattern that keeps you overfunctioning. Changing only your own part, with a date and a question, gives the room a next step without lecturing anyone. Taking it again keeps the circuit running, and letting it slip silently is withdrawal, which costs you when the report is missed."
          }
        ]
      },
      "scripts": [
        {
          "title": "Flattery followed by a lopsided ask",
          "situation": "A colleague praises you in front of others and then asks you to take on their work tonight.",
          "move": {
            "en": "Thanks for saying that. I can't take the audit on tonight. Let's look at priorities together tomorrow at ten.",
            "rio": "Gracias por decirlo. Hoy a la noche no puedo agarrar la auditoría. Mañana a las diez vemos juntos las prioridades.",
            "es": "Gracias por decirlo. Esta noche no puedo hacerme cargo de la auditoría. Mañana a las diez vemos juntos las prioridades."
          },
          "why": "It accepts the compliment, which removes the lever's leverage, and declines the ask without a reason to argue with, while offering a time so the room sees a next step.",
          "counter": "If your praise is met with thanks and a decline, drop the lever and make the plain request: say what you need, by when, and why."
        },
        {
          "title": "Shifting the goalposts",
          "situation": "Someone redefines a deliverable after it was agreed, in front of the team.",
          "move": {
            "en": "Monday's email locked the draft for Tuesday. If we're expanding to the full deck, delivery moves to Thursday. Which do you prefer?",
            "rio": "En el mail del lunes quedamos en el borrador para el martes. Si ahora es la presentación completa, la entrega pasa al jueves. ¿Qué preferís?",
            "es": "En el correo del lunes quedamos en el borrador para el martes. Si ahora es la presentación completa, la entrega pasa al jueves. ¿Qué prefieres?"
          },
          "why": "It points to the record rather than to the person, and turns a covert shift into an open choice with a visible cost.",
          "counter": "If you need the scope change, own it openly and offer something for the extra work instead of presenting it as what was always meant."
        },
        {
          "title": "Manufactured urgency",
          "situation": "A counterpart imposes a same-day deadline on a decision that needs checking.",
          "move": {
            "en": "I notice we're being asked to sign off before the revised figures are checked. I'll review tonight and confirm by ten tomorrow.",
            "rio": "Noto que nos están pidiendo firmar antes de revisar los números corregidos. Los reviso esta noche y te confirmo mañana a las diez.",
            "es": "Veo que se nos pide firmar antes de revisar las cifras corregidas. Las reviso esta noche y te confirmo mañana a las diez."
          },
          "why": "Naming the urgency neutrally takes away its sting, and setting your own time shows you are still engaged with the substance.",
          "counter": "If your deadline is named and replaced, either show why it is real or let it go; pressing harder on a named deadline looks like pressure."
        },
        {
          "title": "Score-keeping",
          "situation": "Someone reminds you of past help to get agreement now, with others listening.",
          "move": {
            "en": "I appreciate your help last month, and I'm still not able to take on the weekend work this week.",
            "rio": "Te agradezco la mano que me diste el mes pasado, y aun así esta semana no puedo sumar el trabajo del finde.",
            "es": "Te agradezco la ayuda del mes pasado, y aun así esta semana no puedo asumir el trabajo del fin de semana."
          },
          "why": "Acknowledging the true part means the exit cannot be painted as ingratitude, and keeping the answer unchanged shows the favor is not a debt.",
          "counter": "If you want something in return for real help, ask for it plainly as a trade on its own terms, not as a debt the other person owes."
        },
        {
          "title": "Off-record pressure",
          "situation": "A colleague asks you to leave something material out of a report.",
          "move": {
            "en": "I'm not comfortable leaving a material exception off the record. I'll include it neutrally with our mitigation note and follow up in writing.",
            "rio": "No me siento cómodo dejando afuera una excepción importante. La incluyo de forma neutral con la nota de mitigación y te lo confirmo por escrito.",
            "es": "No me siento cómodo dejando fuera una excepción importante. La incluyo de forma neutral con la nota de mitigación y te lo confirmo por escrito."
          },
          "why": "Covert pressure needs to stay off the record; declining without accusation and moving to writing removes the ground it stands on.",
          "counter": "If a colleague moves your request to writing, stop asking privately; raise the concern about presentation openly with the people who decide."
        }
      ],
      "fieldDrills": [
        {
          "title": "The deck, rewritten",
          "task": "Work through the five clean exits daily until each comes without reading. Then rewrite each for one of your room files, in the register you would use with those people. Say each aloud. Mark the exit you are least likely to manage under pressure; that one goes first in your next rehearsal."
        },
        {
          "title": "A ten-minute room",
          "task": "Recruit two people. Give one a secret brief to use five codex tactics on you (guilt, a false deadline, an insult as a joke, a false anchor, shaming) and the other a brief to waver as your ally. Run ten minutes on a real room from your Toolkit, record it, and score relaxed body, no defensive replies, two tactics named neutrally and one no-sell boundary."
        },
        {
          "title": "One live slack rope",
          "task": "This week, when a covert push arrives in a room with others present, run the three steps: name it silently, treat it as a bid for a reaction, then answer with a no-sell boundary or a neutral naming. Write the exact exchange, what the room saw and whether the push came back."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "From the chair",
        "intro": "Each scene puts you in or near the chair of a meeting. Choose the move that fits the stage the room is in, or the process question that counters a chair used against you.",
        "items": [
          {
            "scene": "You chair a cross-department meeting on how next quarter's shared budget will be split. People arrive still talking about last month's overspend, and the operations lead connects to the screen and opens a spreadsheet of past costs before you have said anything at all.",
            "options": [
              "Let operations present first, since they came prepared.",
              "'Before we start: we're here to agree how next quarter's budget is split, not to settle last month. I'd like one decision today, the split criteria. Does anyone see today's purpose differently?'",
              "'Let's go around the room and hear everyone's view first.'"
            ],
            "answer": 1,
            "why": "A room without a stated frame gets framed by whoever speaks first and most confidently. Setting and testing the frame before the first item sets the purpose and the decision you aim for. Letting operations go first hands them the frame, and a go-around without a frame opens the room before it knows what it is for."
          },
          {
            "scene": "You chair a meeting about closing a regional office. One director keeps saying the numbers are clear and the office loses money every year. Another keeps saying, 'We are not a company that walks out on a town that built us.' Both are getting louder, and neither is answering the other.",
            "options": [
              "Bring more data on the office's costs.",
              "Call a vote to end the stalemate.",
              "'We've looked hard at the costs. Can we take ten minutes on what we'd want to say about this decision in five years, to the people there?'"
            ],
            "answer": 2,
            "why": "The directors are arguing in different logics: consequences and appropriateness. More data answers only the first, and a vote leaves the second unheard and resentful. Moving the room into the logic it has neglected gives the appropriateness speaker an answer in their own terms."
          },
          {
            "scene": "You have offered to chair a family meeting about dividing your grandmother's belongings among her children and grandchildren. The last time the family met about her estate, it ended with two cousins leaving early and not speaking for months. Everyone is now on the call, waiting for you to begin.",
            "options": [
              "'This will be uncomfortable for all of us, and that's normal. Can we agree that each of us speaks for ourselves, anyone can say when something lands badly, and nothing gets decided tonight that we haven't all heard?'",
              "Start with the list of items and go one by one.",
              "'Let's keep this positive and avoid bringing up the past.'"
            ],
            "answer": 0,
            "why": "A hard room needs guidelines in its frame and the discomfort named as expected. Going straight to the list skips both, and a rule to stay positive asks people to suppress what they will say anyway, usually at the worst moment."
          },
          {
            "scene": "Near the end of a project meeting, after forty minutes in which mostly three people spoke, the most senior person says, 'I think the sense of the room is that we go with option B,' and begins gathering papers. Two people who argued for option A last week say nothing.",
            "options": [
              "Accept it; the senior person read the room.",
              "'Can we read the decisions back before we close, so we're all taking away the same thing? I'm not sure everyone has weighed in on B.'",
              "Email the team afterward saying the decision was railroaded."
            ],
            "answer": 1,
            "why": "A 'sense of the room' that nobody voted on is one of the chair's levers. A calm request for a read-back asks only for fairness of process, which makes it hard to refuse in front of the room. Accepting lets an invented consensus stand, and the email moves the dispute out of the room and into a grievance."
          },
          {
            "scene": "You chair your team's weekly meeting. Looking back over a month, you notice that you usually announce what has been decided and ask for questions at the end. People nod, nobody objects, and then implementation drags for weeks while the same concerns surface in side conversations.",
            "options": [
              "Build a first response into the agenda: state the proposal, then ask, 'Tell me what would make this unworkable,' before deciding.",
              "Announce decisions more forcefully.",
              "Stop chairing and let someone else run it."
            ],
            "answer": 0,
            "why": "A forcing chair skips the first response, the stage where people decide whether the issue is theirs. Inviting objections to a stated proposal keeps your direction while letting the room join it. More force deepens the problem, and handing off the chair avoids learning the stage you skip."
          },
          {
            "scene": "At a neighborhood association meeting called to vote on a new parking rule, the regular secretary is away. The person who volunteers 'just to take notes' is the neighbor who has opposed the rule for months and who will send the minutes to all two hundred households.",
            "options": [
              "Thank them and move on; notes are a chore.",
              "Object that they are biased.",
              "Propose that decisions be read back and agreed at the end, and that the notes go out within a day for corrections."
            ],
            "answer": 2,
            "why": "Whoever writes the record holds one of the most powerful seats in the room, because the record outlives the meeting. A read-back and a correction window neutralize the role without accusing anyone. Ignoring it hands over the record; objecting to bias attacks the person and looks petty."
          }
        ]
      },
      "scripts": [
        {
          "title": "Setting and testing the frame",
          "situation": "Opening a meeting you chair, before the first agenda item.",
          "move": {
            "en": "We're halfway to the deadline with plenty of data and no decision. I'd like us to leave today with one decision: the criteria for the split. Does anyone see today's purpose differently?",
            "rio": "Estamos a mitad de camino del plazo, con muchos datos y ninguna decisión. Me gustaría que hoy salgamos con una sola: los criterios para el reparto. ¿Alguien ve distinto el objetivo de hoy?",
            "es": "Estamos a mitad de plazo, con muchos datos y ninguna decisión. Me gustaría que hoy saliéramos con una: los criterios del reparto. ¿Alguien ve de otra forma el objetivo de hoy?"
          },
          "why": "A stated frame stops each member acting on a different guess about the meeting, and the test lets the room adjust it, so the room defends the frame instead of fighting it.",
          "counter": "If someone else frames a meeting in a way that settles your question in advance, test it aloud: 'Before we go on, can I check that we're deciding this today and not just hearing it?'"
        },
        {
          "title": "Guidelines for a hard room",
          "situation": "Opening a meeting where the topic is painful: layoffs, an inheritance, an assessment some cannot afford.",
          "move": {
            "en": "This is going to be uncomfortable for all of us, and that's normal. Can we agree three things: each of us speaks for ourselves, anyone can say when something lands badly, and nothing gets decided tonight that we haven't all heard?",
            "rio": "Esto va a ser incómodo para todos, y está bien que lo sea. ¿Podemos acordar tres cosas? Que cada uno hable por sí mismo, que cualquiera pueda decir si algo le cayó mal, y que esta noche no se decida nada que no hayamos escuchado todos.",
            "es": "Esto va a ser incómodo para todos, y es normal. ¿Podemos acordar tres cosas? Que cada uno hable por sí mismo, que cualquiera pueda decir si algo le ha sentado mal, y que esta noche no se decida nada que no hayamos oído todos."
          },
          "why": "Naming the discomfort as expected removes the shame of feeling it, and explicit guidelines give the chair something to point to when someone breaks them.",
          "counter": "If guidelines are used to silence one side, for instance 'no bringing up the past' when the past is the issue, ask that the guidelines apply to how things are said, not to what may be said."
        },
        {
          "title": "Moving a room into the other logic",
          "situation": "A group stalls with some members arguing costs and others arguing what kind of people or company they are.",
          "move": {
            "en": "We've looked hard at the costs. Can we take ten minutes on what we'd want to be able to say about this decision in five years?",
            "rio": "Ya miramos bien los costos. ¿Podemos tomarnos diez minutos para pensar qué nos gustaría poder decir de esta decisión dentro de cinco años?",
            "es": "Ya hemos mirado bien los costes. ¿Podemos dedicar diez minutos a pensar qué nos gustaría poder decir de esta decisión dentro de cinco años?"
          },
          "why": "A room divided across the two logics is not moved by a better argument in either one; answering the neglected logic shows those speakers they have been heard.",
          "counter": "If an appeal to identity is used to shut down a cost question, answer in both logics: 'I agree that's who we are. I also need us to see what it costs, so we can do it well.'"
        },
        {
          "title": "The read-back",
          "situation": "A meeting is about to close on a decision that some members may remember differently.",
          "move": {
            "en": "Before we close, can we read the decisions back, with an owner and a date for each, so we're all taking away the same thing?",
            "rio": "Antes de cerrar, ¿repasamos las decisiones, con un responsable y una fecha para cada una, así nos llevamos todos lo mismo?",
            "es": "Antes de cerrar, ¿repasamos las decisiones, con un responsable y una fecha para cada una, para que todos nos llevemos lo mismo?"
          },
          "why": "A read-back fixes the record in the room, before anyone writes a version alone, and catches decisions people remember differently while they can still be corrected.",
          "counter": "If you hold the record and someone asks for a read-back, do it gladly; resisting it tells the room the record is a lever."
        },
        {
          "title": "Hearing from the quiet",
          "situation": "A chair is about to call a decision after only the most senior or vocal members have spoken.",
          "move": {
            "en": "Before we call it, can we hear from the people who haven't spoken yet?",
            "rio": "Antes de definir, ¿podemos escuchar a los que todavía no hablaron?",
            "es": "Antes de decidir, ¿podemos escuchar a quienes todavía no han hablado?"
          },
          "why": "It asks only for fairness of process, which makes it hard to refuse in front of the room, and it can surface the silent decider or the objection that would have sunk implementation.",
          "counter": "If you are chairing and this is asked to stall a decision, agree, set a time limit and keep the decision on the agenda: 'Yes, two minutes each, and then we decide.'"
        }
      ],
      "fieldDrills": [
        {
          "title": "Chair the full sequence",
          "task": "Chair one low-stakes meeting with all eight stages written on your page: the frame and its test, the first decision you will aim for, how you will open it out, the read-back and a two-minute review of the process at the end. Afterward, note which stage you were tempted to skip."
        },
        {
          "title": "Listen for the two logics",
          "task": "In two meetings this week, one at work and one in your personal life, write down each speaker's main argument and mark it consequences or appropriateness. Note whether anyone answered across logics. In the next meeting where you speak, answer one person deliberately in their own logic and record the response."
        },
        {
          "title": "Watch the chair",
          "task": "In a meeting someone else chairs, record the process moves: where the contested item sat on the agenda, who was called on first, how the decision was called, who wrote the record. Write the process question you would have asked, and at which moment."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Reviewing the room",
        "intro": "Each scene is a review, a log entry or a pattern across entries. Choose the reading or the next step that keeps the review honest.",
        "items": [
          {
            "scene": "Your proposal passed at the quarterly budget meeting, by one vote. In your review that evening you write: 'Worked well. Keep doing the same.' You had skipped the page before the room, improvised the whole meeting, and are not sure why the deciding member voted with you.",
            "options": [
              "Fine: the outcome shows the moves were right.",
              "Outcome bias: separate what you chose and why from how it turned out, and find which choice actually produced the result.",
              "Skip the review, since nothing went wrong."
            ],
            "answer": 1,
            "why": "A good result does not prove good moves. The review's job is to separate the decision from the outcome; reviewing a success is also where you learn which of your choices you can repeat. Skipping the review of successes throws away the more useful half of the evidence."
          },
          {
            "scene": "Reviewing a vendor-selection meeting, you reach the 'why was there a difference' question. Your lines landed and you delivered them calmly, but the decision went the other way: the person you had read as the decider deferred, at the key moment, to a colleague you had not read as important.",
            "options": [
              "Your read was wrong",
              "Your move was wrong",
              "Your execution failed"
            ],
            "answer": 0,
            "why": "The difference came from misreading the floor, not from choosing or delivering the wrong line. The fix goes into the room read, with a new hypothesis about who decides and a falsifier for it. Rewriting your lines, or practicing their delivery, would fix the wrong thing."
          },
          {
            "scene": "In your monthly read, you sort three months of post-mortem entries by module. Your counter-moves in January were mostly one sentence. By March most run to three or four sentences, and nearly all now include the reason you cannot do what was asked.",
            "options": [
              "Normal: rooms got harder",
              "Drift: reasons creeping back into your boundaries",
              "A sign the log is too detailed"
            ],
            "answer": 1,
            "why": "Counters lengthening with reasons is one of the clearest drift signs: each reason gives the other side something to argue with, and the one-reason rule has eroded without a decision. It shows only across many entries, which is why the monthly read exists."
          },
          {
            "scene": "After a hard family video call about whether to sell a shared cabin, during which one cousin reminded everyone of the repairs they had paid for, you open the post-mortem log and write the whole entry in one line: 'My cousin was manipulative and selfish as usual.'",
            "options": [
              "A useful entry: it records the pattern.",
              "Rewrite it: the signal in exact words, what you said, the temptation you felt and the module you used, with the outcome on a separate line.",
              "Drop the entry: family rooms are too personal to log."
            ],
            "answer": 1,
            "why": "A verdict about a person is not an entry. The log needs the signal in words, your counter in words and your temptation, so that patterns across entries can be seen and checked. Personal rooms are exactly where unexamined drift does the most damage."
          },
          {
            "scene": "Your team's retrospective on a late product launch opens with the manager saying, 'Let's understand why the launch slipped.' Twenty minutes in, every question has been about one engineer's estimates, and the engineer has stopped answering in more than a few words.",
            "options": [
              "'Before we get to causes, can we agree the timeline? And could each of us start with what we'd do differently ourselves?'",
              "Defend the engineer by pointing to the manager's late approvals.",
              "Stay quiet; retrospectives are for venting."
            ],
            "answer": 0,
            "why": "A review whose 'why' has one answer, and that answer is a person, is a blame session using the review's form. Asking for the review's own rules, timeline first and self first, counters it without accusation. Defending by counter-blaming joins the game."
          },
          {
            "scene": "After a steering committee vote, you compare notes with a trusted colleague who was in the room. You read the chair as having swung the vote in the meeting; your colleague thinks the finance lead had settled it with the chair before the meeting started.",
            "options": [
              "Your read stands; you were watching closely.",
              "Average the two reads.",
              "Ask them what they saw before showing your map, record the difference, and check it against what happens at the next meeting."
            ],
            "answer": 2,
            "why": "The second reader is the cheapest correction for self-report. Getting their read before showing yours keeps it independent, and the next meeting is the test of which read was closer. Dismissing it or averaging it wastes the only outside view you have."
          }
        ]
      },
      "scripts": [
        {
          "title": "Opening a group review",
          "situation": "Facilitating a review of a project or a hard meeting with the people who were in it.",
          "move": {
            "en": "Four questions, in order: what was supposed to happen, what actually happened, why the difference, and what we keep and change. Let's agree the timeline before anyone gets to causes, and each of us starts with our own part.",
            "rio": "Cuatro preguntas, en orden: qué tenía que pasar, qué pasó de verdad, por qué la diferencia, y qué mantenemos y qué cambiamos. Primero acordemos la secuencia de lo que pasó antes de ir a las causas, y cada uno arranca por su propia parte.",
            "es": "Cuatro preguntas, por orden: qué tenía que pasar, qué pasó en realidad, por qué la diferencia, y qué mantenemos y qué cambiamos. Primero pongámonos de acuerdo en la secuencia de lo ocurrido antes de hablar de causas, y que cada uno empiece por su propia parte."
          },
          "why": "A fixed sequence stops the review jumping to blame, and starting with one's own part makes it safe for others to name theirs.",
          "counter": "If a review is being steered toward one person, ask for this sequence by name; it is hard to refuse the review's own rules."
        },
        {
          "title": "Asking the second reader",
          "situation": "Checking your read of a meeting with a trusted colleague who was there.",
          "move": {
            "en": "Before I tell you what I saw, what did you see in there? Who do you think actually decided?",
            "rio": "Antes de decirte lo que vi yo, ¿qué viste vos? ¿Quién te parece que decidió en realidad?",
            "es": "Antes de contarte lo que vi yo, ¿qué viste tú? ¿Quién crees que decidió de verdad?"
          },
          "why": "Asking first keeps the second read independent; once you share yours, the other person tends to confirm it.",
          "counter": "If someone asks for your read to recruit you to theirs, give yours plainly and ask what would show either of you wrong."
        },
        {
          "title": "Declining a blame session",
          "situation": "A retrospective is turning into a case against one person.",
          "move": {
            "en": "Before we go further on causes, can we lay out the timeline together? I'll start with what I'd do differently.",
            "rio": "Antes de seguir con las causas, ¿armamos juntos la secuencia de lo que pasó? Arranco yo con lo que haría distinto.",
            "es": "Antes de seguir con las causas, ¿reconstruimos juntos la secuencia de lo que pasó? Empiezo yo con lo que haría de otra manera."
          },
          "why": "It invokes the review's own rules and models them, which shifts the room from judging one person to examining the sequence, without accusing the facilitator.",
          "counter": "If you are running a review and someone asks for the timeline first, agree; resisting it signals the conclusion was settled in advance."
        }
      ]
    }
  }
};
