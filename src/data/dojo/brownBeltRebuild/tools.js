// Practice tools per Brown Belt part: drills, scripts (three registers) and field drills.
export const BROWN_PART_TOOLS = {
  "Br1": {
    "P1": {
      "drill": {
        "title": "Which face-work move?",
        "intro": "Each scene puts someone's face at stake. Pick the move that delivers the content, or declines the pressure, while keeping the encounter workable.",
        "items": [
          {
            "scene": "In a client meeting, a senior partner tells the client that the regulatory filing is due on the 30th. You are certain it is due on the 14th; the 30th is the comment deadline. The client is writing the date down. The partner has led this account for six years and the client defers to her.",
            "options": [
              "Say plainly: \"That's wrong, it's the 14th.\"",
              "Ask: \"Is the 30th the comment deadline? I have the filing itself on the 14th.\"",
              "Say nothing and email the partner afterward"
            ],
            "answer": 1,
            "why": "The question delivers the correct date in the room, before the client leaves with the wrong one, and lets the partner be the one who confirms it. The plain correction gets the date right and costs her face before the client. Silence protects her face and lets the error stand, which is avoidance run against the client's interests and your own."
          },
          {
            "scene": "At a family lunch, a cousin apologizes for the third time for missing the dinner you organized last month. Each time you have said \"Don't worry about it\" and moved on, and each time the apology comes back a little longer. The others at the table are starting to look uncomfortable.",
            "options": [
              "Say \"Don't worry about it\" again and change the subject",
              "Tell them it did hurt, so the apology can be complete",
              "Accept once, clearly: \"Thanks for saying it. We're good, really. Let's drop it.\""
            ],
            "answer": 2,
            "why": "The over-apology loop runs because the offender suspects the acceptance was grudging. A clear, explicit acceptance completes the interchange and lets them stop. Repeating the vague reply keeps the loop going. Reopening the grievance in front of the table turns a closing move into a new challenge."
          },
          {
            "scene": "In a project review with the director present, a peer says, smiling, \"Great to see you've found time for this project.\" You have in fact been working on it all week, and the draft is already in the shared folder. A couple of people laugh.",
            "options": [
              "Neutral restatement: \"I've been on it since Monday. The draft is in the shared folder.\"",
              "A comeback: \"Someone had to.\"",
              "Laugh along so you look like a good sport"
            ],
            "answer": 0,
            "why": "The dig is aggressive face-work: a point scored in front of an audience, built to leave you only a weak reply. A riposte is a gamble; if it misses, you lose more than the point. Laughing along accepts the premise. The neutral restatement gives the room the fact, takes no premise and supplies no laugh."
          },
          {
            "scene": "At a holiday dinner, your uncle announces to the table that he has told his neighbor you will set up her new computer on Saturday. You never agreed, you have plans on Saturday, and everyone turns to you. Refusing now will make your uncle look foolish in front of the family.",
            "options": [
              "Agree now to avoid embarrassing him, and cancel by text later",
              "Decline, and leave the face with him: \"I can't on Saturday. You'll want to let her know.\"",
              "Agree, and do it, since it's only one afternoon"
            ],
            "answer": 1,
            "why": "This is the considerateness trap: he staked his face so that your refusal would discredit him, and your considerateness would do the persuading. Declining calmly leaves the repair with the person who created the risk. Agreeing and cancelling later costs more face for everyone. Agreeing outright rewards the move and guarantees it returns."
          },
          {
            "scene": "On a video call, a supplier's operations manager, working in her second language, explains a delay in a long, fast answer. You did not follow whether the problem is customs or the carrier. Her director and yours are both on the call.",
            "options": [
              "\"Sorry, what do you mean?\"",
              "\"Could you repeat that more slowly?\"",
              "\"Let me check I have it: the shipment is held at customs, not by the carrier?\""
            ],
            "answer": 2,
            "why": "The face-saving check gives her the line of someone being confirmed rather than corrected, and still gets you the clarification. \"What do you mean?\" implies she was unclear in front of her director. \"More slowly\" points at her language rather than at the content, which puts her in wrong face for no gain."
          },
          {
            "scene": "Your neighbor in the flat below, passing you on the stairs the morning after a dinner you hosted, says, \"Your party sounded lively last night.\" It went past one in the morning on a weeknight. Nothing in her tone is openly hostile, she smiles, and she keeps walking down the stairs.",
            "options": [
              "Answer the hint without making her own it: \"Sorry if it carried. We'll wrap up by eleven next time.\"",
              "Thank her for the compliment",
              "Ask: \"Are you complaining about the noise?\""
            ],
            "answer": 0,
            "why": "A hint is deniable communication: she does not act as if she complained, and you are entitled to act as if you received no complaint. Answering the content while keeping the hint unofficial settles the issue with no incident. Taking it as a compliment ignores the message. Forcing her on record turns a warning into a confrontation she chose not to have."
          }
        ]
      },
      "scripts": [
        {
          "title": "Giving face on a correction",
          "situation": "A senior colleague states a wrong figure in front of people whose opinion matters to them.",
          "move": {
            "en": "Is the twelve before returns? I have the net at about eight.",
            "rio": "¿El doce es antes de devoluciones? A mí el neto me da alrededor de ocho.",
            "es": "¿El doce es antes de devoluciones? A mí el neto me sale en torno a ocho."
          },
          "why": "The question lets them catch the error themselves, so the correction becomes face given, while you still name the right figure.",
          "counter": "When someone corrects you this way, take the line they offered and fix the figure in one sentence; defending the error throws the gift away."
        },
        {
          "title": "Closing an apology",
          "situation": "Someone has apologized to you and keeps apologizing because your acceptance was not clear.",
          "move": {
            "en": "Thanks for telling me. We're fine. Let's go on.",
            "rio": "Gracias por decírmelo. Está todo bien. Sigamos.",
            "es": "Gracias por decírmelo. Está todo bien. Sigamos."
          },
          "why": "The corrective interchange ends only when the offended party accepts; a clear acceptance stops the loop and marks you as the one who closes incidents.",
          "counter": "If someone withholds acceptance to keep you apologizing, apologize once more and stop: \"I've said I'm sorry and I meant it. What do you need from me to move on?\""
        },
        {
          "title": "Answering a dig",
          "situation": "Someone scores a point on you in front of an audience.",
          "move": {
            "en": "I've been on it since Monday. The draft is in the shared folder.",
            "rio": "Estoy con eso desde el lunes. El borrador está en la carpeta compartida.",
            "es": "Llevo con ello desde el lunes. El borrador está en la carpeta compartida."
          },
          "why": "A neutral restatement accepts no premise and gives the audience no laugh, so the point is never scored.",
          "counter": "If your own remark draws a neutral restatement, the point is lost; a second dig in front of the same audience costs you more face, not less."
        },
        {
          "title": "Declining the considerateness trap",
          "situation": "Someone has promised your help to a third party so that refusing would embarrass them.",
          "move": {
            "en": "I can't help on Saturday. You'll want to let her know.",
            "rio": "El sábado no puedo ayudar. Vas a tener que avisarle.",
            "es": "El sábado no puedo ayudar. Tendrás que avisarle."
          },
          "why": "It leaves the face-repair with the person who staked their face to move you.",
          "counter": "If you staked your face and the other person declines, repair it yourself and plainly: \"Fair enough. I'll sort it out with her.\""
        },
        {
          "title": "The face-saving check",
          "situation": "A colleague or client working in their second language gives an answer you did not follow.",
          "move": {
            "en": "Let me make sure I have it: the shipment is held at customs, not by the carrier?",
            "rio": "A ver si te entendí bien: el envío está retenido en la aduana, no por el transportista, ¿no?",
            "es": "A ver si lo he entendido bien: el envío está retenido en aduanas, no por el transportista, ¿verdad?"
          },
          "why": "It gives the speaker the line of someone being confirmed, not corrected, and gets you the same clarification.",
          "counter": "When someone checks you this way, confirm or correct in one sentence and carry on; there is no need to re-explain from the start."
        }
      ],
      "fieldDrills": [
        {
          "title": "The face log",
          "task": "For seven days, after one ask, correction or critique a day, made or received, write four lines: whose line was at stake and what it claimed, the kind of threat (innocent, malicious or incidental), the face-work used (avoidance, correction or hint), and what came back. Add the version that was not used and predict how it would have landed."
        },
        {
          "title": "Watch the audience",
          "task": "In meetings and group conversations this week, note every dig, snub or considerateness trap you see, aimed at anyone. For each, write the exact words, who the audience was, and what the target did: riposte, laugh, apology or neutral restatement. At the end of the week, mark which responses cost the target the least."
        },
        {
          "title": "Two questions, two closings",
          "task": "Twice this week, correct an error with a question that lets the other person catch it, and twice close an apology with one clear acceptance. After each, write whether the content survived intact and how long the moment took compared with what you expected."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Weigh it, wrap it",
        "intro": "Each scene holds an ask, made by you or aimed at you. Score the weight, choose the strategy, or name the control being used.",
        "items": [
          {
            "scene": "You need thirty minutes of review from a director two levels above you, whom you have met twice, on a proposal going to the board next Tuesday. Distance is high, power is high, and the imposition is moderate. You are writing the email.",
            "options": [
              "Bald: \"Please review the attached before Tuesday.\"",
              "One autonomy wrap, ask whole: \"I know your week is full before the board. I'd like thirty minutes of your review on this by Monday. Could you?\"",
              "Off record: \"The board deck is getting pretty complicated this time...\""
            ],
            "answer": 1,
            "why": "A high-weight request threatens negative face, so it takes one clause acknowledging their territory and then the full ask, which survives deletion of the wrap. Bald on record reads as presumption at this power gap. The hint is deniable for both of you, so the review most likely never happens."
          },
          {
            "scene": "You have to tell a peer you have worked with for four years that their section will not go into the final client report. The decision is made. The act threatens their positive face: it implies their work did not meet the standard.",
            "options": [
              "Solidarity wrap, then the refusal: \"We've built this account together, and I want the report to carry both our names well. Your section won't go in this round.\"",
              "Autonomy wrap: \"I don't want to impose, but would it be possible to leave your section out?\"",
              "Bald: \"Your section's out.\""
            ],
            "answer": 0,
            "why": "A critique or refusal threatens positive face, so the redress that fits is affirming what you share. The autonomy wrap answers the wrong want and turns a decision into a request for permission. Bald on record costs a four-year working relationship for the sake of a few words."
          },
          {
            "scene": "At a car dealership, after a test drive, the salesperson slides a form across the desk: \"I just need a quick signature here to hold today's price. Only takes a second.\" The form is a purchase agreement with a deposit clause.",
            "options": [
              "Claiming low distance to soften the request",
              "Offering a conventional out",
              "Claiming low imposition to shrink a large commitment"
            ],
            "answer": 2,
            "why": "\"Just,\" \"quick\" and \"only a second\" claim a tiny imposition for an act that commits you to a purchase and a deposit. The control is the R in the weight. Rescore it out loud: \"This is a purchase agreement, not a hold. I'm not signing today.\""
          },
          {
            "scene": "Your manager ends a one-on-one with: \"No pressure at all, but I'll need the deck by Friday morning.\" You have two other client deadlines on Friday, the deck is a full day's work, and nobody asked whether Friday was possible. What kind of out has just been offered?",
            "options": [
              "A real out: you can simply decline",
              "A conventional out: the choice is token, and the deadline is the message",
              "Bald on record with no redress"
            ],
            "answer": 1,
            "why": "\"No pressure\" pays a token bow to your autonomy while the deadline stands. Treating it as real is still a useful move, done openly: \"You said no pressure, so I'll be straight: Friday doesn't work. I can have it Tuesday.\" Either the out becomes real or the requirement is stated plainly."
          },
          {
            "scene": "In the family group chat, your sister writes: \"Some of us have visited Mom every weekend this month.\" No one is named and nothing is asked. Two cousins reply with heart emojis. You have not visited this month, and you could go next Saturday but not Sunday.",
            "options": [
              "Apologize in the chat and promise to visit more",
              "Ignore it, since no one asked you anything",
              "Put it on record: \"Are you asking me to take next weekend? I can do Saturday.\""
            ],
            "answer": 2,
            "why": "This is an off-record request: it extracts the act while keeping deniability, and in front of an audience. Apologizing accepts a charge no one made openly. Ignoring it leaves the pressure in place. The on-record question makes her own the request at its real weight, and answers it."
          },
          {
            "scene": "In Buenos Aires, a supplier you have always addressed with vos, and who has always used vos with you, writes to you by email, a few days after one of their invoices went three weeks past due: \"Le escribo para consultarle cuándo podrá regularizar el pago pendiente.\"",
            "options": [
              "Raised distance: the switch to usted signals the relationship has turned formal over the delay",
              "Nothing: usted is standard in business email",
              "Deference: they feel lower in power than you"
            ],
            "answer": 0,
            "why": "A shift away from established vos is a move. With a long-standing informal relationship, usted here raises the distance and announces that the conversation has changed, without saying so. Reading it as routine misses the signal. Answer the payment on record, and consider staying in vos to offer the old distance back."
          }
        ]
      },
      "scripts": [
        {
          "title": "The autonomy wrap, upward",
          "situation": "Asking someone with power over you for a decision with real weight.",
          "move": {
            "en": "I know this quarter's budget is already allocated. I'd like to be considered for the senior role this cycle, based on the two audits I led. What would you need to see to support that?",
            "rio": "Sé que el presupuesto de este trimestre ya está asignado. Me gustaría que me tengan en cuenta para el puesto senior en este ciclo, por las dos auditorías que lideré. ¿Qué necesitarías ver para apoyarlo?",
            "es": "Sé que el presupuesto de este trimestre ya está asignado. Me gustaría optar al puesto senior en este ciclo, por las dos auditorías que he liderado. ¿Qué necesitarías ver para apoyarlo?"
          },
          "why": "One clause acknowledges their territory; the ask, its reason and a question about their criteria survive if the wrap is deleted.",
          "counter": "When someone asks you this way, answer the ask, not the wrap: the acknowledgment of your constraints does not oblige a yes, so state your criteria or your no."
        },
        {
          "title": "The solidarity wrap on a refusal",
          "situation": "Turning down a request from a colleague you want to keep working well with.",
          "move": {
            "en": "We've built a good rhythm on this close, and I want to keep it. That's why I can't take on the extra deck this week.",
            "rio": "Venimos laburando muy bien con este cierre y lo quiero cuidar. Por eso esta semana no puedo sumar la presentación extra.",
            "es": "Estamos sacando muy bien este cierre y quiero mantenerlo. Por eso esta semana no puedo asumir la presentación extra."
          },
          "why": "The first clause affirms what you share, which redresses the positive-face threat of a no; the refusal stays whole.",
          "counter": "When you are refused with warmth first, take the refusal at face value and ask what would make it possible later, rather than arguing with the warmth."
        },
        {
          "title": "Putting a hint on record",
          "situation": "Someone hints, often in front of others, that you should do something.",
          "move": {
            "en": "Are you asking me to take next weekend? I can do Saturday, not Sunday.",
            "rio": "¿Me estás pidiendo que me encargue del finde que viene? Puedo el sábado, el domingo no.",
            "es": "¿Me estás pidiendo que me encargue del fin de semana que viene? Puedo el sábado, el domingo no."
          },
          "why": "It removes the deniability the hint relies on, so the request has to be owned at its real weight, and it answers it in the same breath.",
          "counter": "If a hint of yours is put on record, own it in one sentence: \"Yes, I am. Saturday works, thanks.\""
        },
        {
          "title": "Rescoring a minimizer",
          "situation": "A large request is presented as small with words like just, quick or a little.",
          "move": {
            "en": "This is two days of work, not a quick look. I can do it if the Thursday deadline moves to Monday.",
            "rio": "Esto son dos días de trabajo, no una miradita. Lo puedo hacer si la entrega del jueves pasa al lunes.",
            "es": "Esto son dos días de trabajo, no un vistazo rápido. Puedo hacerlo si la entrega del jueves pasa al lunes."
          },
          "why": "Naming the real imposition out loud resets the weight the request was made at, and the condition turns it into a trade.",
          "counter": "If your ask is rescored, accept the real weight and renegotiate the terms instead of insisting it is small."
        },
        {
          "title": "Taking a conventional out at its word",
          "situation": "A requirement arrives wrapped in \"no pressure\" or \"only if you can.\"",
          "move": {
            "en": "You said no pressure, so I'll take you at your word: Friday doesn't work. I can have it Tuesday.",
            "rio": "Dijiste que sin presión, así que te tomo la palabra: el viernes no llego. Te lo puedo tener el martes.",
            "es": "Has dicho que sin presión, así que te tomo la palabra: el viernes no me da tiempo. Lo puedo tener el martes."
          },
          "why": "Treating the token out as real forces a choice between honoring it and stating the requirement plainly.",
          "counter": "If your conventional out is taken literally, either honor it or say directly that the deadline is fixed, and why."
        }
      ],
      "fieldDrills": [
        {
          "title": "The translation drill",
          "task": "Each day for a week, take one raw demand you need to make. Score distance, power and imposition from one to three. Say it aloud bald, with one solidarity wrap and with one autonomy wrap, ten seconds each, and run the surviving-ask test on each. Then say your chosen version in Rioplatense and Peninsular Spanish, choosing the pronoun on purpose."
        },
        {
          "title": "The minimizer list",
          "task": "For one week, write down every minimizer, closeness claim and conventional out used on you, at work and in your personal life, with the real weight of each ask beside it. At the end of the week, mark which people use the same control every time, and write the rescoring line you will use with each."
        },
        {
          "title": "The address audit",
          "task": "For one week, note every choice of address made to you or by you: tú, usted or vos in Spanish, first name, title or surname in English. Mark every shift within a single relationship, what had just happened, and whether the shift raised or lowered distance. Write one sentence on what each shift was doing."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Believed or discounted?",
        "intro": "Each scene turns on the shape of speech rather than its facts. Pick the version a listener is most likely to believe, or the response that protects credibility.",
        "items": [
          {
            "scene": "In a personal-injury trial, a witness is asked how long the ambulance took to arrive after she called for it. The jurors cannot check the time themselves. Three versions of her answer carry exactly the same fact. Which one are they most likely to believe?",
            "options": [
              "\"Well, um, I think maybe ten minutes? It seemed really, really long, you know?\"",
              "\"Ten minutes, definitely, absolutely ten, I'm completely sure.\"",
              "\"About ten minutes. I looked at my watch when I made the call.\""
            ],
            "answer": 2,
            "why": "The third is the powerful style with its precision kept: a bounded figure and a source a listener can check. The first stacks hesitation, hedges, intensifiers, a rising ending and a tag. The second swaps hedges for intensifiers, which also reads as a speaker who expects not to be believed."
          },
          {
            "scene": "In a variance review, the finance director asks an analyst how far over budget the project will land. The second-quarter numbers are in, but the audit of last month's invoices is not yet complete and could move the figure by a point either way.",
            "options": [
              "\"About eight percent on the second-quarter data, pending the invoice audit.\"",
              "\"I kind of think it might be around eight? Sorry, I could be wrong.\"",
              "\"Eight percent. Definitely.\""
            ],
            "answer": 0,
            "why": "The first keeps epistemic precision: the qualifiers describe the evidence, not the speaker's nerves, and they are checkable. The second is deference hedging. The third strips a real uncertainty and becomes the least credible answer as soon as the audit returns nine."
          },
          {
            "scene": "On a video call with a client, you name a supplier, Kovačević Logistics. The client says, \"Sorry, what was that name?\" You have a noticeable accent, and you feel a flicker of the old worry that they are doubting you.",
            "options": [
              "Apologize for your accent and explain the whole point again more carefully",
              "Repeat the name slowly, put it in the chat, and continue",
              "Switch to simpler vocabulary for the rest of the call"
            ],
            "answer": 1,
            "why": "This is an acoustic gap, and the listener is doing their share of the work. A clean repeat with no apology closes it. The apology turns a gap in sound into a question about you, and the re-explanation produces the hesitation and length that lower credibility."
          },
          {
            "scene": "A contractor quoting for your kitchen renovation says, without hesitation and looking you in the eye: \"Three days. Done. I've done a hundred of these.\" His quote is the lowest of three, and the other two contractors both said five to seven days for the same work.",
            "options": [
              "Ask for the basis: \"What's the three days based on, and what would push it to five?\"",
              "Accept it: confident specificity is a sign of expertise",
              "Tell him you don't believe him"
            ],
            "answer": 0,
            "why": "The powerful style raises belief independent of facts, so it can be performed. Specificity without a source is style, not evidence. Asking for the basis and the risk tests the claim without a confrontation, and a real expert answers easily."
          },
          {
            "scene": "In a supplier negotiation over a late-delivery penalty, the other side's lead asks you three times in five minutes, \"Are you sure? Really sure the shipment left on the 3rd?\" You are sure: you have the tracking record open in front of you.",
            "options": [
              "\"I think so, I mean, I'm pretty sure, unless something changed...\"",
              "\"Why do you keep asking me that?\"",
              "\"Yes. It left on the 3rd. The tracking number is in the email I just sent.\""
            ],
            "answer": 2,
            "why": "Repeated doubt is a way of pushing you into powerless style. The first answer obliges. The second makes the exchange about the questioner. The third restates the claim without a hedge and attaches the source, which keeps the narrative at your pace."
          },
          {
            "scene": "A tenant texts the landlord: \"Hi!! So sorry to bother you, just wondering if maybe someone could possibly look at the heating sometime? No worries if not haha.\" The heating has been off for four days in January, and the landlord has not replied to a call.",
            "options": [
              "Only politeness: nothing here costs credibility",
              "Excess courtesy, hedges and text softeners that tell the landlord the request is optional",
              "Too direct: it needs more softening to land"
            ],
            "answer": 1,
            "why": "The text stacks an apology, minimizers, hedges, a conventional out and a trailing \"haha\" on a four-day heating failure. Each tells the reader the request can wait. Kept courtesy and precision would read: \"Hi, the heating has been off since Monday. Can someone come by Thursday?\""
          }
        ]
      },
      "scripts": [
        {
          "title": "Answering an acoustic gap",
          "situation": "A listener did not catch a word or name, and you feel the pull to apologize for your accent.",
          "move": {
            "en": "Kovačević: K-O-V-A-C-E-V-I-C. I'll put it in the chat.",
            "rio": "Kovačević: ka, o, ve corta, a, ce, e, ve corta, i, ce. Te lo paso por el chat.",
            "es": "Kovačević: ka, o, uve, a, ce, e, uve, i, ce. Te lo pongo en el chat."
          },
          "why": "It closes a gap in sound as a gap in sound, with no apology that would turn it into a question about you.",
          "counter": "If you are the listener, ask once for the word and take the repeat; asking for whole sentences again shifts your share of the work onto the speaker."
        },
        {
          "title": "Answering competence doubt",
          "situation": "You sense a listener discounting your point because of how you say it.",
          "move": {
            "en": "The variance is timing. Row fourteen shows forty thousand moving from June to July.",
            "rio": "La diferencia es un tema de fechas. En la fila catorce se ven cuarenta mil que pasan de junio a julio.",
            "es": "La diferencia es de calendario. En la fila catorce se ve cómo cuarenta mil pasan de junio a julio."
          },
          "why": "One fact and one reason, then silence, avoids the over-proving that produces powerless markers.",
          "counter": "If someone answers your doubt with one fact and stops, check the fact rather than pressing them to keep talking."
        },
        {
          "title": "Holding a claim under repeated doubt",
          "situation": "Someone keeps asking whether you are sure, inviting you to hedge.",
          "move": {
            "en": "Yes. It was ten minutes. I'd made the call and I was watching the time.",
            "rio": "Sí, no tengo dudas. Fueron diez minutos. Había hecho la llamada y estaba mirando la hora.",
            "es": "Sí, lo tengo claro. Fueron diez minutos. Acababa de llamar y estaba mirando la hora."
          },
          "why": "It restates the claim without a hedge and adds its source, so the repetition gains nothing.",
          "counter": "If you are pressing someone this way and they hold with a source, stop asking and test the source."
        },
        {
          "title": "Asking for the basis of performed precision",
          "situation": "A confident, specific claim arrives with no evidence behind it.",
          "move": {
            "en": "What's the three days based on, and what would push it to five?",
            "rio": "¿En qué te basás para los tres días, y qué podría llevarlo a cinco?",
            "es": "¿En qué te basas para los tres días, y qué podría alargarlo a cinco?"
          },
          "why": "It separates style from evidence without a confrontation; a real expert answers easily.",
          "counter": "If you are asked this, give the basis and the main risk in one sentence each, and do not raise your confidence to cover the gap."
        }
      ],
      "fieldDrills": [
        {
          "title": "The marker count",
          "task": "Record or save three asks you make this week, one spoken and two written. Count hedges, intensifiers, hesitation forms, tag questions, rising endings, excess courtesies and text softeners in each. Note which marker is most frequent and whether it changes when you switch between English and Spanish."
        },
        {
          "title": "The precision edit",
          "task": "Take five emails you are about to send that contain a claim or an ask. Mark every qualifier as precision (about the evidence) or deference (about you). Keep the first kind, rewrite or cut the second, and send. Note whether any reply questions a claim you stated without deference."
        },
        {
          "title": "The cross-examination watch",
          "task": "Watch one recorded cross-examination, deposition or hostile press interview of at least twenty minutes. Log every move that pushes the speaker toward powerless style: fragmenting questions, interruptions, repeated \"Are you sure?\" Then log how the speaker answered each, and which answers held their credibility."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Real veto or counterfeit?",
        "intro": "Each scene involves the freedom to refuse. Decide whether the veto is real, what tactic is being run, or which line keeps the no safe and the yes real.",
        "items": [
          {
            "scene": "A software sales rep opens: \"You may decide this isn't for you, and that's completely fine.\" Forty minutes later, after a demo, she says the discount she has offered \"only holds until the end of this call\" and pulls up the order form.",
            "options": [
              "A real veto, honored throughout",
              "A counterfeit veto: the structure contradicts the sentence",
              "A take-away inviting you to chase"
            ],
            "answer": 1,
            "why": "The grant was used as a disarming opener; the expiring discount removes the freedom it promised. The tell is the gap between what was said and how the decision is structured. Test it: \"Then I'll use the no you offered. If the price can't wait a week, I'll pass.\""
          },
          {
            "scene": "At a car dealership, as you start to warm to a car, the salesperson frowns at your paperwork: \"Honestly, I'm not sure you'd qualify for this rate. Let me check with my manager whether we can even offer it to you.\"",
            "options": [
              "A take-away: the offer is withdrawn to make you chase it",
              "A real constraint: there is nothing to do but wait",
              "A grant of the veto"
            ],
            "answer": 0,
            "why": "The take-away runs on need: something you were starting to want is suddenly in doubt, and the natural response is to argue for it. Letting it go removes the lever: \"Understood. If it isn't available, it isn't.\" A seller who wants the sale will find it available."
          },
          {
            "scene": "A prospective client has asked you for \"one more proposal\" three times in six weeks, each time with a request for a lower price. They never say no and never sign. Your team has now spent forty hours on proposals.",
            "options": [
              "Send a fourth proposal with a deeper discount",
              "Stop contacting them and wait for them to call",
              "Ask for the decision and make the no safe: \"It sounds like this may not be a fit. If it's a no, that's fine. I'd rather know.\""
            ],
            "answer": 2,
            "why": "This is the strategic maybe: it keeps you hopeful and extracts free work. Another discount shows need and confirms the pattern. Silence leaves the maybe open. Asking for the decision forces either the real condition for a yes or the no, and either is worth more than a fourth maybe."
          },
          {
            "scene": "After two hours, a supplier and your team agree on price, volume and delivery. Everyone is relieved and reaching for coats. You have a lingering sense that the supplier's operations lead went quiet when the delivery dates were discussed. Which line do you use before signing?",
            "options": [
              "\"Great, let's sign before anything changes.\"",
              "\"Before we lock this in, is there anything here you'd still say no to?\"",
              "\"You won't regret this.\""
            ],
            "answer": 1,
            "why": "Re-granting the veto at the moment of agreement surfaces the objection that would otherwise appear after signing, when it costs more to fix. Rushing to sign protects a yes that may be compliance. Reassurance adds pressure and invites a counterfeit agreement."
          },
          {
            "scene": "A relative asks you to lend them money for the third time this year. They say, \"It's totally your call, no pressure.\" You decline. They do not answer your messages for two days, and another relative tells you they are \"very hurt.\"",
            "options": [
              "The veto was real; the silence is only disappointment",
              "You granted your no badly and should explain your reasons",
              "The veto was counterfeit: your no is being made expensive"
            ],
            "answer": 2,
            "why": "\"Your call\" granted the veto in words, and the withdrawal and the message through a third party punish its use. That is the withdrawal move White Belt Module 5 Part 3 described, used to make the next no harder. Hold the decision with the same sentence, and treat the relationship question separately."
          },
          {
            "scene": "You are opening a salary conversation for a role you have been offered. Your number is at the top of the range you have heard about, and you want the employer to tell you plainly if it is out of reach, rather than stall for weeks. Which opening grants their veto?",
            "options": [
              "\"If this number doesn't work for you, I'd rather hear that today than in three weeks.\"",
              "\"I really need this number to make the move work.\"",
              "\"I'm flexible, whatever you think is fair.\""
            ],
            "answer": 0,
            "why": "The first grants the veto and asks for a clear answer, which also signals you can hear a no. The second announces need, which sets the price of your concessions. The third gives up your position before the negotiation starts."
          }
        ]
      },
      "scripts": [
        {
          "title": "Granting the veto at the start",
          "situation": "Opening a sales call, a negotiation or a request where you want a real answer rather than a maybe.",
          "move": {
            "en": "Before we start: you may decide this isn't for you, and that's fine. If it isn't, just say no.",
            "rio": "Antes de arrancar: puede que al final decidas que esto no es para vos, y está perfecto. Si no te sirve, decime que no.",
            "es": "Antes de empezar: puede que al final decidas que esto no es para ti, y no pasa nada. Si no te encaja, dime que no."
          },
          "why": "It removes the fight over the right to refuse, so attention goes to the substance, and it signals you do not need the yes.",
          "counter": "When someone grants you the veto, use it early on something small that does not fit, and watch whether it is honored."
        },
        {
          "title": "The mutual veto",
          "situation": "Right after granting the other side's veto, when you want them to know you can walk too.",
          "move": {
            "en": "And if it doesn't work for us, I'll tell you just as clearly.",
            "rio": "Y si a nosotros no nos cierra, te lo voy a decir igual de claro.",
            "es": "Y si a nosotros no nos encaja, te lo diré igual de claro."
          },
          "why": "It tells the other side you have alternatives, which changes their estimate of how much you need them.",
          "counter": "When someone states a mutual veto, treat it as information about their alternatives and ask what they would need to say yes."
        },
        {
          "title": "Re-granting the veto at agreement",
          "situation": "The deal is reached and everyone is ready to sign.",
          "move": {
            "en": "Before we lock this in, is there anything here you'd still say no to?",
            "rio": "Antes de cerrarlo, ¿hay algo acá a lo que todavía le dirías que no?",
            "es": "Antes de cerrarlo, ¿hay algo aquí a lo que todavía dirías que no?"
          },
          "why": "It surfaces the hidden objection while it is still cheap to fix, and turns a yes that may be compliance into a decision.",
          "counter": "When you are asked this, name the remaining objection now; raising it after signing costs you more face and more money."
        },
        {
          "title": "Taking a veto at its word",
          "situation": "Someone has told you that you are free to say no, and you want to test whether they mean it.",
          "move": {
            "en": "Good, then I'll take you up on that: no to the extended warranty.",
            "rio": "Bárbaro, entonces te tomo la palabra: la garantía extendida, no.",
            "es": "Perfecto, entonces te tomo la palabra: la garantía ampliada, no."
          },
          "why": "A small no reveals whether the grant was real; if the pressure rises, you know the shape of the negotiation.",
          "counter": "If your own grant is tested this way, honor the no at once and move on; reopening it shows the grant was a technique."
        },
        {
          "title": "Ending a strategic maybe",
          "situation": "A counterpart keeps you hoping, asking for more proposals or discounts without ever deciding.",
          "move": {
            "en": "It sounds like this may not be a fit. If it's a no, that's fine. I'd rather know.",
            "rio": "Me da la sensación de que esto capaz no les sirve. Si es un no, está todo bien, prefiero saberlo.",
            "es": "Me da la impresión de que esto quizá no os encaja. Si es un no, no pasa nada, prefiero saberlo."
          },
          "why": "It makes the no safe to give and forces either a clear no or the real condition for a yes.",
          "counter": "If someone asks you for the decision this way, give a clear no or name the condition for a yes; another maybe invites more follow-up."
        }
      ]
    }
  },
  "Br2": {
    "P1": {
      "drill": {
        "title": "Split the tracks",
        "intro": "Each scene has a message and a claim about the relationship riding on it. Pick the reply or reading that answers the message and declines the claim, or that names what is happening without turning it into an accusation.",
        "items": [
          {
            "scene": "On a quarterly call, a freight supplier's account manager says warmly: “In the spirit of partnership, I know you'll want to absorb the extra weekend volume so we both hit the targets we set together.” Your team cannot staff weekends without dropping another delivery.",
            "options": [
              "“Actually, those targets never accounted for our overtime costs.”",
              "“I agree about partnership, which is exactly why we can't take weekend volume without moving something else. Which delivery should shift?”",
              "“I can see you're using partnership language to pressure us.”"
            ],
            "answer": 1,
            "why": "The second reply accepts the message in the speaker's own words and presents the refusal as following from it, then offers a next step. Arguing the targets accepts the frame and fights the content while the pressure stays in place. Naming the tactic as a fact hands the speaker the position of the wrongly accused and locks in a battle frame."
          },
          {
            "scene": "Your sibling messages the family group chat: “Mom asked if you're still too busy for Sunday lunch.” You had planned to go. Three cousins are in the chat and can see your answer. Last month you missed the lunch for a work deadline, and it was mentioned at the time.",
            "options": [
              "“Why does everyone keep saying I'm busy?”",
              "“Sorry, it's been a crazy month, I'll really try to make it.”",
              "“Tell her I'll be there at one, and I'll bring dessert.”"
            ],
            "answer": 2,
            "why": "The message is a question about Sunday; the claim is that you have been neglecting the family. The plain, warm yes answers the question and leaves the claim with nothing to attach to. The apology accepts the claim in front of the whole chat. Protesting the word “busy” is hot metacommunication, which argues the claim and makes it the topic."
          },
          {
            "scene": "Fifteen minutes after sending you a twelve-page document, your manager messages: “Did you get my last email?” You have read the first four pages and planned to send notes this afternoon. It is the second such message this week, and both arrived before the work could reasonably have been done.",
            "options": [
              "“Got it. I'm going through it now, and you'll have my notes by three.”",
              "“Sorry! I was on two calls and my inbox froze. Opening it now!”",
              "“Yes, my email is working fine.”"
            ],
            "answer": 0,
            "why": "The first reply answers the literal question and settles the urgency with a time, without apologizing, so the claim that you are behind is neither accepted nor contested. The apology confirms you were behind and signals panic. The sarcastic reply answers only the message in a way that sends a hostile metamessage of its own."
          },
          {
            "scene": "In a review with your director present, a peer leans in and says: “Let me help you with that deck, I know it's been a lot for you lately.” The deck is on schedule and you are not struggling. The director looks over at you, waiting to see how you respond.",
            "options": [
              "“Thanks so much, honestly I am drowning a bit.”",
              "“I don't need help. Why would you say that in front of the director?”",
              "“Thanks, I've got this one. I'll bring you in on the vendor section next week.”"
            ],
            "answer": 2,
            "why": "The offer carries a possible frame in which you need rescuing. The third reply accepts the goodwill, declines the frame by stating that you have it in hand, and offers a role on your terms. Agreeing that you are drowning ratifies the frame in front of the director. The protest names the metamessage as fact and makes you look defensive."
          },
          {
            "scene": "Your landlord calls before the lease renewal: “I'm sure a reasonable tenant like you won't mind the rent going up a little, given how flexible I've been with you.” No figure has been given yet. The last two renewals went through without any negotiation, and the landlord expects this one to go the same way.",
            "options": [
              "A notice of an increase, with a claim that objecting would make you unreasonable and ungrateful",
              "A purely factual notice about next year's rent",
              "An admission that the increase is unfair"
            ],
            "answer": 0,
            "why": "The message is that the rent will rise; the metamessage defines any objection as unreasonable and ungrateful before you have heard the number. The split answers both: “I appreciate the flexibility, which is exactly why I'd like to look at the numbers together. What increase, and from when?” The other readings miss the second track entirely."
          },
          {
            "scene": "A budget meeting has turned tense. Your counterpart's voice has risen twice and you notice your own speeding up. You want to say something about the tone without blaming anyone. The figures themselves are not far apart; what has changed is the tone, and everyone at the table can hear it.",
            "options": [
              "“You're getting really aggressive right now.”",
              "“I feel like we've slipped into a shouting match. Can we slow it down?”",
              "“Calm down, it's just a budget.”"
            ],
            "answer": 1,
            "why": "The second line metacommunicates about the shared situation and makes a request, which keeps it tentative and leaves no one accused. The first diagnoses the other person, which invites a defense. The third tells them how to feel and dismisses the stakes, a metamessage that will escalate the exchange it was meant to calm."
          }
        ]
      },
      "scripts": [
        {
          "title": "Splitting the partnership spin",
          "situation": "A counterpart attaches an extra demand to a claim about the relationship.",
          "move": {
            "en": "I agree completely about partnership, which is exactly why taking on the weekend volume without moving something else won't work for us. Which delivery would you like to shift?",
            "rio": "Coincido totalmente en lo de trabajar como socios, y justamente por eso sumar el volumen del fin de semana sin mover otra cosa no nos cierra. ¿Qué entrega preferís pasar al martes?",
            "es": "Estoy totalmente de acuerdo en lo de trabajar como socios, y precisamente por eso asumir el volumen del fin de semana sin mover otra cosa no nos funciona. ¿Qué entrega prefieres pasar al martes?"
          },
          "why": "It accepts the message in the speaker's own terms and presents the refusal as following from it, so pushing back would mean arguing against partnership itself.",
          "counter": "If it is done to you, put the demand plainly on the record: “So the weekend volume is a no unless Tuesday moves?” A stated demand cannot be split."
        },
        {
          "title": "Answering the urgency check",
          "situation": "Someone asks whether you received a message, sooner than you could have acted on it.",
          "move": {
            "en": "Got it. I'm going through it now, and you'll have my notes by three.",
            "rio": "Sí, me llegó. Lo estoy revisando ahora y a las tres tenés mis comentarios.",
            "es": "Sí, lo tengo. Lo estoy revisando ahora y a las tres tienes mis comentarios."
          },
          "why": "It answers the literal question and settles the timing without an apology, so the implied “you're behind” is neither accepted nor fought.",
          "counter": "If you need urgency, state it on the record: “I need your notes by three. Can you do that?” A plain deadline cannot be quietly ignored."
        },
        {
          "title": "Declining a public rescue",
          "situation": "A colleague offers help in front of a senior person in a way that implies you need it.",
          "move": {
            "en": "Thanks, I've got this one. I'll bring you in on the vendor piece next week.",
            "rio": "Gracias, esto lo tengo cubierto. La semana que viene te sumo en lo del proveedor.",
            "es": "Gracias, esto lo tengo controlado. La semana que viene te meto en lo del proveedor."
          },
          "why": "It accepts the goodwill, declines the frame in which you needed rescuing and offers a role on your terms, so the colleague has nothing left to correct.",
          "counter": "If your offer is declined this way, take it at face value and do not repeat it in public; repeating it turns help into a claim about the other person."
        },
        {
          "title": "Resisting a reframe without naming it",
          "situation": "Someone restates your point in words that change what it means.",
          "move": {
            "en": "Not quite. What I'm saying is that the timeline is fine and the scope isn't. Let me finish the second part.",
            "rio": "No exactamente. Lo que digo es que el plazo está bien y el alcance no. Dejame terminar la segunda parte.",
            "es": "No exactamente. Lo que digo es que el plazo está bien y el alcance no. Déjame terminar la segunda parte."
          },
          "why": "It corrects the frame through the content and keeps the floor, without accusing the other person of distorting anything.",
          "counter": "If your restatement is corrected this way, ask them to put it in their own words and write it down; letting them own their meaning costs you nothing."
        }
      ],
      "fieldDrills": [
        {
          "title": "The two-column week",
          "task": "Each day for a week, take one conversation with friction and write three of its turns in two columns: what was said, and what it claimed about the relationship, with the cue that told you. Mark every second-column entry as a possibility. At the end of the week, count how often you answered only the first column."
        },
        {
          "title": "One split, on purpose",
          "task": "Once this week, when someone attaches a relationship claim to a request, at work or with a relative, landlord or vendor, accept the message aloud in their words and state your position as following from it, with a next step. Write their reply verbatim, and note whether the demand came back on the record."
        },
        {
          "title": "Collect the spins",
          "task": "Collect five lines this week, from meetings, sales emails or family chats, that wrap a demand in a claim about the relationship. For each, write the message, the metamessage and one reply that answers the first and declines the second."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Content or relationship?",
        "intro": "Each scene shows a dispute or a pattern between two people. Decide what is really being contested, which pattern is running, and which move breaks it.",
        "items": [
          {
            "scene": "In a close review, you have twice explained that an accrual follows the March policy memo. The finance director has twice said the memo no longer applies, each time faster and louder, and the rest of the team has gone silent.",
            "options": [
              "Restate the memo point a third time, more firmly, with the page number",
              "Pause, lower your voice, put the policy on screen and ask which number the director most needs to be sure of before Friday",
              "Tell the director that this has become personal"
            ],
            "answer": 1,
            "why": "Two clear statements with no drop in heat mean the fight is no longer about the memo. The second option breaks the frame indirectly: a pause, a lower voice, a shared object and a narrower question. A third restatement feeds the loop. Calling it personal is hot metacommunication that names the relationship struggle and locks it in."
          },
          {
            "scene": "A team lead checks a junior analyst's work more closely each week. The analyst, feeling distrusted, has stopped flagging problems and waits to be told what to fix, which makes the lead check even more closely. The lead's own manager asks you, as a peer, what is going on in that team.",
            "options": [
              "Complementary escalation",
              "Symmetrical escalation",
              "A plain disagreement about content"
            ],
            "answer": 0,
            "why": "The two behaviors differ and fit together, control and passivity, and each produces more of the other. That is the complementary form. Symmetrical escalation would show the same behavior on both sides, such as correction answered with sharper correction. Nothing here is a disagreement about any particular piece of content."
          },
          {
            "scene": "You and a contractor have exchanged four emails about whether the bathroom tile was in the quote. Each email is longer, quotes the last and adds attachments. Neither of you has moved, and the job is stalled. The tile itself costs less than a week of delay.",
            "options": [
              "Stop replying until the contractor apologizes",
              "Send the full email chain with the key lines highlighted",
              "Call and say: “Let's set aside who said what. What does the signed quote say, and what would it take to finish by Friday?”"
            ],
            "answer": 2,
            "why": "The exchange has become symmetrical, each email matching and raising the last. The call changes the channel, appeals to an outside standard and turns the dispute into a shared problem with a date. Silence is still a message and reads as escalation. More evidence is another round of the same mirror."
          },
          {
            "scene": "In front of two vice presidents, a rival calmly makes a third small correction to your figures, each one minor and each delivered with a smile. You feel your voice starting to rise. This is the third meeting in which the same colleague has done this.",
            "options": [
              "Answer the third correction more slowly and quietly than the first, then return to the agenda item",
              "Correct their correction to show you are right",
              "Tell the room that your colleague is needling you"
            ],
            "answer": 0,
            "why": "This is baited symmetrical escalation: the aim is to make you look like the aggressor. Refusing your half of the mirror, slower and quieter, removes the payoff. Matching the correction feeds the loop. Naming the needling may be accurate, but it puts the struggle on record in front of the people the rival wants to impress."
          },
          {
            "scene": "Every month a relative calls to say they “just can't figure out” the insurance forms, and every month you end up filling them in. This month the call comes again, with the same apology. The forms take you forty minutes, and the relative has never once tried to start them alone.",
            "options": [
              "A symmetrical contest; out-argue them about doing it themselves",
              "Induced complementary helplessness; offer a resource and a time rather than a rescue",
              "No pattern; keep helping as usual"
            ],
            "answer": 1,
            "why": "Helplessness on one side and rescue on the other fit together, and each rescue makes the next request more natural. Changing your half of the fit breaks it: “The insurer's guide is in your email; I can go through it with you on Saturday for twenty minutes.” Arguing turns a complementary loop into a symmetrical one."
          },
          {
            "scene": "A client says: “I only chase you so often because you never answer.” You think: “I don't answer because you chase before I could possibly have anything.” The account is otherwise healthy. Both of you are describing the same weekly pattern, and both of you are tired of it.",
            "options": [
              "Explain that you answer within the contract's response times",
              "Ask the client to stop chasing so often",
              "“We've got into a loop: the faster you chase, the less I have to tell you. I'll send status every Tuesday so you won't need to chase.”"
            ],
            "answer": 2,
            "why": "Each side punctuates the same sequence so that the other started it. The third reply names the loop without assigning a starter and changes your own move. Citing response times argues the content of a relationship dispute. Asking them to stop chasing demands that they change first, which their punctuation makes unacceptable."
          }
        ]
      },
      "scripts": [
        {
          "title": "The indirect frame-break",
          "situation": "A factual point has gone round twice and the heat in the room has not dropped.",
          "move": {
            "en": "Let's take a breath. I think we're both trying to protect the audit. What's the one number you most need to be sure of before Friday?",
            "rio": "Paremos un segundo. Me parece que los dos queremos cuidar la auditoría. ¿Cuál es el número que más necesitás tener firme antes del viernes?",
            "es": "Paremos un momento. Creo que los dos queremos proteger la auditoría. ¿Cuál es la cifra que más necesitas tener segura antes del viernes?"
          },
          "why": "It stops the content argument, names a goal both sides share and narrows the question to something you can answer together.",
          "counter": "If it is used to sidestep a point you need settled, accept the shared goal and bring the specific point back: “Yes, and that number depends on the period question. Let's settle it first.”"
        },
        {
          "title": "Naming the loop, not the starter",
          "situation": "A recurring dispute in which each side sees its own behavior as a reaction to the other's.",
          "move": {
            "en": "We've got into a pattern where the more you check, the more I defend, and the more I defend, the more you check. I'd like to break it from my side.",
            "rio": "Entramos en una dinámica: cuanto más revisás, más me defiendo, y cuanto más me defiendo, más revisás. Quiero cortarla desde mi lado.",
            "es": "Hemos entrado en una dinámica: cuanto más revisas, más me defiendo, y cuanto más me defiendo, más revisas. Quiero cortarla por mi parte."
          },
          "why": "It names the shared loop without saying who began it, which is the only description both sides can accept, and commits you to changing a move first.",
          "counter": "If someone names a loop to you this way, agree to the description and name one change you will make in return, so the offer does not become one-sided."
        },
        {
          "title": "Back to an outside standard",
          "situation": "A dispute about who has the final word is being fought through one detail after another.",
          "move": {
            "en": "Let's set aside who's right. What does the current policy say, and who signed it?",
            "rio": "Dejemos de lado quién tiene razón. ¿Qué dice la política vigente y quién la firmó?",
            "es": "Dejemos a un lado quién tiene razón. ¿Qué dice la política vigente y quién la firmó?"
          },
          "why": "An outside standard removes the question of whose judgment wins, which was the real dispute, and returns the exchange to content both sides can check.",
          "counter": "If the standard offered favors the other side, ask how it was chosen and whether a second standard applies before accepting it as the referee."
        },
        {
          "title": "The chosen one-down",
          "situation": "A dominant counterpart keeps escalating, and a direct challenge would only feed the contest.",
          "move": {
            "en": "You've run more of these than I have. How would you approach it?",
            "rio": "Vos hiciste muchas más de estas que yo. ¿Cómo lo encararías?",
            "es": "Tú has llevado muchas más de estas que yo. ¿Cómo lo enfocarías?"
          },
          "why": "It places the other person in charge by your choice, which ends the symmetrical contest while you still define the relationship and draw out their commitment.",
          "counter": "If someone hands you the lead this way, give your approach briefly and ask for theirs in return, so you do not end up owning a plan they will later criticize."
        }
      ],
      "fieldDrills": [
        {
          "title": "Count the repeats",
          "task": "For two weeks, in meetings where you have little at stake, count each time a point is restated and note whether the heat rose or fell afterward. Mark the moment each dispute stopped being about its subject, and name the pattern, symmetrical or complementary."
        },
        {
          "title": "One frame-break",
          "task": "In one disagreement of your own, at work or with a contractor, landlord or relative, apply the rule: after your second clear statement of a point, make one indirect frame-break (a pause, a lower voice, a shared document, a narrower question). Predict the effect beforehand and record what happened."
        },
        {
          "title": "Map one loop",
          "task": "Choose one recurring friction you are part of. Write how you would punctuate it and how the other person would, then the shared loop in one sentence that names no starter. Identify one move of yours that feeds it, and change only that move for a week."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Turn the dial",
        "intro": "Each scene involves someone adjusting their style toward or away from another person. Choose the move or reading that fits: one-notch convergence, calm maintenance, dignified divergence, or recognizing a strategic shift.",
        "items": [
          {
            "scene": "On a dispute call, a supplier's billing representative hears your accent and slows to half speed: “So… do… you… understand… the… invoice?” The invoice is two percent over your purchase order on line four. Your team's manager is also on the call, listening.",
            "options": [
              "Show your expertise with a detailed technical explanation of the variance",
              "Answer at your normal pace: “Yes. Line four is two percent over our purchase order. Let's start there.”",
              "Apologize for your accent and agree to go slowly"
            ],
            "answer": 1,
            "why": "Calm maintenance answers over-accommodation with precise content at a normal pace, and the evidence in front of the representative contradicts the stereotype. The long technical answer is proving, which feeds the hook and looks defensive. Apologizing accepts the premise that your competence is the question."
          },
          {
            "scene": "You are briefing a new chief operating officer known for cutting people off after thirty seconds. Your usual style is to build context before reaching a recommendation. The chief operating officer has fifteen minutes before the next meeting and asked for your view on whether to renew a major vendor contract.",
            "options": [
              "Put your recommendation in the first sentence and cut one clause from every answer, at your normal voice",
              "Match their speed, interruptions and slang completely",
              "Keep your usual build-up so they see how rigorous you are"
            ],
            "answer": 0,
            "why": "One-notch convergence moves on one dimension, here structure, and keeps everything else yours, which reads as goodwill. Full convergence reads as mimicry or insecurity. Refusing to move at all reads as indifference to how the listener works and will likely get you cut off before the point."
          },
          {
            "scene": "At a car dealership, the salesperson, sensing hesitation, speeds up: “Just initial here and here, and here's the extended warranty page, standard stuff, and you're all set.” You have not read the warranty terms. The warranty adds several thousand to the price.",
            "options": [
              "Initial quickly to keep the mood friendly",
              "Tell the salesperson you are confused and need help",
              "Slow your pace, turn to the warranty page and read the cost and terms aloud before initialing anything"
            ],
            "answer": 2,
            "why": "The speed is a frame: that the decision is made and the paperwork routine. Dignified divergence refuses it without an argument, at your own pace. Initialing accepts the frame. Saying you are confused invites over-accommodation and hands the salesperson the role of explaining what you should do."
          },
          {
            "scene": "Within three minutes of meeting you, a financial products salesperson has adopted your slang, your speaking pace and your sports references, and says, “People like us don't trust the big banks.” The product on offer is an annuity with high fees that you have not yet seen in writing.",
            "options": [
              "Ordinary politeness that tells you nothing",
              "Fast convergence on several dimensions at once, used to claim membership in your group",
              "Divergence meant to establish distance"
            ],
            "answer": 1,
            "why": "Ordinary accommodation drifts gradually, a notch at a time. Convergence that arrives early, fast and complete across several dimensions, capped with an in-group phrase, is a claim of membership designed to lower scrutiny. Recognizing it lets you hold your own pace and judge the product on its terms."
          },
          {
            "scene": "A contractor quoting your kitchen in Madrid moves from usted to tú mid-conversation and says the higher price is “entre amigos, lo justo.” You have known each other for twenty minutes. The itemized quote on the table includes a line for removing the old cabinets, which you did not ask for.",
            "options": [
              "Stay in usted and return to the itemized quote line by line",
              "Switch to tú as well to keep it friendly",
              "Tell the contractor it is rude to use tú with a client"
            ],
            "answer": 0,
            "why": "In Spain tú arrives quickly in many trades, so the pronoun alone proves little; paired with “entre amigos” on the price, the shift claims a friendship that would make the price harder to contest. Holding usted is dignified divergence: it says this is still business, without a confrontation. Converging accepts the frame. Calling it rude turns a pricing conversation into a dispute about manners."
          },
          {
            "scene": "On your second day in a new team, a colleague hands over a project at speed, full of internal acronyms, and ends with “Make sense?” Half of it did not. The colleague moves to another team on Friday, and you will own the project alone.",
            "options": [
              "Nod and work it out later from the files",
              "Complain to your manager that the handover was poor",
              "Ask: “Give me the part about the vendor cutover again, a little slower, and spell out the acronyms.”"
            ],
            "answer": 2,
            "why": "This is under-accommodation, a failure to adjust to a listener who needs it. A plain, specific request asks for the adjustment without blame. Nodding accepts the exclusion and leaves you guessing. Going to your manager escalates a style mismatch before you have asked the person directly."
          }
        ]
      },
      "scripts": [
        {
          "title": "Calm maintenance",
          "situation": "Someone slows down or simplifies for you more than you need.",
          "move": {
            "en": "I'm fine at normal speed. Let's go line by line.",
            "rio": "Estoy bien a velocidad normal. Vamos línea por línea.",
            "es": "Puedo seguirte a velocidad normal. Vamos línea por línea."
          },
          "why": "It removes the over-accommodation as a practical matter, without accusing anyone, and moves straight to the substance.",
          "counter": "If it is said to you, take it at face value, return to your normal pace and drop any simplification at once."
        },
        {
          "title": "Slowing a rushed close",
          "situation": "Someone speeds up to move you past a clause or a price.",
          "move": {
            "en": "Before I initial anything, let me read this clause.",
            "rio": "Antes de firmar nada, dejame leer esta cláusula.",
            "es": "Antes de firmar nada, déjame leer esta cláusula."
          },
          "why": "Your pace refuses the frame that the decision is already made, and reading the clause aloud puts the content back at the center.",
          "counter": "If a counterpart slows your close this way, stop talking and let them read; filling the silence makes the clause look like something to hide."
        },
        {
          "title": "Asking for an adjustment",
          "situation": "A speaker races through material you need at a pace you cannot follow.",
          "move": {
            "en": "Give me that last part again, a little slower.",
            "rio": "¿Me repetís la última parte un poco más despacio?",
            "es": "¿Me repites la última parte un poco más despacio?"
          },
          "why": "It names the adjustment you need as a plain request, so the speaker can converge without losing face.",
          "counter": "If someone asks you this, slow down on the part they named rather than repeating everything, which can read as condescension."
        },
        {
          "title": "Holding one language for the terms",
          "situation": "A counterpart switches into a language you speak less well at the moment the terms are discussed.",
          "move": {
            "en": "Let's keep the terms discussion in English, so both sides are working from the same text.",
            "rio": "Mantengamos la discusión de las condiciones en castellano, así las dos partes trabajamos con el mismo texto.",
            "es": "Mantengamos la negociación de las condiciones en castellano, para que las dos partes trabajemos sobre el mismo texto."
          },
          "why": "It frames the request as fairness to both sides, which is hard to refuse, and removes the advantage a language switch was meant to create.",
          "counter": "If you need to confer privately in your own language, say so openly and briefly, then return to the shared language for anything that binds."
        }
      ],
      "fieldDrills": [
        {
          "title": "One notch, twice",
          "task": "Choose two meetings with people whose pace or register differs from yours. Before each, pick one dimension and a one-notch shift toward them, and write what you expect it to change. Afterward, record what they did: speed, formality, warmth, length of answers."
        },
        {
          "title": "The over-accommodation log",
          "task": "For a week, note every time someone slows, simplifies or raises their voice for you or for someone else in the room beyond what was needed. Write the reply that followed, and once, on purpose, answer with calm maintenance and record how fast the speaker adjusted."
        },
        {
          "title": "Diverge once, with dignity",
          "task": "In one low-stakes sales conversation, at a phone shop, a car lot or a gym membership desk, notice when the salesperson speeds up near the close. Slow your pace deliberately and read one term aloud before deciding. Record what the salesperson did next."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Read the third track",
        "intro": "Each scene contains a move from the hidden layer of influence, or a choice about using it. Name the move, choose the counter, or pick the wording that fits the listener's patterns.",
        "items": [
          {
            "scene": "A vendor presenting to your committee touches their own chest lightly while saying “a partner you can rely on,” and flicks a hand off to the side while saying “the delays and rework of your old system.” You notice that every risk gets the same sideways flick, and every benefit a touch to the chest.",
            "options": [
              "Gestural markers: OP on the praise, EP on the problem",
              "An embedded command",
              "A presupposition"
            ],
            "answer": 0,
            "why": "A gesture toward the speaker's own torso ties the praise to the speaker; an external gesture pushes the negative away from both people. That is the marker system. The counter is to separate feeling from target: write the claims without adjectives and reread the proposal when the presenter is not in the room."
          },
          {
            "scene": "At the end of a first meeting, a software vendor asks: “When your team starts on the new system in March, which unit should go first?” Your organization has not decided to buy. Two vendors are still in the running, and your budget has not been approved.",
            "options": [
              "Name the unit that would make most sense",
              "“We haven't decided whether to go ahead. Let's settle scope first.”",
              "Ask why the vendor suggested March"
            ],
            "answer": 1,
            "why": "The question presupposes the purchase and asks only which and when. Answering it, or even debating March, accepts the premise. Stepping out of the grammar and answering the skipped question, whether, removes the presupposition without hostility and puts the decision back where it belongs."
          },
          {
            "scene": "At a timeshare presentation, a cousin who now sells for the company says: “A lot of people in the family find they can… just relax… once they commit, you know?” The pause and the drop in pitch are noticeable. The contract on the table runs for fifteen years.",
            "options": [
              "A statistic about family members",
              "A question about your plans",
              "An embedded command, “just relax,” marked by pauses and a falling pitch inside a permissive vehicle"
            ],
            "answer": 2,
            "why": "“A lot of people find they can” is the vehicle; “just relax” is the command, set off by pauses and delivered with the falling contour of an instruction. Recognizing it lets you treat the sentence as an attempt to set your state and return to the terms: cost, fees and the exit clause."
          },
          {
            "scene": "Your landlord, who you want to approve a washing machine installation, has said several times: “I just don't want problems with the building.” The building is old, the plumbing is temperamental, and a neighbor complained about noise last year. You will be asking by phone.",
            "options": [
              "“This will get you a more attractive unit when you rent it out later.”",
              "“A licensed plumber does the install, so you won't have to worry about leaks or complaints.”",
              "“It's a brand-new, totally different setup.”"
            ],
            "answer": 1,
            "why": "The landlord's own words show an away-from pattern: motivated to avoid problems. The second ask matches it with avoid-and-prevent language and uses the landlord's concern directly. Toward language about gains misses the motive, and difference language (“totally different”) adds the very uncertainty the landlord fears."
          },
          {
            "scene": "Your director rejects most proposals on first sight, finds fault easily and decides by personal judgment, not by what others think. You need sign-off on a new process. In meetings the director says things like “I'll decide when I've seen it” and “What's wrong with this is…”",
            "options": [
              "“I've drafted a proposal to deal with the issues. It isn't perfect. Would you take a look?”",
              "“Everyone on the team already agrees this is the best plan.”",
              "“You should approve this today so we can start Monday.”"
            ],
            "answer": 0,
            "why": "An internally referenced, away-from decider responds to the language of suggestion and to problems being solved. Offering an imperfect draft invites correction and leaves the decision theirs. Social proof is external language that this director discounts, and a command removes the right to decide, which provokes refusal."
          },
          {
            "scene": "You are pitching to a procurement team that sees forty vendors a year and is known to be cynical about sales technique. A colleague suggests loading the pitch with embedded commands and gestural markers. Your argument is solid, with costs and references from three similar clients.",
            "options": [
              "Use them heavily, since the team is hard to move",
              "Lead with a clean, documented argument and use the third track lightly, if at all",
              "Replace the argument with negative dissociation about competitors"
            ],
            "answer": 1,
            "why": "A room full of persuasion knowledge is primed for a radar trip: once one move is recognized, everything before it is reinterpreted as manipulation. The third track adds weight to a sound argument and cannot replace one, least of all with listeners who have seen it many times."
          }
        ]
      },
      "scripts": [
        {
          "title": "Answering the skipped question",
          "situation": "A when-or-which question assumes a decision that has not been made.",
          "move": {
            "en": "We haven't decided whether to go ahead. Let's settle scope first.",
            "rio": "Todavía no decidimos si avanzamos. Primero definamos el alcance.",
            "es": "Todavía no hemos decidido si seguimos adelante. Primero cerremos el alcance."
          },
          "why": "It steps out of the question's grammar and answers the premise directly, which removes the presupposition without calling it a trick.",
          "counter": "If your presupposition is caught this way, accept the correction at once and ask the whether question openly; defending the assumption trips the listener's radar."
        },
        {
          "title": "Asking whether out loud",
          "situation": "You want to move a decision forward without slipping the decision past the other person.",
          "move": {
            "en": "Should we aim for a March start, or would you rather take a month to review the risks?",
            "rio": "¿Apuntamos a arrancar en marzo, o preferís tomarte un mes para revisar los riesgos?",
            "es": "¿Apuntamos a empezar en marzo, o prefieres tomarte un mes para revisar los riesgos?"
          },
          "why": "It steers openly toward a date while leaving the decision visible and the other person's autonomy intact, so a yes is real.",
          "counter": "If you are offered two options that both assume a yes, name the third one that was left out: “Or we decide in April whether to start at all.”"
        },
        {
          "title": "A suggestion for an internal, away-from decider",
          "situation": "A decision-maker who trusts only their own judgment and is quick to find fault.",
          "move": {
            "en": "I've drafted a proposal to deal with the scheduling issues. It isn't perfect. Would you take a look?",
            "rio": "Armé un borrador para resolver los problemas de turnos. No es perfecto. ¿Le podés echar un vistazo?",
            "es": "He preparado un borrador para resolver los problemas de turnos. No es perfecto. ¿Le echas un vistazo?"
          },
          "why": "Problem-solving words fit the away-from motive, the admitted imperfection invites correction, and the question leaves the decision with the decider.",
          "counter": "If you notice your own fault-finding being invited this way, judge the draft against your criteria before you start correcting it; correcting it is already half an approval."
        },
        {
          "title": "Toward and away in one ask",
          "situation": "You do not yet know whether the listener moves toward gains or away from problems.",
          "move": {
            "en": "This gets you the weekend coverage you wanted, and you won't have to scramble for cover every Friday.",
            "rio": "Con esto conseguís la cobertura que querías los fines de semana, y no vas a tener que salir a buscar reemplazos cada viernes.",
            "es": "Con esto consigues la cobertura que querías los fines de semana, y no tendrás que buscar sustitutos a última hora cada viernes."
          },
          "why": "It names the gain in toward words and the avoided problem in away-from words, so it reaches either pattern, and it reuses the listener's own criterion.",
          "counter": "If an offer is phrased in your exact words, write the claim down in neutral language and check whether the offer actually delivers it."
        }
      ]
    }
  },
  "Br3": {
    "P1": {
      "drill": {
        "title": "Label, question, claim or audit?",
        "intro": "Each scene gives a moment and three possible lines. Choose the one that does the work of a label or an audit as this part defines it, and check the form as well as the content.",
        "items": [
          {
            "scene": "A client on a video call says, voice tight, \"I don't see how we can possibly hit Friday if your team keeps changing the requirements.\" You know the changes came from their side, but you want the conversation to keep going rather than turn into a dispute about blame.",
            "options": [
              "\"I understand how frustrating that must be.\"",
              "\"It sounds like Friday is on the line for you and the ground keeps moving under it.\"",
              "\"Are you saying the delays are our fault?\""
            ],
            "answer": 1,
            "why": "The second line names the concern under the complaint, opens with the label form, contains no \"I\", and asks for nothing, so the client can confirm or correct it. \"I understand\" claims knowledge the client has not granted and invites a silent denial. The question turns the moment into a dispute about blame, which is exactly what you wanted to avoid."
          },
          {
            "scene": "Your sister-in-law asks you to host the whole family for the holidays again. You are going to say no. She opens with, \"Honestly, nobody else ever offers, so it always falls on whoever's nicest.\" You want to acknowledge the pressure without reopening your decision.",
            "options": [
              "\"It seems like you're tired of being the one who has to organize everyone.\" Pause. \"I'm not hosting this year.\"",
              "\"It seems like you're tired of organizing everyone, but I really can't host this year because the apartment is so small.\"",
              "\"I'm sorry, I know I'm the worst, you must be so annoyed with me.\""
            ],
            "answer": 0,
            "why": "The first line is the label-stop-boundary sequence: the pressure is named, the label is allowed to land, and the boundary follows plainly. The second cancels the label with \"but\" and then offers a reason she can solve. The third is self-pity dressed as an audit; it obliges her to comfort you and leaves the decision open."
          },
          {
            "scene": "You manage a contractor relationship that has gone sour. The contractor already resents one cut, emails between the firms have stopped, and next week you must tell them their paid scope is being cut again. You are drafting the first two minutes of the meeting. Which line belongs in an accusation audit?",
            "options": [
              "\"We don't want this to sound like we're pushing you out.\"",
              "\"We hope you'll understand that this isn't personal.\"",
              "\"You're probably going to think we're the big firm squeezing the small partner, and that we promised you this work and then changed the deal.\""
            ],
            "answer": 2,
            "why": "An audit states the worst accusations in the other side's own terms, without denying them, so that their natural reply is a correction toward the middle. The first line denies the accusation, which gives it credence. The second asks for understanding before anything has been acknowledged, and names nothing."
          },
          {
            "scene": "On a used-car lot, the salesperson says, \"You're probably thinking this is the part where I try to sell you an extended warranty you don't need.\" You laugh, and feel yourself relax. A moment later you notice you are explaining that you're not like other customers.",
            "options": [
              "Nothing is happening; the salesperson is being candid",
              "An accusation audit has moved you from buyer to the salesperson's defender; accept the line and return to the price",
              "A mirror designed to get you to repeat your budget"
            ],
            "answer": 1,
            "why": "The line is an audit: the worst thing you might think, said first, so that you reassure the speaker. Once you are defending them, you have given ground without a concession from their side. Candor and an audit are not exclusive, which is why the counter is to accept it lightly and go back to the number. It is not a mirror; none of your words came back."
          },
          {
            "scene": "A vendor has gone quiet after a demo. On a follow-up call, the vendor's lead says, \"Yes, we can probably make that timeline work,\" in a flat, slower voice than usual. You want to surface what is behind the hesitation without accusing anyone.",
            "options": [
              "\"It sounds like there's something about the timeline that worries you.\"",
              "\"Great, so we're agreed on the timeline.\"",
              "\"Why are you hesitating?\""
            ],
            "answer": 0,
            "why": "A label aimed at the incongruence between the yes and the voice invites the vendor to name the problem while there is still time to solve it. Treating the flat yes as agreement banks a likely counterfeit. \"Why\" asks the vendor to justify themselves and tends to produce defense rather than information."
          },
          {
            "scene": "Your landlord calls about a rent increase of nine percent and says, \"Look, everyone's costs went up this year, mine included.\" You plan to negotiate the amount down, and you suspect the landlord expects a fight, since the last renewal turned into an argument. You want to soften the conversation before you get to numbers.",
            "options": [
              "\"I hear you, but my costs went up too.\"",
              "\"It seems like this year has been expensive on your side as well.\"",
              "\"So what you're saying is you want more money from me.\""
            ],
            "answer": 1,
            "why": "The label acknowledges the landlord's situation without agreeing to the increase, and its silence lets the landlord say more, perhaps about what is actually driving the number. The first line uses \"I\" and \"but\" and turns the moment into a contest of costs. The third is a hostile paraphrase that invites denial."
          }
        ]
      },
      "scripts": [
        {
          "title": "Label the pressure",
          "situation": "A counterpart is pushing hard and you want the heat out before discussing substance.",
          "move": {
            "en": "It sounds like you're under real pressure to bring a number back to your team this week.",
            "rio": "Parece que tenés mucha presión para llevarle un número a tu equipo esta semana.",
            "es": "Parece que tienes mucha presión para llevarle una cifra a tu equipo esta semana."
          },
          "why": "It names the force behind the demand, not the demand, so the other side no longer needs to keep demonstrating it. The tentative opening lets them correct you.",
          "counter": "If it is said to you, accept what is true in a few words (\"That's part of it\") and then state your own position, rather than explaining the pressure in detail."
        },
        {
          "title": "Open with the audit",
          "situation": "You are about to deliver bad news or make a hard ask to a counterpart who already distrusts you.",
          "move": {
            "en": "You're probably going to think we're the big firm squeezing the small one, and that we promised you this work and then changed the deal.",
            "rio": "Seguramente vas a pensar que somos la empresa grande que aprieta al más chico, y que les prometimos este trabajo y después cambiamos las reglas.",
            "es": "Seguramente vas a pensar que somos la empresa grande que aprieta a la pequeña, y que os prometimos este trabajo y luego cambiamos las condiciones."
          },
          "why": "Saying the worst accusations first, without denying them, takes the sting out and makes the other side's natural reply a correction toward the middle.",
          "counter": "When an audit is used on you, notice the urge to reassure; acknowledge it briefly and return to your concern (\"Let's look at the numbers\") instead of defending the speaker."
        },
        {
          "title": "Label, full stop, boundary",
          "situation": "A client issues an ultimatum on a point you will not move.",
          "move": {
            "en": "It sounds like leadership needs a lower number by Friday. [pause] We can't move the rate.",
            "rio": "Parece que la dirección necesita un número más bajo para el viernes. [pausa] La tarifa no la podemos mover.",
            "es": "Parece que la dirección necesita una cifra más baja para el viernes. [pausa] La tarifa no la podemos mover."
          },
          "why": "The label shows the pressure was heard; the full stop lets it land; dropping \"but\" keeps the label from being retracted; the plain boundary offers nothing to negotiate over.",
          "counter": "If someone labels your pressure and then refuses, do not escalate the pressure to prove it is real; ask what they can move instead."
        },
        {
          "title": "Reinforce the positive",
          "situation": "Someone is helping you beyond their obligation, at a counter, on a phone line or in another department.",
          "move": {
            "en": "It seems like you've gone out of your way on this.",
            "rio": "Se nota que te tomaste un trabajo extra con esto.",
            "es": "Se nota que te has tomado muchas molestias con esto."
          },
          "why": "Labeling a positive reinforces it, and the generosity named tends to grow; it also costs nothing and asks for nothing.",
          "counter": "When your effort is labeled just before a request, enjoy it and then judge the request on its own terms; praise does not create an obligation."
        },
        {
          "title": "Label the hesitation",
          "situation": "You hear a yes in a voice that does not sound like one.",
          "move": {
            "en": "I heard a yes, but it sounded like there was some hesitation in it.",
            "rio": "Escuché un sí, pero me dio la sensación de que había alguna duda.",
            "es": "He oído un sí, pero me ha dado la sensación de que había alguna duda."
          },
          "why": "It surfaces a counterfeit yes while there is still time to deal with the objection behind it, and it does so without accusing anyone of lying.",
          "counter": "If your hesitation is labeled, decide whether to name the real concern; saying \"it's nothing\" banks a commitment you may not intend to keep."
        }
      ],
      "fieldDrills": [
        {
          "title": "One label a day",
          "task": "For seven days, use one real label a day on someone mildly irritated: a service agent after a hard customer, a colleague after a bad meeting, a relative complaining about a plan. Use the exact form and hold the silence. Each evening, write the label, what came back, and whether the person corrected you."
        },
        {
          "title": "Write the audit",
          "task": "Before your next hard conversation at work or at home, list every negative thing the other side could say about you. Pick the two or three that sting most, write them as labels without denial, and rehearse them aloud until you can say them slowly. After the conversation, record the first reply."
        },
        {
          "title": "Label, stop, refuse",
          "task": "Choose one request you are going to refuse this week anyway. Refuse it with the label-stop-boundary sequence: name the pressure, pause for a full two seconds, state the boundary without \"but\" and without a reason. Record whether the request came back, and in what form."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Which mirror, and when?",
        "intro": "Each scene gives a line from the other side. Choose the response that uses the mirror as this part defines it, or the reading of a mirror used on you.",
        "items": [
          {
            "scene": "A buyer at a regional hospital group says, on a renewal call, \"We'd need at least a fifteen percent reduction before we could even consider renewing.\" You have no idea where the number comes from: a budget, a competitor's quote, or a negotiating habit. You want to learn what it rests on without challenging it.",
            "options": [
              "\"What do you mean by fifteen percent?\"",
              "\"Fifteen percent?\" and then silence",
              "\"That's a lot. Our margins can't take fifteen percent.\""
            ],
            "answer": 1,
            "why": "Mirroring the number with a slight lift and then waiting asks the buyer to say more without asking them to justify themselves, and people reword rather than repeat. \"What do you mean\" sounds like a challenge and invites defense. Arguing the number commits you to a position before you know what it rests on."
          },
          {
            "scene": "Your manager stops at your desk at the end of a long project and says, \"Let's print two copies of every file from the project,\" a job that would take a week. You think it is unnecessary, since everything is already backed up, and this manager treats any objection as a request to do less work.",
            "options": [
              "\"That will take a week. There's a better way.\"",
              "\"Sure, I'll get started.\"",
              "\"I'm sorry, two copies?\" in a calm voice, then four seconds of silence"
            ],
            "answer": 2,
            "why": "The sequence of calm voice, \"I'm sorry\", mirror and silence lets the manager explain and revise the request without hearing any disagreement to push against. Objecting directly triggers the very reaction you predicted. Agreeing commits you to a week of work that the manager might have dropped on reflection."
          },
          {
            "scene": "Late in a partnership negotiation, a counterpart mentions in passing that the board has concerns. The negotiator mirrors: \"The board has concerns?\" Before the counterpart can answer, the negotiator adds, \"Is it the budget? Or the timeline?\" The counterpart says, \"The budget,\" and nothing more. What went wrong?",
            "options": [
              "The mirror failed because it was stepped on; the questions gave an easy short answer",
              "The mirror succeeded because it produced a clear answer",
              "The mirror failed because it used the wrong words"
            ],
            "answer": 0,
            "why": "A mirror needs silence to work. Adding questions turned an open invitation to elaborate into a multiple choice, and the counterpart picked one option and stopped. The words chosen were fine; the board's concerns were the critical phrase. A short answer to a menu is not the elaboration the mirror was for."
          },
          {
            "scene": "At dinner, your uncle presses you to lend him money. You say you are too stretched this month. He says, \"Too stretched?\" and waits. You find yourself listing your expenses, then agreeing that maybe a smaller amount would be possible.",
            "options": [
              "He was simply curious about your finances",
              "A mirror and its silence drew out an explanation he could negotiate against; confirm and stop instead",
              "He was labeling your emotion"
            ],
            "answer": 1,
            "why": "Your words came back with a lift and a pause, and the silence pulled out details that became material for a counteroffer. Confirming and stopping (\"Yes. Too stretched.\") hands the silence back without opening a negotiation. A label would have named a feeling, such as worry; this repeated your own words."
          },
          {
            "scene": "You are moving a shared equipment cabinet during an office reshuffle and ask a colleague where it should go. The colleague says, in an impatient voice and without looking up, \"It's fine, put it wherever you want.\" You suspect it is not fine at all and that there is a preferred place.",
            "options": [
              "\"Wherever I want?\" with an inquisitive lift, then silence",
              "\"Great, I'll put it by the printer.\"",
              "\"You sound annoyed. Why?\""
            ],
            "answer": 0,
            "why": "Mirroring the word that clashes with the tone invites the colleague to resolve the inconsistency themselves, which usually produces the real preference. Taking \"wherever\" literally banks a counterfeit permission. Naming the annoyance and asking why is likely to produce denial."
          },
          {
            "scene": "On a long flight, the passenger next to you mentions that she has been a structural engineer for twenty years and is heading to inspect a bridge. You work in construction procurement and would like to learn how firms like hers choose suppliers. You want her to keep talking without sounding like you are echoing her word for word.",
            "options": [
              "\"Twenty years? Twenty years?\"",
              "\"I'm sorry, structural engineer?\"",
              "\"Long time. I can only imagine the bridges you've seen go up.\""
            ],
            "answer": 2,
            "why": "Theme repetition reflects the weight of what she said in two words and adds a short provocative statement, which invites a story and sounds natural in a social setting. A doubled mirror sounds like disbelief. The \"I'm sorry\" opener belongs to disagreeing with a forceful request, not to casual conversation."
          }
        ]
      },
      "scripts": [
        {
          "title": "Mirror the number",
          "situation": "The other side names a figure or deadline you need to understand before responding.",
          "move": {
            "en": "Fifteen percent?",
            "rio": "¿Quince por ciento?",
            "es": "¿Un quince por ciento?"
          },
          "why": "Repeating the critical word with a lift asks for elaboration without a challenge, and the second version of a demand is usually more qualified than the first.",
          "counter": "If your number is mirrored back to you, confirm it and stop (\"Yes, fifteen\"), rather than explaining how you arrived at it."
        },
        {
          "title": "Disagree without disagreeing",
          "situation": "A forceful manager or client makes a request you think is a mistake.",
          "move": {
            "en": "I'm sorry, two copies? [four seconds of silence]",
            "rio": "Perdón, ¿dos copias? [cuatro segundos de silencio]",
            "es": "Perdona, ¿dos copias? [cuatro segundos de silencio]"
          },
          "why": "The softener and the mirror let the other person explain and revise their own request without hearing any objection to push against.",
          "counter": "If someone answers your instruction with \"I'm sorry\" and your own words, notice that you are being invited to reconsider; restate the request once, briefly, if you still want it."
        },
        {
          "title": "Mirror the absolute",
          "situation": "Someone uses \"never\", \"always\", \"everyone\" or \"standard\" to close off a point.",
          "move": {
            "en": "Standard terms?",
            "rio": "¿Condiciones estándar?",
            "es": "¿Condiciones estándar?"
          },
          "why": "Absolutes and \"standard\" often hide a claim that is negotiable; mirroring the word asks the speaker to unpack it, and they frequently qualify it themselves.",
          "counter": "When your absolute is mirrored, either hold it in one sentence or admit the exception; a long defense shows that it was not absolute."
        },
        {
          "title": "Theme repetition",
          "situation": "In a social or sales setting, a bare echo would sound odd but you want the other person to keep talking.",
          "move": {
            "en": "Long time. I can only imagine what you've seen.",
            "rio": "Un montón de tiempo. Me imagino todo lo que habrás visto.",
            "es": "Mucho tiempo. Me imagino todo lo que habrás visto."
          },
          "why": "Reflecting the theme in a word or two and adding a provocative statement invites a story while sounding like ordinary interest.",
          "counter": "If a stranger reflects your theme and then waits, decide how much of the story you want to tell before you start telling it."
        }
      ],
      "fieldDrills": [
        {
          "title": "Ten mirrors a day",
          "task": "For one week, use ten mirrors a day in low-stakes conversations: service staff, colleagues, anyone describing a problem. Hold at least four seconds after each. Keep a tally of elaborations, corrections and puzzled looks, and note the change in the ratio from the first day to the last."
        },
        {
          "title": "The drive-by test",
          "task": "The next time someone drops a poorly thought-out request on you, at work or from a relative, answer only with the calm voice, \"I'm sorry\", a mirror of the key words, and silence, repeated as needed. Write down every change the other person made to their own request without you arguing."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Pacing, leading or giving it away?",
        "intro": "Each scene describes someone building rapport on purpose, or having it built on them. Choose the move or reading that fits the method this part teaches.",
        "items": [
          {
            "scene": "An investigator sits facing a guarded witness across a small table. For the first few minutes the witness answers in short sentences, arms folded. Then he leans back and crosses his right leg over his left. The investigator wants to mirror the posture as part of building rapport, without the witness noticing that she is doing it.",
            "options": [
              "Cross her left leg over her right a few seconds later, while looking at her notes",
              "Cross her right leg over her left immediately",
              "Cross her left leg over her right immediately, watching his legs as she does it"
            ],
            "answer": 0,
            "why": "Facing someone, you mirror: the opposite leg, so he sees his own posture reflected, returned after a delay of a few seconds while your attention appears to be elsewhere. Copying on the same side is matching, for side-by-side seating. Copying at once while watching the movement is the beginner's error that makes the technique visible."
          },
          {
            "scene": "A sales rep has been matching a client's posture and speaking pace for about five minutes over coffee, returning his movements after a short delay. The conversation has warmed up. She wants to know whether the client has begun to follow her lead before she moves to the pitch she came to make.",
            "options": [
              "Ask the client whether they feel comfortable",
              "Take a slow sip of water and count the seconds until the client does the same",
              "Speed up her speech to create energy"
            ],
            "answer": 1,
            "why": "A small lead, such as a sip, a breath, a step back or a glance away, tests whether pacing has turned into following; the method treats a response within about seven seconds as a sign of it. Asking makes the process conscious. Speeding up abandons the pace you built and leads in the wrong direction for a calm decision."
          },
          {
            "scene": "The contractor renovating your kitchen calls to complain that you paid his last two invoices late. He is partly right. He is speaking rapidly, almost shouting, and interrupting himself, and he hints that his crew may not show up next week. You want to bring the conversation down to a level where you can agree a payment schedule, without telling him to calm down.",
            "options": [
              "Match his volume and anger exactly so he feels heard",
              "Speak quietly and slowly from the start",
              "Match about half his volume and his pace for a minute, without the anger, then slow down"
            ],
            "answer": 2,
            "why": "The method matches pace and energy partially, never hostility, and only then leads downward; a person who has been paced will often slow with you. Matching anger escalates it. Starting quiet and slow puts you out of step with him, so there is nothing for him to follow."
          },
          {
            "scene": "A director has to propose a reorganization to a team that has been through two bad ones in three years and expects the worst. Before showing the plan, she tells a short story about a friend's company that restructured smoothly, with everyone clear on their role within a month. Then she presents the plan.",
            "options": [
              "A mirror",
              "State elicitation through a third-party story, a form of priming",
              "An accusation audit"
            ],
            "answer": 1,
            "why": "Describing an experience obliges the listener to imagine it and so produces a trace of the state; routing it through a friend lowers scrutiny of the teller. Placing it just before the proposal is the priming structure. It repeats none of the team's words, so it is not a mirror, and it names no accusation."
          },
          {
            "scene": "Your neighbor has been unusually warm all week, praising your garden and asking about your work. On Saturday he asks to borrow your car for a long trip. You say no. For the rest of the month he barely nods when you pass.",
            "options": [
              "The warmth was transactional, and its drop after the answer exposed it",
              "He was offended by the refusal, which proves nothing about the earlier warmth",
              "This was pacing and leading"
            ],
            "answer": 0,
            "why": "Warmth that rises before a request and falls after a no is the signature this part's placement rule warns against. One drop could have other causes, but the timing, a week of attention aimed at one request and then withdrawn, is the cluster. No posture or pace was matched, so it was not pacing."
          },
          {
            "scene": "A junior consultant meets a defensive client for the first time. The client has been burned by consultants before, speaks curtly, and keeps checking his phone. She has twenty minutes to get him talking about the real problems in his operation. She wants to lower his guard quickly using the method's imperfection tools.",
            "options": [
              "Present herself as flawless so the client trusts her competence",
              "Criticize the previous consulting firm to show she is on the client's side",
              "Admit early, lightly, that she reorganized her notes three times on the way in, then get to work"
            ],
            "answer": 2,
            "why": "A small, true, slightly funny confession lowers the threat a competent stranger represents without undermining her expertise. A flawless front keeps a defensive person defended. Criticizing others breaks the method's rule never to criticize or complain, and it signals what she might say about this client later."
          }
        ]
      },
      "scripts": [
        {
          "title": "Situational pacing",
          "situation": "You want a colleague to accept that they are the right person to make a call.",
          "move": {
            "en": "You've been on this account three years, you know the client better than anyone here, you've seen every version of this deck, and you'll know straight away which option works.",
            "rio": "Hace tres años que llevás esta cuenta, conocés al cliente mejor que nadie, viste todas las versiones de esta presentación, y vas a saber enseguida qué opción funciona.",
            "es": "Llevas tres años con esta cuenta, conoces al cliente mejor que nadie, has visto todas las versiones de esta presentación, y vas a saber enseguida qué opción funciona."
          },
          "why": "A run of statements the listener knows to be true builds a rhythm of silent agreement that the final statement rides on.",
          "counter": "When a list of undeniable facts about you ends in a claim about what you will feel or decide, separate the last item and answer it on its own."
        },
        {
          "title": "Mini-confession",
          "situation": "A guarded counterpart is treating you as a threat in a first meeting.",
          "move": {
            "en": "I'll admit I reorganized these notes three times on the way over.",
            "rio": "Te confieso que reordené estas notas tres veces en el camino.",
            "es": "Te confieso que he reordenado estas notas tres veces de camino aquí."
          },
          "why": "A small, true, common flaw makes you less threatening and invites the other person to relax in return.",
          "counter": "A charming confession just before a request is still a move; enjoy it, and weigh the request separately."
        },
        {
          "title": "Prime through a third party",
          "situation": "You are about to propose a change to people who expect it to go badly.",
          "move": {
            "en": "A friend's team went through almost the same change last spring, and within a month everyone knew exactly what they owned.",
            "rio": "El equipo de un amigo pasó por un cambio casi igual el año pasado, y en un mes todos sabían exactamente de qué se ocupaba cada uno.",
            "es": "El equipo de un amigo pasó por un cambio casi idéntico la primavera pasada, y en un mes todo el mundo sabía exactamente de qué se encargaba."
          },
          "why": "Hearing an experience obliges the listener to imagine it, and a third-party story is screened less critically than a claim about yourself.",
          "counter": "When a smooth-success story arrives just before a proposal, ask what in this plan is different from the story."
        }
      ],
      "fieldDrills": [
        {
          "title": "Mirror without being seen",
          "task": "For one week, mirror or match posture in every conversation, returning movements after a few seconds and skipping every fourth, until you can do it without discomfort. Twice a day, check whether the other person seemed to notice. At the end, write which settings made it easy and which made it obvious."
        },
        {
          "title": "Test one lead",
          "task": "In three low-stakes conversations, pace posture and speed for several minutes, then test a single lead: a sip, a deep breath, a half step back. Predict beforehand whether it will be followed and how quickly. Record the result and whether you felt the conversation change afterward."
        },
        {
          "title": "Five priming scenarios",
          "task": "Write five priming scenarios for situations you will actually face: a budget meeting, a price talk, a family decision, a hiring call, a request to a neighbor. For each, choose the state you want and a short third-party story or question that evokes it. Use two of them this week and log what happened."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Commitment or counterfeit?",
        "intro": "Each scene tests a question built for no, the difference between \"that's right\" and \"you're right\", the rule of three, or a voice. Choose the line or reading that fits.",
        "items": [
          {
            "scene": "You are calling a busy operations manager at a logistics firm you have never worked with, to propose a short meeting about a scheduling tool. You expect to be one of several such calls they get that day. You want an opening question that leaves them feeling in control rather than cornered.",
            "options": [
              "\"Do you have a few minutes to talk?\"",
              "\"Is now a bad time to talk?\"",
              "\"You'd agree that saving money matters, right?\""
            ],
            "answer": 1,
            "why": "The no-oriented question lets the manager protect their time by saying no, and either answer moves you forward: a no brings attention, a yes brings a better time. The first invites a reluctant yes or an evasive maybe. The third is the first rung of a yes-ladder and puts most listeners on guard."
          },
          {
            "scene": "For forty minutes you have explained to a partner company's lead why the joint launch needs to move faster. At the end, the lead says, \"You're right, we should probably move faster on this,\" and changes the subject to next quarter's conference. You end the call satisfied. Two weeks later nothing has moved.",
            "options": [
              "\"You're right\" was a counterfeit used to end the discussion; it should have been tested",
              "The partner agreed and then changed their mind",
              "The partner was confirming a fact"
            ],
            "answer": 0,
            "why": "\"You're right\" is what people say to make a persistent speaker stop; it agrees in principle and commits to nothing. A summary aimed at \"that's right\" and a how question about implementation would have exposed it on the call. Nothing in the scene suggests a real agreement that later changed."
          },
          {
            "scene": "A sixteen-year-old has promised, for the third weekend in a row, to be home from a party by eleven. The last two promises were broken by more than an hour. His parent wants to know whether this promise is real before agreeing to let him go, and does not want another argument.",
            "options": [
              "Make him repeat \"I promise\" three times",
              "Accept the promise and add a punishment if he breaks it",
              "Summarize what he wants from the evening until he says \"that's right\", then ask how he'll get home by eleven if the party runs late"
            ],
            "answer": 2,
            "why": "The rule of three varies the form: the original yes, a summary drawing \"that's right\", and a how question about implementation. Repeating the same words three times sounds like nagging and tests nothing. A punishment may change the cost of breaking the promise but does not tell you whether it is real."
          },
          {
            "scene": "A contact at another firm was enthusiastic about a joint project after your first meeting and promised to send a draft agreement. Since then she has not answered three emails over a month. You still want the project, and you want a reply without sending a fourth polite reminder that will be ignored like the others.",
            "options": [
              "\"Just following up again on my last message.\"",
              "\"Have you given up on this project?\"",
              "\"Please let me know your thoughts at your earliest convenience.\""
            ],
            "answer": 1,
            "why": "The single-line no-oriented question invites a quick, defensive no and carries an implicit signal that you are ready to walk away, which plays on the reader's aversion to loss. Polite reminders ask for a yes the reader has already been avoiding, and are easy to ignore again."
          },
          {
            "scene": "Your brother-in-law calls on a Tuesday and asks, warmly, \"Would it be totally unreasonable if the four of us stayed with you for the long weekend?\" You hear yourself say, \"No, of course not,\" and only after hanging up realize you have just agreed to four days of guests in a two-bedroom apartment.",
            "options": [
              "A label of your feelings",
              "A yes-ladder",
              "A no-oriented question; answer the content, not the form"
            ],
            "answer": 2,
            "why": "The question was built so that your protective no meant yes. Recognizing the form lets you answer the actual request: \"Four days won't work; Saturday night would.\" There was no run of easy yeses, so it was not a ladder, and no feeling of yours was named."
          },
          {
            "scene": "In a contract negotiation with a large client, their counsel asks you to accept their standard work-for-hire clause, which would give them ownership of everything your firm produces. Your firm never agrees to it. The rest of the contract is going well, and you want this point closed without inviting a debate or souring the mood.",
            "options": [
              "In the playful voice: \"Is there any chance we could maybe look at alternatives to that?\"",
              "In the DJ voice, falling at the end: \"We don't do work-for-hire.\"",
              "In the assertive voice: \"That clause is completely unacceptable.\""
            ],
            "answer": 1,
            "why": "The calm, slow, downward voice is the one the method reserves for points that will not move; a plain declaration with no alternative attached gives nothing to negotiate over. The hedged question invites a counterproposal. The assertive voice signals dominance and draws pushback."
          }
        ]
      },
      "scripts": [
        {
          "title": "Ask for the meeting",
          "situation": "You want a few minutes of a busy person's time.",
          "move": {
            "en": "Is now a bad time to talk?",
            "rio": "¿Te agarro en un mal momento?",
            "es": "¿Te pillo en mal momento?"
          },
          "why": "Saying no lets the listener protect their time and feel in control, and either answer moves you forward.",
          "counter": "If it is asked of you, answer the real question: whether you want to talk, not whether it is a bad time."
        },
        {
          "title": "Propose by inviting a no",
          "situation": "You want agreement to a proposal without pushing for yes.",
          "move": {
            "en": "Would it be unreasonable to split the work this way?",
            "rio": "¿Te parece descabellado repartir el trabajo así?",
            "es": "¿Te parecería poco razonable repartir el trabajo así?"
          },
          "why": "The listener protects themselves by saying no and, in doing so, accepts the proposal.",
          "counter": "When a question is built so that your no means yes, answer the content: say what you will and will not do."
        },
        {
          "title": "Wake a silent contact",
          "situation": "A counterpart has stopped answering about a deal or project.",
          "move": {
            "en": "Have you given up on this project?",
            "rio": "¿Abandonaron el proyecto?",
            "es": "¿Habéis abandonado el proyecto?"
          },
          "why": "It invites a quick defensive no and signals that you are ready to walk away, which plays on the other side's aversion to loss.",
          "counter": "If you receive it, reply with your real status, not a reflexive reassurance that commits you to more than you intend."
        },
        {
          "title": "Summarize for \"that's right\"",
          "situation": "A counterpart is stuck on a demand and you need them to feel fully understood before anything moves.",
          "move": {
            "en": "So it sounds like you've been asked to cut costs twice this year, nobody upstairs has acknowledged what that took, and this contract feels like the one place you still have a say.",
            "rio": "Entonces parece que te pidieron recortar costos dos veces este año, nadie arriba reconoció lo que eso costó, y este contrato es el único lugar donde todavía tenés voz.",
            "es": "Entonces parece que te han pedido recortar costes dos veces este año, nadie arriba ha reconocido lo que eso ha supuesto, y este contrato es el único sitio donde todavía tienes voz."
          },
          "why": "A paraphrase plus a label of the emotion behind it, offered as their world rather than yours, draws \"that's right\", a judgment they make of their own free will.",
          "counter": "Agreeing that a description of you is accurate does not oblige you to accept the solution offered next; answer the proposal separately."
        },
        {
          "title": "Test the commitment",
          "situation": "Someone has agreed to deliver something, and you need to know whether the yes is real.",
          "move": {
            "en": "What do we do if we fall behind on this?",
            "rio": "¿Qué hacemos si nos atrasamos con esto?",
            "es": "¿Qué hacemos si nos retrasamos con esto?"
          },
          "why": "A how or what question about implementation is the third pass of the rule of three; counterfeits tend to crack on it.",
          "counter": "If you are asked how you will deliver and you have no answer, say so now; a vague reply will be read as a commitment."
        }
      ]
    }
  },
  "Br4": {
    "P1": {
      "drill": {
        "title": "Which line draws them out?",
        "intro": "Each scene ends at the moment you speak. Pick the line that puts the right part of speech on the table, or the counter when the four parts are being used on you.",
        "items": [
          {
            "scene": "You manage a team lead whose project has slipped twice. You need to know whether Friday's delivery is real before a client call on Monday. You have already asked, \"How's the timeline looking?\" and got a vague \"Pretty good.\" You are about to ask again, and you can feel your tone tightening.",
            "options": [
              "\"And how confident are you in Friday, really?\"",
              "\"I'm asking because the client call is Monday and I'm worried we're promising a date we can't hold. Two milestones slipped. Is Friday real, or should I move the call?\"",
              "\"Okay, great, let me know if anything changes.\""
            ],
            "answer": 1,
            "why": "The second question in a row is where the lead starts guessing your frame, and a bare \"really?\" tells them the first answer was not believed. The four-part line states the purpose, the worry and the evidence, and offers a choice that does not require defending the plan. Dropping it leaves you with the vague answer."
          },
          {
            "scene": "At a family dinner, your uncle asks how much you're making these days, then how secure your job is, then whether you have savings. Nobody has said why. You suspect a request is coming but have not heard it. Everyone at the table has gone quiet to listen.",
            "options": [
              "\"Before I answer, what's this for?\"",
              "Answer each question briefly and honestly to keep the peace.",
              "\"Why are you always so nosy about money?\""
            ],
            "answer": 0,
            "why": "This is a veiled frame: a run of questions whose purpose is withheld so you answer before you know what the answers will be used for. Asking for the frame is the counter. Answering hands over information for an unknown use; the accusation turns it into a fight and still leaves the frame hidden."
          },
          {
            "scene": "In a project review, a peer says, \"I noticed the error rate went up the month after you took over the reconciliation,\" and then says nothing more. Your manager is in the room, the slide with the numbers is still up, and everyone waits for you.",
            "options": [
              "Explain at length why the error rate rose and who else was involved.",
              "Stay silent and let the moment pass.",
              "\"Are you saying the increase is down to me? If so, let's look at it directly.\""
            ],
            "answer": 2,
            "why": "An illustration with the advocacy deliberately left off is insinuation: you are invited to supply the accusation and defend against it. Asking whether they are making the claim forces the advocacy into the open, where it can be answered as a claim. A long defense accepts the unstated charge; silence lets it stand."
          },
          {
            "scene": "You are proposing a new vendor to a director who rarely states a view and tends to ask question after question in meetings. You want an honest reaction, not polite questions until the meeting ends. Last time, the director asked fourteen questions and the decision was deferred.",
            "options": [
              "Keep answering their questions until they run out.",
              "\"If this were your call alone, what would you do?\"",
              "\"I'm sure you agree this is the better option.\""
            ],
            "answer": 1,
            "why": "A person who uses inquiry to avoid advocacy needs explicit permission to state a position. Asking what they would do if it were their call supplies that. Answering more questions keeps them hidden. The third line is a rhetorical inquiry: it collects a nod and loses the information you wanted."
          },
          {
            "scene": "You are emailing a contractor about a bathroom job that has run three days over. Your draft reads: \"Hi, just checking in, how's everything going with the job? Any idea when it might wrap up?\" Your guests arrive Saturday and you need the room by Friday.",
            "options": [
              "Send it as written; it's friendly and non-confrontational.",
              "Add \"No rush at all!\" to soften it further.",
              "\"I'm writing about the finish date (frame). I need the bathroom back by Friday (advocate); we have guests arriving Saturday (illustrate). Can you hit Friday, and if not, what day can you commit to (inquire)?\""
            ],
            "answer": 2,
            "why": "The draft is a naked inquiry plus a softener: the contractor cannot see what you need and will answer with something vague. The four-part version states the deadline, gives the reason that makes it real and asks a question with room for a true answer. Adding \"no rush\" invites the delay you are trying to end."
          },
          {
            "scene": "Mid-negotiation, the other side's lead says, \"Surely you can see this is the only reasonable price, can't you?\" Their tone makes clear which answer they want. Their colleague is taking notes, and the price is well above what your market research supports.",
            "options": [
              "\"Is that a real question, or are you asking me to agree?\"",
              "\"Yes, I can see why you'd say that.\"",
              "\"No, it's absurd.\""
            ],
            "answer": 0,
            "why": "This is rhetorical inquiry used as a lever: a question built to collect a small yes that will later be cited as agreement. Naming it without heat takes the lever away and reopens the substance. Agreeing hands over the yes; the flat \"absurd\" escalates and still gives them a reaction to work with."
          }
        ]
      },
      "scripts": [
        {
          "title": "The four-part opener",
          "situation": "You open a meeting where a decision is overdue and you want people to say what they actually think.",
          "move": {
            "en": "We're halfway to the deadline and we haven't decided anything. I think the most useful thing today is to agree on the vendor. The pilot numbers point to the second one. Does that match what you're seeing, or am I missing something?",
            "rio": "Estamos a mitad de camino del plazo y todavía no decidimos nada. Creo que lo más útil hoy es ponernos de acuerdo con el proveedor. Los números del piloto apuntan al segundo. ¿Coincide con lo que ven ustedes, o se me escapa algo?",
            "es": "Vamos por la mitad del plazo y aún no hemos decidido nada. Creo que lo más útil hoy es cerrar lo del proveedor. Los datos del piloto apuntan al segundo. ¿Os cuadra con lo que estáis viendo, o se me escapa algo?"
          },
          "why": "Framing, advocacy and illustration remove the reasons to answer guardedly, and the closing question names disagreement as welcome.",
          "counter": "If someone opens with questions and no frame, ask before answering: \"What's the decision this is feeding?\""
        },
        {
          "title": "Advocacy before the second question",
          "situation": "You have asked one question about a deadline and got a vague answer.",
          "move": {
            "en": "Let me say why I'm asking. I'm worried Friday isn't real, because the last two milestones slipped. Is Friday solid, or should I move the client call now?",
            "rio": "Te digo por qué pregunto. Me preocupa que el viernes no sea real, porque los dos últimos hitos se corrieron. ¿El viernes está firme, o muevo ya la llamada con el cliente?",
            "es": "Te digo por qué lo pregunto. Me preocupa que el viernes no sea realista, porque los dos últimos hitos se retrasaron. ¿El viernes es firme, o muevo ya la llamada con el cliente?"
          },
          "why": "It ends the guessing that a second bare question starts, and the two options let the other person admit a problem without defending the plan.",
          "counter": "When you are asked a second probing question with no stated purpose, answer the first part and ask: \"What are you weighing on your side?\""
        },
        {
          "title": "The vulnerable description",
          "situation": "A meeting is running at a pace that is shutting people out and you want to change it without attacking anyone.",
          "move": {
            "en": "I'm feeling shut out by how fast this is moving, and I don't think it's getting us to a decision. Is anyone else feeling that?",
            "rio": "Siento que esto va tan rápido que me estoy quedando afuera, y no creo que nos esté llevando a una decisión. ¿Alguien más lo siente así?",
            "es": "Tengo la sensación de que esto va tan deprisa que me estoy quedando fuera, y no creo que nos esté llevando a ninguna decisión. ¿Alguien más lo nota?"
          },
          "why": "It reports your state and the behavior it is tied to, without accusing, and the question invites others to say what they feel, which is often where the real information is.",
          "counter": "If someone uses a feeling to pressure you (\"I'm really hurt you'd even question this\"), acknowledge it and return to the substance: \"I hear that. I still need an answer on the numbers.\""
        }
      ],
      "fieldDrills": [
        {
          "title": "Mark three emails",
          "task": "Take three emails you sent this week that asked for something. Mark each sentence F, A, I or Q for frame, advocate, illustrate or inquire. Note which part is missing in each. Rewrite one in all four parts and send its next version that way, then compare the reply with the ones you usually get."
        },
        {
          "title": "Ask for the missing part",
          "task": "For five days, listen for veiled frames, insinuating illustrations and rhetorical questions in meetings, calls and family conversations. Once a day, ask for the missing part in a neutral voice: the purpose, the claim, or whether the question is real. Write down what the answer revealed that you would not otherwise have known."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Answer the concern, hold the term",
        "intro": "Each scene shows a position and the concern you have read under it. Pick the line that answers the concern without giving away the term, or the counter when the move is being used on you.",
        "items": [
          {
            "scene": "A vendor's account director says, \"We can't do twenty-four months. It's twelve or we walk.\" Earlier in the call they mentioned twice that they own the risk on this account and their leadership will hold them to it. Your pricing only works at the two-year rate.",
            "options": [
              "\"You just need to feel in control. Fine, twelve months at the twenty-four-month rate.\"",
              "\"You're the one carrying this risk, so the term should be your call. We can't offer the two-year rate on twelve months, so here are two twelve-month structures. Which fits better?\"",
              "\"Then I guess we walk too.\""
            ],
            "answer": 1,
            "why": "The concern is autonomy and standing, and the answer gives them the decision while holding the price. The first line names the need as an accusation and gives the term away; the third meets a position with a position and leaves the concern unanswered, so the deadlock stays."
          },
          {
            "scene": "A senior auditor who has run the process for fifteen years tells you, in front of two junior staff, that the new template you are introducing is sloppy and was built by people who have never run an audit. Your rollout date is fixed and approved.",
            "options": [
              "\"Times change. We have to modernize whether you like it or not.\"",
              "\"You're right, let's delay the rollout until you're comfortable.\"",
              "\"Your controls are why the last three audits came back clean. Before we roll this out, which check do you see missing from the template?\""
            ],
            "answer": 2,
            "why": "The concern is particular status. Impact validation names what their work actually did, and the question gives them a role in improving the template without moving the date. The first line tramples status and hardens the opposition; the second answers the concern by conceding the term."
          },
          {
            "scene": "Your brother has asked to borrow a large sum for the third time. Tonight he opens with, \"You've always been the one I can count on, more than anyone in this family,\" and then makes the request. You have already decided you will not lend more until the last two loans are repaid.",
            "options": [
              "\"Thank you, that means a lot. And no, I'm not able to lend it this time.\"",
              "\"Okay, how much do you need?\"",
              "\"Don't try to butter me up.\""
            ],
            "answer": 0,
            "why": "Supply arriving just before a request is the pattern White Belt Module 3 Part 4 trained you to notice. Accepting the appreciation and refusing the request keeps the two separate. Agreeing lets the supply buy the yes; the accusation turns a refusal into a fight about motives."
          },
          {
            "scene": "A procurement lead is undecided about switching to your platform. When you ask how important a faster rollout is to her, from zero to ten, she says, \"Maybe a six.\" She has not yet said why she is considering a change at all, and her team is happy enough with the current tool.",
            "options": [
              "\"Only a six? A faster rollout would save you months.\"",
              "\"Why a six and not a three?\"",
              "\"Got it. What would make it a ten?\""
            ],
            "answer": 1,
            "why": "Asking why the number is not lower makes the person list their own reasons in favor, in their own words. Arguing for a higher number triggers the other side of their ambivalence. Asking what would make it a ten invites a list of what is missing, which is useful later but draws out objections first."
          },
          {
            "scene": "A long-time colleague says, \"I haven't asked you for much over the years, but I'm asking now. Sign off on the budget today.\" The numbers look roughly fine, but you have not checked them, and the colleague is standing at your desk waiting.",
            "options": [
              "Sign off; the relationship is worth more than a few hours.",
              "\"No. I don't sign things because of who's asking.\"",
              "\"Since you're asking me, I'll look at it again with an open mind and get back to you in the morning.\""
            ],
            "answer": 2,
            "why": "This is affiliation being spent to buy agreement. The prepared sentence honors the relationship and still takes the decision out of the moment so you can check it with your head. Signing lets the connection decide; the flat refusal damages the affiliation and rejects a deal that may be fine."
          },
          {
            "scene": "You are mediating between two department heads before a budget meeting. Neither has said what they actually want from it, and last quarter the same meeting ended in a shouting match over agenda items. Both have told you privately that the other one is unreasonable.",
            "options": [
              "Open by asking each to write and share one sentence on what they need from today, then ask what the other is seeking.",
              "Start on the first agenda item to keep things moving.",
              "Ask each to explain why the other's proposal is wrong."
            ],
            "answer": 0,
            "why": "Stating goals at the start makes the quiet negotiation over topics and process explicit before it can go wrong, and asking what the other seeks draws out interests. Starting on substance repeats last quarter. Asking for critiques invites witness-stand questions and hardens both positions."
          }
        ]
      },
      "scripts": [
        {
          "title": "Merit, then the term",
          "situation": "Someone makes a case you disagree with, for a raise, a price or a change, and you want them to feel heard without conceding.",
          "move": {
            "en": "I think you have good reason to feel that way. You've carried two of our largest clients this year. Here's where I am on the number.",
            "rio": "Creo que tenés buenos motivos para sentirlo así. Este año sostuviste dos de nuestros clientes más grandes. Te cuento dónde estoy yo con el número.",
            "es": "Creo que tienes buenos motivos para verlo así. Este año has llevado dos de nuestros clientes más grandes. Te cuento dónde estoy yo con la cifra."
          },
          "why": "Communicating real merit lowers the need to repeat the case louder, and it concedes nothing about the term that follows.",
          "counter": "If appreciation arrives just before a request, take it and answer the request separately: \"Thank you. And on the request itself, no.\""
        },
        {
          "title": "Impact validation",
          "situation": "You need cooperation from someone whose expertise matters and who may feel overlooked.",
          "move": {
            "en": "The way you isolated that dependency cut two hours off our rollout plan. Before we lock the next phase, I'd like your eye on it.",
            "rio": "La forma en que aislaste esa dependencia nos ahorró dos horas en el plan de lanzamiento. Antes de cerrar la próxima etapa, me gustaría que la mires vos.",
            "es": "Cómo aislaste esa dependencia nos ahorró dos horas en el plan de despliegue. Antes de cerrar la siguiente fase, me gustaría que le echaras un vistazo."
          },
          "why": "It reports a consequence instead of grading the person, so it carries no claim of status and is hard to dismiss as flattery.",
          "counter": "If someone credits you with a trait just before asking you to live up to it, notice the reputation being handed to you and decide on the request as if the compliment had not been paid."
        },
        {
          "title": "The interest question",
          "situation": "The other side has stated a position and you want the interest behind it.",
          "move": {
            "en": "Help me understand where you're coming from on this. Of everything we've discussed, what matters most to you?",
            "rio": "Ayudame a entender desde dónde lo ves. De todo lo que hablamos, ¿qué es lo que más te importa?",
            "es": "Ayúdame a entender cómo lo ves. De todo lo que hemos hablado, ¿qué es lo que más te importa?"
          },
          "why": "Open questions asked to learn invite the person to talk about what they care about rather than defend what they demanded.",
          "counter": "If you are being asked to rank everything you care about early, answer with your interests and keep your priorities to trade: \"Several things matter. What's at the top of your list?\""
        },
        {
          "title": "The ruler",
          "situation": "Someone is undecided about a change you want them to make.",
          "move": {
            "en": "On a scale of zero to ten, how important is this to you? ... Why that number and not a lower one?",
            "rio": "Del cero al diez, ¿qué tan importante es esto para vos? ... ¿Por qué ese número y no uno más bajo?",
            "es": "Del cero al diez, ¿cuánto te importa esto? ... ¿Por qué ese número y no uno más bajo?"
          },
          "why": "The follow-up can only be answered with the person's own reasons in favor, which persuade them more than yours would.",
          "counter": "If a salesperson walks you through the same scale, notice that you are building their case; give the number and stop, or say \"I'd rather decide on the numbers.\""
        }
      ],
      "fieldDrills": [
        {
          "title": "One merit a day",
          "task": "Each day for a week, in one disagreement at work or at home, find one real merit in the other person's thinking, feeling or effort and say it aloud before you give your own view. Write down whether their next turn got longer or shorter, calmer or louder, and whether anything new came out."
        },
        {
          "title": "Goal sentence and five questions",
          "task": "Before your next meeting that matters, write one sentence on what you want from it and run the five preparation questions: goals, how you will start, likely obstacles, your response, and what would make it worth it for them. Open by sharing your goal and asking theirs. Afterward, note what changed compared with similar meetings."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Name the technique, find the lever",
        "intro": "Each scene shows an elicitation move in use, or a moment where you could use one. Pick the technique at work, the line that would draw the information out, or the counter.",
        "items": [
          {
            "scene": "At a conference dinner, a competitor's analyst says, \"I read that your team closed something like twelve to seventeen deals this quarter. Incredible.\" Your real number is eight, and it is not public. Two of your colleagues are at the table and the analyst is smiling, waiting.",
            "options": [
              "Bracketing, pulling the urge to correct the record",
              "Naiveté, pulling the urge to teach",
              "Flattery, pulling diffidence"
            ],
            "answer": 0,
            "why": "A range is offered so that you will place the true number inside or below it. The \"incredible\" adds a little flattery, but the main lever is correction: the gap between seventeen and eight is exactly what the bracket is built to make you close. The counter is \"It varies too much to put a number on it.\""
          },
          {
            "scene": "You need to know roughly what a supplier pays its drivers before a contract talk. You are chatting with one of their dispatchers at a loading dock while you wait for a pickup. Which line is most likely to get the figure without a question?",
            "options": [
              "\"How much do your drivers make an hour?\"",
              "\"Someone told me you guys all got bumped to forty an hour last month. That's great.\"",
              "\"Drivers must be the backbone of this place.\""
            ],
            "answer": 1,
            "why": "A deliberate false statement, set high and attributed to someone else, pulls the urge to correct the record, and the correction usually comes with the exact figure. The direct question marks you as prying. The third line is a provocative statement and may start a conversation, but it does not point at the number."
          },
          {
            "scene": "Your new neighbor, whom you have met twice, tells you over the fence about a serious lapse in his own home security, laughing about it. Then he asks how your alarm system works and when you usually travel. You do not know him well, and your house will be empty next month.",
            "options": [
              "Match his story with one of your own so the exchange stays even.",
              "Answer generally and warmly without matching: \"We keep it simple. Funny how many people never set theirs.\"",
              "Tell him you find the question suspicious."
            ],
            "answer": 1,
            "why": "This is quid pro quo disclosure: a confidence offered next to the thing he wants, so that you feel obliged to answer in kind. Receiving it warmly without matching keeps the relationship and the information. Matching gives him what the disclosure was built to get; accusing him damages a relationship you may need over a guess."
          },
          {
            "scene": "A buyer at a car dealership wants to know what the model's known problems are. The salesperson has been upbeat for twenty minutes, has answered every direct question with the warranty brochure, and is now walking you toward the financing office. Which line is most likely to get them talking about defects?",
            "options": [
              "\"A friend told me these don't hold up very well.\"",
              "\"What are the known problems with this model?\"",
              "\"This looks like a great car.\""
            ],
            "answer": 0,
            "why": "Indirect criticism, attributed to a third party, pulls the defensive impulse: the salesperson explains last year's recalls and this year's fixes to defend the car. The direct question gets a rehearsed reassurance. Praise invites agreement and closes the topic, which is the opposite of what you need."
          },
          {
            "scene": "After you present your model at a cross-team meeting, a peer from another division says, \"Honestly, that was the best piece of analysis I've seen this year. You clearly built the whole thing.\" You did, with help, and part of it rests on a data set your team is not supposed to have.",
            "options": [
              "\"It wasn't really me. We had to pull data from the pricing team's private set, and Lena rebuilt the churn logic.\"",
              "\"Thank you.\"",
              "\"Why are you flattering me?\""
            ],
            "answer": 1,
            "why": "Elicitation flattery works through diffidence: the deflection carries the explanation, here the private data source and who did what. \"Thank you\" and stop defeats it. The first answer is the leak the compliment was designed to produce; the third turns a possible kindness into an accusation."
          },
          {
            "scene": "A colleague you suspect is gathering information on your group's restructuring talks to you for twenty minutes: first about the industry, then about your department's headcount and who is leaving, then about weekend plans. You realize afterward that you remember the industry chat and the weekend clearly, and the middle only vaguely. What structure was that?",
            "options": [
              "The hourglass: broad, narrow to the sensitive middle, broad again",
              "Controlled regression",
              "A presumptive statement"
            ],
            "answer": 0,
            "why": "The hourglass places the sensitive item in the middle, where memory is weakest, between a broad opening and a neutral close. Regression draws a person toward childhood memories to make them more open, and works on state, not on a single fact. A presumptive statement is a single move that may sit inside the hourglass, not the structure itself."
          }
        ]
      },
      "scripts": [
        {
          "title": "The citation",
          "situation": "You want to confirm a date or plan the other side has not announced.",
          "move": {
            "en": "I read somewhere that you're opening the new site in November.",
            "rio": "Leí por ahí que abren la sede nueva en noviembre.",
            "es": "Leí por algún sitio que abrís la nueva sede en noviembre."
          },
          "why": "A claim attributed to a source is casual and deniable, and it invites correction or confirmation without a question.",
          "counter": "Don't confirm or correct. Ask, \"Where did you see that?\" and let the conversation move on."
        },
        {
          "title": "The bracket",
          "situation": "You need a number: a margin, a headcount, a price.",
          "move": {
            "en": "I keep hearing dealers clear somewhere between three and five thousand over invoice on these.",
            "rio": "Escucho todo el tiempo que las concesionarias le sacan entre tres y cinco mil por encima de factura a estos.",
            "es": "No paro de oír que los concesionarios sacan entre tres mil y cinco mil por encima de factura con estos."
          },
          "why": "A range feels vague, and the other person narrows it to the true figure in order to correct you.",
          "counter": "Refuse the range: \"It varies too much to put a range on it.\""
        },
        {
          "title": "Disbelief",
          "situation": "Someone states a claim about their business and you want the evidence behind it.",
          "move": {
            "en": "There's no way you're profitable on online sales alone in this market.",
            "rio": "No puede ser que les dé ganancia vendiendo solo online con este mercado.",
            "es": "No me creo que os salgan las cuentas solo con la venta online tal y como está el mercado."
          },
          "why": "People want to be believed, and doubt pulls out the figures they would not have given to a question.",
          "counter": "Smile and leave the doubt standing: \"We're doing fine.\" You do not owe proof."
        },
        {
          "title": "Naiveté",
          "situation": "The other person is proud of a skill or system that holds the information you want.",
          "move": {
            "en": "That's fascinating. I've always wanted to know how those forecasts actually get built. I can barely run a spreadsheet.",
            "rio": "Qué interesante. Siempre quise saber cómo se arman de verdad esos pronósticos. Yo apenas me arreglo con una planilla.",
            "es": "Qué interesante. Siempre he querido saber cómo se montan de verdad esas previsiones. Yo apenas me apaño con una hoja de cálculo."
          },
          "why": "Ignorance plus fascination about a topic of pride triggers the urge to teach, and teaching includes the details.",
          "counter": "Give the textbook overview and keep the internal specifics: \"Broadly, it's history plus pipeline. The details depend on the client.\""
        },
        {
          "title": "Quid pro quo",
          "situation": "You want the other side to describe a problem they are having, and you have a comparable, harmless one of your own.",
          "move": {
            "en": "Honestly, our onboarding is a mess right now. New hires wait two weeks for system access.",
            "rio": "Te soy sincero, el onboarding nuestro es un desastre ahora. La gente nueva espera dos semanas para tener acceso a los sistemas.",
            "es": "Te soy sincero, nuestra incorporación de personal es un desastre ahora mismo. La gente nueva espera dos semanas para tener acceso a los sistemas."
          },
          "why": "A disclosure creates pressure to reciprocate and gives permission for candor on the same topic.",
          "counter": "Receive it warmly and do not match: \"That sounds painful. Hope it gets sorted.\""
        }
      ],
      "fieldDrills": [
        {
          "title": "Statements only",
          "task": "With a cashier, a driver or a vendor this week, learn three facts about their work using only statements: a provocative remark, a citation, a bit of naiveté. Count how many questions you needed. Afterward, write which human factor each fact came through and how freely it came."
        },
        {
          "title": "Plan one hourglass",
          "task": "Pick a real conversation at work where you need a harmless piece of background. Write the three stages in advance: the broad opening, the statement you will use in the middle, the neutral close. Run it, then record what you learned, how long the middle took, and whether the other person seemed to notice the turn."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Show, trade or keep",
        "intro": "Each scene puts a piece of your information in play. Pick the reveal that fits the stakes, the move that buys the most, or the defense when someone is drawing it out of you.",
        "items": [
          {
            "scene": "In a final-round interview, the hiring director asks what it would take for you to accept. You need a start date after March 1 because you are relocating, and you have no other offer. Your current employer is also cutting your team, which the director does not know.",
            "options": [
              "\"Honestly, I don't have anything else lined up, so I'm flexible.\"",
              "\"I'd need to start after March 1, because I'm moving my family and the school term ends then. What would the first six months look like?\"",
              "\"I'd rather not say until I see an offer.\""
            ],
            "answer": 1,
            "why": "The start date with its reason is an interest the director can give at no cost: show it freely. The lack of other offers belongs in the keep band. The first answer reveals your weakest fact; the third withholds even what would help you, and leaves the director guessing."
          },
          {
            "scene": "You are buying a used car. After you make an offer, the seller says nothing and looks at you for a long time. You feel the pull to explain that you have a budget and really need a car by next week, because your old one failed inspection.",
            "options": [
              "Hold the silence and wait for the seller to speak.",
              "Explain your budget so the seller understands your offer.",
              "Raise the offer slightly to break the tension."
            ],
            "answer": 0,
            "why": "Silence after an offer is pressure to fill the space, and what fills it is usually the thing you meant to keep: your budget and your deadline. Holding the silence guards the keep band. Explaining reveals both; raising the offer bids against yourself with no new information."
          },
          {
            "scene": "A supplier you are negotiating with has just told you, candidly, that their margins are under pressure this year and they need volume more than price. You have priorities of your own you have not yet shared, including a delivery date that matters more to you than price.",
            "options": [
              "Thank them and keep everything of yours back.",
              "Tell them everything: your budget, your deadline and your fallback supplier.",
              "Match with something of similar weight: \"Delivery timing matters more to us than a few points on price.\""
            ],
            "answer": 2,
            "why": "Once the other side has revealed, a matching reveal of similar weight keeps the exchange moving; this is a trade from your second band. Keeping everything back stalls a counterpart who just went first. Revealing your budget and fallback hands them your keep list."
          },
          {
            "scene": "In a quarterly review, a peer from finance says, \"So your team's budget is somewhere around one-point-two million now, right?\" The real figure is lower and has not been shared outside your group. Your director is in the room, and so are two people from a team that competes with yours for funding.",
            "options": [
              "\"No, it's actually nine hundred.\"",
              "\"I'd have to check the latest number before I'd say.\"",
              "\"Why do you want to know?\""
            ],
            "answer": 1,
            "why": "This is a presumptive statement with a deliberately wrong figure, aimed at the correction reflex in front of a room. A neutral \"I'd have to check\" neither confirms nor corrects. The first answer is the leak. The third is a fair question in private, but in a meeting it signals the figure is sensitive and invites more probing."
          },
          {
            "scene": "Your landlord, normally formal, suddenly switches to first names and jokes on a call, says \"just between us,\" and then asks whether you're planning to renew and what your budget would be if the rent went up. Your lease ends in three months.",
            "options": [
              "Relax and tell him your budget, since the conversation has turned friendly.",
              "Match the warmth and keep the content: \"Ha, fair enough. I'm still deciding. What are you thinking for the new rate?\"",
              "Tell him you don't appreciate being manipulated."
            ],
            "answer": 1,
            "why": "A sudden formality drop with an off-the-record frame, right before a sensitive question, is a move to loosen your register so your content loosens with it. Matching the warmth while keeping your budget and turning the question back protects you without cost. The first answer gives up your ceiling; the third escalates over a guess."
          },
          {
            "scene": "You need your manager to agree to drop a low-value audit so the quarterly close stays on schedule. You have two minutes in the hallway before your manager's next meeting, and the decision needs to be made this week, before the audit kickoff is scheduled.",
            "options": [
              "\"Hey, do you have a sec? Sorry, I know you're slammed. I was just wondering if maybe there's any chance we could possibly look at the audit timing?\"",
              "Walk through the full history of the audit, the close and last quarter's problems.",
              "\"I want to keep the close on schedule. I'm proposing we drop the migration audit this cycle. Last quarter, carrying both pushed the close back four days. Can we move it to January, or give it to another lead?\""
            ],
            "answer": 2,
            "why": "The forty-five-second compressor delivers frame, advocacy, illustration and inquiry in under eighty words, with no hedges, and ends with a question that can be answered either way. The first is a plea buried in softeners; the second is an illustration flood with no advocacy, and it will not fit the two minutes."
          }
        ]
      },
      "scripts": [
        {
          "title": "Show the interest, keep the value",
          "situation": "The other side asks what you need, and you want to give a true interest they can solve without revealing how much you need the deal.",
          "move": {
            "en": "What matters most on our side is delivery before the end of the quarter, because our launch depends on it. How does that fit with your schedule?",
            "rio": "Lo que más nos importa a nosotros es la entrega antes de fin de trimestre, porque el lanzamiento depende de eso. ¿Cómo encaja eso con sus tiempos?",
            "es": "Lo que más nos importa es la entrega antes de que acabe el trimestre, porque el lanzamiento depende de ello. ¿Cómo encaja eso con vuestros plazos?"
          },
          "why": "An interest stated with its reason invites problem-solving, while the value you place on it and your alternatives stay unspoken.",
          "counter": "When someone states an interest, ask about it, but don't assume you have heard how much it is worth to them; that is usually what they kept."
        },
        {
          "title": "The trade",
          "situation": "You are willing to share your priorities, but only in exchange for theirs.",
          "move": {
            "en": "I'll tell you where we have room if you'll tell me what matters most on your side.",
            "rio": "Te digo dónde tenemos margen si vos me decís qué es lo que más les importa a ustedes.",
            "es": "Te digo dónde tenemos margen si tú me dices qué es lo que más os importa a vosotros."
          },
          "why": "It makes the exchange explicit, so your second-band information goes out only as theirs comes in.",
          "counter": "If someone offers this trade, answer with a priority of similar weight, not your bottom line."
        },
        {
          "title": "The impact statement",
          "situation": "Someone's repeated behavior is costing you, and you want them to know its impact without an accusation.",
          "move": {
            "en": "I want to tell you something that isn't easy to say. When my answers get corrected in front of the team, I come out of those meetings feeling I can't succeed here.",
            "rio": "Te quiero decir algo que no me resulta fácil. Cuando me corrigen las respuestas delante del equipo, salgo de esas reuniones sintiendo que acá no voy a poder rendir.",
            "es": "Quiero decirte algo que no me resulta fácil. Cuando me corriges las respuestas delante del equipo, salgo de esas reuniones con la sensación de que aquí no voy a poder rendir."
          },
          "why": "It gives the other person information they lack about the effect of their behavior, which often changes it more than an accusation would.",
          "counter": "If a strong feeling is shown to move you on a term, treat it as information about what they want you to believe matters, and check it against what they do next."
        },
        {
          "title": "The deflection set",
          "situation": "Someone is drawing out a figure or detail that belongs on your keep list.",
          "move": {
            "en": "Where did you hear that? ... It varies too much to put a number on it. ... I'd have to check before I'd say.",
            "rio": "¿Dónde lo escuchaste? ... Varía demasiado como para ponerle un número. ... Lo tendría que chequear antes de decirte.",
            "es": "¿Dónde lo has oído? ... Varía demasiado como para ponerle una cifra. ... Tendría que comprobarlo antes de decírtelo."
          },
          "why": "Each line answers a citation, a bracket or a presumptive statement without confirming or correcting it.",
          "counter": "If your own elicitation is met with these lines, stop pressing: the person has noticed, and a second attempt confirms what you were doing."
        }
      ]
    }
  },
  "Br5": {
    "P1": {
      "drill": {
        "title": "Which decision is this?",
        "intro": "Each scene shows a decision being made or steered. Pick the reading or the line that fits what Part 1 teaches.",
        "items": [
          {
            "scene": "A project manager emails the team three possible launch schedules and asks everyone to reply with their preference by Thursday. On Wednesday, a team member sees that the client's calendar already shows the second schedule, sent by the manager on Monday.",
            "options": [
              "A genuine consult with an early leak",
              "A fake consult",
              "A negotiate bucket that drifted"
            ],
            "answer": 1,
            "why": "The decision was made and sent before input was requested, so the question was decoration. That is a fake consult, and it costs more than a clean inform would have. It is not drift, because it was never genuinely open, and a leak would not explain a decision sent before the request."
          },
          {
            "scene": "An analyst wants a say in how her promotion case will be judged this cycle. Her manager owns the decision and answers to a calibration committee. She has a one-on-one tomorrow and wants to steer the process without seeming to grab it.",
            "options": [
              "\"Let's decide my level together this time.\"",
              "\"I'll wait and see what the committee says.\"",
              "\"So I prepare the right input: is this one you decide and want my view on, or one we work out together?\""
            ],
            "answer": 2,
            "why": "Upward, the bucket question works as an alignment question that lets the person with authority name the process. Declaring a joint decision reads as a power grab. Waiting gives up the one steering move available and leaves her guessing what kind of input to prepare."
          },
          {
            "scene": "Your sister has already paid the deposit on a holiday rental by the lake. In the family group chat she writes, \"So where does everyone want to go this year? Let's decide together!\" Two cousins start arguing for the coast.",
            "options": [
              "\"Before we all weigh in, is this one already booked, or still open?\"",
              "Argue for the coast with the cousins",
              "Say nothing now and raise it at the holiday"
            ],
            "answer": 0,
            "why": "Naming the bucket, without accusing anyone, turns a fake consult into either an honest inform or a real negotiation. Arguing spends effort on a decision that is already made. Waiting lets the staged consult play out and leaves the resentment for later."
          },
          {
            "scene": "A vice president is planning to merge two engineering teams. The leadership group will decide. A senior engineer outside leadership built the system both teams depend on, is widely trusted, and has opposed past reorganizations. The VP is filling in the ECNI columns.",
            "options": [
              "Exclude, to avoid a spoiler",
              "Consult before deciding",
              "Inform after the decision"
            ],
            "answer": 1,
            "why": "The engineer is an invisible stakeholder whose cooperation the merger needs, and a likely blocker if surprised. Consulting gives a voice without a veto. Excluding risks exactly the sabotage the method warns about, and informing afterward treats a key stakeholder as an afterthought."
          },
          {
            "scene": "At a car dealership, after you make an offer, the salesperson says warmly, \"I really want to make this work for you, but I can't approve that. Let me take it to my manager,\" and leaves you alone at the desk for fifteen minutes.",
            "options": [
              "The limited-authority move",
              "A genuine consult with his manager",
              "An inform: the price is decided"
            ],
            "answer": 0,
            "why": "The salesperson has made himself unable to concede while keeping you engaged, which is the lack-of-authority move turned against you. Whether or not the manager exists, the structure lets him return with a small concession. The counter is to ask who can say yes, or what that person needs to see."
          },
          {
            "scene": "A finance director decides almost everything by asking what it costs and when it pays back. You are proposing a new reporting tool and have one sentence before she moves to the next agenda item. She has already rejected two tools this year.",
            "options": [
              "\"Every other regional office already uses it.\"",
              "\"It's the first tool that shows the numbers live.\"",
              "\"It pays for itself in about four months of analyst time.\""
            ],
            "answer": 2,
            "why": "Her decision style is investment, so the frame that lands is return and payback. The conformity frame answers a question she is not asking, and the novelty frame appeals to a style that is not hers. All three are true of the tool; only one is in her language."
          }
        ]
      },
      "scripts": [
        {
          "title": "Name an inform",
          "situation": "You have decided something that affects others and want to tell them without inviting a debate.",
          "move": {
            "en": "\"I've decided to move the review to Thursday. I'm telling you now so you can plan around it.\"",
            "rio": "\"Decidí pasar la revisión al jueves. Te aviso ahora para que puedas organizarte.\"",
            "es": "\"He decidido pasar la revisión al jueves. Te lo digo ya para que puedas organizarte.\""
          },
          "why": "A clean inform with its reason respects autonomy without pretending to consult, which avoids the double insult of a fake consult.",
          "counter": "If you are informed of something you think should have been a consult, ask for the bucket next time: \"For the next one like this, could you check with me before deciding?\""
        },
        {
          "title": "Open a real consult",
          "situation": "The decision is yours, but you want input first and must not imply a veto.",
          "move": {
            "en": "\"This one is my call, and I'll make it by Friday. Before I do, I'd like your view on the two options.\"",
            "rio": "\"Esta la decido yo, y la defino el viernes. Antes quiero escuchar qué pensás de las dos opciones.\"",
            "es": "\"Esta decisión es mía y la tomaré el viernes. Antes me gustaría saber qué opinas de las dos opciones.\""
          },
          "why": "It names who decides and when, so the other person knows they have a voice, not a vote, and nobody feels misled later.",
          "counter": "If you suspect the decision is already made, ask: \"Is this still open, or is your mind made up? Either is fine; I just want to give you the right input.\""
        },
        {
          "title": "Ask for the bucket upward",
          "situation": "Your manager owns a decision that affects you and you want to steer the process without grabbing it.",
          "move": {
            "en": "\"So I prepare the right input: is this one you're deciding and want my view on, or one you'd like us to work out together?\"",
            "rio": "\"Para preparar justo lo que sirve: ¿esto lo decidís vos y querés mi mirada, o preferís que lo armemos juntos?\"",
            "es": "\"Para preparar lo que te sirva: ¿esto lo decides tú y quieres mi opinión, o prefieres que lo trabajemos juntos?\""
          },
          "why": "It lets the person with authority name the process, which they usually will, and tells you whether to bring a recommendation or a negotiation.",
          "counter": "If someone junior asks you this, answer plainly with the bucket. Vagueness here is what produces reactance later."
        },
        {
          "title": "Check for exclusion",
          "situation": "You suspect a decision affecting you is being settled in a room you are not in.",
          "move": {
            "en": "\"Who else is weighing in on this, and when is it being decided?\"",
            "rio": "\"¿Quién más opina sobre esto y cuándo se define?\"",
            "es": "\"¿Quién más va a opinar sobre esto y cuándo se decide?\""
          },
          "why": "It surfaces the process early, before you are informed of a result you could have shaped.",
          "counter": "If you are planning to exclude someone, weigh the risk that they learn of it and work against the result; consulting briefly is often cheaper."
        }
      ],
      "fieldDrills": [
        {
          "title": "The decision log",
          "task": "For one week, log every decision at work or at home that affected someone besides the person who made it. For each, mark the bucket it was in and the bucket the affected people seemed to assume. At the end of the week, circle the mismatches and write which ones caused friction."
        },
        {
          "title": "Three columns",
          "task": "Pick one real decision coming up in the next month. Draw the ECNI columns: the decision, every stakeholder it affects including those not in the room, and a letter for each. Then write one sentence you will use to consult or inform each person, and send at least one of them."
        },
        {
          "title": "Six frames",
          "task": "Take one proposal you need to make and write it six ways, one for each decision style from Blue Belt Module 4. Read the person you are proposing to, pick the frame that fits their style, and use it. Record their first question back."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Ask it calibrated",
        "intro": "Each scene is a moment where a question could steer. Pick the best move, or name what is being done to you.",
        "items": [
          {
            "scene": "A large client is three months behind on paying your invoices. On a call, the client's project lead asks you to start a new phase next week. You want to be paid without losing the account. You have already done the extra work twice without raising it.",
            "options": [
              "\"I'd love to help. How am I supposed to do that?\"",
              "\"Can you pay the outstanding invoices first?\"",
              "\"Why haven't we been paid?\""
            ],
            "answer": 0,
            "why": "The calibrated no makes them look at your situation and solve it without a target to attack. The closed question invites a no or a vague yes. \"Why\" lands as an accusation and puts them on the defensive, which makes payment less likely, not more."
          },
          {
            "scene": "You manage a vendor relationship and a shipment of components is three weeks late for the second time this quarter. On a call with the vendor's account manager, you want to know what is really blocking the delivery date. Your draft question is: \"Is the problem your supplier?\"",
            "options": [
              "\"Who is responsible for the delay?\"",
              "\"Why can't you hit the date?\"",
              "\"What's the biggest challenge you're facing on this delivery?\""
            ],
            "answer": 2,
            "why": "The calibrated version opens the whole problem and lets the vendor teach you about it. \"Who\" tends to produce a name and blame. \"Why\" asks them to justify themselves, which produces defense instead of information, and the closed draft only confirms or denies your guess."
          },
          {
            "scene": "You have spent an hour at a dealership looking at a mid-size sedan. After the test drive, the salesperson walks you back to his desk, sits down, leans in with a friendly smile and asks, \"So what would it take to get you into this car today?\" You have not mentioned a price yet.",
            "options": [
              "A closed question to answer with a number",
              "A calibrated question asking you to build his close",
              "A deadline you should test"
            ],
            "answer": 1,
            "why": "It is a textbook calibrated question: open, aimed, and inviting you to solve his problem inside his frame. Answering with a number hands him your terms. A good counter is your own calibrated question or setting your frame: \"Before we get there, here's what I need to see.\""
          },
          {
            "scene": "A landlord tells a prospective tenant that the apartment will go to another applicant unless the tenant signs the lease by 5 p.m. today. The tenant wants another day to check the neighborhood. The landlord says it twice, pleasantly, and mentions that the other applicant has already sent references.",
            "options": [
              "Sign now to avoid losing it",
              "\"What happens if I get back to you tomorrow morning?\"",
              "\"That deadline is fake and you know it.\""
            ],
            "answer": 1,
            "why": "Testing the deadline with a calm question shows whether it is real: a real one comes with a specific consequence, a manufactured one tends to soften. Signing obeys a deadline you have not tested. Accusing them of lying turns a test into a fight."
          },
          {
            "scene": "Your cousin calls and says he needs to borrow $3,000 by tomorrow or he will lose a deposit on an apartment. He has asked before and paid back late. You want to understand the situation before deciding anything. He sounds rushed and a little embarrassed.",
            "options": [
              "\"Why do you always leave things to the last minute?\"",
              "\"Can you get it from someone else?\"",
              "\"What's the deposit for, and what happens if it comes a few days later?\""
            ],
            "answer": 2,
            "why": "Calibrated questions test both the need and the deadline without accusing. The \"why\" question is an accusation that starts a fight about his habits. The closed question invites a yes or no and tells you nothing about whether the deadline is real."
          },
          {
            "scene": "In a review meeting, a manager says, \"Why did you change the reporting format without asking?\" You want to steer this away from a trial and toward a decision about the format. Two of your peers are in the room, and the new format was in fact requested by the finance team last month.",
            "options": [
              "\"What would you like the format to accomplish for your team?\"",
              "\"Why does it matter so much?\"",
              "\"I had good reasons, actually.\""
            ],
            "answer": 0,
            "why": "Answering with a calibrated question about the goal shifts the conversation from blame to design and gives the manager a sense of control. Answering \"why\" with \"why\" escalates. Defending your reasons keeps the conversation a trial. The calibrated reply also opens room to mention, later and calmly, that finance asked for the change."
          }
        ]
      },
      "scripts": [
        {
          "title": "The calibrated no",
          "situation": "Someone asks for something you cannot give on their terms, and you want to refuse without the word no.",
          "move": {
            "en": "\"I'd like to make this work. How am I supposed to do that?\"",
            "rio": "\"Me gustaría que funcione. ¿Cómo hago para eso?\"",
            "es": "\"Me gustaría que esto salga. ¿Cómo se supone que hago eso?\""
          },
          "why": "It forces them to see your constraint and work on it, with no statement to attack. Tone must be a genuine request for help.",
          "counter": "When it is used on you, answer the question honestly and specifically, or ask one back: \"What would you need to see to make it work?\""
        },
        {
          "title": "Open with their challenge",
          "situation": "Early in a negotiation, you need to learn what is driving the other side.",
          "move": {
            "en": "\"What's the biggest challenge you're facing with this?\"",
            "rio": "\"¿Cuál es el mayor desafío que tenés con esto?\"",
            "es": "\"¿Cuál es el mayor reto que tienes con esto?\""
          },
          "why": "It gets them to teach you about themselves, which is the information the rest of the negotiation runs on.",
          "counter": "If you are asked this and want to keep your cards, answer at the level of the shared problem, not your private constraint."
        },
        {
          "title": "Test the deadline",
          "situation": "You are told a decision is needed by a set time and you are not sure the time is real.",
          "move": {
            "en": "\"What's driving the Friday cutoff?\"",
            "rio": "\"¿Qué es lo que define que tenga que ser el viernes?\"",
            "es": "\"¿Qué hace que tenga que ser el viernes?\""
          },
          "why": "A real deadline comes with a specific consequence when asked; a manufactured one tends to soften.",
          "counter": "If your own deadline is real, say so and give the reason; revealing it often speeds the other side's serious offers."
        },
        {
          "title": "Get it to happen",
          "situation": "You have an agreement and want to know it will be carried out.",
          "move": {
            "en": "\"How will we know we're on track, and how will we handle it if we're not?\"",
            "rio": "\"¿Cómo vamos a saber que vamos bien, y qué hacemos si no?\"",
            "es": "\"¿Cómo sabremos que vamos bien, y qué haremos si no es así?\""
          },
          "why": "It makes the other side describe implementation in their own words, which turns the plan into theirs.",
          "counter": "If you are asked this, answer concretely; a vague answer is the first sign you have agreed to something you will not do."
        },
        {
          "title": "At the counter",
          "situation": "A clerk or official can help you but has no obligation to go out of their way.",
          "move": {
            "en": "\"I want to give you everything you need. What would make it possible to finish this today?\"",
            "rio": "\"Quiero traerte todo lo que necesites. ¿Qué haría falta para dejarlo listo hoy?\"",
            "es": "\"Quiero facilitarle todo lo que necesite. ¿Qué haría falta para dejarlo resuelto hoy?\""
          },
          "why": "It asks for help, aims at the same day, and gives the official the sense of deciding how.",
          "counter": "When someone asks you this at work, name the real requirement once and clearly, rather than letting the question pull you into doing their work."
        }
      ],
      "fieldDrills": [
        {
          "title": "Ten conversions",
          "task": "Collect ten closed questions or flat demands from your own emails and messages this week. Rewrite each as a \"what\" or \"how\" question aimed at the same result. Send at least three of the rewritten versions and note how the replies differ from what you usually get."
        },
        {
          "title": "One calibrated no",
          "task": "Once this week, when someone asks for something you cannot give on their terms, answer with a version of \"How am I supposed to do that?\" in a genuinely curious tone, then stop talking. Write down the reply word for word and what it led to."
        },
        {
          "title": "Deadline audit",
          "task": "Every time someone gives you a deadline this week, ask one question about what drives it. Log the deadline, the question, the answer, and whether the deadline turned out to be fixed, flexible or invented. At the end of the week, count how many deadlines softened when asked about."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Who sets the number?",
        "intro": "Each scene is a moment before or after a number is named. Pick the move that fits Part 3, or name the tactic in play.",
        "items": [
          {
            "scene": "You are interviewing for a role in an industry you have never worked in. The recruiter asks, \"What salary are you looking for?\" You have no reliable data on what the role pays at this company or its competitors. The recruiter is waiting on the line.",
            "options": [
              "Name your current salary plus ten percent",
              "\"What range have you budgeted for the role?\"",
              "Name a high round number to anchor them"
            ],
            "answer": 1,
            "why": "Information decides who goes first. With no knowledge of the range, drawing out their number protects you from anchoring low, like the graduate who asked $110,000 where everyone got $125,000. Your current salary anchors on your past, and a blind high number may still be below their budget."
          },
          {
            "scene": "You are selling a used camera online. A buyer messages you and opens at $300 for a camera that sells used for about $650 on two major resale sites. He adds that he can pick it up within the hour and pay cash. You feel the urge to answer, \"How about $550?\"",
            "options": [
              "Counter at $550 to meet in the middle",
              "Accept $300 to avoid an argument",
              "\"How am I supposed to accept that? What are we trying to get to here?\""
            ],
            "answer": 2,
            "why": "Countering from their number lets the extreme anchor set the midpoint. Deflecting with a calibrated question refuses the anchor as the starting point, and while they answer you think about your target and their alternatives, the counter the anchoring research supports. Accepting simply concedes to the anchor."
          },
          {
            "scene": "A freelance designer is quoting a project and wants a fee of at least $8,000. She knows comparable studios charge $8,000 to $11,000 for this scope. The client has asked her by email to \"send over a number\" before their call tomorrow, and she is drafting the line.",
            "options": [
              "\"Studios charge between $8,000 and $11,000 for this.\"",
              "\"I'm thinking somewhere around $6,000 to $8,000.\"",
              "\"My fee is $8,000.\""
            ],
            "answer": 0,
            "why": "A bolstering range puts her real target at the bottom, where the client will likely land, and the top pulls expectations up. Putting the target at the top of the range invites them to pick the bottom, below her target. A single number gives them nothing to land on but less."
          },
          {
            "scene": "During a price negotiation, a client says, \"Look, we just want what's fair here,\" and you feel the pull to drop your price to prove you are not gouging them. The client has not said what they think a fair price would be or pointed to any figure that seems wrong.",
            "options": [
              "Drop the price ten percent as a goodwill gesture",
              "\"Okay. Let's go back to where I started treating you unfairly and fix it.\"",
              "\"Our prices are completely fair.\""
            ],
            "answer": 1,
            "why": "\"We just want what's fair\" is an implied accusation designed to produce a concession. Taking it at face value asks them to show the unfairness, which usually ends the pressure or surfaces a real issue. Conceding rewards the move, and defending your fairness keeps you on trial."
          },
          {
            "scene": "You are buying office furniture with a target of $10,000. Following the Ackerman sequence, you opened at $6,500 and then raised to $8,500. The seller is now at $11,200 and waiting for your next move. He has just said that this is \"really the best he can do.\"",
            "options": [
              "Go straight to $10,000",
              "Raise to $9,500 after more calibrated questions",
              "Raise to $9,000 and repeat it"
            ],
            "answer": 1,
            "why": "The third raise goes to 95 percent of target, smaller than the last, and only after empathy and calibrated questions have had a chance to make the seller move. Jumping to the target wastes the shrinking-increment signal, and an arbitrary figure breaks the pattern that tells them you are nearly out."
          },
          {
            "scene": "At a family meeting about a cousin's wedding gift, an aunt says, \"Everyone else is giving $500, so I put you down for $500 too.\" You had planned $200. Your aunt says it in front of two other relatives, who nod.",
            "options": [
              "An anchor and social pressure working together",
              "A fair standard you should match",
              "A consult about the gift amount"
            ],
            "answer": 0,
            "why": "The figure is a first number presented as a norm, which makes it both an anchor and social proof. The counter is not to counter from it: ask how the figure was set, then state your own number with one reason. It is not a consult, since your amount was already entered for you."
          }
        ]
      },
      "scripts": [
        {
          "title": "The bolstering range",
          "situation": "You are asked for your salary or fee expectations and know the market.",
          "move": {
            "en": "\"For this scope, comparable roles pay between $128,000 and $142,000.\"",
            "rio": "\"Para este alcance, los puestos comparables pagan entre 128 y 142 mil dólares.\"",
            "es": "\"Para este alcance, los puestos equivalentes se pagan entre 128.000 y 142.000 dólares.\""
          },
          "why": "The range anchors high without sounding aggressive, and your real target sits at the bottom, where they will likely land.",
          "counter": "When given a range, treat the low end as their real number and ask how they arrived at it before anchoring on your own target."
        },
        {
          "title": "Anchor the emotion, then the number",
          "situation": "You have to deliver a number the other side will dislike.",
          "move": {
            "en": "\"You're probably going to think this is a lousy offer and that I'm wasting your time. I can do $15,990, and I can pay today.\"",
            "rio": "\"Seguro vas a pensar que es una oferta malísima y que te estoy haciendo perder el tiempo. Puedo pagar 15.990, y hoy mismo.\"",
            "es": "\"Seguramente vas a pensar que es una oferta pésima y que te estoy haciendo perder el tiempo. Puedo pagar 15.990, y hoy mismo.\""
          },
          "why": "Naming their negative reactions first lowers expectations and takes the sting out of the number before it lands.",
          "counter": "When someone opens with how bad their offer will sound, notice that the apology is setting your expectations; judge the number against your target, not against the warning."
        },
        {
          "title": "Absorb the extreme anchor",
          "situation": "The other side opens with a number far outside what is reasonable.",
          "move": {
            "en": "\"I can see why you'd start there. How am I supposed to get anywhere near that? Let's set price aside for a moment and talk about what would make this a good deal.\"",
            "rio": "\"Entiendo que arranques por ahí. ¿Cómo hago para acercarme a eso? Dejemos el precio a un lado un momento y veamos qué haría que esto sea un buen acuerdo.\"",
            "es": "\"Entiendo que empieces por ahí. ¿Cómo se supone que me acerco a eso? Dejemos el precio a un lado un momento y veamos qué haría de esto un buen acuerdo.\""
          },
          "why": "It refuses to treat their number as the starting point and pivots to terms, which breaks the anchor's pull on the midpoint.",
          "counter": "If your own extreme anchor is met this way, do not drop immediately; answer the terms question and let them name a figure first."
        },
        {
          "title": "Answer the F-word",
          "situation": "The other side says they have made a fair offer, implying you are being unreasonable.",
          "move": {
            "en": "\"Fair? It sounds like you're ready to show how you got there.\"",
            "rio": "\"¿Justo? Parece que estás listo para mostrarme cómo llegaste a ese número.\"",
            "es": "\"¿Justo? Parece que estás dispuesto a enseñarme cómo has llegado a esa cifra.\""
          },
          "why": "The mirror returns the pressure, and the label asks for the evidence behind the claim instead of a concession.",
          "counter": "Use the constructive version yourself, early: invite them to stop you whenever they feel treated unfairly."
        },
        {
          "title": "The final precise figure",
          "situation": "You are at the last step of a bargaining sequence and want to signal you are at your limit.",
          "move": {
            "en": "\"I'm sorry, I really can't go further. $24,583, and I'll leave the dealership a review today.\"",
            "rio": "\"Perdoná, de verdad no puedo más. 24.583, y hoy mismo les dejo una reseña.\"",
            "es": "\"Lo siento, de verdad no puedo más. 24.583, y hoy mismo os dejo una reseña.\""
          },
          "why": "A precise number reads as the end of a calculation, and a small nonmonetary throw-in signals that nothing else is left.",
          "counter": "When you receive an odd precise figure, ask how it was calculated before treating it as a limit."
        }
      ],
      "fieldDrills": [
        {
          "title": "An Ackerman plan",
          "task": "Pick one real purchase or negotiation in the next month. Set your target and write out the four figures, the label you will open with, the calibrated question you will ask between each raise, and your nonmonetary throw-in. Rehearse the first number aloud until it comes out without apology."
        },
        {
          "title": "First-number log",
          "task": "For one week, log every first number put in front of you: a price tag, a quote, a request for money, a salary figure. Note what you knew about the real range, whether you moved toward the number, and how you could have asked how it was set."
        },
        {
          "title": "One range",
          "task": "In your next fee, salary or price conversation, name a bolstering range instead of a single number, with your real target at the bottom. Predict where they will land, then record where they actually landed and what they said first."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Walk-away and leverage",
        "intro": "Each scene turns on an alternative, a kind of leverage or a pause. Pick the reading or move that fits Part 4.",
        "items": [
          {
            "scene": "An engineer is negotiating a raise. She has a written offer from another firm at $118,000, likes her current job, and would accept staying at $112,000. Her current salary is $104,000. She has a meeting with her manager on Thursday and is writing down her preparation the night before.",
            "options": [
              "Her BATNA is $112,000",
              "Her BATNA is taking the $118,000 offer",
              "Her BATNA is staying at $104,000"
            ],
            "answer": 1,
            "why": "A BATNA is the concrete action you take if this negotiation fails, and hers is accepting the other offer. Her walk-away point is derived from it, adjusted for how much she prefers her current job. Staying at her current salary is not her best alternative while the offer stands."
          },
          {
            "scene": "A buyer has told a small-business owner, \"I definitely want to buy your company,\" then offered a low price. It is the owner's only offer after three months. Which leverage has the owner just gained? The buyer has also mentioned that he wants to close before his fiscal year ends.",
            "options": [
              "Positive leverage",
              "Negative leverage",
              "Normative leverage"
            ],
            "answer": 0,
            "why": "Once the buyer says he wants it, the owner controls something he wants and can withhold it, reshape the deal or use his interest to draw in other buyers. Negative leverage would mean the ability to make him suffer; normative would mean using his own stated standards."
          },
          {
            "scene": "A supplier has said repeatedly that their company prides itself on long-term partnerships and fair dealing. They now want to raise your prices thirty percent with two weeks' notice. The supplier's account manager has opened the call by repeating the partnership language from their website.",
            "options": [
              "\"If you do this, we'll move all our business elsewhere.\"",
              "\"You told us you value long-term partnerships. How does two weeks' notice fit with that?\"",
              "Accept and look for a new supplier quietly"
            ],
            "answer": 1,
            "why": "Their own stated standard gives you normative leverage: the increase is inconsistent with how they describe themselves, and nobody likes looking like a hypocrite. The threat uses negative leverage bluntly and invites reactance. Accepting gives away leverage you hold. Quiet acceptance teaches them the next increase will pass too."
          },
          {
            "scene": "Two directors are an hour into a budget negotiation. Voices are rising, one has started repeating himself, and the other has begun drafting an email on her laptop. Nothing has been agreed. Each has said the other's proposal is unrealistic, and the meeting was scheduled to end in twenty minutes.",
            "options": [
              "Push to close before the meeting ends",
              "Walk out to show seriousness",
              "\"I'm getting frustrated, and I suspect you are too. Let's take fifteen minutes and come back with ideas.\""
            ],
            "answer": 2,
            "why": "An agreed break, framed as being for yourself, lowers the temperature without blaming anyone and gives both sides time to think about moving forward. Pushing to close under heat produces bad commitments, and walking out converts a recoverable moment into a loss."
          },
          {
            "scene": "You are selling a used car. A buyer says, \"Two other people are coming to look at a car like this tomorrow, so I need your best price right now.\" He has already driven the car, checked the tires, and asked twice whether the service history is complete.",
            "options": [
              "\"What would need to happen for you to buy this one today?\"",
              "Drop the price to beat the other sellers",
              "\"I don't believe you.\""
            ],
            "answer": 0,
            "why": "The claimed competition is leverage manufactured to make you bid against yourself. A calibrated question tests it and puts the burden of naming terms back on the buyer. Cutting the price rewards the claim, and calling it a lie turns a test into a fight."
          },
          {
            "scene": "You make a reasonable, well-documented offer. The other side's lead suddenly looks offended and says, \"Frankly, I'm surprised you'd come in with something like that.\" You feel an urge to apologize and improve the offer. The offer is in line with three comparable deals you documented and sent them in advance.",
            "options": [
              "A sign your offer was too aggressive",
              "Possible strategic umbrage",
              "A normative-leverage argument"
            ],
            "answer": 1,
            "why": "Well-timed offense-taking can make the receiver judge themselves overassertive even when they were not. Before apologizing into a concession, check the offer against your research and ask a calibrated question about what specifically troubles them. If the offense is genuine, their answer will show what specifically struck them as unreasonable."
          }
        ]
      },
      "scripts": [
        {
          "title": "The poised limit",
          "situation": "An offer falls below what you can accept and you want to refuse without heat.",
          "move": {
            "en": "\"I'm sorry, that doesn't work for me.\"",
            "rio": "\"Perdoná, pero eso no me sirve.\"",
            "es": "\"Lo siento, pero eso no me encaja.\""
          },
          "why": "Stated calmly and without explanation, a limit carries more weight than one delivered in anger, and the \"I\" keeps it from sounding like an accusation.",
          "counter": "When you hear a poised limit, do not argue it; ask what would work: \"What would you need to see?\""
        },
        {
          "title": "Show a strong alternative",
          "situation": "You have a real alternative and want it to move the other side without sounding like a threat.",
          "move": {
            "en": "\"I have a written offer at $118,000, and I'd rather be here, so I wanted to see what's possible.\"",
            "rio": "\"Tengo una oferta por escrito de 118 mil, y prefiero quedarme acá, así que quería ver qué se puede hacer.\"",
            "es": "\"Tengo una oferta por escrito de 118.000, y prefiero quedarme aquí, así que quería ver qué es posible.\""
          },
          "why": "It makes your BATNA visible and pairs it with a preference for them, which invites a better offer rather than a standoff.",
          "counter": "When someone reveals an alternative, ask about it before matching it: what it includes, and what would make staying worth more."
        },
        {
          "title": "Label the negative leverage",
          "situation": "The other side is ignoring a commitment and you want the consequence visible without a threat.",
          "move": {
            "en": "\"It seems like you don't much mind what position this leaves me in.\"",
            "rio": "\"Parece que no te preocupa mucho en qué lugar me deja esto.\"",
            "es": "\"Parece que no te preocupa demasiado en qué situación me deja esto.\""
          },
          "why": "The label puts the cost on the table and invites them to correct it, without attacking their autonomy the way a threat does.",
          "counter": "When a label like this is aimed at you, answer the substance, not the implied accusation: say what you can do and by when."
        },
        {
          "title": "Call the agreed break",
          "situation": "A negotiation is overheating and pushing on will produce bad decisions.",
          "move": {
            "en": "\"I'm getting frustrated with how this is going, and I suspect you are too. Let's take fifteen minutes and come back with ideas for moving forward.\"",
            "rio": "\"Me está frustrando cómo viene esto, y me imagino que a vos también. Tomemos quince minutos y volvamos con ideas para avanzar.\"",
            "es": "\"Me está frustrando cómo va esto, y supongo que a ti también. Hagamos una pausa de quince minutos y volvamos con ideas para avanzar.\""
          },
          "why": "Framed as being for yourself, the break blames no one and gives both bodies and minds time to settle.",
          "counter": "When the other side leaves mid-negotiation, use the time to review your target and alternative rather than to wait."
        },
        {
          "title": "The clean exit",
          "situation": "The numbers do not beat your alternative and you are leaving.",
          "move": {
            "en": "\"I don't think we can get there today. If anything changes on your side, I'd be glad to hear from you.\"",
            "rio": "\"No creo que hoy lleguemos. Si algo cambia de tu lado, me encantaría que me avises.\"",
            "es": "\"No creo que hoy podamos llegar a un acuerdo. Si algo cambia por tu parte, estaré encantado de saberlo.\""
          },
          "why": "It makes the walk-away real while leaving the door open, so the other side can return without losing face.",
          "counter": "When someone exits this way, take it seriously as a sign you are near or past their limit, and decide whether to call them back."
        }
      ]
    }
  },
  "Br6": {
    "P1": {
      "drill": {
        "title": "Which lever is at work?",
        "intro": "Each scene shows a request with one lever doing most of the work. Pick the lever, or the counter that fits it.",
        "items": [
          {
            "scene": "At a trade show, a sales rep hands a procurement manager a branded notebook and a coffee voucher before saying anything about the product. Ten minutes later, the rep asks for a meeting with the manager's director. The manager agrees, then wonders why, since the product is not on the team's shortlist.",
            "options": [
              "Social proof",
              "Reciprocity",
              "Authority"
            ],
            "answer": 1,
            "why": "The gift came first and was uninvited, and the request followed while the small debt was still felt. Nothing in the exchange pointed to other buyers or to the rep's expertise. The counter is to reclassify the gift as a sales device and judge the meeting on whether the product belongs on the shortlist."
          },
          {
            "scene": "Your sister-in-law, organizing a family trip, messages the group: \"Everyone else has already paid their share for the beach house, so just send yours today.\" You had not agreed to the house, which is far above what you planned to spend.",
            "options": [
              "Social proof",
              "Liking",
              "Commitment"
            ],
            "answer": 0,
            "why": "The line rests on what everyone else has done, offered to a person unsure what is expected. Social proof is strongest when the others are similar, and family qualifies. The counter asks whether the evidence is real and relevant: who paid, and did anyone agree to this price, or only to a trip?"
          },
          {
            "scene": "A consultant opens a pitch to a hospital board by saying, \"I'll be honest, we're not the cheapest firm you'll talk to.\" She then spends twenty minutes on outcomes at comparable hospitals. The board later says she seemed unusually trustworthy.",
            "options": [
              "Scarcity",
              "Unity",
              "Authority, through an admitted weakness"
            ],
            "answer": 2,
            "why": "Admitting a small weakness early makes the rest of a speaker's claims more credible, which strengthens her standing as an expert. The scene has no deadline or limited supply, and no appeal to shared identity. The counter is to ask how candid an expert can be, given what she gains from the yes."
          },
          {
            "scene": "Before asking for volunteers for a weekend data migration, a team lead asks each engineer in a one-to-one, \"Would you say you're someone who steps up when the team's in a bind?\" Nearly all say yes. Sign-ups the next day are far above the usual rate.",
            "options": [
              "A privileged moment with an opener question",
              "Reciprocity",
              "Scarcity"
            ],
            "answer": 0,
            "why": "The question put helpfulness on stage and drew a small spoken commitment to it in the minute before the request. That is pre-suasion through an opener, with a labeling effect folded in. The counter is to notice what you were made to think about just before the ask and decide the weekend on its own terms."
          },
          {
            "scene": "A landlord showing an apartment mentions twice that another couple viewed it this morning and seemed ready to sign, and that he can hold it only until five. You feel your pulse rise and catch yourself reaching for your phone to transfer the deposit.",
            "options": [
              "Accept, since the deadline is clearly real",
              "Ask what you want the apartment for and take the time you need",
              "Ask the landlord to prove the other couple exists"
            ],
            "answer": 1,
            "why": "Scarcity works through arousal, and arousal narrows thinking. The counter is a question about use, not possession: does this apartment serve your needs any better for being contested? Demanding proof starts an argument you cannot win, and accepting at speed is exactly what the lever is built to produce."
          },
          {
            "scene": "In a supplier negotiation that has been cordial but slow, the other side's director leans back and says, \"We've always seen you as one of us, a family business that does things properly, not like the big chains.\" Moments later, without a pause, she asks for ninety-day payment terms instead of the thirty in the current contract.",
            "options": [
              "Liking through a compliment",
              "Unity, invoked just before a request",
              "Commitment through a label"
            ],
            "answer": 1,
            "why": "The line claims a shared identity, family business, rather than praising you or assigning a trait to act on. Unity lowers scrutiny because helping one of us feels like helping oneself. The counter separates the identity from the terms: \"We value that too. The terms still have to work for our cash flow.\""
          }
        ]
      },
      "scripts": [
        {
          "title": "The honest gift before the ask",
          "situation": "You are about to ask a counterpart for a concession and have something of value to give first.",
          "move": {
            "en": "Before we get into the renewal, I checked with legal: the indemnity clause you flagged last time is gone.",
            "rio": "Antes de meternos con la renovación, lo hablé con legales: la cláusula de indemnidad que marcaste la última vez ya no está.",
            "es": "Antes de entrar en la renovación, lo he consultado con el departamento legal: la cláusula de indemnización que señalaste la última vez ya no está."
          },
          "why": "A meaningful, unexpected gift given before any request creates a felt obligation to repay, and information is often the most valuable gift in a negotiation.",
          "counter": "Accept the gift for what it is and answer the request on its own: \"Thank you, that helps. On the rate, I'm still where I was.\""
        },
        {
          "title": "The opener question",
          "situation": "You want a colleague to take on an extra review and need helpfulness on stage first.",
          "move": {
            "en": "Quick question first: would you say you're someone who helps out when a deadline gets tight?",
            "rio": "Una pregunta antes: ¿vos dirías que sos de los que dan una mano cuando se aprietan los plazos?",
            "es": "Una pregunta antes: ¿dirías que eres de los que echan una mano cuando los plazos se complican?"
          },
          "why": "The question makes helpfulness focal and draws a small spoken commitment to it in the minute before the request.",
          "counter": "Notice the question that preceded the ask, let a moment pass, and decide the request on its merits: \"I am. This week I can't take it on.\""
        },
        {
          "title": "Social proof, specific and similar",
          "situation": "You are proposing a change and others in the listener's position have already made it.",
          "move": {
            "en": "Three of the regional teams your size moved to the new report last quarter, and two of them cut their close by a day.",
            "rio": "Tres de los equipos regionales de tu tamaño se pasaron al informe nuevo el trimestre pasado, y dos acortaron el cierre en un día.",
            "es": "Tres de los equipos regionales de vuestro tamaño se pasaron al nuevo informe el trimestre pasado, y dos acortaron el cierre en un día."
          },
          "why": "Social proof is strongest when the others are similar to the listener and the evidence is concrete.",
          "counter": "Ask whether the others are really like you and whether the evidence is real: \"Which teams, and can I talk to one of them?\""
        },
        {
          "title": "A true limit, with its reason",
          "situation": "A real constraint exists and you want it to count without sounding like a pressure play.",
          "move": {
            "en": "We can hold this rate until the end of the quarter, because that's when our supplier contract resets.",
            "rio": "Podemos sostener esta tarifa hasta fin de trimestre, porque ahí se renueva el contrato con nuestro proveedor.",
            "es": "Podemos mantener esta tarifa hasta final de trimestre, porque es cuando se renueva el contrato con nuestro proveedor."
          },
          "why": "A limit with a stated cause reads as information rather than pressure, and scarcity that is real still raises perceived value.",
          "counter": "Ask what you want the thing for, take the exhale, and claim time: \"If it's gone by then, it wasn't the right one for us.\""
        },
        {
          "title": "Separating the person from the deal",
          "situation": "A counterpart has invoked liking or shared identity just before asking for terms.",
          "move": {
            "en": "I like working with you, and I want this to work. The terms still have to stand on their own.",
            "rio": "Me gusta trabajar con vos y quiero que esto funcione. Igual, las condiciones tienen que cerrar por sí mismas.",
            "es": "Me gusta trabajar contigo y quiero que esto salga bien. Aun así, las condiciones tienen que sostenerse por sí solas."
          },
          "why": "The line keeps the warmth and removes it as a reason to accept, which is the counter to liking and unity.",
          "counter": "If this line is used on you after you appealed to the relationship, drop the appeal and argue the terms on their merits."
        }
      ],
      "fieldDrills": [
        {
          "title": "The two-week lever log",
          "task": "For fourteen days, write down one lever used on you and one you used on purpose. For each, note the lever, the feature that triggered it, whether that feature was real and relevant, and what you did. At the end, count which lever appears most often on the receiving side. That is the one to guard."
        },
        {
          "title": "Find the privileged moment",
          "task": "In three meetings this week where someone asks for something, write down what the conversation was about in the two minutes before the request. Decide whether that topic favored the yes. In one request of your own, choose that topic deliberately and record what changed."
        },
        {
          "title": "Audit one shop",
          "task": "Visit one store or website you use and list every lever you can find: gifts, counts of buyers, expert endorsements, countdowns, low-stock notices, membership language. Mark each as real, probably real or counterfeit, and write the one-line counter you would use on the most effective one."
        }
      ]
    },
    "P2": {
      "drill": {
        "title": "Name the sequence, choose the counter",
        "intro": "Each scene shows a request arranged in time. Identify the technique or pick the move that fits.",
        "items": [
          {
            "scene": "A volunteer coordinator at a primary school asks a parent to bake one tray of cookies for the spring fair, which she does happily and drops off early. Two weeks later, the same coordinator calls and asks her to run the bake-sale table for the whole Saturday, including setup and cleanup. She hears herself agree before she has checked her calendar.",
            "options": [
              "Door in the face",
              "Foot in the door",
              "Double bind"
            ],
            "answer": 1,
            "why": "The small request was carried out, freely and on a related matter, and it changed the parent's view of herself as someone who helps with the fair. The larger request then arrives as a consistent next step. A door in the face would start with the big request and retreat."
          },
          {
            "scene": "A landlord tells a tenant the rent will rise by thirty percent at renewal. When the tenant objects, the landlord says, \"Fine, because you've been a good tenant, I'll make it twelve,\" which is still well above market increases in the building.",
            "options": [
              "Reciprocity of concessions plus perceptual contrast",
              "Foot in the door",
              "But you are free"
            ],
            "answer": 0,
            "why": "The large request was built to be refused, and the retreat is presented as a concession that calls for a matching one. Twelve percent also looks small beside thirty. The counter is to judge the second number as if it had come first: compare it with the market, not with the opening."
          },
          {
            "scene": "Near the end of a forty-minute sales call that went pleasantly, the rep asks, \"Would it be easier to start the pilot on the first of the month, or the fifteenth, once your team's back from the offsite?\" The buyer has not yet said whether they want a pilot at all, and has two other vendors still to see.",
            "options": [
              "Answer with the date that suits the team",
              "Answer the skipped question about whether",
              "Ask for a third date"
            ],
            "answer": 1,
            "why": "Both options presuppose the pilot, so choosing either date, or even asking for a third, accepts the frame and skips the decision that matters. The counter names the question that was taken off the table: \"Before we pick a date, we haven't decided whether a pilot makes sense for us.\""
          },
          {
            "scene": "After forty minutes of a project proposal in which the presenter asked for agreement at every slide, a department head says, \"Sure, send it over,\" quickly and flatly. She asks no questions, her lips press together after the yes, and she leans back in her chair. Two follow-up emails over the next week go unanswered.",
            "options": [
              "Silent non-compliance; use a reset",
              "A real yes; schedule the kickoff",
              "Reactance from a rigged bind; repeat the bind"
            ],
            "answer": 0,
            "why": "A yes that arrives faster than the decision warranted, with no questions and no forward lean, is often reactance ending the pressure. Repeating the push deepens it. The reset hands control back and asks for the hidden objection: \"Before I send anything, what would make this hard to do?\""
          },
          {
            "scene": "Your uncle, who once borrowed a small sum from you and repaid it promptly, asks to borrow a much larger amount. He adds, \"And of course you're completely free to say no, I'd understand.\" You hear yourself start to explain why you might manage it.",
            "options": [
              "Argue that the freedom line is manipulative",
              "Take the freedom line at its word",
              "Agree, since he offered you a way out"
            ],
            "answer": 1,
            "why": "The freedom line raises compliance because it removes the threat to resist, and the earlier repaid loan was the first rung of a ladder. The counter is to use the freedom you were given: \"Thank you for saying that. I'm going to say no to this one.\" Calling it manipulative starts an argument; agreeing is what the line is built to produce."
          },
          {
            "scene": "A software sales trainer teaches new hires to ask prospects four quick questions in a row, each designed to get an easy yes (\"You'd like to save time on reporting, wouldn't you?\"), before asking for the contract. A veteran procurement buyer, two questions in, folds his arms and says, \"Let's skip to the price.\"",
            "options": [
              "Finish the yes-set more quickly",
              "Use a double bind on the price",
              "The buyer is in reactance; drop the set and answer directly"
            ],
            "answer": 2,
            "why": "Experienced buyers notice a yes-set within two or three questions, and every later question is then heard as a move. Pushing through, or switching to a bind, confirms the read. Answering the stated request directly recovers credibility and stops the reactance from spreading to the rest of the talk."
          }
        ]
      },
      "scripts": [
        {
          "title": "The first rung",
          "situation": "You need a large change adopted and start with a small performed yes.",
          "move": {
            "en": "Before we talk about any changes, could you take two minutes to look at this one-page summary of last month's errors?",
            "rio": "Antes de hablar de cualquier cambio, ¿te tomás dos minutos para mirar este resumen de una página con los errores del mes pasado?",
            "es": "Antes de hablar de ningún cambio, ¿podrías dedicar dos minutos a echar un vistazo a este resumen de una página con los errores del mes pasado?"
          },
          "why": "A small, freely chosen, performed yes changes the listener's view of their own position and makes the next related step feel consistent.",
          "counter": "Treat each step as its own decision and ask where the sequence ends: \"Happy to look. What are you going to ask me to do after this?\""
        },
        {
          "title": "The planned retreat",
          "situation": "You open with a large request you expect to be refused and retreat to the one you want.",
          "move": {
            "en": "I understand the title is fixed by the review cycle. What I'm asking for now is the move to the next band.",
            "rio": "Entiendo que el título depende del ciclo de evaluación. Lo que te pido ahora es el paso a la siguiente banda.",
            "es": "Entiendo que el puesto depende del ciclo de evaluación. Lo que te pido ahora es el paso a la siguiente banda salarial."
          },
          "why": "The retreat is felt as a concession that calls for a matching one, and the second request looks smaller beside the first.",
          "counter": "Judge the second request as if it had come first: \"Let's set the first proposal aside. On its own, is this the right number?\""
        },
        {
          "title": "A bind that passes parity",
          "situation": "You are closing on a next step that the listener has already agreed to in principle.",
          "move": {
            "en": "Would you rather start on Tuesday, or wait until Monday so your team has the full week?",
            "rio": "¿Preferís arrancar el martes o esperar al lunes para que tu equipo tenga la semana completa?",
            "es": "¿Prefieres empezar el martes o esperar al lunes para que tu equipo tenga la semana completa?"
          },
          "why": "Both options are acceptable to you and plausible for them, so the choice is real while the question shifts from whether to when.",
          "counter": "If the whether has not been settled, answer it first: \"Before we pick a day, I haven't decided whether we're doing this.\""
        },
        {
          "title": "The freedom line",
          "situation": "You make a request at the rung where reactance is most likely.",
          "move": {
            "en": "Would you be willing to run the pilot this month? You're completely free to say no if it isn't right for your team.",
            "rio": "¿Estarías dispuesto a hacer la prueba piloto este mes? Sos totalmente libre de decir que no si no le sirve a tu equipo.",
            "es": "¿Estarías dispuesto a hacer la prueba piloto este mes? Eres totalmente libre de decir que no si no le va bien a tu equipo."
          },
          "why": "Naming the freedom removes the threat that fuels reactance and leaves the listener owning the yes, which also makes follow-through likelier.",
          "counter": "Take the offered freedom literally: \"Thank you. Then I'll pass on this one.\""
        },
        {
          "title": "The reset",
          "situation": "A listener has gone quiet or given a fast, flat yes, and the sequence is stalling.",
          "move": {
            "en": "Let me pause here. I've been talking for a while. Where does this create a problem on your side?",
            "rio": "Paro acá un momento. Vengo hablando hace rato. ¿Dónde te genera un problema esto a vos?",
            "es": "Déjame parar aquí. Llevo un buen rato hablando. ¿Dónde te supone esto un problema a ti?"
          },
          "why": "The reset removes pressure, hands over the floor and brings a hidden objection into the open where it can be answered.",
          "counter": "If you want time to decide alone, you need not surface your objection: \"Nothing specific yet. I'll come back to you Thursday.\""
        }
      ],
      "fieldDrills": [
        {
          "title": "Ten binds with their recovery",
          "task": "Write ten double binds for your own work and personal life. Run each through the parity test and rewrite any with a decoy option. Beside each, write the freedom line you would use if the listener hesitated. Use at least three in real conversations this week and note which drew a hesitation."
        },
        {
          "title": "The sequence log",
          "task": "For two weeks, record every sequence aimed at you: a small favor followed by a larger one, a big ask followed by a retreat, a which-or-when before a whether. Name the technique, the step you were on when you noticed it, and whether you answered the step or the whole."
        },
        {
          "title": "Run one ladder",
          "task": "Choose a real change you want at work. Plan three or four rungs, each a small performed yes. Run them over a week or two, using a freedom line at the steepest rung. Record where the other person slowed, whether you needed a reset, and how the final request landed."
        }
      ]
    },
    "P3": {
      "drill": {
        "title": "Repair or not?",
        "intro": "Each scene shows a damaged moment at work or a repair aimed at you. Pick the line or the read that fits.",
        "items": [
          {
            "scene": "You sent a client the draft figures instead of the final ones. Your colleague, who manages that client, had to call them on Friday afternoon to correct it and spent the weekend fielding questions from their finance team. On Monday morning you catch your colleague before the team meeting. Which opening repairs it best?",
            "options": [
              "\"I'm sorry for any confusion around the figures, the files weren't clearly labelled.\"",
              "\"I'm sorry you had a stressful Friday.\"",
              "\"I sent the draft figures instead of the finals, and you had to make that call. That's on me.\""
            ],
            "answer": 2,
            "why": "The third line owns a specific act in the first person and names the impact, with no \"but.\" The first is vague and slides into an excuse; the second apologizes for the colleague's feelings rather than your act, which moves the problem to them."
          },
          {
            "scene": "A manager discovers that a team lead told a major client a feature was finished when it was still two weeks from done, to avoid an awkward call. The team lead apologizes warmly, at length and in writing, and promises it will never happen again. Three months later, the manager still double-checks every status report the lead sends.",
            "options": [
              "A competence violation: the apology should have been enough",
              "An integrity violation: words do less and behavior over time must carry the repair",
              "A misunderstanding: contrasting would fix it"
            ],
            "answer": 1,
            "why": "Misleading a client is a lapse of principle, and people read one such lapse as telling them a great deal. An apology can even confirm the damaging fact. The repair depends on verifiable behavior over time: transparent status, checked by others, kept up for months."
          },
          {
            "scene": "In a project meeting with senior staff present, you said the delivery timeline was unrealistic. Afterward, the analyst who built the timeline looks hurt, skips the usual coffee and answers your messages in one word. You did not mean to criticize their work, which was careful; you meant that the deadline handed to the team was too tight.",
            "options": [
              "Apologize for criticizing their work",
              "Contrast: \"I don't think the analysis was weak. I do think the deadline we were given is too tight.\"",
              "Say nothing, since you did nothing wrong"
            ],
            "answer": 1,
            "why": "The analyst has read an attack you did not make. Apologizing for it confirms the misreading; silence leaves it standing. Contrasting addresses the misread intent with a \"don't\" statement, gives the real one with a \"do\" statement, and returns to the subject."
          },
          {
            "scene": "Your brother-in-law, who promised to come to your daughter's recital and did not show up or call, phones on Monday: \"I'm so sorry about Saturday, I feel terrible, I really do. Can you forgive me? And while I've got you, could I borrow the car next weekend? Mine's in the shop.\"",
            "options": [
              "Accept the apology, then answer the car request on its own",
              "Refuse the car to show you are still upset",
              "Lend the car, since he apologized"
            ],
            "answer": 0,
            "why": "The apology is a gift that asks to be repaid, and the request rides directly behind it. The counter separates them: \"Thank you, I appreciate it. On the car, next weekend doesn't work.\" Refusing to punish him or agreeing to settle the debt both let the apology decide the request."
          },
          {
            "scene": "Late in a contract talk over delivery penalties, the other side's lead sighs and says, \"Look, we've been more than fair with you on this.\" Your team has conceded nothing unreasonable, and you want to keep the talks moving without giving ground and without a fight over who has been fair. Which reply fits?",
            "options": [
              "\"We've been fair too, if you look at the numbers.\"",
              "\"I'm sorry. Let's go back to the point where you felt I started treating you unfairly, and fix it.\"",
              "\"That's not true, and you know it.\""
            ],
            "answer": 1,
            "why": "The tactical apology concedes nothing of substance and invites the other side to name a specific unfairness, which they often cannot, so the accusation loses force. Defending your own fairness starts a contest over the word; a flat denial escalates it."
          },
          {
            "scene": "A contractor renovating your kitchen missed the tile delivery he had promised for Tuesday, and you took a day off work to be home for it. He calls the next morning. You are deciding whether to keep him on the job. Which apology from him would most likely restore your willingness to rely on him?",
            "options": [
              "A sincere expression of regret and a request for forgiveness",
              "Acknowledgment of responsibility and a concrete, checkable fix",
              "A detailed explanation of everything that went wrong that week"
            ],
            "answer": 1,
            "why": "In the research on apology components, acknowledging responsibility and offering a repair carried the most weight; regret and explanation sat in the middle and asking for forgiveness carried the least. \"I missed it, the tiles come Thursday at eight and I'll knock the day off the bill\" does more than any amount of regret or a long story about the supplier."
          }
        ]
      },
      "scripts": [
        {
          "title": "Act, impact, responsibility",
          "situation": "You caused a problem a colleague had to absorb.",
          "move": {
            "en": "I sent the client the draft figures instead of the final ones. You had to call them on Friday and correct it, and that put your team in a bad spot. That's on me.",
            "rio": "Le mandé al cliente las cifras del borrador en vez de las finales. Tuviste que llamarlo el viernes para corregirlo, y eso dejó mal parado a tu equipo. Es responsabilidad mía.",
            "es": "Le envié al cliente las cifras del borrador en lugar de las definitivas. Tuviste que llamarle el viernes para corregirlo, y eso dejó en mal lugar a tu equipo. Es culpa mía."
          },
          "why": "Owning a specific act in the first person and naming its impact restores the other person's standing, and stopping without a \"but\" keeps the acknowledgment whole.",
          "counter": "If an apology like this is followed at once by a request, accept the apology and answer the request separately."
        },
        {
          "title": "Explanation that explains, then the fix",
          "situation": "The other person wants to know how the failure happened and whether it is fixed.",
          "move": {
            "en": "I pulled from the working draft instead of the locked folder; that's the check I skipped. I've sent the corrected file, and from now on I pull external numbers only from the locked close.",
            "rio": "Tomé los datos del borrador de trabajo en lugar de la carpeta bloqueada; ese es el control que me salteé. Ya mandé el archivo corregido y de ahora en más saco los números externos solo del cierre bloqueado.",
            "es": "Saqué los datos del borrador de trabajo en vez de la carpeta bloqueada; ese es el control que me salté. Ya he enviado el archivo corregido y a partir de ahora saco las cifras externas solo del cierre bloqueado."
          },
          "why": "An explanation that keeps you as the subject of the failure makes the fix credible, and a concrete repair gives the other person something to watch for.",
          "counter": "If an explanation moves the cause outside the speaker, ask for the repair instead: \"Understood. What will be different next time?\""
        },
        {
          "title": "Contrasting a misread intent",
          "situation": "Someone has read criticism into a remark that was not meant that way.",
          "move": {
            "en": "I don't want you to think I was questioning your team's work. I do think the timeline is too tight, and I'd like your help making the case for more time.",
            "rio": "No quiero que pienses que estaba cuestionando el trabajo de tu equipo. Sí creo que el plazo es muy ajustado, y me gustaría que me ayudes a pedir más tiempo.",
            "es": "No quiero que pienses que estaba cuestionando el trabajo de tu equipo. Lo que sí creo es que el plazo es demasiado ajustado, y me gustaría que me ayudaras a pedir más tiempo."
          },
          "why": "The \"don't\" statement addresses the misread intent without apologizing for an act you did not commit; the \"do\" statement gives the real one and returns to the subject.",
          "counter": "If contrasting is used on you after real harm, ask for the act to be owned: \"I hear what you meant. What happened was still a problem for us.\""
        },
        {
          "title": "Separating the apology from the request",
          "situation": "Someone apologizes and asks for something in the same breath.",
          "move": {
            "en": "Thank you, I accept that. On the deadline, I still need it by Friday.",
            "rio": "Gracias, lo acepto. Con respecto al plazo, igual lo necesito para el viernes.",
            "es": "Gracias, lo acepto. En cuanto al plazo, lo sigo necesitando para el viernes."
          },
          "why": "Accepting the apology on its merits removes the debt it creates, and answering the request on its own stops the apology from deciding it.",
          "counter": "If you are the one apologizing, make the request on a different day, or not at all."
        },
        {
          "title": "The tactical apology to a fairness charge",
          "situation": "A counterpart accuses you of being unfair in a negotiation.",
          "move": {
            "en": "I'm sorry. Let's stop and go back to the point where you felt I started treating you unfairly, and we'll fix it.",
            "rio": "Perdón. Frenemos y volvamos al punto en el que sentiste que empecé a tratarte de forma injusta, y lo arreglamos.",
            "es": "Lo siento. Paremos y volvamos al momento en que sentiste que empecé a tratarte de forma injusta, y lo arreglamos."
          },
          "why": "The apology concedes nothing of substance and asks the other side to name a specific unfairness, which drains the accusation of force.",
          "counter": "If this is used on you, name the specific point: \"The delivery penalty. That's where.\" Then hold your position on it."
        }
      ],
      "fieldDrills": [
        {
          "title": "Rewrite three repairs",
          "task": "Write down three times in the past year you caused a problem at work and the repair you made, as close to word for word as you can. Mark every \"but,\" passive verb and feelings apology, count the components, then rewrite each as act, impact, responsibility, short explanation if needed and a concrete fix."
        },
        {
          "title": "Same-day repair",
          "task": "For two weeks, repair every small miss at work within the same day, in three sentences or fewer, with no \"but.\" After each, write the other person's first words and whether they went back to relying on you within the week."
        },
        {
          "title": "The apology log",
          "task": "Keep a log of apologies made to you, at work and in your personal life, for two weeks. For each, note which components it held, whether a request followed it, and how you answered. Mark the ones where the apology decided the request."
        }
      ]
    },
    "P4": {
      "drill": {
        "title": "Build the card",
        "intro": "Each scene asks you to place a line in the Script-Book, choose its counter or pick the register that fits.",
        "items": [
          {
            "scene": "Preparing for a project negotiation with another department, you have written the line \"It seems like the timeline is what's really worrying your team.\" You plan to say it early, before any proposal, and then stay quiet. You are now filing it in the Script-Book. Which section does it belong in?",
            "options": [
              "Steer",
              "Disarm",
              "Ask"
            ],
            "answer": 1,
            "why": "It is a label: it names a feeling or concern tentatively, to lower the temperature and draw the other side out. Labels belong in the Disarm section. Steer holds calibrated questions, anchors and the walk-away; Ask holds requests at their weight."
          },
          {
            "scene": "You have spent an hour at a car dealership and are close to a price you could live with. The salesperson says, \"Honestly, this price is only good today, my manager won't approve it again tomorrow.\" You want to counter without arguing about whether the deadline is real. Which counter family fits best?",
            "options": [
              "Name it",
              "Take it literally",
              "Delay it"
            ],
            "answer": 2,
            "why": "The lever works by removing thinking time, so the strongest counter claims that time back: \"Then I'll come back tomorrow and see what's available.\" Naming it starts a debate about the dealer's honesty that you cannot settle, and taking it literally would mean buying today."
          },
          {
            "scene": "Your mother writes in the family group chat, where all your siblings can see it: \"Your cousins are all coming for Christmas this year, so of course you'll be there too.\" You had not decided, and you are writing a Script-Book card for this recurring move. What is the counter?",
            "options": [
              "Return to the criterion: decide on your own plans, not on the cousins",
              "Name it: \"That's social proof.\"",
              "Agree, then cancel later"
            ],
            "answer": 0,
            "why": "The move is social proof inside a presupposition. Naming the technique to a parent in a group chat costs face for both of you, and agreeing to cancel later is the silent non-compliance Part 2 warned about. Returning to what you actually decide is clean and warm: \"I'll let you know by Friday what works for us.\""
          },
          {
            "scene": "You are writing the three-register version of a routine request, \"Would you mind sending me the figures by Thursday?\", for a colleague in the Buenos Aires office. You have worked together for a year and always address each other informally. Which Spanish version would sound natural to them?",
            "options": [
              "\"¿Le importaría enviarme las cifras el jueves?\"",
              "\"¿Me pasás las cifras para el jueves?\"",
              "\"¿Os importa mandarme las cifras el jueves?\""
            ],
            "answer": 1,
            "why": "Rioplatense informal speech uses voseo, and \"¿Me pasás...?\" is the ordinary, friendly way to make a light request between colleagues. The first option uses usted, which is too distant for someone you address informally; the third uses vosotros, which is Peninsular and plural."
          },
          {
            "scene": "One card in your Script-Book holds a calibrated question that reads well on paper. You used it in two negotiations this month. Both times it came out sounding rehearsed, and both times the other person went quiet and then changed the subject. You are reviewing the book. What should you do with the card?",
            "options": [
              "Keep it, since two uses are too few to judge",
              "Use it more often until it sounds natural",
              "Rewrite it in your own spoken words or retire it"
            ],
            "answer": 2,
            "why": "A line that sounds scripted trips the radar that makes moves fail, and no lever survives being noticed. Two uses with the same result are enough to act on: rewrite the line in words you would actually say, or retire it and keep the counter."
          },
          {
            "scene": "Before a renegotiation with a long-standing client, a colleague who is nervous about it wants the two of you to write out exactly how the meeting will go: what you say first, what the client will answer, what you say next, and what the final agreement will look like. What is the problem with that plan?",
            "options": [
              "None: a full script is the best preparation",
              "A plan of the conversation makes you rigid; prepare a page of cards and rehearse those",
              "It is too much work; improvise instead"
            ],
            "answer": 1,
            "why": "The other side will not follow your plot, and a person tied to one is easy prey for someone more flexible. The Script-Book gives you every move within reach in any order: a one-page plan of goal, summary, labels, questions, anchor, lever and walk-away, rehearsed aloud."
          }
        ]
      },
      "scripts": [
        {
          "title": "Name it",
          "situation": "Someone is pressing a deadline and you want to surface it without accusing them.",
          "move": {
            "en": "It sounds like there's a deadline on this. What happens if we miss it?",
            "rio": "Parece que hay un plazo encima de esto. ¿Qué pasa si no llegamos?",
            "es": "Parece que hay una fecha límite. ¿Qué pasa si no llegamos a tiempo?"
          },
          "why": "Naming the pressure in a question makes the other side describe the real consequence, which is often smaller than the urgency suggested.",
          "counter": "If someone names your deadline back to you, answer with the real consequence, briefly and calmly, and do not lower your terms to defend it."
        },
        {
          "title": "Delay it",
          "situation": "A lever is built to remove your thinking time.",
          "move": {
            "en": "Let me sleep on it and come back to you tomorrow morning.",
            "rio": "Dejame pensarlo esta noche y mañana a la mañana te contesto.",
            "es": "Déjame pensarlo esta noche y mañana por la mañana te digo algo."
          },
          "why": "Time restores the thinking that scarcity, arousal and a fast sequence are designed to take away.",
          "counter": "If your own request is met with a delay, set a time and keep it warm: \"Of course. I'll call you at ten.\""
        },
        {
          "title": "Return to the criterion",
          "situation": "A counterpart is pulling a lever that has nothing to do with the merits.",
          "move": {
            "en": "Setting the other buyer aside, is this the right price for this car?",
            "rio": "Dejando de lado al otro comprador, ¿este es el precio correcto para este auto?",
            "es": "Dejando aparte al otro comprador, ¿es este el precio adecuado para este coche?"
          },
          "why": "Bringing the talk back to the standard the decision should rest on strips the lever of its force without arguing about whether it is real.",
          "counter": "If this is used on you, answer the criterion with evidence: comparable prices, a market figure, a written quote."
        }
      ]
    }
  }
};
