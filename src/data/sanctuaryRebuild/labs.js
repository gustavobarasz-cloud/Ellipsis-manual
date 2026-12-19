// Calm choice labs for three Sanctuary parts. Personal life only. No scores, no right or wrong.
// conversation: Stage 2 Part 3 · disclosure: Stage 2 Part 4 · renovation: Stage 3 Part 4.
export const SANCTUARY_LABS = {
  conversation: [
    {
      lines: [
        "Your friend, on the phone: \"My landlord still hasn't fixed the heat. Third week. I'm wearing a coat inside my own apartment and I am just so done with him.\"",
      ],
      type: "Emotional",
      shift: "Answering with a plan: \"Have you put it in writing? Document everything and call the city.\" The plan may be right, and it tells your friend their frustration is a task to be dispatched.",
      move: "\"Three weeks in a coat in your own home. That's miserable. How are you holding up?\"",
    },
    {
      lines: [
        "Your brother, texting from the station: \"Which train gets me to your place, the 7:40 or the 8:05? The board says the 7:40 is delayed.\"",
      ],
      type: "Practical",
      shift: "Reading feeling into a logistics question, asking how he is doing or how stressful travel must be, when he needs an answer in the next two minutes.",
      move: "\"Take the 8:05, it's the express and gets in first. I'll meet you at the north exit.\"",
    },
    {
      lines: [
        "Your partner, on the couch, planning the holidays: \"It's fine, we can go to your sister's again.\"",
      ],
      type: "Social",
      shift: "Treating it as a scheduling question and booking the trip, or as a hurt to soothe, when the question underneath is about the two of you: whose family counts, and whether things are fair between you.",
      move: "\"'Again' is a fair word. We've done my side three years running. What would feel fair to you this year?\"",
    },
    {
      lines: [
        "Your mother, holding out her new phone: \"Can you make this thing show my photos from the old one? I've been pressing buttons for an hour.\"",
      ],
      type: "Practical",
      shift: "Turning it into a talk about how she always struggles with technology, or a lesson she did not ask for, when she wants her photos moved and maybe to watch how.",
      move: "\"Sure, hand it here. Sit with me and I'll show you each step as I do it.\"",
    },
    {
      lines: [
        "Your friend: \"Do you know any good places near the river? My divorce papers came through yesterday, so I figured I'd take myself out. Somewhere with decent pasta.\"",
      ],
      type: "Emotional",
      shift: "Answering only the question that was asked: three restaurant names, and the divorce goes by unmentioned.",
      move: "\"I'll send you two places. But first: the papers came through. How does it feel, now that it's official?\"",
    },
    {
      lines: [
        "At dinner with friends you joke that your friend's hometown is \"three cows and a gas station.\" Everyone laughs. Your friend smiles, goes quiet, and says, \"Yeah, well. It's where my family is.\"",
      ],
      type: "Social",
      shift: "Laughing it off or explaining that it was only a joke, when the moment is about belonging: where they come from, and whether they are still one of you at this table.",
      move: "\"That came out wrong. I'd love to hear what it's actually like there. What do you miss about it?\"",
    },
  ],

  disclosure: [
    {
      setting: "A neighbour you see most mornings at the dog park.",
      shared: "You mentioned that you moved here alone last spring and still don't really know anyone.",
      reply: "She said she moved from another state two years ago and spent her first winter talking only to her dog, then asked where you lived before.",
      reading: "open",
      move: "Answer her question warmly, then propose something specific: \"A few of us walk the long loop on Saturday mornings. Want to come this week?\"",
    },
    {
      setting: "A parent from your child's class, at afternoon pickup.",
      shared: "You admitted you forgot the class bake sale and bought cookies at the gas station on the way.",
      reply: "He laughed, said he did the same thing in the fall, and talked a little about how hard mornings are with two kids, until the bell rang.",
      reading: "steady",
      move: "Match the warmth and keep showing up: say hello at pickup, remember the two kids and the mornings. No invitation yet. Let the next few weeks do the work.",
    },
    {
      setting: "A friend of a friend at a birthday dinner.",
      shared: "You said you had been nervous to come because you didn't know anyone but the host.",
      reply: "\"Oh, you'll be fine, everyone here is great. Have you tried the dip?\"",
      reading: "light",
      move: "Follow them to lighter ground: try the dip, talk about the food and the host. No awkwardness, no second try at the reveal. A pleasant evening of small talk is a good evening.",
    },
    {
      setting: "Someone from your weekly language exchange.",
      shared: "While practising, you said you started learning the language because your grandmother spoke it and you could never really talk with her.",
      reply: "She was quiet for a moment, then said her own children barely speak it now, and that it makes her sad in a way she doesn't usually admit.",
      reading: "open",
      move: "Thank her for telling you and stay with it a little. Then propose a next time: \"Want to get coffee after the session next week, in either language?\"",
    },
    {
      setting: "A cousin you are getting to know now that you are both adults.",
      shared: "Over lunch you told him you had a rough year and started seeing a therapist.",
      reply: "He said, \"Good for you. I'm really glad you told me,\" asked whether it was helping, and listened, without sharing anything of his own.",
      reading: "steady",
      move: "Match his warmth and keep showing up: answer his question, thank him, and plan the next lunch, without pressing him to share something back.",
    },
  ],

  renovation: [
    {
      phase: "Letting a real preference show",
      moment: "Your friend of fifteen years texts on Thursday: \"Usual place Saturday?\" For years you have met at the same loud bar. You would rather go somewhere quiet, and you have never said so.",
      choices: [
        {
          label: "Say the preference",
          words: "\"Could we try somewhere quieter this time? That place is too loud for me lately, and I'd like to actually hear you.\"",
          reply: "\"Ha, honestly, same. My ears ring for a day afterward. You pick.\"",
          note: "A small, true preference became visible on a matter that cost your friend nothing. The friendship showed it can hold a second person with a will of their own, and you learned the noise was never the point for either of you.",
        },
        {
          label: "Keep it easy",
          words: "\"Sure, usual place works.\"",
          reply: "\"Great, see you at eight.\"",
          note: "Nothing broke and nothing changed. The evening will be pleasant, and the old contract that keeps you agreeable and unknown is renewed for another month.",
        },
        {
          label: "Unload it all at once",
          words: "\"Honestly, I'm sick of that bar. I've hated it for years, and we never talk about anything real there.\"",
          reply: "\"Oh. Okay... we can go somewhere else, I guess. I didn't know you hated it.\"",
          note: "The preference arrived with years of stored resentment attached. Your friend heard a complaint about the whole friendship and is now on guard, without knowing what they did.",
        },
      ],
    },
    {
      phase: "The pivot to what is felt",
      moment: "At the quieter place, your friend asks, \"So, how've you been?\" Your father has been ill for months, and you have been sleeping badly.",
      choices: [
        {
          label: "Say something real, then stop",
          words: "\"Honestly, a mix. Work's fine, but my dad's been sick and I've been sleeping badly. I'm okay, but it's been heavy.\"",
          reply: "He puts his glass down. \"I'm sorry. How sick?\" A while later he says his mother had a scare last year, and that he never really told anyone.",
          note: "A processed disclosure, said in a few sentences, then silence. It left room for your friend to answer, and he answered with something of his own. The old contract has cracked.",
        },
        {
          label: "Keep it easy",
          words: "\"Busy, good, can't complain. You?\"",
          reply: "\"Same, same. Did you see the game?\"",
          note: "The usual answer kept the evening light and kept your life out of it. It is a safe choice, and it is the one that sent you home lonely last time.",
        },
        {
          label: "Pour out everything",
          words: "\"Terrible. My dad might be dying, I can't sleep, I think my marriage is in trouble, and I have nobody to talk to...\" and you keep going for twenty minutes.",
          reply: "Your friend listens, looks stricken, offers a few awkward reassurances and suggests getting the check early.",
          note: "The disclosure was raw rather than processed. It turned dinner into a crisis your friend had not signed up for, and he pulled back, less from you than from not knowing what was being asked of him.",
        },
      ],
    },
    {
      phase: "The meta-conversation",
      moment: "A few weeks on, your conversations have gone deeper twice. Walking to the cars afterward, you want to say something about the friendship itself.",
      choices: [
        {
          label: "Own your part and invite",
          words: "\"I've been thinking about us. I realized I've mostly given you the highlight reel for years. I'd love for us to be friends who don't have to perform for each other.\"",
          reply: "\"Me too, honestly. I always figured you liked keeping it easy.\"",
          note: "Taking responsibility first made it easy for your friend to say \"me too\" instead of defending himself. A new contract formed in a few sentences, its terms left to the evenings ahead.",
        },
        {
          label: "Leave it unsaid",
          words: "\"Good night. Same time next month?\"",
          reply: "\"Yep, see you then.\"",
          note: "The two deeper evenings stay exceptions. With nothing said about the change, the old contract has room to close again by next month.",
        },
        {
          label: "Make it an accusation",
          words: "\"Why do we only ever talk about surface stuff? You never go deep with me.\"",
          reply: "\"I mean... you never did either. I didn't think you wanted to.\"",
          note: "The same wish, delivered as an indictment. Your friend defended himself, and he was right, so the evening ended on who was to blame instead of on what you both want.",
        },
      ],
    },
    {
      phase: "When the answer is no",
      moment: "You have said you would like more honesty between you. Your friend answers warmly: \"With two kids right now my battery is pretty low. I mostly love having a fun, easy catch-up with you.\"",
      choices: [
        {
          label: "Thank them and keep the dinners",
          words: "\"Thank you for being straight with me. I love our catch-ups too, and nothing has to change. Same time next month?\"",
          reply: "\"Definitely. And thanks for getting it. I mean that.\"",
          note: "You received an honest no well. The friendship stays light by mutual choice, which is a real friendship, and the door stays open for another season.",
        },
        {
          label: "Agree, and pull away inside",
          words: "\"Oh, sure. Totally.\" Later you decide he is just shallow, and you stop suggesting dates.",
          reply: "Months pass. He texts once, \"Been a while!\", and you answer with a thumbs-up.",
          note: "The no was accepted aloud and refused inside. The friendship withers quietly, and your friend never learns why.",
        },
        {
          label: "Push it through anyway",
          words: "\"I get it, but I really think we need this. Just one real conversation a month.\"",
          reply: "\"I... sure, I'll try.\" He cancels the next dinner, and the one after.",
          note: "The renovation was imposed on someone who had not asked for it. Your friend became a project, and the easy friendship you already had began to feel like an obligation to him.",
        },
      ],
    },
  ],
};
