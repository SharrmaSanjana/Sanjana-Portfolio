/* Public profile facts and the timed story script. Keep this file free of private details. */
window.PROFILE={
  name:"Sanjana Sharma",
  firstName:"Sanjana",

  /* A blank image uses the illustrated fallback. */
  look:{skin:"#f1bf98",hair:"#3a1f16",hoodie:"#ff6f61",accent:"#ffc94a",hairStyle:"long",glasses:false},
  image:"assets/photos/me.png",
  eyes:[43.5,59,48.7,4.4,2.35,"#e19c7c"],         /* blink: left x, right x, y, rx, ry, skin colour */
  siteUrl:"https://sharrmasanjana.github.io/Sanjana-Portfolio/",
  links:{linkedin:"https://www.linkedin.com/in/sanjana-sharma-5226-/",github:"https://github.com/SharrmaSanjana"},

  /* the four friends from BCA */
  girls:[
    {skin:"#e9b48c",hair:"#1d1413",hoodie:"#1fb5a8",hairStyle:"bun",img:"assets/photos/friend1.webp",laugh:"assets/photos/friend1-laugh.webp"},
    {skin:"#f4c7a1",hair:"#4a2a1a",hoodie:"#8f6fe0",hairStyle:"long",glasses:true,img:"assets/photos/friend2.webp",laugh:"assets/photos/friend2-laugh.webp"},
    {skin:"#d99e76",hair:"#24150f",hoodie:"#ffc94a",hairStyle:"short",accent:"#ff6f61",img:"assets/photos/friend3.webp",laugh:"assets/photos/friend3-laugh.webp"},
    {skin:"#efbd96",hair:"#2b1a2e",hoodie:"#4a7fd4",hairStyle:"bun",img:"assets/photos/friend4.webp",laugh:"assets/photos/friend4-laugh.webp"}
  ],
  /* colleagues who ask the question (made-up characters, no real people) */
  colleagues:[
    {skin:"#d79b73",hair:"#17110f",hoodie:"#3b6fd6",hairStyle:"short",male:true,beard:true,img:"assets/photos/mate1-office-v2.webp",shockImg:"assets/photos/mate1-gasp-v4.webp",face:{eyes:[[42.3,33.6],[57.3,33.6]],mouth:[49.8,44.4,12,6.5]}},
    {skin:"#eab58e",hair:"#2a1812",hoodie:"#e0527a",hairStyle:"long",img:"assets/photos/mate2-saree-v2.webp",shockImg:"assets/photos/mate2-gasp-v4.webp",face:{eyes:[[40.9,40.7],[59.5,40.7]],mouth:[50,54.8,13.5,7.5]}},
    {skin:"#c98d66",hair:"#120d0c",hoodie:"#2f9e77",hairStyle:"short",male:true,glasses:true,img:"assets/photos/mate3-kurta-v2.webp",shockImg:"assets/photos/mate3-gasp-v4.webp",face:{eyes:[[41,40.7],[59.1,40.7]],mouth:[50.2,55,13.5,7.5]}}
  ],
  reactionGuests:[
    {skin:"#bc805b",hair:"#211b26",hoodie:"#a47bd0",img:"assets/photos/colleague-purple-gasp-v4.webp",renderedShock:true,accent:"#f1d18d",hairStyle:"short",male:true,beard:true},
    {skin:"#edbc95",hair:"#3b241f",hoodie:"#dd9961",img:"assets/photos/colleague-amber-gasp-v4.webp",renderedShock:true,accent:"#f7dc99",hairStyle:"bun",glasses:true},
    {skin:"#d99e7d",hair:"#202739",hoodie:"#5b9da5",img:"assets/photos/colleague-teal-gasp-v4.webp",renderedShock:true,accent:"#e4cb88",hairStyle:"ponytail",male:true,beard:true},
    {skin:"#a97052",hair:"#1c202b",hoodie:"#c87991",img:"assets/photos/colleague-rose-gasp-v4.webp",renderedShock:true,accent:"#f7d590",hairStyle:"short",glasses:true}
  ],
  cto:{role:"CTO",img:"assets/photos/cto-blazer-v1.webp",face:{eyes:[[45.9,19.5],[54.9,19.2]],mouth:[51,28,11,6]}},
  teamLeadFace:{eyes:[[46.1,19],[55.4,18.8]],mouth:[51,28,10,6]},
  teamLeadImage:"assets/photos/teamlead-shirt-v2.webp",
  teacher:{img:"assets/photos/teacher-saree-v2.webp",skin:"#c99573",hair:"#2b2532",hoodie:"#607d91",accent:"#f1ce8c",hairStyle:"bun",glasses:true},
  intern:{skin:"#dca37c",hair:"#15110f",hoodie:"#5c6b8a",hairStyle:"short",img:"assets/photos/intern.webp",laugh:"assets/photos/intern-laugh.webp"},   /* drawing only, no name */

  /* ---------- education ---------- */
  bca:{years:"2019 - 2022",uni:"Bengaluru City University",college:"Nagarjuna Degree College",short:"Nagarjuna",cgpa:"8.9",img:"assets/photos/bca-college.jpg",pos:"50% 12%"},
  mca:{years:"2022 - 2024",uni:"Bengaluru City University",college:"Sambhram Academy of Management Studies",short:"Sambhram Academy",cgpa:"8.8",photo:"assets/photos/mca-campus-sams.jpg",photoSource:"https://sams.edu.in/",img:"assets/photos/mca-over-shoulder-wide-v1.svg",pos:"50% 50%"}   /* Film: illustrative classroom. Direct profile: campus photo from the Academy's website. */,

    intern_at:{org:"Branding Catalyst Pvt Ltd",role:"Java and App Intern",when:"Jul 2024 - Oct 2024",place:"Mumbai",logo:"assets/photos/branding-catalyst.png",
    app:"Flutter live TV app",
    bullets:["Built NetConnect IPTV, a Flutter app to watch live TV channels on phones, tablets, laptops and smart TVs.","Designed the interface, connected the channel API, built the features and tested them.","Live channel browsing, with streaming quality that adjusts to the internet connection."]},

  /* ---------- achievements (from certificates) ---------- */
  awards:[
    {big:"Topper",title:"Academic topper, Computer Applications",where:"MCA, Sambhram Academy",when:"Nov 2024"},
    {big:"1st",title:"IT and Science Quiz",where:"Kautilya 2k21, Nagarjuna Degree College",when:"2020 - 21"},
    {big:"3rd",title:"Essay Writing",where:"Language and Literary Fest, Nagarjuna Degree College",when:"2020 - 21"},
    {big:"Joined",title:"Science Quiz, International Science Day",where:"Science Forum, Nagarjuna Degree College",when:"Feb 2020"}
  ],

  /* ---------- what each tool saves (story pages and direct page) ---------- */
  tools:[
    {key:"logo",saved:"",hand:"looking through cricket video frames for broadcast logos.",name:"Logo detection",gain:"Flags broadcast logo matches in cricket videos for infringement review."},
    {key:"links",saved:"",hand:"opening every link to see if it is still live.",name:"Link checker",gain:"Shows which links are active or taken down, without opening each one."},
    {key:"collect",saved:"",hand:"copying each shared link into the sheet.",name:"Link collector",gain:"Links from approved groups land in the team sheet, with no copy-paste."},
    {key:"shot",saved:"",hand:"renaming every screenshot with address, date and time.",name:"Screenshot tool",gain:"Names each screenshot with page address, date and time. No renaming."},
    {key:"white",saved:"",hand:"looking up each user to see if they are whitelisted.",name:"Whitelist check",gain:"Tells right in the browser whether a user is whitelisted."},
    {key:"count",saved:"",hand:"counting the work items in each report by hand.",name:"Work counter",gain:"Counts work items per report."},
    {key:"copy",saved:"",hand:"copying links from multiple tabs one at a time.",name:"Copy URL",gain:"Copies multiple open-tab links at once, ready to paste."}
  ],   /* TODO: "saved" stays empty until you have timed it yourself and the company allows it, e.g. saved:"About N hours a month saved" */

  /* Add a new position at the top. The first entry is the current role. */
  work:[
    {id:"automation-role",title:"Associate - Developer (Automation)",company:"Copyright Integrity International",city:"Bengaluru",from:"Apr 2026",effective:"1 April 2026",photo:"assets/photos/cii-office.jpg",
     samples:[
      {tool:"links",built:"Automated status checks for product listings and social posts.",output:"Product listing → Live · Social post → Taken down"},
      {tool:"logo",built:"Built a YOLO-based detector that helps surface broadcast logos in cricket videos.",output:"Cricket video frame → Broadcast logo flagged for review"},
      {tool:"collect",built:"Built a link collector with help from an intern I guided.",output:"Shared URL → Row in the team sheet"},
      {tool:"white",built:"Built a browser extension that checks whether a user is whitelisted.",output:"User lookup → Whitelist status in the browser"},
      {tool:"count",built:"Built a work counter for report totals.",output:"Sample report → Work items counted"}
     ],
     bullets:["Designation updated after a performance review, effective 1 April 2026.","Build automation for infringement and brand protection workflows.","Guide an intern on link collection, with task planning and review."]},
    {id:"first-full-time",title:"Associate - Technology",company:"Copyright Integrity International",city:"Bengaluru",from:"Jun 2025",joined:"2 June 2025",focus:"Infringement & Brand Protection Technology",until:"Mar 2026",bullets:["Joined full time as Associate - Technology on 2 June 2025 after demonstrating two tools to the CTO over Google Meet.","Worked in infringement and brand protection technology, learning the enforcement processes."]},
    {id:"part-time-role",title:"Associate, Monitoring & Enforcement (Part-time)",company:"Copyright Integrity International",city:"Bengaluru",from:"Mar 2025",until:"May 2025",
     samples:[
      {tool:"shot",built:"Built and demonstrated a screenshot tool that names each capture automatically.",output:"Screenshot → Filename with page address, date and time"},
      {tool:"copy",built:"Built and demonstrated a browser extension for copying multiple links at once.",output:"Open tabs → Multiple URLs copied at once"}
     ],bullets:["Demonstrated a screenshot tool and a browser extension for copying URLs."]}
  ],

  /* ---------- selected public projects ---------- */
  projects:[
    {name:"LiveTV-Flutter",label:"NetConnect IPTV",lang:"Dart",desc:"Internship project: a Flutter app to browse and stream live TV channels."},
    {name:"Attendance_System",label:"Face Attendance",lang:"Python",desc:"Attendance by face recognition: reads the camera, finds faces and shows names as attendance is marked."},
    {name:"Capshot",label:"Capshot",lang:"Python",desc:"A Windows screenshot tool for the Print Screen key that names each file with the page address, date and time."},
    {name:"CopyAll",label:"Copy All",lang:"JavaScript",desc:"A Chrome extension to copy, reopen, pin, mute or close many tabs at once."},
    {name:"Google.Translator",label:"Translator",lang:"Python",desc:"Translates sentences from one language to another using translation APIs."}
  ],

  skills:{
    "Automation and vision":["YOLO logo detection","Face recognition","OpenCV","Browser extensions","Windows EXE apps","Google Sheets automation","Link and status checks","AI-assisted development"]
  },

  /* ---------- direct page (English only) ---------- */
  direct:{
    hello:"I build tools for work that repeats.",
    intro:"Link checks, broadcast logo detection and browser tools for infringement and brand protection teams.",
    about:"My first tools came from the work I was doing: naming screenshots and copying links during part-time monitoring and enforcement. I built a tool for each task and demonstrated both to the CTO over Google Meet.",
    practice:"At Copyright Integrity International, my work has covered automation development and guiding an intern. I use AI to explore approaches, review code and learn as I build, then test the results against the team's workflow. That work also involves planning tasks, managing time and explaining technical decisions."
  },
  notes:[                                        /* sticky notes: only true things */
    {big:"8.9",small:"CGPA in BCA, 2019-2022"},
    {big:"1st",small:"IT and Science Quiz, 2020-21"},
    {big:"8.8",small:"CGPA in MCA, 2022-2024"},
    {big:"Topper",small:"MCA, Computer Applications"},
    {big:"2 tools",small:"built and demoed as a part-timer"},
    {big:"1 intern",small:"guided on the team"}
  ],

  /* ---------- story scenes: [caption, seconds, context, heading] ---------- */
  story:{
    title:"Learn + Build = Grow",
    sub:"automation developer",
    learningFocus:{"bench":["Learning habits","Collaboration"],"bca":["Analytical thinking","Communication"],"mcaAdmission":["Planning","Continued learning"],"mca":["Applied development","Collaboration"],"mcaGraduation":["Consistency","Follow-through"],"partJoin":["Adaptability","Time management"],"mailDemo":["Technical communication"],"meeting":["Presentation","Listening"],"demo":["Demonstration","Validation"],"meetingApproval":["Initiative","Ownership"],"full":["Reliability","Teamwork"],"toolsBuilt":["Automation","Computer vision","Browser APIs"],"recognition":["Delivery","Ownership"],"promotionCalendar":["Continuous improvement"],"promotion":["Automation development"],"calendarNow":["Still learning","Still building"],"present":["Problem solving","Collaboration"]},
    aiTargets:[["50%","efficiency improvement"],["70%","faster tool delivery"]],
    demoBatches:[["Suspected infringement checks",64],["Takedown status checks",48],["Broadcast logo scans",32],["Shared links collected",16]],
    demoTargets:[["60%","less manual effort"],["90%+","accuracy"],["Low","resource use"]],
    completionBeats:[.73,1.51,2.29,3.07],
    reactionCast:['colleague-rose','colleague-saree','colleague-kurta','colleague-purple','colleague-amber','colleague-teal','colleague-blue'],
    dialogue:{
      reaction:[
        [.18,"ಏನಾಗುತ್ತಿದೆ?","What’s happening?","kn"],
        [1.29,"ये कौन है बे?","Who is she?","hi"],
        [2.39,"அவங்க இப்போ என்ன செஞ்சாங்க?","What did she just do?","ta"],
        [3.52,"అదేంట్రా?","What was that, dude?","te"],
        [4.65,"ഇതെന്ത് മാജിക്കാ?","What kind of magic is this?","ml"],
        [5.78,"एक क्लिक में इतना सब?","All that in one click?","hi"]
      ],
      reply:[[0.55,"Automation."],[1.82,"I’m Sanjana, an automation developer."]],
      ask:[[0.5,"Where did you learn to do all this?"],[2.15,"One problem at a time."]],
      bca:[[4.8,"Next, MCA."]],
      mcaGraduation:[[3.35,"I finished MCA as an academic topper."]],
      present:[[0.35,"ಓಯ್ ಮೇಡಂ, ಎಲ್ಲಿ ಕಳೆದುಹೋದ್ರಿ?","Ma’am, where did you drift off to?","kn"],[2.6,"What’s slowing the team down now?"]]
    },
    captions:{
      flood:[[3.69,"This is all due today?"]],
      swap:[[1.42,"Sanjana steps in."],[4.7,"She switches on her tools."]],
      clear:[[3.08,"All 160 sample checks are accounted for."]],
      bench:[[0,"BCA studies at Nagarjuna Degree College, 2019 to 2022."]]
    },
    hook:["Laptops on. The first client escalation is already waiting.",5,"Office Morning","Morning at the office"],
    queue:["The client kept pushing. Escalations kept coming in.",3,"","Client escalations"],
    flood:["Suspected infringement reports kept piling up.",5,"","Panic at the desk"],
    swap:["The room goes quiet.",7,"","Sanjana makes her entrance"],
    clear:["Results start coming back, batch by batch.",6,"","What finished in the sample queue"],
    results:["The tools surfaced results. Escalations stayed with the team.",5,"","The tools deliver"],
    reaction:["The room went quiet.",7,"","The team reacts"],
    reply:["Sanjana smiles.",4,"","Automation"],
    ask:["Sanjana pauses. She remembers where it began.",4,"","The team lead asks"],
    rewind:["Back to the problems I learned to solve.",4,"","From the office to the BCA years"],
    bench:["BCA studies at Nagarjuna Degree College.",6,"","BCA studies"],
    bca:["BCA complete, with 8.9 CGPA.",6,"2019–2022","BCA results and awards"],
    bcaYears:["Three years of learning, practice and growing confidence.",6,"","Three years of BCA"],
    mcaAdmission:["After completing BCA, I enrolled in MCA.",4,"","MCA admission"],
    mca:["MCA opened the next chapter of my studies.",7,"2022–2024","MCA studies"],
    mcaSkills:["MCA helped me deepen my development skills.",4,"MCA · Development","MCA skills"],
    mcaSemesters:["Three semesters turned study into applied development.",6,"","MCA semesters one to three"],
    internJoin:["In MCA's fourth semester, I joined Branding Catalyst.",4,"","Joining Branding Catalyst"],
    intern:["During MCA’s final semester, I built a Flutter IPTV app.",8,"Jul–Oct 2024 · MCA internship","Flutter IPTV app"],
    mcaGraduation:["MCA complete. A new chapter begins.",6,"2024 / MCA graduation","MCA graduation and academic topper"],
    partJoin:["I joined CII part time in March 2025.",5,"","Joining CII part time"],
    copy:["Part time, I noticed the team repeating these tasks.",5,"Mar–May 2025 · Part time","Finding the problem"],
    toolBuild:["I built two tools around those repeat problems.",6,"","Building the two tools"],
    demo:["I demonstrated both tools to the CTO over Google Meet.",8,"2025 · Part-time demo","From observation to demo"],
    mailDemo:["I requested a demo. The CTO agreed.",8,"","Demo request and positive response"],
    meeting:["I presented my tools to the CTO over Google Meet.",3,"","Google Meet with the CTO"],
    meetingApproval:["The CTO was impressed by the demo.",4,"","Contribution and tools recognised"],
    full:["The demo led to a full-time offer.",5,"","First full-time role"],
    processLearning:["Full time, I worked in infringement and brand protection technology.",6,"","Infringement and brand protection technology"],
    toolsBuilt:["Understanding the process helped me build more useful tools.",8,"","Automation in practice"],
    workCounter:["The work counter tallies items in each report.",4,"","Work counter"],
    aiSkills:["I use AI to learn, build and improve my work.",6,"","AI-assisted development"],
    recognition:["After my performance review, my designation was updated.",4,"","Work recognised"],
    promotionCalendar:["A performance review led to my updated automation designation.",6,"","The months before promotion"],
    promotion:["From 1 April 2026: Associate - Developer (Automation).",5,"","Automation developer"],
    mentor:["I guided an intern while building the link collector.",5,"","Building with an intern"],
    calendarNow:["The work continues, right up to the present.",6,"","The calendar reaches today"],
    present:["Back at the office.",6,"","Back to the present"],
    end:["Have an automation role in mind? Let’s talk.",6,"automation developer","Thank you / Opportunities"]
  }
};
