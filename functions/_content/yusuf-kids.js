// Surah Yusuf, for learners aged 15 and under: 10 chapters.
// Based on "Lessons from Surah Yusuf" by Dr Yasir Qadhi (Kube Publishing), retold in our own words.
// Version 3: 10 chapters (version 2 had 15). "remaps" carries old progress over to the new chapters.
// Lives under functions/ so it is never served as a static file: only /api/content hands it out.

import { ayat, SOURCE } from "./yusuf-verses.js";

const LESSONS = [
 {
  "id": 1,
  "verses": [
   1,
   6
  ],
  "title": "The Best of Stories",
  "short": "A clear Book, and Yusuf’s special dream",
  "big": "Allah calls the story of Yusuf “the best of stories”. It begins when young Yusuf, about seven years old, dreams that eleven stars, the sun and the moon bow down to him. His father Ya‘qub knows it is a special dream, and tells him to keep it secret from his brothers.",
  "remember": [
   "The surah starts with three letters: Alif, Lam, Ra. Only Allah knows their full meaning.",
   "The Qur’an is a clear Book, sent down in Arabic so that we may understand.",
   "The word for story, qissah, means following footprints in the sand.",
   "Yusuf was the son of Ya‘qub, son of Ishaq, son of Ibrahim: four prophets in one family.",
   "The dream: eleven stars, the sun and the moon bowing down to Yusuf.",
   "Ya‘qub said: do not tell your brothers, or they may plot against you."
  ],
  "more": [
   {
    "t": "Letters and a clear Book",
    "p": "Some surahs start with letters that do not make a word, like Alif, Lam, Ra. Straight after them, Allah usually praises the Qur’an. The Qur’an is made of the same letters the Arabs used every day, yet nobody could ever make anything like it."
   },
   {
    "t": "Walking in their footsteps",
    "p": "Long ago, desert trackers followed footprints in the sand. The word qissah, story, comes from that. When we listen to the story of Yusuf, it is as if we walk in his footsteps and learn from every step. Its big lesson: evil never wins in the end."
   },
   {
    "t": "How did the Prophet ﷺ know?",
    "p": "Allah says the Prophet ﷺ did not know this story before. He lived in Makkah and had no books about it. Only Allah could have told him: that is one of the signs that he was a true prophet."
   },
   {
    "t": "Three kinds of dreams",
    "l": [
     "True dreams that come from Allah. A prophet’s dream is a message from Allah.",
     "Bad dreams that come from Shaytan.",
     "Dreams that come from our own thoughts."
    ]
   },
   {
    "t": "Keep it safe",
    "p": "The Prophet ﷺ said a dream is like a bird flying, so we should only tell it to someone who cares about us. Ya‘qub knew the brothers might become jealous. He did not call his sons bad. He said Shaytan is the enemy. And he did not feel jealous himself, even though the dream meant Yusuf would become greater than him."
   },
   {
    "t": "Jealousy is like fire",
    "p": "The Prophet ﷺ said jealousy eats up good deeds the way fire eats wood. So we should not show off what we have, and when someone else has a blessing, we can say “ma sha’ Allah” and be happy for them."
   }
  ],
  "home": "Tell someone at home: “Allah calls the story of Yusuf the best of stories.” Then, the next time a friend gets something nice, say “ma sha’ Allah” and be happy for them.",
  "game": {
   "type": "match",
   "title": "Who or what is it?",
   "help": "Tap a word on the left, then what it means on the right.",
   "pairs": [
    [
     "Alif, Lam, Ra",
     "Letters only Allah fully understands"
    ],
    [
     "Qissah",
     "A story, like following footprints"
    ],
    [
     "Ya‘qub (pbuh)",
     "Yusuf’s (pbuh) father, a prophet"
    ],
    [
     "The eleven stars",
     "Yusuf’s (pbuh) brothers"
    ],
    [
     "The sun and the moon",
     "Yusuf’s (pbuh) parents"
    ],
    [
     "Shaytan",
     "A clear enemy to people"
    ]
   ]
  },
  "quiz": [
   {
    "q": "What does Allah call the story of Yusuf (pbuh)?",
    "o": [
     "A short story",
     "The best of stories",
     "An old legend"
    ],
    "a": 1,
    "w": "Allah calls it the best of stories."
   },
   {
    "q": "In what language did Allah send down the Qur’an?",
    "o": [
     "Greek",
     "Persian",
     "Arabic"
    ],
    "a": 2,
    "w": "An Arabic Qur’an, so that we may understand."
   },
   {
    "q": "In the dream, who were the eleven stars?",
    "o": [
     "Yusuf’s (pbuh) brothers",
     "Kings of Egypt",
     "Angels"
    ],
    "a": 0,
    "w": "The stars were his brothers; the sun and moon were his parents."
   },
   {
    "q": "Why did Ya‘qub (pbuh) tell Yusuf (pbuh) to keep the dream secret?",
    "o": [
     "It was a bad dream",
     "The brothers might become jealous and plot",
     "Dreams are always silly"
    ],
    "a": 1,
    "w": "He wanted to protect Yusuf (pbuh) and keep the family at peace."
   },
   {
    "q": "What does jealousy do to good deeds?",
    "o": [
     "Makes them bigger",
     "Eats them up, like fire eats wood",
     "Nothing at all"
    ],
    "a": 1,
    "w": "So we say “ma sha’ Allah” instead."
   }
  ]
 },
 {
  "id": 2,
  "verses": [
   7,
   14
  ],
  "title": "The Brothers’ Plan",
  "short": "Jealousy leads to a terrible idea",
  "big": "Allah says this story has lessons for anyone who asks. Yusuf’s ten older brothers became jealous: they thought their father loved Yusuf and little Binyamin more than them. Jealousy stopped them thinking clearly, and they made a terrible plan to get rid of Yusuf.",
  "remember": [
   "The story has lessons for everyone who asks about it.",
   "The brothers said: our father loves Yusuf and his brother more, even though we are a big group.",
   "Parents must be fair with gifts, but nobody can control how much love is in the heart.",
   "They said: “We will be good people afterwards.” This is a trick of Shaytan.",
   "One brother said: do not kill him; put him at the bottom of a well.",
   "Ya‘qub said: I fear a wolf may eat him."
  ],
  "more": [
   {
    "t": "Fair with gifts",
    "p": "A man once wanted the Prophet ﷺ to be a witness to a gift he gave one of his sons. The Prophet ﷺ asked: “Have you given all your children the same?” Parents must be fair with what they give. The brothers could only say their father loved Yusuf more, not that he gave him more."
   },
   {
    "t": "Shaytan’s trick",
    "p": "Shaytan says: “Do the wrong thing now, and be good later.” But one wrong leads to another. After hurting Yusuf, the brothers had to lie, and then swear that the lie was true."
   },
   {
    "t": "A good wish, a wrong way",
    "p": "The brothers wanted their father’s love. That is a good thing to want! But they chose a haram way to get it, and it went wrong. Their father’s heart broke, and he missed Yusuf even more. Doing wrong never brings what we really want."
   },
   {
    "t": "Playing is good",
    "p": "The brothers asked: “Send Yusuf with us tomorrow to have fun and play.” Playing is allowed in Islam. The Prophet ﷺ raced his wife ‘A’ishah and played with his grandsons al-Hasan and al-Husayn. But wasting all our time is not good."
   },
   {
    "t": "A father’s heart",
    "p": "The brothers tried hard to persuade Ya‘qub: “Why don’t you trust us? We will look after him!” But Ya‘qub’s heart told him something was wrong. He said it would make him sad, and that he feared a wolf. In the end, he let Yusuf go."
   }
  ],
  "home": "The next time you feel jealous of a brother, sister or friend, make a du‘a for them and give them salam. The Prophet ﷺ taught us that spreading salam makes love grow.",
  "game": {
   "type": "sort",
   "title": "Ya‘qub’s (pbuh) way or the brothers’ way?",
   "help": "Who did each thing: Ya‘qub (pbuh), or the jealous brothers?",
   "buckets": [
    "Ya‘qub’s (pbuh) way",
    "The brothers’ way"
   ],
   "items": [
    [
     "Keeping peace in the family",
     0
    ],
    [
     "Feeling jealous of Yusuf (pbuh)",
     1
    ],
    [
     "Blaming Shaytan, not his sons",
     0
    ],
    [
     "“Do wrong now, be good later”",
     1
    ],
    [
     "Listening to what his heart felt",
     0
    ],
    [
     "Making a plan to hurt Yusuf (pbuh)",
     1
    ]
   ]
  },
  "quiz": [
   {
    "q": "Why were the brothers jealous?",
    "o": [
     "Yusuf (pbuh) had more money",
     "They thought their father loved Yusuf (pbuh) more",
     "Yusuf (pbuh) was taller than them"
    ],
    "a": 1,
    "w": "They thought their father loved Yusuf (pbuh) more than them."
   },
   {
    "q": "Should parents be fair with the gifts they give their children?",
    "o": [
     "Yes",
     "No"
    ],
    "a": 0,
    "w": "Yes. Parents should be fair, so no child feels left out."
   },
   {
    "q": "What is Shaytan’s trick in this story?",
    "o": [
     "“Do wrong now, be good later”",
     "“Always tell the truth”",
     "“Pray on time”"
    ],
    "a": 0,
    "w": "One wrong leads to another."
   },
   {
    "q": "What did one brother suggest instead of killing Yusuf (pbuh)?",
    "o": [
     "Sending him to school",
     "Putting him in a well",
     "Selling his toys"
    ],
    "a": 1,
    "w": "He said: put him at the bottom of a well."
   },
   {
    "q": "What did Ya‘qub (pbuh) say he was afraid of?",
    "o": [
     "A lion",
     "A storm",
     "A wolf"
    ],
    "a": 2,
    "w": "He feared a wolf might eat Yusuf (pbuh)."
   }
  ]
 },
 {
  "id": 3,
  "verses": [
   15,
   22
  ],
  "title": "Into the Well, Sold in Egypt",
  "short": "Beautiful patience and Allah’s plan",
  "big": "The brothers threw Yusuf into a dark well, but Allah filled his heart with calm. They came home at night with fake tears and a shirt with false blood, and Ya‘qub answered with beautiful patience. Travellers found Yusuf and sold him in Egypt, where an important man took him into his home: all part of Allah’s plan.",
  "remember": [
   "In the well, Allah told Yusuf: one day you will remind them of what they did.",
   "The brothers came home in the evening, crying fake tears.",
   "Ya‘qub said: “Beautiful patience. Allah is the One whose help I seek.”",
   "A caravan stopped at the well, and the water-drawer found Yusuf in his bucket.",
   "They sold him for a few silver coins.",
   "When Yusuf grew up, Allah gave him wisdom and knowledge: Allah rewards those who do good."
  ],
  "more": [
   {
    "t": "Not alone in the dark",
    "p": "Allah put calm into Yusuf’s scared heart. His message promised three things: Yusuf would not die in the well, he would see his family again, and one day he would be the stronger one. Knowing a happy ending is coming makes hard times easier. Our happy ending is Jannah."
   },
   {
    "t": "Forgive and don’t remind",
    "p": "Allah never calls the brothers bad names in the surah. They said sorry later, and Allah forgave them. When we forgive someone, we should not keep reminding them of their mistake, or tell everyone about it."
   },
   {
    "t": "Tears do not prove the truth",
    "p": "A famous judge called Shurayh once stayed calm while a woman cried loudly in front of him. His students were surprised. He said: the brothers of Yusuf cried too, and they were the ones who had done wrong. We judge by facts, not by tears."
   },
   {
    "t": "Beautiful patience",
    "p": "The blood on Yusuf’s shirt was fake, and Ya‘qub knew it. He did not shout. He said he would have beautiful patience: not complaining to people, and taking his sadness to Allah. Then he said “wa-llahu al-musta‘an”: Allah is the One whose help I seek."
   },
   {
    "t": "From a well to a great house",
    "p": "The travellers sold Yusuf cheaply because he had cost them nothing. People often do not value what they get for free. But Allah had a plan: instead of a cruel master, Yusuf went to the home of al-‘Aziz, an important minister, who told his wife: take good care of him."
   }
  ],
  "home": "Learn the words Ya‘qub said: “wa-llahu al-musta‘an”, which means Allah is the One whose help I seek. Say them the next time something feels too hard.",
  "game": {
   "type": "order",
   "title": "Yusuf’s (pbuh) journey",
   "help": "Tap the events in the order they happened.",
   "items": [
    "The brothers put Yusuf (pbuh) in the well",
    "Allah fills Yusuf’s (pbuh) heart with calm",
    "The brothers come home crying fake tears",
    "Ya‘qub (pbuh) says: beautiful patience",
    "A caravan stops for water",
    "Yusuf (pbuh) is sold for a few silver coins",
    "Al-‘Aziz takes him into his home"
   ]
  },
  "quiz": [
   {
    "q": "What did Allah put in Yusuf’s (pbuh) heart in the well?",
    "o": [
     "Anger",
     "Calm",
     "Fear"
    ],
    "a": 1,
    "w": "Allah gave him calm and a promise."
   },
   {
    "q": "Who took Yusuf (pbuh) into his home in Egypt?",
    "o": [
     "A poor farmer",
     "Al-‘Aziz, an important man in Egypt",
     "The prison guard"
    ],
    "a": 1,
    "w": "Al-‘Aziz, an important man in Egypt, took Yusuf (pbuh) into his home."
   },
   {
    "q": "What is “beautiful patience”?",
    "o": [
     "Never feeling sad",
     "Not complaining to people, but complaining to Allah",
     "Shouting until you feel better"
    ],
    "a": 1,
    "w": "Beautiful patience means not complaining to people, but telling your sadness to Allah."
   },
   {
    "q": "How did the water-drawer find Yusuf (pbuh)?",
    "o": [
     "In his bucket",
     "Behind a tree",
     "In a tent"
    ],
    "a": 0,
    "w": "He let down his bucket and found a boy!"
   },
   {
    "q": "What did Allah give Yusuf (pbuh) when he grew up?",
    "o": [
     "Gold and silver",
     "Wisdom and knowledge",
     "A big army"
    ],
    "a": 1,
    "w": "Allah rewards those who do good."
   }
  ]
 },
 {
  "id": 4,
  "verses": [
   36,
   42
  ],
  "title": "Yusuf in Prison",
  "short": "Calling to Allah, and two dreams come true",
  "big": "In prison, two young men who served the king asked Yusuf about their dreams. Before explaining them, Yusuf kindly told them about Allah, the One. Then he explained their dreams, and asked the man who would be freed to mention him to the King. But Shaytan made the man forget, and Yusuf stayed in prison for several more years.",
  "remember": [
   "The two young men were the king’s drink-server and the king’s baker.",
   "They trusted Yusuf because of his good character.",
   "Yusuf said his knowledge came from Allah, not from himself.",
   "He started by telling them about Allah, the One.",
   "He said: “Mention me to your master”: asking people for help is allowed.",
   "Shaytan made the man forget, and Yusuf stayed in prison for several years."
  ],
  "more": [
   {
    "t": "Good manners first",
    "p": "Even in prison, Yusuf was kind, honest and helpful, so the other prisoners trusted him. They said: “We see that you are one of the good-doers.” When people see our good manners, they want to listen to us."
   },
   {
    "t": "Allah first",
    "p": "Before explaining the dreams, Yusuf told them the most important thing: there is only one God, Allah. The Prophet ﷺ taught the same thing: when you teach someone about Islam, start with Allah."
   },
   {
    "t": "Thankful, even in prison",
    "p": "Yusuf had been thrown into a well, sold, blamed for something he did not do and put in prison. Still, he did not complain. He said: “This is Allah’s kindness to us.” He thought about his blessings, not his problems."
   },
   {
    "t": "“O my two prison friends”",
    "p": "Yusuf spoke to them kindly, like friends. He asked them: “Are many different gods better, or Allah, the One, the Supreme?” Al-Wahid means the One, and al-Qahhar means the Supreme, stronger than any king."
   },
   {
    "t": "Du‘a and doing your part",
    "p": "Yusuf made du‘a, and he also asked the man to mention him to the king. Trusting Allah means doing both. The man forgot, and Yusuf stayed in prison for several more years. But Allah had a plan: after hardship comes ease."
   }
  ],
  "home": "Next time you are stuck with a problem, do both things Yusuf did: make du‘a to Allah, and ask someone who can help.",
  "game": {
   "type": "match",
   "title": "Dreams and lessons",
   "help": "Tap a thing on the left, then what it means on the right.",
   "pairs": [
    [
     "Pressing grapes for drink",
     "He will serve the king again"
    ],
    [
     "Birds eating bread on his head",
     "He will not survive"
    ],
    [
     "“Mention me to your master”",
     "Asking for help is allowed"
    ],
    [
     "Al-Wahid",
     "The One"
    ],
    [
     "Al-Qahhar",
     "The Supreme, stronger than any king"
    ],
    [
     "Several years",
     "Most say seven more years"
    ]
   ]
  },
  "quiz": [
   {
    "q": "Why did the two young men trust Yusuf (pbuh)?",
    "o": [
     "He was the strongest",
     "Because of his good character",
     "He gave them food"
    ],
    "a": 1,
    "w": "“We see you are one of the good-doers.”"
   },
   {
    "q": "Where did Yusuf (pbuh) say his knowledge came from?",
    "o": [
     "From books",
     "From his own cleverness",
     "From Allah"
    ],
    "a": 2,
    "w": "He said: this is from what my Lord taught me."
   },
   {
    "q": "What did Yusuf (pbuh) talk about first?",
    "o": [
     "Allah, the One",
     "The prison food",
     "His brothers"
    ],
    "a": 0,
    "w": "Always start with Allah."
   },
   {
    "q": "Did Yusuf (pbuh) complain about his hard life?",
    "o": [
     "Yes, all the time",
     "No, he was thankful for Allah’s kindness",
     "Only to the guards"
    ],
    "a": 1,
    "w": "He thought about his blessings."
   },
   {
    "q": "What did Yusuf (pbuh) ask the man who was set free?",
    "o": [
     "To bring him food",
     "To mention him to the king",
     "To find his father"
    ],
    "a": 1,
    "w": "Asking for help is allowed."
   }
  ]
 },
 {
  "id": 5,
  "verses": [
   43,
   57
  ],
  "title": "The King’s Dream",
  "short": "Seven fat cows, and from prisoner to minister",
  "big": "The King of Egypt dreamt of seven fat cows eaten by seven thin ones, and nobody could explain it. Then the man from prison remembered Yusuf. Yusuf explained the dream and gave a plan to save Egypt from hunger. Yusuf would not leave prison until everyone knew he was innocent. Then the King made him a trusted minister, in charge of Egypt’s food stores. Allah raised him from prison to the palace.",
  "remember": [
   "The King dreamt of seven fat cows eaten by seven thin cows, and seven green and seven dry ears of grain.",
   "Yusuf did not get angry with him for forgetting.",
   "Seven good years, then seven hard years, then a year of lots of rain.",
   "Yusuf would not leave prison until everyone knew he was innocent.",
   "Yusuf said: “Put me in charge of the stores. I am a trustworthy guardian and I know the work.”",
   "Allah never wastes the reward of people who do good."
  ],
  "more": [
   {
    "t": "A king, not a Pharaoh",
    "p": "In the story of Musa, the ruler of Egypt is called Fir‘awn (Pharaoh). In the story of Yusuf, he is called al-Malik, the King. Historians found out that in Yusuf’s time, Egypt’s rulers did not call themselves Pharaoh. The Prophet ﷺ could not have known this, but Allah did!"
   },
   {
    "t": "It’s OK to say “I don’t know”",
    "p": "The King’s advisers did not know what the dream meant. Instead of saying “we don’t know”, they said it was just a muddled dream. It is always better to be honest and say “I don’t know” or “Allah knows best”."
   },
   {
    "t": "No grudges",
    "p": "The man who forgot Yusuf for seven years did not even say sorry. But Yusuf did not tell him off. He helped him straight away. The Prophet ﷺ was amazed at Yusuf’s patience: he did not even say “let me out first”."
   },
   {
    "t": "Yusuf’s plan",
    "l": [
     "Seven good years: grow lots of grain, eat only a little, and keep the rest in its ears so it lasts.",
     "Seven hard years: eat from the store, and keep some seeds to plant later.",
     "Then a year of lots of rain. That year was not in the dream: Yusuf worked it out himself!"
    ]
   },
   {
    "t": "Kind to everyone",
    "p": "The people of Egypt worshipped idols, and some had treated Yusuf unfairly. Still, he gave them a plan that saved their lives. When we show mercy to others, Allah shows mercy to us."
   },
   {
    "t": "A good name matters",
    "p": "After years in prison, most people would run out as fast as they could. But Yusuf wanted everyone to know he had done nothing wrong first. So the King checked, and found out that Yusuf was innocent."
   },
   {
    "t": "Trustworthy and skilled",
    "p": "Yusuf said he was hafiz, someone who looks after things safely, and ‘alim, someone who knows the work well. To do any job well, you need both: good character and good skills."
   },
   {
    "t": "The best reward",
    "p": "Yusuf went from a well, to prison, to the palace. Allah never wastes the good that people do. But Allah says the reward of the Hereafter is even better for those who believe and are careful to obey Him."
   }
  ],
  "home": "Choose one job at home, like tidying your room or helping with dinner. Do it honestly (hafiz) and do it well (‘alim), just like Yusuf.",
  "game": {
   "type": "match",
   "title": "What does the dream mean?",
   "help": "Tap a part of the dream on the left, then its meaning on the right.",
   "pairs": [
    [
     "Seven fat cows",
     "Seven good years"
    ],
    [
     "Seven thin cows",
     "Seven hard years"
    ],
    [
     "Green ears of grain",
     "Plenty of food to grow"
    ],
    [
     "Dry ears of grain",
     "Crops that fail"
    ],
    [
     "Grain kept in its ears",
     "It lasts much longer"
    ],
    [
     "The year of rain",
     "Yusuf (pbuh) worked it out himself"
    ]
   ]
  },
  "quiz": [
   {
    "q": "What did the King see in his dream?",
    "o": [
     "Seven fat cows eaten by seven thin cows",
     "Eleven stars",
     "A big ship"
    ],
    "a": 0,
    "w": "And seven green and seven dry ears of grain."
   },
   {
    "q": "What did Yusuf (pbuh) do when the man who forgot him came?",
    "o": [
     "Told him off",
     "Helped him straight away",
     "Ignored him"
    ],
    "a": 1,
    "w": "He held no grudge."
   },
   {
    "q": "What did the seven thin cows mean?",
    "o": [
     "Seven hard years",
     "Seven kings",
     "Seven rivers"
    ],
    "a": 0,
    "w": "Years of drought."
   },
   {
    "q": "Why didn’t Yusuf (pbuh) leave prison straight away?",
    "o": [
     "He wanted his name cleared first",
     "He was asleep",
     "The door was locked"
    ],
    "a": 0,
    "w": "A good name mattered to him."
   },
   {
    "q": "What is even better than a reward in this world?",
    "o": [
     "A bigger palace",
     "The reward of the Hereafter",
     "More gold"
    ],
    "a": 1,
    "w": "For those who believe and obey Allah."
   }
  ]
 },
 {
  "id": 6,
  "verses": [
   58,
   68
  ],
  "title": "The Brothers Come to Egypt",
  "short": "A promise, and different gates",
  "big": "The famine reached Yusuf’s family, and his brothers came to Egypt to buy food. Yusuf knew them straight away, but they did not know him. He was kind and generous, and asked them to bring their youngest brother next time. Ya‘qub let Binyamin go only after a promise by Allah, and told his sons to enter the city through different gates.",
  "remember": [
   "Thanks to Yusuf’s plan, Egypt had enough food even in the hard years.",
   "Yusuf knew his brothers, but they did not recognise him.",
   "He gave them food, looked after them, and secretly put their goods back in their bags.",
   "He said: next time, bring your youngest brother.",
   "Ya‘qub said: Allah is the best Protector.",
   "He told them to enter by different gates, and to trust Allah."
  ],
  "more": [
   {
    "t": "Why didn’t they know him?",
    "p": "The brothers last saw Yusuf when he was a little boy, about seven years old. Now he was a grown man and an important minister of Egypt. They never imagined their little brother could be alive, let alone in charge of all of Egypt’s food!"
   },
   {
    "t": "Kind first",
    "p": "Yusuf gave his brothers lots of food and looked after them like guests. He also secretly put back the things they had brought to pay with, because he knew the family was poor. He wanted them to come back with Binyamin."
   },
   {
    "t": "Can I trust you?",
    "p": "The brothers said: “We will look after Binyamin!” That was exactly what they had said about Yusuf long ago. Ya‘qub said: “Should I trust you, like I trusted you with his brother?” Then he said: Allah is the best Protector. He made them promise by Allah to bring Binyamin back."
   },
   {
    "t": "The evil eye is real",
    "p": "Ya‘qub told his eleven sons to use different gates. One reason was so they would not stand out as strangers. Another was the evil eye, which comes from jealousy. When we see something nice that someone has, we say “ma sha’ Allah” and ask Allah to bless it. Reading Surah al-Falaq protects us too."
   },
   {
    "t": "Trusting Allah",
    "p": "Ya‘qub did his best to protect his sons, and then said: “In Allah I put my trust.” That is tawakkul: plan well, do your best, and leave the rest to Allah."
   }
  ],
  "home": "Learn Surah al-Falaq if you don’t know it yet, and say “ma sha’ Allah” the next time you see something nice that someone else has.",
  "game": {
   "type": "match",
   "title": "What does it mean?",
   "help": "Tap a word on the left, then what it means on the right.",
   "pairs": [
    [
     "Different gates",
     "So they would not stand out, and to protect from the evil eye"
    ],
    [
     "Their goods in the bags",
     "Yusuf’s (pbuh) secret gift"
    ],
    [
     "“Ma sha’ Allah”",
     "What we say when something impresses us"
    ],
    [
     "Al-Hafiz",
     "Allah, the best Protector"
    ],
    [
     "A promise by Allah",
     "What Ya‘qub (pbuh) made his sons give"
    ],
    [
     "Tawakkul",
     "Doing your best, then trusting Allah"
    ]
   ]
  },
  "quiz": [
   {
    "q": "Why did the brothers come to Egypt?",
    "o": [
     "To find Yusuf (pbuh)",
     "To buy food in the famine",
     "To visit the King"
    ],
    "a": 1,
    "w": "Egypt had food thanks to Yusuf’s (pbuh) plan."
   },
   {
    "q": "Did the brothers recognise Yusuf (pbuh)?",
    "o": [
     "Yes, straight away",
     "No, they had last seen him as a little boy",
     "Only Binyamin did"
    ],
    "a": 1,
    "w": "But Yusuf (pbuh) knew them."
   },
   {
    "q": "Who did Yusuf (pbuh) ask them to bring next time?",
    "o": [
     "Their father",
     "Their youngest brother, Binyamin",
     "Their mother"
    ],
    "a": 1,
    "w": "He wanted to see his brother."
   },
   {
    "q": "What should we say when we see something nice someone has?",
    "o": [
     "“I want that”",
     "“Ma sha’ Allah”",
     "Nothing"
    ],
    "a": 1,
    "w": "It protects from the evil eye."
   },
   {
    "q": "What is tawakkul?",
    "o": [
     "Doing nothing",
     "Doing your best, then trusting Allah",
     "Worrying a lot"
    ],
    "a": 1,
    "w": "Ya‘qub (pbuh) planned, then trusted Allah."
   }
  ]
 },
 {
  "id": 7,
  "verses": [
   69,
   87
  ],
  "title": "The Cup, and Never Losing Hope",
  "short": "“I am your brother”, the missing cup, and beautiful patience",
  "big": "Yusuf secretly told Binyamin: “I am your brother! Don’t be sad.” Then, as part of Allah’s plan, a cup was found in Binyamin’s bag, so he could stay with Yusuf. The brothers went home without him, and now Ya‘qub had lost three sons. He still said: beautiful patience, and perhaps Allah will bring them all back. He told his sons: go and search, and never lose hope in Allah’s mercy.",
  "remember": [
   "Yusuf told Binyamin: “I am your brother, so don’t be sad.”",
   "Yusuf put a cup in Binyamin’s bag himself.",
   "When the brothers said something unfair about Yusuf, he stayed calm and quiet.",
   "He said again: beautiful patience. Perhaps Allah will bring them all back.",
   "He said: “I complain only to Allah.”",
   "Never lose hope in Allah’s mercy!"
  ],
  "more": [
   {
    "t": "A secret hug",
    "p": "Yusuf had not seen his little brother Binyamin for many years. He took him aside and said: “I really am your brother! Don’t be sad about what the others used to do.” Binyamin was too young to remember Yusuf’s face, but he knew the whole story from their father."
   },
   {
    "t": "Allah’s plan",
    "p": "Egypt did not let strangers stay forever, so Yusuf needed a way to keep Binyamin. Allah gave him a plan: a cup in Binyamin’s bag. Then the brothers themselves said the rule: whoever has it in his bag stays. Allah says: “This is how We planned for Yusuf.”"
   },
   {
    "t": "Staying calm",
    "p": "The brothers said something unfair: “If he stole, his brother stole before.” They were talking about Yusuf, right in front of him! Yusuf did not get angry or shout. He kept it inside. Sometimes staying quiet is the wisest thing to do."
   },
   {
    "t": "Always tell the truth",
    "p": "Yusuf never said Binyamin stole, because he hadn’t. He said: “We will only keep the one with whom we found our things.” Every word was true. A Muslim never lies, even when things are hard."
   },
   {
    "t": "A sorry brother",
    "p": "The eldest brother remembered the promise they made to their father, and how they had let Yusuf down before. He felt so sorry that he said: I will not go home until my father lets me, or Allah decides for me. Feeling truly sorry is the first step to changing."
   },
   {
    "t": "It’s OK to cry",
    "p": "Ya‘qub cried for Yusuf for many years. Crying does not mean you are not patient. The Prophet ﷺ also cried when his little son Ibrahim died. He said: the eyes cry and the heart is sad, but we only say what pleases Allah."
   },
   {
    "t": "Tell Allah",
    "p": "Ya‘qub said: “I complain only to Allah.” We can always tell Allah when we are sad and ask Him for help. But we never say: “Allah, why are You being unfair to me?”"
   },
   {
    "t": "Never give up",
    "p": "Ya‘qub knew Yusuf’s dream had not come true yet, so Yusuf must be alive! He told his sons: go and search with all your senses, and never lose hope in Allah’s mercy. Only people without faith give up on Allah."
   }
  ],
  "home": "Is there something you have been hoping for a long time? Make du‘a for it again today, and do not give up.",
  "game": {
   "type": "sort",
   "title": "Who said it?",
   "help": "Did Yusuf (pbuh) say it, or the brothers?",
   "buckets": [
    "Yusuf (pbuh)",
    "The brothers"
   ],
   "items": [
    [
     "“I am your brother, don’t be sad”",
     0
    ],
    [
     "“We will only keep the one with whom we found our things”",
     0
    ],
    [
     "“Allah forbid!”",
     0
    ],
    [
     "“We are not thieves!”",
     1
    ],
    [
     "“If he stole, a brother of his stole before”",
     1
    ],
    [
     "“Take one of us instead”",
     1
    ]
   ]
  },
  "quiz": [
   {
    "q": "What did Yusuf (pbuh) tell Binyamin in secret?",
    "o": [
     "“I am your brother”",
     "“You are in trouble”",
     "“Go home”"
    ],
    "a": 0,
    "w": "He told him not to be sad."
   },
   {
    "q": "Why didn’t Ya‘qub (pbuh) believe his sons this time?",
    "o": [
     "They had lied to him before",
     "They spoke too quietly",
     "He was asleep"
    ],
    "a": 0,
    "w": "Lies make people stop believing us."
   },
   {
    "q": "Is it OK to cry when we are sad?",
    "o": [
     "No, never",
     "Yes, the Prophet ﷺ cried too",
     "Only babies cry"
    ],
    "a": 1,
    "w": "Crying is not being impatient."
   },
   {
    "q": "Who did Ya‘qub (pbuh) complain to?",
    "o": [
     "His neighbours",
     "Only Allah",
     "The King"
    ],
    "a": 1,
    "w": "“I complain only to Allah.”"
   },
   {
    "q": "What did Ya‘qub (pbuh) tell his sons?",
    "o": [
     "Stay at home",
     "Go and search, and never lose hope in Allah’s mercy",
     "Forget about Yusuf (pbuh)"
    ],
    "a": 1,
    "w": "Never give up on Allah."
   }
  ]
 },
 {
  "id": 8,
  "verses": [
   88,
   93
  ],
  "title": "“I Am Yusuf!”",
  "short": "The big surprise, and no blame today",
  "big": "On their third trip, the brothers came to Egypt poor and hungry. Yusuf asked them: “Do you know what you did to Yusuf and his brother?” They gasped: “Are you really Yusuf?” He said: “I am Yusuf, and this is my brother. Allah has been kind to us.” They said sorry, and he forgave them straight away: “No blame on you today.” Then he sent his shirt home to bring back his father’s sight.",
  "remember": [
   "The brothers came a third time, poor and hungry, and asked for charity.",
   "Yusuf asked kindly: “Do you know what you did to Yusuf?”",
   "He said: “I am Yusuf, and this is my brother. Allah has been kind to us.”",
   "Whoever is patient and obeys Allah, Allah never wastes their reward.",
   "Yusuf forgave them: “No blame on you today.”",
   "He sent his shirt to make his father see again."
  ],
  "more": [
   {
    "t": "The big surprise",
    "p": "The brothers could not believe it. The great minister of Egypt was their little brother Yusuf, the one they had thrown into the well! They asked: “Are you really, really Yusuf?”"
   },
   {
    "t": "Kind, even now",
    "p": "Yusuf was now powerful and could have punished them. Instead he asked his question gently, and said they did it “when you did not know better”, to make it easier for them. He did not tell them off."
   },
   {
    "t": "All from Allah",
    "p": "Yusuf did not say: “Look how great I am!” He said: “Allah has been kind to us.” Then he taught them: whoever is patient and careful to obey Allah, Allah never wastes their reward. That is the big lesson of the whole surah."
   },
   {
    "t": "No blame today",
    "p": "The brothers said: “We did wrong.” Yusuf said: “No blame on you today. Allah will forgive you.” Many years later, when the Prophet ﷺ returned to Makkah in victory, he said the very same words to the people who had hurt him: “No blame on you today. Go, you are free.”"
   },
   {
    "t": "Two special shirts",
    "l": [
     "The shirt with fake blood, when the brothers lied.",
     "The shirt Yusuf sent home, which made his father see again."
    ]
   }
  ],
  "home": "Is there someone who said sorry to you? Forgive them, and don’t remind them of what they did. Say: “No blame on you today.”",
  "game": {
   "type": "order",
   "title": "The big day",
   "help": "Tap the events in the order they happened.",
   "items": [
    "The brothers come a third time, poor and hungry",
    "They ask Yusuf (pbuh) for charity",
    "Yusuf (pbuh) asks: do you know what you did to Yusuf?",
    "They ask: are you really Yusuf (pbuh)?",
    "“I am Yusuf (pbuh), and this is my brother”",
    "The brothers say: we did wrong",
    "Yusuf (pbuh): “No blame on you today”",
    "Yusuf (pbuh) sends his shirt home"
   ]
  },
  "quiz": [
   {
    "q": "What did the brothers ask when they understood?",
    "o": [
     "“Where is the King?”",
     "“Are you really Yusuf (pbuh)?”",
     "“Can we go home?”"
    ],
    "a": 1,
    "w": "They could hardly believe it."
   },
   {
    "q": "Who did Yusuf (pbuh) say his success came from?",
    "o": [
     "Himself",
     "Allah",
     "The King"
    ],
    "a": 1,
    "w": "“Allah has been kind to us.”"
   },
   {
    "q": "What did Yusuf (pbuh) say when the brothers said sorry?",
    "o": [
     "“Go away!”",
     "“No blame on you today”",
     "“I will punish you”"
    ],
    "a": 1,
    "w": "He forgave them straight away."
   },
   {
    "q": "Who said the same words years later?",
    "o": [
     "The Prophet ﷺ, to the people of Makkah",
     "The King of Egypt",
     "Ya‘qub (pbuh)"
    ],
    "a": 0,
    "w": "“No blame on you today. Go, you are free.”"
   },
   {
    "q": "What did Yusuf’s (pbuh) shirt do for his father?",
    "o": [
     "Kept him warm",
     "Made him see again",
     "Nothing"
    ],
    "a": 1,
    "w": "The third special shirt."
   }
  ]
 },
 {
  "id": 9,
  "verses": [
   94,
   101
  ],
  "title": "The Dream Comes True",
  "short": "The family together again, and Yusuf’s du‘a",
  "big": "Ya‘qub smelled Yusuf’s scent from far away, and when the shirt touched his face he could see again. The whole family came to Egypt, and they all bowed to Yusuf, just like the eleven stars, the sun and the moon in his dream. Yusuf thanked Allah, and made a beautiful du‘a: let me die as a Muslim.",
  "remember": [
   "Ya‘qub smelled Yusuf’s scent while the caravan was still far away.",
   "The shirt touched his face, and he could see again!",
   "The brothers asked their father to pray for Allah to forgive them.",
   "The family bowed to Yusuf: the dream from long ago came true.",
   "Yusuf did not mention the well, so his brothers would not feel bad.",
   "Yusuf’s du‘a: “Let me die as a Muslim, and join me with the good people.”"
  ],
  "more": [
   {
    "t": "A scent from far away",
    "p": "When the caravan left Egypt with Yusuf’s shirt, Ya‘qub said: “I can smell Yusuf!” People said he was just imagining it. But he was right! Then the shirt touched his face and he could see again. He said: “Didn’t I tell you? I know things from Allah that you don’t.” He never gave up hope."
   },
   {
    "t": "Saying sorry",
    "p": "The brothers said to their father: “Please ask Allah to forgive us. We did wrong.” Ya‘qub said he would. Many scholars say he waited for the last part of the night, the best time to make du‘a. Allah forgave the brothers, and they became good people."
   },
   {
    "t": "The dream comes true",
    "p": "The whole family came to live in Egypt. Yusuf raised his parents up high, and they all bowed to him, just like the stars, the sun and the moon in his dream! Back then, bowing to show respect was allowed. In our religion today, we bow only to Allah."
   },
   {
    "t": "Kind words",
    "p": "Yusuf thanked Allah for bringing him out of prison. He did not say “out of the well”, because he did not want his brothers to feel bad. He said Shaytan had made trouble between them. He chose kind words."
   },
   {
    "t": "Yusuf’s du‘a",
    "p": "Yusuf had power, a palace and his family back. But in his du‘a he first thanked Allah, then asked for the most important thing: “Let me die as a Muslim, and put me with the good people.” We can make the same du‘a."
   }
  ],
  "home": "Learn Yusuf’s du‘a: “Tawaffani musliman wa alhiqni bi-s-salihin” (let me die as a Muslim, and join me with the good people). Say it after your prayers, after first thanking Allah.",
  "game": {
   "type": "order",
   "title": "The happy ending",
   "help": "Tap the events in the order they happened.",
   "items": [
    "Ya‘qub (pbuh) smells Yusuf’s (pbuh) scent",
    "The shirt touches his face",
    "He can see again!",
    "The brothers ask him to pray for forgiveness",
    "The family travels to Egypt",
    "They bow to Yusuf (pbuh), like the stars, sun and moon",
    "Yusuf (pbuh) makes his du‘a"
   ]
  },
  "quiz": [
   {
    "q": "What happened when the shirt touched Ya‘qub’s (pbuh) face?",
    "o": [
     "He fell asleep",
     "He could see again",
     "Nothing"
    ],
    "a": 1,
    "w": "Just as Yusuf (pbuh) said."
   },
   {
    "q": "What did the brothers ask their father?",
    "o": [
     "For money",
     "To ask Allah to forgive them",
     "To go back home"
    ],
    "a": 1,
    "w": "Saying sorry is the first step."
   },
   {
    "q": "Which dream came true when the family bowed to Yusuf (pbuh)?",
    "o": [
     "The King’s dream",
     "Yusuf’s (pbuh) dream of the stars, sun and moon",
     "The baker’s dream"
    ],
    "a": 1,
    "w": "The dream from when he was a boy."
   },
   {
    "q": "Why didn’t Yusuf (pbuh) mention the well?",
    "o": [
     "He forgot",
     "So his brothers would not feel bad",
     "It was not important"
    ],
    "a": 1,
    "w": "He chose kind words."
   },
   {
    "q": "What did Yusuf (pbuh) ask for in his du‘a?",
    "o": [
     "A bigger palace",
     "To die as a Muslim and be with the good people",
     "More gold"
    ],
    "a": 1,
    "w": "The most important thing."
   }
  ]
 },
 {
  "id": 10,
  "verses": [
   [
    102,
    111
   ],
   [
    3,
    3
   ],
   [
    18,
    18
   ],
   [
    86,
    86
   ],
   [
    92,
    92
   ],
   [
    101,
    101
   ]
  ],
  "title": "Lessons for People Who Think",
  "short": "The end of the surah, and its lessons for us",
  "big": "Allah tells the Prophet ﷺ: this story is news only Allah knew, and in it is a lesson for people who think. Surah Yusuf teaches us to be patient, to tell Allah our worries, to forgive, to honour our parents, to stay away from jealousy, and never to give up. And the whole surah is built like a mirror around the King’s dream: another sign that it is from Allah.",
  "remember": [
   "Only Allah knew this story: the Prophet ﷺ could not have learned it anywhere else.",
   "Allah’s signs are all around us: we should stop and think about them.",
   "In their stories is a lesson for people who think.",
   "Jealousy is like fire: it eats up good deeds.",
   "Forgive people who say sorry, and don’t remind them of their mistakes.",
   "What matters most is how we end: Yusuf asked Allah to let him die as a Muslim."
  ],
  "more": [
   {
    "t": "Only Allah knew",
    "p": "In Makkah there were no books about Yusuf, and almost nobody could read. So how did the Prophet ﷺ know all these details, even what the brothers said in secret? Allah told him. That is one sign that the Qur’an is from Allah."
   },
   {
    "t": "Look around",
    "p": "The sun, the moon, the stars, the oceans, the mountains, and even you yourself: these are all signs of Allah. Many people walk right past them without thinking. Let’s stop and think!"
   },
   {
    "t": "One straight path",
    "p": "The Prophet ﷺ once drew one straight line in the sand and said: this is Allah’s path. Then he drew lots of lines to the sides: these are other paths, with Shaytan calling on each one. We stay on the one straight path. The best way to invite others to it is with good manners, just like Yusuf."
   },
   {
    "t": "Lessons for our homes",
    "l": [
     "Honour your parents: Yusuf went out to meet them and sat them up high.",
     "Good homes help children grow up good: Allah looks after the children of good people.",
     "Shaytan tries to make families fight. When we argue, we stop, say “a‘udhu billah”, and make up."
    ]
   },
   {
    "t": "Lessons for our hearts",
    "l": [
     "Inner beauty, being kind and good, is better than a pretty face.",
     "Don’t show off, and say “ma sha’ Allah” when others have something nice.",
     "Gossip and jealousy hurt our hearts. Keep away from them.",
     "Don’t rush: Yusuf took his time before leaving prison, and it worked out best."
    ]
   },
   {
    "t": "Lessons for hard times",
    "l": [
     "Tell Allah your worries: du‘a is the best medicine.",
     "Do your best, then trust Allah.",
     "After every hard time, Allah brings ease. Yusuf went from a well, to prison, to the palace!"
    ]
   },
   {
    "t": "Lessons about sorry",
    "l": [
     "If you hurt someone, say sorry to them, and ask Allah to forgive you.",
     "Forgive others, like Yusuf did: “No blame on you today.”",
     "Never give up on anyone: the brothers did something terrible, but they changed and became good."
    ]
   },
   {
    "t": "A mirror story",
    "p": "Scholars noticed that Surah Yusuf is built like a mirror! The King’s dream is in the middle. Before it, Yusuf goes into prison; after it, he comes out. Before it, he is a servant; after it, he is in charge of Egypt’s food. Before it, he is taken from his father; after it, they are together again. Only Allah could make a story so perfect."
   }
  ],
  "home": "Choose your favourite lesson from Surah Yusuf. Draw a picture of it, and tell your family why you chose it.",
  "game": {
   "type": "sort",
   "title": "Yusuf’s (pbuh) way",
   "help": "Is each one something to do, or something to avoid?",
   "buckets": [
    "Do it",
    "Avoid it"
   ],
   "items": [
    [
     "Be patient and tell Allah your worries",
     0
    ],
    [
     "Forgive someone who says sorry",
     0
    ],
    [
     "Honour your parents",
     0
    ],
    [
     "Say “ma sha’ Allah”",
     0
    ],
    [
     "Be jealous",
     1
    ],
    [
     "Gossip about people",
     1
    ],
    [
     "Show off",
     1
    ],
    [
     "Rush into things",
     1
    ]
   ]
  },
  "quiz": [
   {
    "q": "How did the Prophet ﷺ know the story of Yusuf (pbuh)?",
    "o": [
     "From a book in Makkah",
     "Allah told him",
     "A traveller told him"
    ],
    "a": 1,
    "w": "Only Allah knew."
   },
   {
    "q": "How many straight paths to Allah are there?",
    "o": [
     "One",
     "Two",
     "Lots"
    ],
    "a": 0,
    "w": "The Prophet ﷺ drew one straight line."
   },
   {
    "q": "What did Yusuf (pbuh) say when he forgave his brothers?",
    "o": [
     "“Never come back”",
     "“No blame on you today”",
     "“You owe me”"
    ],
    "a": 1,
    "w": "And he didn’t remind them."
   },
   {
    "q": "What is the best medicine when we feel sad or worried?",
    "o": [
     "Du‘a to Allah",
     "Shouting",
     "Giving up"
    ],
    "a": 0,
    "w": "Tell Allah your worries."
   },
   {
    "q": "What did Yusuf (pbuh) ask for at the end of his life?",
    "o": [
     "A bigger palace",
     "To die as a Muslim and be with the good people",
     "More gold"
    ],
    "a": 1,
    "w": "How we end matters most."
   }
  ]
 }
];

// Old lesson id -> new chapter id, by the version the learner's progress was saved under.
const REMAPS = { 1: {"1":1,"2":1,"3":2,"4":3,"5":3,"9":4,"10":4,"11":5,"12":5,"13":5,"14":5,"15":6,"16":6,"17":6,"18":7,"19":7,"20":7,"21":7,"22":7,"23":8,"24":8,"25":9,"26":9,"27":9,"28":10,"29":10,"30":10,"31":10,"32":10,"33":10,"34":10}, 2: {"1":1,"2":2,"3":3,"6":4,"7":5,"8":5,"9":6,"10":7,"11":7,"12":8,"13":9,"14":10,"15":10} };

// 20 mixed questions: [question, options, index of the right answer]
const FINAL = [
 ["What does Allah call the story of Yusuf (pbuh)?",["The best of stories", "A short story", "A sad story"], 0],
 ["How many stars did Yusuf (pbuh) see in his dream?",["Eleven", "Seven", "Twelve"], 0],
 ["Where did the brothers put Yusuf (pbuh)?",["In a well", "In a cave", "On a ship"], 0],
 ["What kind of patience did Ya‘qub (pbuh) have?",["Beautiful patience", "No patience", "Angry patience"], 0],
 ["In which land was Yusuf (pbuh) sold?",["Egypt", "Yemen", "Makkah"], 0],
 ["What did Yusuf (pbuh) teach the prisoners first?",["Allah is One", "How to escape", "How to cook"], 0],
 ["What did the seven fat cows stand for?",["Seven years of good harvests", "Seven kings", "Seven rivers"], 0],
 ["What job did Yusuf (pbuh) ask for?",["In charge of the storehouses", "Captain of the army", "Chief gardener"], 0],
 ["Which brother did Yusuf (pbuh) ask them to bring?",["Binyamin", "The eldest", "None"], 0],
 ["What did Yusuf (pbuh) secretly put back in his brothers’ bags?",["The goods they paid with", "Stones", "Letters"], 0],
 ["What is tawakkul?",["Doing your best, then trusting Allah", "Doing nothing", "Worrying a lot"], 0],
 ["What do we say when something impresses us?",["Ma sha’ Allah", "I want that", "Nothing"], 0],
 ["What was found in Binyamin’s bag?",["A cup", "A letter", "A ring"], 0],
 ["To whom did Ya‘qub (pbuh) complain about his sadness?",["Only to Allah", "To the King", "To his neighbours"], 0],
 ["What did Ya‘qub (pbuh) tell his sons never to lose?",["Hope in Allah’s mercy", "Their camels", "Their money"], 0],
 ["What did Yusuf (pbuh) say to his brothers when they said sorry?",["No blame on you today", "Go away", "Pay me back"], 0],
 ["What brought back Ya‘qub’s (pbuh) sight?",["Yusuf’s (pbuh) shirt", "Medicine", "Rain"], 0],
 ["What did Yusuf (pbuh) ask Allah for at the end?",["To die as a Muslim and be with the righteous", "More gold", "A bigger palace"], 0],
 ["How did the Prophet ﷺ know the story?",["Allah revealed it to him", "He read it in a book", "His friends told him"], 0],
 ["What does jealousy do to good deeds?",["Eats them up, like fire eats wood", "Makes them bigger", "Nothing at all"], 0]
].map(([q,o,a]) => ({q, o, a, w:"The answer is: "+o[a]+"."}));

export default {
  version: 3,
  remaps: REMAPS,
  name: "Surah Yusuf",
  lines: ["Allah calls this the best of stories.","Patience is beautiful. Keep going!","Allah is the best of planners.","A little every day, like drops filling a well.","Evil never wins in the end."],
  versesSource: SOURCE,
  // verses is [from, to], or a list of ranges such as [[3,3],[18,18]] for lessons that draw on several places.
  // The Play tab uses the same questions as the quiz, in a random order; it is practice and is never graded.
  lessons: LESSONS.map((l) => ({ ...l, play: l.quiz, ayat: (Array.isArray(l.verses[0]) ? l.verses : [l.verses]).flatMap(([a, b]) => ayat(a, b)) })),
  final: FINAL,
};
