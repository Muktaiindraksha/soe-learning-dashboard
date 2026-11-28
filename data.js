// ===== SOE Learning Dashboard content (simple English for beginner learners) =====
const LEVELS=[
  {xp:0,name:"Seed",e:"🌱"},{xp:150,name:"Sprout",e:"🌿"},{xp:400,name:"Sapling",e:"🪴"},
  {xp:800,name:"Young Tree",e:"🌳"},{xp:1400,name:"Big Tree",e:"🌲"},{xp:2200,name:"Forest Maker",e:"🏞️"}
];

const PROJECTS=[
{
 id:"p1",num:1,emoji:"🧭",color:"#7c3aed",title:"Exploration",sub:"How does learning happen?",
 why:"Many of us studied in classrooms where the teacher talks and we only listen. But learning can happen everywhere! In this project you go out from Day 1, visit new learning spaces, talk to people, and understand how YOU learn and how the brain learns.",
 goals:["Visit or connect with 5 different learning spaces","Write a report for each space","Understand the science of learning (brain + neurons)","Talk to new people and keep the connection alive"],
 missions:[
  {id:"p1m1",type:"learn",title:"Big Ideas: Learning is everywhere",icon:"💡",xp:20,cards:[
   {e:"🏫",front:"Learning is not only in class",back:"You learn in a farm, a shop, a museum, a game, a YouTube video, or by talking to a friend."},
   {e:"🧠",front:"Your brain changes when you learn",back:"Every time you learn, brain cells (neurons) make new connections. Practice makes the connection strong."},
   {e:"🤝",front:"People are learning doors",back:"Every new person you meet can teach you something. Don't be shy — say Hello and ask one question!"},
   {e:"🔍",front:"Curiosity starts learning",back:"When you ask 'Why?' and 'How?', your brain becomes ready to learn."}
  ]},
  {id:"p1m2",type:"quiz",title:"Quiz: Science of Learning",icon:"🧠",xp:40,qs:[
   {q:"What happens in your brain when you learn something new?",o:["Nothing changes","Neurons make new connections","The brain becomes smaller","You forget old things"],a:1,why:"Learning builds new neuron connections. More practice = stronger connection."},
   {q:"Which one helps you remember for a long time?",o:["Reading once, the night before exam","Practising a little every day","Copying from a friend","Sleeping only 3 hours"],a:1,why:"Small practice every day (spaced practice) makes memory strong."},
   {q:"Why is sleep important for learning?",o:["It is not important","The brain saves what you learned while you sleep","Sleep makes you lazy","Only kids need sleep"],a:1,why:"During sleep, the brain stores and organises new memories."},
   {q:"Riya feels scared in class and cannot ask questions. What happens?",o:["She learns faster","Fear can block learning","Fear has no effect","She becomes the topper"],a:1,why:"When we feel safe and happy, the brain learns better. Fear and stress block learning."},
   {q:"Which is a 'learning by doing' example?",o:["Watching someone cook","Reading about cooking","Cooking dal yourself with help","Hearing a cooking lecture"],a:2,why:"When you do it with your own hands, you remember much more."},
   {q:"What is a 'facilitator'?",o:["A person who only gives lectures","A person who guides and helps learners find answers","A person who checks attendance","A person who gives punishment"],a:1,why:"A facilitator asks questions, guides, and lets learners explore."}
  ]},
  {id:"p1m3",type:"neuron",title:"Neuron Builder Game",icon:"⚡",xp:40},
  {id:"p1m4",type:"sort",title:"Sort it: Helps or Blocks learning?",icon:"🧩",xp:30,buckets:["✅ Helps learning","⛔ Blocks learning"],items:[
   ["Asking questions",0],["Feeling safe in the group",0],["Doing it with your hands",0],["Good sleep",0],["Playing a learning game",0],["Teaching a friend",0],
   ["Fear of being laughed at",1],["Only memorising",1],["Mobile notifications while studying",1],["Studying all night before exam",1],["Very boring long lecture",1],["Being hungry and tired",1]
  ]},
  {id:"p1m5",type:"quiz",title:"Match the space with the facilitator role",icon:"🏞️",xp:30,qs:[
   {q:"In a Montessori school, what does the facilitator do?",o:["Gives long lectures","Prepares materials and lets children choose and explore","Gives marks every hour","Asks children to sit silent"],a:1,why:"Montessori facilitators prepare the space and observe children learning by themselves."},
   {q:"In a Makerspace (building and tinkering lab), the facilitator…",o:["Builds everything for students","Gives tools, asks 'What if?' and allows mistakes","Stops students from trying","Only reads a textbook"],a:1,why:"In makerspaces, mistakes are part of learning. The facilitator encourages trying again."},
   {q:"In a farm or nature school, learning happens by…",o:["Only reading books","Touching, observing, and caring for plants and animals","Watching TV","Writing notes only"],a:1,why:"Nature schools use real experiences — seeing, touching, and doing."},
   {q:"In an online learning community, the facilitator…",o:["Is not needed","Starts discussions, shares resources, and keeps people active","Only sends homework","Deletes questions"],a:1,why:"Online facilitators build a community and keep learners connected."}
  ]},
  {id:"p1m6",type:"visits",title:"5 Learning Spaces Visit Tracker",icon:"📍",xp:100},
  {id:"p1m7",type:"tasks",title:"Day 1 Brave Steps (Go out!)",icon:"🚶",xp:40,tasks:[
   "Say Hello and introduce myself to 1 new person today",
   "Ask a learning space: 'Can I visit or volunteer here?'",
   "Make or update my LinkedIn profile",
   "Send a thank-you message to someone I met",
   "Share my visit story in a blog / LinkedIn post",
   "Send my post personally to the people I met (keep connection alive)"
  ]},
  {id:"p1m8",type:"quiz",title:"Brave Talk: What will you say?",icon:"🗣️",xp:30,qs:[
   {q:"You reach a learning space. The coordinator looks busy. What do you say?",o:["Nothing, I wait outside","'Hello! I am ___ from SOE. When is a good time to talk for 5 minutes?'","'Give me information now'","I go back home"],a:1,why:"Polite + short + clear. Respect their time."},
   {q:"After the visit, what is the best thing to do?",o:["Forget about it","Send a thank-you message and share what you learned","Ask for money","Post their photos without asking"],a:1,why:"A thank-you message keeps the connection alive."},
   {q:"You feel shy to ask a question. What can help?",o:["Write 3 questions before going","Never ask questions","Ask only on WhatsApp","Ask someone else to talk for you always"],a:0,why:"Preparing questions before the visit gives confidence."}
  ]},
  {id:"p1m9",type:"submit",title:"Submit: Learning Space Report",icon:"📤",xp:60,prompt:"Write a short summary of one full space report. Add a link (Google Doc / blog / LinkedIn) if you have one."}
 ]
},
{
 id:"p2",num:2,emoji:"🤖",color:"#3b82f6",title:"AI & Technology for Learning",sub:"How can tech help each learner?",
 why:"Every learner is different. Some learn fast, some slow. Some like pictures, some like doing. AI and technology can help give each learner the right help at the right time. This is called personalised learning.",
 goals:["Understand what AI is (in simple words)","Try 3 AI / ed-tech tools","Learn what is good and bad use of AI","Make a personalised learning plan for one learner"],
 missions:[
  {id:"p2m1",type:"learn",title:"Big Ideas: AI made simple",icon:"💡",xp:20,cards:[
   {e:"🤖",front:"What is AI?",back:"AI is a computer program that learns from lots of examples and can answer, write, draw, or suggest things."},
   {e:"🎯",front:"Personalised learning",back:"Each learner gets learning that fits their level, speed, and interest — like a tailor making clothes for you."},
   {e:"⚠️",front:"AI can be wrong",back:"AI sometimes makes up answers. Always check important facts from a trusted source."},
   {e:"🧑‍🏫",front:"AI is a helper, not the teacher",back:"Humans give care, values, and real connection. AI can help with practice and ideas."}
  ]},
  {id:"p2m2",type:"quiz",title:"Quiz: AI for Learning",icon:"❓",xp:40,qs:[
   {q:"Which is an example of personalised learning?",o:["Same worksheet for all 40 students","An app gives easy questions to Ravi and harder ones to Meena based on their level","Teacher reads the book aloud","Everyone copies from the board"],a:1,why:"Personalised = learning changes according to each learner."},
   {q:"An AI tool tells you 'The Taj Mahal is in Mumbai'. What do you do?",o:["Believe it","Check from a trusted source","Share it with everyone","Delete the app"],a:1,why:"AI can make mistakes (called hallucination). Always check facts."},
   {q:"Which is a GOOD use of AI for a student?",o:["Ask AI to write the full assignment and submit","Ask AI to explain a hard topic in simple words with examples","Copy AI answers in an exam","Share personal passwords with AI"],a:1,why:"Use AI to understand and learn, not to copy."},
   {q:"What should you NOT share with an AI tool?",o:["A question about plants","Your Aadhaar number and passwords","A request for a story","A math problem"],a:1,why:"Keep personal information private and safe."},
   {q:"What can technology NOT replace?",o:["Calculators","Human care, kindness and trust","Typing","Searching information"],a:1,why:"Learning needs human relationships too."}
  ]},
  {id:"p2m3",type:"sort",title:"Sort it: Smart use or Wrong use of AI?",icon:"🧩",xp:30,buckets:["👍 Smart use","👎 Wrong use"],items:[
   ["Make a quiz to practise",0],["Explain a topic in Hindi/Marathi",0],["Get ideas for a class activity",0],["Check my English grammar and learn why",0],["Make a study timetable",0],
   ["Copy full homework",1],["Share friend's photo without permission",1],["Believe every answer without checking",1],["Use in exam secretly",1],["Share my passwords",1]
  ]},
  {id:"p2m4",type:"tasks",title:"Try it: 3 Tools Challenge",icon:"🛠️",xp:40,tasks:[
   "Try one AI chat tool (ChatGPT / Gemini) — ask it to explain a topic simply",
   "Try one learning app (Khan Academy / Duolingo / Diksha)",
   "Try one creative tool (Canva / AI image tool)",
   "Write 3 things I liked and 1 problem I found",
   "Teach a friend how to use one tool"
  ]},
  {id:"p2m5",type:"quiz",title:"Learner Detective: What does this learner need?",icon:"🕵️",xp:30,qs:[
   {q:"Sonu loves drawing but finds reading hard. Best support?",o:["More long text","Picture stories and visual notes","Punishment","Skip reading forever"],a:1,why:"Use his strength (drawing) to support reading."},
   {q:"Asha finishes work fast and gets bored.",o:["Give her the same work again","Give her a challenge task or let her help others","Ask her to sit quietly","Send her outside"],a:1,why:"Fast learners need a stretch challenge."},
   {q:"Imran is shy and never speaks in class.",o:["Force him to speak in front of all","Start with pair talk or let him type answers first","Ignore him","Laugh to make him speak"],a:1,why:"Small safe steps build confidence."}
  ]},
  {id:"p2m6",type:"submit",title:"Submit: My Personalised Learning Plan",icon:"📤",xp:60,prompt:"Pick one learner (friend / sibling). Write: their interest, their difficulty, which tool you suggest, and a 1-week plan."}
 ]
},
{
 id:"p3",num:3,emoji:"⚙️",color:"#10b981",title:"Applying AI in Real Life",sub:"Solve real problems with AI",
 why:"Now we use AI to solve real problems around us — in our family, community, shop, farm, or school. You will learn to write good prompts, check AI answers, and finish practical challenges.",
 goals:["Write clear prompts (instructions for AI)","Check AI answers for mistakes","Use AI for one real problem in your community","Share your solution"],
 missions:[
  {id:"p3m1",type:"learn",title:"Big Ideas: Talking to AI",icon:"💡",xp:20,cards:[
   {e:"✍️",front:"A prompt is an instruction",back:"What you type to AI is called a prompt. Clear prompt = better answer."},
   {e:"🧱",front:"R-T-C-F formula",back:"Role (who AI should be) + Task (what to do) + Context (details) + Format (how to show the answer)."},
   {e:"🔁",front:"Ask again, improve",back:"If the answer is not good, tell AI what to change. Talk to it like a helper."},
   {e:"✅",front:"Check before you use",back:"Check numbers, names, and facts. AI can sound sure but still be wrong."}
  ]},
  {id:"p3m2",type:"prompt",title:"Prompt Builder Game",icon:"🧱",xp:50},
  {id:"p3m3",type:"quiz",title:"Fact Detective: Is AI right?",icon:"🔎",xp:40,qs:[
   {q:"AI says: 'Drinking 10 litres of water in one hour is healthy.' This is…",o:["True, follow it","Wrong and dangerous — check with a doctor or trusted source","Maybe true","AI is always right"],a:1,why:"Health advice must always be checked. This is harmful."},
   {q:"AI gives a 'research paper link' but the link does not open.",o:["The paper may be fake — AI can make up sources","Links never break","Use it anyway","Copy it in your report"],a:0,why:"AI sometimes invents sources. Search yourself to confirm."},
   {q:"AI says 'All girls are bad at maths.'",o:["This is a fact","This is bias (unfair thinking) — reject it","Share it","Ignore AI forever"],a:1,why:"AI can repeat unfair ideas from its data. We must notice bias."},
   {q:"Best way to check an AI answer?",o:["Ask the same AI 'Are you sure?' only","Check 2 trusted sources (book, govt site, expert)","Trust the longest answer","Trust if it has emojis"],a:1,why:"Cross-check with trusted sources."}
  ]},
  {id:"p3m4",type:"quiz",title:"Real Life Missions: Choose the best AI use",icon:"🏪",xp:30,qs:[
   {q:"Your uncle runs a small kirana shop. How can AI help?",o:["Make a simple stock list and festival offer poster","Replace the uncle","Steal customer data","Nothing"],a:0,why:"AI can help with lists, posters and simple messages."},
   {q:"Your mother wants to learn about a govt scheme.",o:["Ask AI to explain in simple Marathi/Hindi, then check on the official govt website","Trust any WhatsApp forward","Pay an unknown agent","Ignore"],a:0,why:"AI explains; official site confirms."},
   {q:"A child in your community is weak in English.",o:["Use AI to make fun picture stories at her level","Give her an English novel","Laugh at her","Do her homework"],a:0,why:"AI can create level-wise practice material."}
  ]},
  {id:"p3m5",type:"tasks",title:"Real World Challenge",icon:"🌍",xp:40,tasks:[
   "Find 1 real problem in my family / community",
   "Write a prompt using Role + Task + Context + Format",
   "Get an AI answer and check 2 facts",
   "Make the final solution (poster / plan / message / sheet)",
   "Show it to the real person and ask for feedback"
  ]},
  {id:"p3m6",type:"submit",title:"Submit: My Real Life AI Solution",icon:"📤",xp:60,prompt:"Problem → Prompt you used → What AI gave → What you checked/changed → Feedback from the person."}
 ]
},
{
 id:"p4",num:4,emoji:"🎨",color:"#f59e0b",title:"Designing & Facilitating Learning",sub:"Create fun learning for others",
 why:"Now you become the designer! You will plan activities that make learners curious, active and happy, and you will practise facilitating — guiding a group, asking good questions, and handling real classroom moments.",
 goals:["Design a learning activity with a hook, activity and reflection","Practise facilitation moves","Run one real session with learners","Take feedback and improve"],
 missions:[
  {id:"p4m1",type:"learn",title:"Big Ideas: Good Activity Design",icon:"💡",xp:20,cards:[
   {e:"🎣",front:"Hook",back:"Start with a surprise, story, question or game so learners become curious."},
   {e:"🙌",front:"Do",back:"Learners do something with hands, body or group — not only listen."},
   {e:"💭",front:"Reflect",back:"Ask: What did you notice? What did you learn? How will you use it?"},
   {e:"🌍",front:"Apply in real life",back:"Give a small task to try at home or in the community."}
  ]},
  {id:"p4m2",type:"design",title:"Activity Design Studio",icon:"🎨",xp:50},
  {id:"p4m3",type:"quiz",title:"Live Facilitation: What will you do?",icon:"🎤",xp:40,qs:[
   {q:"You ask a question. Everyone is silent.",o:["Answer it yourself immediately","Wait 5 seconds, then say 'Talk with your partner for 1 minute'","Get angry","Move to next topic"],a:1,why:"Wait time + pair talk makes it safe to speak."},
   {q:"Two students are not participating and are on mobile.",o:["Shout at them","Give them a role: timekeeper or group leader","Take their phones and throw","Ignore them"],a:1,why:"Giving a role brings people back with respect."},
   {q:"A student gives a wrong answer.",o:["'Wrong! Sit down.'","'Thank you for trying! What made you think that? Who can add?'","Laugh","Ignore the answer"],a:1,why:"Respect the effort, then guide thinking. This keeps the room safe."},
   {q:"The projector / Wi-Fi stops working.",o:["Cancel the session","Switch to a paper/board/role-play activity — always have a backup","Wait 30 minutes","Send everyone home"],a:1,why:"A good facilitator always has a Plan B."},
   {q:"The group energy is very low after lunch.",o:["Continue lecture","Do a 2-minute energiser game","Tell them to wake up","Give a test"],a:1,why:"Quick movement brings energy back."}
  ]},
  {id:"p4m4",type:"sort",title:"Sort it: Facilitator or Lecturer?",icon:"🧩",xp:30,buckets:["🧑‍🏫 Facilitator move","📢 Old lecturer style"],items:[
   ["Asks open questions",0],["Lets groups discuss",0],["Says 'Mistakes are welcome'",0],["Uses games and role-plays",0],["Listens more, talks less",0],
   ["Talks for 1 hour non-stop",1],["Only one right answer allowed",1],["Learners only copy notes",1],["Punishes mistakes",1],["Never asks for feedback",1]
  ]},
  {id:"p4m5",type:"tasks",title:"Run a Real Session",icon:"🏫",xp:40,tasks:[
   "Plan a 20-minute activity (use the Design Studio)",
   "Prepare materials and a Plan B",
   "Run it with at least 5 learners",
   "Take feedback (thumbs up/down + 1 comment)",
   "Write what I will improve next time"
  ]},
  {id:"p4m6",type:"submit",title:"Submit: My Session Plan + Feedback",icon:"📤",xp:60,prompt:"Share your plan (Hook, Do, Reflect, Apply), how it went, learner feedback, and what you will change."}
 ]
},
{
 id:"p5",num:5,emoji:"🎯",color:"#ec4899",title:"Mastering an Area of Interest",sub:"Go deep into what you love",
 why:"Everyone has a passion — art, music, coding, farming, sports, teaching, cooking, dance… In this project you pick ONE area and practise it deeply every day. Small steps daily = big growth!",
 goals:["Choose your area of interest","Find a mentor or expert","Practise daily for 30 days","Show your work to the world"],
 missions:[
  {id:"p5m1",type:"learn",title:"Big Ideas: How to master anything",icon:"💡",xp:20,cards:[
   {e:"🔥",front:"Choose what excites you",back:"When you love it, you will not give up easily."},
   {e:"🪜",front:"Small daily steps",back:"20 minutes every day is better than 5 hours once a month."},
   {e:"🧑‍🎓",front:"Find a mentor",back:"Learn from someone who is already good. Ask questions and get feedback."},
   {e:"📣",front:"Show your work",back:"Share your progress. Feedback helps you grow faster."}
  ]},
  {id:"p5m2",type:"habit",title:"30-Day Practice Tracker",icon:"📅",xp:60},
  {id:"p5m3",type:"quiz",title:"Quiz: Growth Mindset",icon:"🌱",xp:30,qs:[
   {q:"'I can't do this' — growth mindset version is…",o:["'I can't do this… YET'","'I'm not smart'","'I'll never try'","'It's too hard for me'"],a:0,why:"The word YET means you are still learning."},
   {q:"You fail in your first try. What now?",o:["Give up","Find what went wrong and try again","Blame others","Stop forever"],a:1,why:"Mistakes are teachers."},
   {q:"What is 'deliberate practice'?",o:["Practising without focus","Practising the hard parts with focus and feedback","Only doing easy parts","Watching others"],a:1,why:"Focus on the hard parts and get feedback."},
   {q:"Best way to find a mentor?",o:["Wait for someone to come","Message an expert politely, show your work, ask 1 clear question","Never ask","Ask for money"],a:1,why:"Be polite, clear, and show effort."}
  ]},
  {id:"p5m4",type:"tasks",title:"Mastery Map",icon:"🗺️",xp:40,tasks:[
   "Write my area of interest and WHY I love it",
   "List 5 small skills inside my area",
   "Find 1 mentor / expert / YouTube channel",
   "Make my first small creation",
   "Share it and collect 3 feedbacks"
  ]},
  {id:"p5m5",type:"submit",title:"Submit: My Mastery Showcase",icon:"📤",xp:60,prompt:"Show what you created (link to video / photo / doc) and write how you grew in 30 days."}
 ]
},
{
 id:"p6",num:6,emoji:"🚀",color:"#ef4444",title:"Unlocking the Leader in You",sub:"Lead, own, and create change",
 why:"A leader is not only a boss. A leader is anyone who takes ownership, helps the team, and makes change happen. In this project you build leadership, teamwork and entrepreneurial (start-something) skills.",
 goals:["Understand different types of leadership","Lead one small team task","Make a simple idea plan (mini business / social project)","Pitch your idea"],
 missions:[
  {id:"p6m1",type:"learn",title:"Big Ideas: Everyday Leadership",icon:"💡",xp:20,cards:[
   {e:"🙋",front:"Ownership",back:"Don't wait for someone else. If you see a problem, take the first step."},
   {e:"🤝",front:"Teamwork",back:"A good leader listens, gives everyone a role, and shares credit."},
   {e:"💡",front:"Entrepreneurial thinking",back:"See a problem → think of a solution → test it small → improve."},
   {e:"❤️",front:"Lead with kindness",back:"People follow leaders who respect and care for them."}
  ]},
  {id:"p6m2",type:"quiz",title:"Leader Moments: What will you do?",icon:"🦸",xp:40,qs:[
   {q:"Your team member is not doing their part.",o:["Complain to everyone","Talk to them privately and ask if they need help","Do all the work alone and be angry","Remove them"],a:1,why:"Talk first with care. Maybe they have a problem."},
   {q:"Your team made a mistake in a presentation.",o:["Blame one person","Say 'We will fix it together' and learn from it","Hide it","Quit"],a:1,why:"Leaders take responsibility as a team."},
   {q:"Two team members are fighting over ideas.",o:["Pick your friend's idea","Let both explain, find what is good in both","Ignore it","Cancel the project"],a:1,why:"Listen to all sides, then decide together."},
   {q:"Nobody wants to start the cleanliness drive.",o:["Wait for someone","Start yourself and invite 2 friends","Post a complaint","Leave it"],a:1,why:"Ownership means taking the first step."}
  ]},
  {id:"p6m3",type:"canvas",title:"My Idea Canvas",icon:"🧠",xp:50},
  {id:"p6m4",type:"sort",title:"Sort it: Boss or Leader?",icon:"🧩",xp:30,buckets:["🌟 Leader","😠 Boss"],items:[
   ["Says 'Let's do it'",0],["Listens to the team",0],["Shares credit",0],["Helps others grow",0],["Takes blame for mistakes",0],
   ["Says 'Do it now!'",1],["Takes all credit",1],["Blames others",1],["Never listens",1],["Uses fear",1]
  ]},
  {id:"p6m5",type:"tasks",title:"Leadership in Action",icon:"🏃",xp:40,tasks:[
   "Lead one small team task this week",
   "Give everyone a role and a deadline",
   "Ask the team for feedback on my leadership",
   "Pitch my idea to 3 people in 2 minutes",
   "Write 1 thing I will do better as a leader"
  ]},
  {id:"p6m6",type:"submit",title:"Submit: My Leadership Story + Pitch",icon:"📤",xp:60,prompt:"What did you lead? What problem did you face? What did you learn? Add your pitch link if any."}
 ]
}
];

const SPACE_FIELDS=[
 {k:"name",l:"🏷️ Name of the learning space",h:"Example: Akanksha School, Makerspace Pune, a farm school, an online community",t:"input"},
 {k:"obs",l:"👀 My observations",h:"What did you see? How were learners learning? What was different from my old school?"},
 {k:"aha",l:"🤩 Aha moment / Curiosity log",h:"What surprised you? What questions came to your mind?"},
 {k:"why",l:"🔍 Research: Why do they do it this way?",h:"Search online + ask people. What is the idea or philosophy behind this space?"},
 {k:"sci",l:"🧠 Science behind the learning",h:"Which brain / learning science explains this? (e.g. learning by doing, safe environment, curiosity, practice)"},
 {k:"cond",l:"🌤️ Best conditions for learning here",h:"Under what conditions will learners learn best in this space?"},
 {k:"role",l:"🧑‍🏫 Role of the facilitator",h:"What does the teacher/facilitator do here? How is it different?"}
];

const NEURON_ROUNDS=[
 {q:"Which action makes a brain connection STRONGER?",o:["Practising again and again","Doing it only once"],a:0},
 {q:"Which brain is ready to learn?",o:["A stressed, scared brain","A calm, curious brain"],a:1},
 {q:"What helps memory after studying?",o:["Good sleep","Watching reels till 2 AM"],a:0},
 {q:"Which helps you remember a new word?",o:["Use it in 3 sentences today","Read it once and close the book"],a:0},
 {q:"Which learning sticks better?",o:["Only listening","Doing + talking + teaching"],a:1},
 {q:"What should you do after a mistake?",o:["Feel bad and stop","Try again — mistakes grow the brain"],a:1},
 {q:"What does your brain love?",o:["Same boring routine","New things, stories and questions"],a:1},
 {q:"Best study pattern?",o:["25 min focus + 5 min break","5 hours non-stop"],a:0},
 {q:"How does emotion affect learning?",o:["Happy feelings help us remember","Feelings don't matter"],a:0},
 {q:"Teaching a friend what you learned…",o:["Wastes time","Makes your own learning stronger"],a:1}
];

const PROMPT_PARTS={
 role:{l:"1. Role — Who should AI be?",o:[["You are a friendly teacher for Class 5 children",2],["You are a robot",0],["You are a shop helper",1]]},
 task:{l:"2. Task — What should AI do?",o:[["Make a 5-question fun quiz about saving water",2],["Tell me something",0],["Write about water",1]]},
 ctx:{l:"3. Context — Give details",o:[["The children live in a village, speak Marathi, and are learning English",2],["No details",0],["Kids",1]]},
 fmt:{l:"4. Format — How should the answer look?",o:[["Use simple English, short sentences, and add answers at the end in a table",2],["Any format",0],["Long paragraph",1]]}
};

const DESIGN_PARTS={
 hook:{l:"🎣 Hook (start)",o:[["Show a mystery box and ask 'Guess what's inside?'",3,"Super curious!"],["Read the chapter aloud",0,"Boring start"],["Share a short real story from the village",3,"Emotional connect"],["Write the topic on the board",1,"OK but plain"]]},
 doit:{l:"🙌 Do (main activity)",o:[["Groups build a model with waste materials",3,"Hands-on"],["Copy notes from the board",0,"Passive"],["Role-play a real-life situation",3,"Active + fun"],["Watch a video quietly",1,"Only watching"]]},
 reflect:{l:"💭 Reflect",o:[["Ask: What did you notice? What surprised you?",3,"Deep thinking"],["Ask: Any doubts? (silence)",1,"Weak"],["Gallery walk + each group shares 1 learning",3,"Everyone shares"],["Skip reflection",0,"Learning not saved"]]},
 apply:{l:"🌍 Apply in real life",o:[["Try it at home and tell your family tomorrow",3,"Real transfer"],["Learn by heart for test",0,"Only memory"],["Make a poster for the community",3,"Real impact"],["No task",0,"Forgotten soon"]]}
};

const DESIGN_BRIEFS=[
 "Teach 'Saving Water' to Class 6 children in a village school",
 "Teach 'Healthy Food' to 10-year-olds in a community centre",
 "Teach 'Using a Smartphone Safely' to women in a self-help group",
 "Teach 'Simple Money Saving' to teenagers",
 "Teach 'Plants around us' to Class 3 children",
 "Teach 'Speaking English with confidence' to Class 8 students"
];

const CANVAS_FIELDS=[
 {k:"problem",l:"😟 Problem",h:"What problem do you see around you?"},
 {k:"who",l:"👥 Who has this problem?",h:"Which people face it?"},
 {k:"idea",l:"💡 My idea / solution",h:"What will you do?"},
 {k:"first",l:"🪜 First small step",h:"What can you do this week?"},
 {k:"team",l:"🤝 Who can help me?",h:"Friends, mentors, community"},
 {k:"success",l:"🏆 How will I know it worked?",h:"What change will you see?"}
];

const SKILLS=[
 {k:"listening",n:"Listening",e:"👂",c:"#3b82f6",d:"Understand what others say and ask good questions."},
 {k:"speaking",n:"Speaking",e:"🗣️",c:"#8b5cf6",d:"Share ideas clearly with others."},
 {k:"problem",n:"Problem Solving",e:"🧩",c:"#10b981",d:"Find solutions to problems step by step."},
 {k:"creativity",n:"Creativity",e:"🎨",c:"#f59e0b",d:"Make new ideas and try new ways."},
 {k:"positive",n:"Staying Positive",e:"😊",c:"#eab308",d:"Keep trying when things are hard."},
 {k:"aiming",n:"Aiming High",e:"🎯",c:"#ef4444",d:"Set goals and plan to reach them."},
 {k:"leadership",n:"Leadership",e:"🦁",c:"#ec4899",d:"Support and motivate others."},
 {k:"teamwork",n:"Teamwork",e:"🤝",c:"#14b8a6",d:"Work well with others to reach a goal."}
];
// Skills Builder style: steps 0–15 grouped into 4 stages
const SKILL_STAGES=[{to:3,n:"Beginner"},{to:7,n:"Growing"},{to:11,n:"Strong"},{to:15,n:"Expert"}];

const WORDS=[
 ["Curious","Wanting to know or learn something","I am curious about how plants grow."],
 ["Observe","To watch carefully","I observe how children learn in the garden."],
 ["Reflect","To think deeply about what happened","Every evening I reflect on my day."],
 ["Confident","Feeling sure about yourself","She spoke in a confident voice."],
 ["Facilitate","To make something easier; to guide","The teacher facilitates the group discussion."],
 ["Collaborate","To work together","We collaborate to finish the project."],
 ["Explore","To travel or look around to discover","We explore new learning spaces."],
 ["Improve","To make better","I practise daily to improve my English."],
 ["Opportunity","A chance to do something","This visit is a great opportunity to learn."],
 ["Feedback","Comments to help you improve","My mentor gave me useful feedback."],
 ["Goal","Something you want to achieve","My goal is to speak English fluently."],
 ["Patient","Able to wait calmly","A good teacher is patient with learners."],
 ["Encourage","To give support and confidence","Friends encourage me to try again."],
 ["Community","A group of people living or working together","I want to help my community."],
 ["Responsible","Taking care of your duties","I am responsible for my team's report."],
 ["Grateful","Thankful","I am grateful for my mentor's help."],
 ["Challenge","Something difficult to do","Speaking on stage is a challenge for me."],
 ["Achieve","To succeed in doing something","I will achieve my dream with hard work."],
 ["Creative","Having new and original ideas","Riya made a creative poster."],
 ["Introduce","To tell someone your name and about you","Let me introduce myself."],
 ["Volunteer","To offer to help without pay","I volunteer at a library on Sundays."],
 ["Inspire","To give someone a strong wish to do something","Her story inspires me."],
 ["Mistake","Something done wrong","Mistakes help me learn."],
 ["Discuss","To talk about something with others","Let's discuss our ideas."]
];

const SENTENCES=[
 "I am learning something new every day",
 "My name is Priya and I am from Pune",
 "Can you please tell me more about this space",
 "Thank you for giving me this opportunity",
 "I learn best when I do things with my hands",
 "Mistakes help my brain grow stronger",
 "We worked together as a team",
 "I want to become a good facilitator",
 "Today I visited a new learning space",
 "I will practise English for ten minutes daily",
 "Could you give me some feedback please",
 "My goal is to help children in my village"
];

const SPEAK_LINES=[
 "Hello, my name is Asha. I am a student at the School of Education.",
 "I am happy to meet you. Can I ask you a few questions?",
 "Thank you for your time. I learned a lot today.",
 "In my free time, I like to read and draw.",
 "My dream is to become a teacher who makes learning fun.",
 "Today I visited a learning space and I saw children learning by doing.",
 "I feel confident when I practise every day.",
 "Can you please explain this again in simple words?",
 "I am grateful to my friends and mentors for their support.",
 "Learning can happen anywhere, not only in a classroom."
];

const GRAMMAR=[
 {q:"Choose the correct sentence:",o:["She go to school every day.","She goes to school every day."],a:1,why:"With he/she/it we add -s: she goes."},
 {q:"Choose the correct sentence:",o:["I am agree with you.","I agree with you."],a:1,why:"Don't use 'am' with agree. Say: I agree."},
 {q:"Fill the blank: Yesterday I ___ a new learning space.",o:["visit","visited","visiting"],a:1,why:"Yesterday = past. Visit → visited."},
 {q:"Choose the polite question:",o:["Give me water.","Could you please give me some water?"],a:1,why:"'Could you please…' is polite."},
 {q:"Fill the blank: I have ___ idea.",o:["a","an"],a:1,why:"Use 'an' before vowel sounds (a, e, i, o, u): an idea."},
 {q:"Choose the correct sentence:",o:["He don't like tea.","He doesn't like tea."],a:1,why:"With he/she/it use doesn't."},
 {q:"Fill the blank: We ___ working on our project now.",o:["is","are","am"],a:1,why:"We → are."},
 {q:"Choose the correct sentence:",o:["I am going to market tomorrow.","I went to market tomorrow."],a:0,why:"Tomorrow = future → am going."},
 {q:"Fill the blank: She is good ___ drawing.",o:["in","at","on"],a:1,why:"We say 'good at' something."},
 {q:"Choose the correct sentence:",o:["Me and Ravi went there.","Ravi and I went there."],a:1,why:"As the subject, say 'Ravi and I'."},
 {q:"Fill the blank: There ___ many children in the park.",o:["is","are"],a:1,why:"Many children (plural) → are."},
 {q:"Choose the correct greeting for an email to a mentor:",o:["Hey bro,","Dear Ma'am / Sir,"],a:1,why:"Use a respectful greeting for mentors."}
];

const WRITE_PROMPTS=[
 "Write 3 sentences about your best friend.",
 "Describe the place where you live in 3–4 sentences.",
 "What did you learn today? Write 3 sentences.",
 "Write a short thank-you message to someone who helped you.",
 "What is your dream? Why? Write 4 sentences.",
 "Describe a learning space you visited.",
 "Write about a mistake you made and what you learned.",
 "Introduce yourself in 5 sentences (for LinkedIn).",
 "What makes a good teacher? Write 3 reasons."
];

const BLOG_PROMPTS=[
 {k:"did",l:"📍 What did I do today?"},
 {k:"learn",l:"💡 What did I learn?"},
 {k:"hard",l:"🧗 What was difficult?"},
 {k:"next",l:"🚀 What will I do next?"}
];

const MOODS=["😄","🙂","😐","😟","🤯","🥳"];

const QUOTES=[
 "Small steps every day lead to big changes. 🌱",
 "Mistakes are proof that you are trying. 💪",
 "Learning is not a race. Go at your pace. 🐢",
 "Ask one question today. Curiosity is your superpower. 🔍",
 "You don't have to be perfect to start. Just start! 🚀",
 "Your English will grow with practice, not with fear. 🗣️",
 "Every person you meet knows something you don't. 🤝"
];
