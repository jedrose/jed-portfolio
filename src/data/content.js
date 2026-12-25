export { PF, SANS, MONO } from "../theme";

export const ROOM_W = 960;
export const ROOM_H = 600;
export const SPEED  = 180;

// Neon accents, bright enough to read as text on the dark background
export const CABINETS = [
  { id:"about",    label:"ABOUT",    color:"#60a5fa", marquee:"ABOUT.EXE" },
  { id:"projects", label:"PROJECTS", color:"#a78bfa", marquee:"PROJECTS.EXE" },
  { id:"resume",   label:"RESUME",   color:"#34d399", marquee:"RESUME.EXE" },
  { id:"contact",  label:"CONTACT",  color:"#fb923c", marquee:"CONTACT.EXE" },
];

export const CAB_POSITIONS = [
  { id:"about",    cx: ROOM_W*0.14 },
  { id:"projects", cx: ROOM_W*0.38 },
  { id:"resume",   cx: ROOM_W*0.62 },
  { id:"contact",  cx: ROOM_W*0.86 },
];

export const CAB_CY = ROOM_H * 0.42;

export const ALL_PROJECTS = [
  { cat: "ENGINEERING", color: "#34d399", items: [
    {
      deepId: "pocket-radar",
      featured: true,
      title: "Pocket Radar",
      year: "Fall 2026 - Now",
      tags: ["ESP32-C6","C++","mmWave Radar","Embedded","I2C","CAD"],
      status: "IN PROGRESS",
      desc: "A real-life take on the Call of Duty Heartbeat Sensor. A palm-sized 60 GHz radar that tracks people as live dots on a sweeping OLED screen, and reads heart and breathing rate when you sit still. XIAO ESP32-C6, Seeed MR60BHA2, U8g2. A handheld case with an RF-tuned radar window is designed and next to print.",
    },
    {
      deepId: "warehouse-robot",
      featured: true,
      title: "Warehouse Vision Robot",
      year: "Summer 2026 - Now",
      tags: ["Raspberry Pi","Arduino","ROS2","Python","C++","Lidar","KiCad","PCB Design"],
      status: "IN PROGRESS",
      desc: "Building an autonomous inventory robot for a real customer, Payless Decor ($4.4M of stock, 1,598 SKUs): drive the aisles overnight, read barcodes off the racking, push counts into their inventory system. Raspberry Pi + Arduino Uno, ROS2, RPLIDAR A1M8. Now driving, with a custom 4-layer drive board designed to replace the motor wiring.",
    },
    {
      deepId: "attendance-counter",
      title: "Sensor-Based Attendance Counter",
      year: "Spring 2025",
      tags: ["Arduino","C++","CAD","Embedded Systems"],
      desc: "Built a real-time bidirectional people counter from dual ultrasonic sensors and an Arduino in a 3D-printed door-frame housing. 98% counting accuracy in lecture hall trials, under $40 in parts. Eliminates gameable QR code attendance.",
    },
    {
      deepId: "pneumonia",
      title: "Robust Deep Learning for Pneumonia Detection",
      year: "2023",
      tags: ["TensorFlow","CNN","Python","ML"],
      desc: "Lifted field accuracy from 74.7% to 98.8% by engineering rotation and rendering-shift augmentation into a chest X-ray CNN's training pipeline. No new labeled data required.",
    },
    {
      title: "Midtown EV Rally",
      year: "2022 - 2024",
      tags: ["Hardware","EV","Electrical"],
      desc: "Co-founded Atlanta's first high school EV club. Raised $25K from Mercedes-Benz and Rivian. Engineered the full brushless DC drivetrain wiring system and prototyped its PCBs for a 65 MPH car that placed in national endurance races.",
    },
  ]},
  { cat: "DEFENSE & MDT", color: "#60a5fa", items: [
    {
      title: "Michigan Defense Technology",
      year: "2025 - Now",
      tags: ["Defense","Leadership","DARPA","Venture"],
      desc: "Co-founded and co-lead U-M's first defense tech org. 100+ applicants, 18% acceptance. Built partnerships with Palantir, Anduril, Scale AI, Shield AI, and Antares, including exclusive events with Anduril and Palantir. Hosted Gen. H.R. McMaster on campus. Lead outreach and technical scoping for industry-partnered projects, turning sponsor requirements into deliverables for 6-10 person student teams.",
    },
    {
      title: "MDT — DARPA Research",
      year: "2025 - Now",
      tags: ["DARPA","Autonomy","Satcom","AI","Ethics"],
      status: "IN PROGRESS",
      desc: "Leading research across 3 DARPA programs: ASIMOV (autonomous systems ethics and certification), Space-BACN (hybrid military satcom strategy), and ACE (AI copilot and human-AI teaming doctrine).",
    },
    {
      title: "MDT — Swarm Drone Kit (AG3)",
      year: "2025 - Now",
      tags: ["Hardware","Drones","Autonomy","Embedded"],
      status: "IN PROGRESS",
      desc: "Leading hardware development of a drone swarm kit for AG3, an industry-partnered MDT project. Scoped the sponsor's requirements into deliverables and directing the team through design, integration, and field testing in GPS-denied environments.",
    },
    {
      title: "MDT — Hypersonic Data & LLM Pipeline (North Wind)",
      year: "2025 - Now",
      tags: ["LLM","Data Engineering","Hypersonics","Wind Tunnel"],
      status: "IN PROGRESS",
      desc: "Industry-partnered MDT project for North Wind, a hypersonics startup. Leading a wind tunnel data cleaning and LLM pipeline that simulates design and manufacturing processes, bridging AI tooling with defense-grade engineering workflows. Scoped the sponsor's requirements into deliverables for a 6-10 person student team.",
    },
    {
      title: "MDT — AUV Research Platform (Booz Allen)",
      year: "2025 - Now",
      tags: ["Autonomy","AUV","Industry Partner"],
      status: "IN PROGRESS",
      desc: "Industry-partnered MDT project with Booz Allen Hamilton to build an autonomous underwater vehicle research platform. Led outreach and technical scoping, turning the sponsor's requirements into deliverables for a 6-10 person student team.",
    },
  ]},
  { cat: "CONSULTING & PRODUCT", color: "#a78bfa", items: [
    {
      deepId: "capitol-ai",
      title: "Capitol AI: Product Strategy, UX Research & AI Workflows",
      year: "2024 - 2025",
      tags: ["Product Management","UX Research","AI Workflows","Frontend Dev"],
      desc: "3 consecutive engagements with a YC-backed AI workflow startup. Progressed from Co-PM to Head PM to Strategic Lead, running 100+ user interviews, shipping a live frontend demo, and owning platform differentiation strategy.",
    },
    {
      deepId: "pff",
      title: "Pro Football Focus: Product Strategy & UX Research",
      year: "2025 - 2026",
      tags: ["Product Management","UX Research","GTM Strategy","Sports Analytics"],
      desc: "3 consecutive engagements with a $160M NFL analytics company. Progressed to Head PM and sole client POC, running 100+ user interviews and driving 3x DAU and 3x retention on the Player Prop Tool launch.",
    },
    {
      deepId: "stellar-sleep",
      title: "Stellar Sleep: Operations & Product",
      year: "Spring 2026",
      tags: ["SQL","Metabase","ElevenLabs","UX","Operations"],
      desc: "Operations Engineer at a YC-backed sleep health startup. Built a Metabase SQL analytics dashboard, redid onboarding videos using ElevenLabs AI, developed a new customer journey framework, and led CRM tool research and selection.",
    },
    {
      title: "First Financial Bank USA",
      year: "Summer 2026",
      tags: ["Product","Fintech","Full-Stack","PM"],
      desc: "Product Manager on a contracted software project. Proposed the product and hired 6 interns across frontend, backend, quantitative modeling, and compliance, then led a 13-week build of a fully functioning fintech deposit product targeting $50M in retail IRA deposits. Cleared all 3 executive gate reviews on schedule and handed off all code, research, and documentation to an external software firm. The product is now being developed for market.",
    },
  ]},
  { cat: "APPS", color: "#f87171", items: [
    {
      deepId: "certified",
      featured: true,
      title: "Certified.",
      year: "Fall 2026 - Now",
      tags: ["React Native","Expo","TypeScript","Supabase","Postgres","iOS"],
      status: "IN PROGRESS",
      desc: "An iPhone app where NBA fans prove they know ball. Before tip-off you predict how each of the 10 starters will be rated. After the final buzzer you rate them. Then everyone is scored on how close they landed to the crowd. On the App Store and at playcertified.app. Co-built with Davinchi.",
    },
  ]},
];

export const DEEP_PROJECTS = [
  {
    // Lean format, like warehouse-robot. Screens are the App Store screenshots
    // (demo data, made-up player names) copied from the Certified repo.
    id: "certified",
    title: "Certified.",
    subtitle: "iPhone App · Co-built with Davinchi · Fall 2026 - Now",
    coverColor: "#f87171",
    coverImage: "/certified-imgs/cover.png",
    coverPosition: "center 20%",
    cardFit: "contain", // the headline runs edge to edge, so don't crop it on the Projects card
    category: "APPS / MOBILE",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "Postgres", "Edge Functions", "Realtime", "Push Notifications", "EAS", "Vercel"],
    intro: "An app where NBA fans prove they know ball. Before tip-off you predict how the crowd will rate each of the 10 starters. After the final buzzer you rate them yourself. A few minutes later everyone gets a score out of 100 for how close they landed to the crowd, plus a grade and a place in the standings. It is on the App Store and on the web. I build it with one co-builder, Davinchi.",
    siteUrl: "https://playcertified.app/",
    siteLabel: "PLAYCERTIFIED.APP",
    stats: [
      { value: "10", label: "Starters to predict and rate every game" },
      { value: "2 s", label: "Live score refresh while a game is on" },
      { value: "43", label: "Database migrations, each one tested in CI" },
      { value: "78", label: "Test files" },
    ],
    clientQuote: null,
    images: [
      { src: "/certified-imgs/predict.jpg", contain: true },   // 0 - predict before tip-off
      { src: "/certified-imgs/rate.jpg", contain: true },      // 1 - rate after the buzzer
      { src: "/certified-imgs/results.jpg", contain: true },   // 2 - results and grade
      { src: "/certified-imgs/standings.jpg", contain: true }, // 3 - standings
    ],
    sections: [
      {
        heading: "The Game",
        takeaway: "Predict before tip-off, rate after the buzzer, then find out how close you were to everyone else.",
        body: [
          "Every fan thinks they read the game better than their friends. Certified puts a number on it. Each game has two rounds. Before tip-off you call how the crowd will rate each starter, from 1 to 10 in 0.1 steps. Ratings open five minutes after the final buzzer and lock 45 minutes later, so nobody can rate off the box score the next morning.",
          "Results come out a few minutes after the lock: a score out of 100, a letter grade, your place among everyone who played, and a player-by-player breakdown of where you nailed it and where you missed.",
        ],
        images: [0, 1, 2, 3],
        imageAspect: "1320 / 2868",
        imageMin: 140,
      },
      {
        heading: "Scoring Against the Crowd",
        takeaway: "There is no answer key, so each call is scored by how far it lands from everyone else's, measured in units of how much the crowd disagreed.",
        body: [
          "A player's consensus is the average of the fans' ratings, after leaving out ratings more than 3 median absolute deviations from the median. That keeps a few trolls from dragging the number. The spread is how far the kept ratings sit from the consensus.",
          "Each call earns up to 100 points on a bell curve. Exactly on the consensus is 100, one spread away is 61. A player everyone agrees on is harsh to miss, and a player who split the crowd is forgiving.",
          "You are scored against everyone else's ratings with your own left out, so in a small crowd you cannot pull the answer toward yourself. Predictions are scored against the same postgame consensus, compared with how far the rest of the field missed. A game score is 75% predictions and 25% ratings.",
        ],
        code: `// Points for one call: 100 on the consensus, 61 one spread away
const z = Math.abs(rating - consensus) / spread;
const points = 100 * Math.exp(-(z * z) / 2);`,
      },
      {
        heading: "Running a Game Night With Nobody at the Controls",
        takeaway: "Scheduled jobs in the database take a game from tip-off to results on their own, with live scores every 2 seconds.",
        body: [
          "The backend is Supabase: Postgres with row-level security on every table, scheduled jobs, and edge functions. A game loop runs every minute and handles starters, the final buzzer and opening ratings. While a game is live, a second function pulls the box score every 2 seconds and saves it only when something changed.",
          "Each save is broadcast to phones over a realtime channel, with a 15-second re-read as a backup. Scoring runs within a minute of ratings locking, and nobody but admins can read results until the reveal time.",
        ],
      },
      {
        heading: "Shipping It",
        takeaway: "First commit on Nov 3, 2026. Approved on the App Store in early December, with screen changes going to phones over the air.",
        body: [
          "The app is Expo and React Native in TypeScript, with one codebase for iPhone and the web build at playcertified.app. Native builds go through EAS to TestFlight. Changes that only touch JavaScript reach phones over the air without a new review.",
          "Every pull request runs typechecking, lint, the tests, and applies every migration to a throwaway database, so a broken migration fails the build before it reaches the real one.",
        ],
      },
      {
        heading: "Where It Stands and What Is Next",
        takeaway: "Live and playable on NBA games. Version 1.2.1 is built and waiting on a TestFlight pass before it goes to review.",
        body: [
          "Version 1.2.1 adds push notifications for tip-off, ratings opening and results, and rebuilds Results, Standings, Profile and History. The build is uploaded but not submitted yet.",
          "Planned and not started: private leagues and weekly banners. The app is early and the crowds are still small, so rankings get reset before a wider launch.",
        ],
      },
    ],
  },
  {
    // Lean format: see warehouse-robot below for the pattern.
    id: "pocket-radar",
    title: "Pocket Radar",
    subtitle: "Personal Hardware Project · Fall 2026 - Now",
    coverColor: "#4ade80",
    coverImage: "/pocket-radar-imgs/cover.jpg",
    coverPosition: "center 45%",
    category: "HARDWARE / EMBEDDED",
    tags: ["ESP32-C6", "C++", "60 GHz mmWave", "U8g2", "I2C", "UART", "CadQuery", "Embedded Systems"],
    intro: "A real-life Call of Duty Heartbeat Sensor. Seeed's MR60BHA2 60 GHz radar module tracks people in the room and an OLED draws them as live dots on a sweeping display, reading heart and breathing rate when you sit still. XIAO ESP32-C6, Arduino C++, U8g2. Went from parts on a desk to a working display in one late-night build session; a handheld case is designed and next to print.",
    techStack: ["Arduino C++", "XIAO ESP32-C6", "Seeed MR60BHA2 (60 GHz)", "SH1107 128x128 OLED", "U8g2", "Seeed mmWave library", "CadQuery (enclosure CAD)"],
    clientQuote: null,
    stats: [
      { value: "16x", label: "Display frame rate gain", note: "Software I2C to hardware I2C at 400 kHz: 1 fps to 16 fps" },
      { value: "8/sec", label: "Live tracking update rate", note: "Drawn on a 6 m radar sweep" },
      { value: "2.5 min", label: "Longest held lock on a still target", note: "At 1.6 m, no drops" },
      { value: "1.5 mm", label: "Radar window thickness", note: "Tuned to half a wavelength at 60 GHz" },
    ],
    images: [
      { src: "/pocket-radar-imgs/first-light.jpg", contain: true },    // 0 - first light, 1 fps
      { src: "/pocket-radar-imgs/inside-the-kit.jpg", contain: true }, // 1 - XIAO inside the case
      { src: "/pocket-radar-imgs/vitals.jpg", contain: true },         // 2 - vitals locked in
      { src: "/pocket-radar-imgs/hold-still.jpg", contain: true },     // 3 - moving, hold still
      { src: "/pocket-radar-imgs/placement.jpg", contain: true },      // 4 - desk edge placement
      { src: "/pocket-radar-imgs/enclosure-cutaway.jpg", contain: true }, // 5 - labeled cutaway of the case
      { src: "/pocket-radar-imgs/enclosure-hero.jpg", contain: true },    // 6 - case render, screen side
      { src: "/pocket-radar-imgs/enclosure-front.jpg", contain: true },   // 7 - case render, radar window
    ],
    githubUrl: "https://github.com/jedrose/pocket-radar",
    sections: [
      {
        heading: "The Idea",
        takeaway: "The MR60BHA2 tracks up to three people's positions and vitals — pair it with an OLED and the dots become a real radar sweep.",
        body: "In Call of Duty, the Heartbeat Sensor is a handheld you hold out in front of you, and anyone nearby shows up as a blip on a sweeping radar. I wanted to build the real version. The MR60BHA2 is a 60 GHz mmWave module built for sleep monitoring. It picks up the tiny chest movement from breathing and your heartbeat, and it also tracks up to three people as x/y positions in the room. Pair that with a small OLED and you get the classic radar sweep, except the dots are real people.",
      },
      {
        heading: "Bring-Up: The Board Nobody Could See",
        takeaway: "The kit has two USB-C ports; only the one hidden inside the case carries data, the exposed one just supplies power.",
        body: "The first problem was not code. The kit powered on and its LED lit up, but neither my laptop nor my desktop could see it. I swapped cables, went through Device Manager on both machines, and checked every USB device's hardware ID. Nothing from Espressif anywhere. It turned out the kit has two USB-C ports. The one exposed through the case only supplies power. The XIAO's own port, the one that actually talks to a computer, sits inside. Opening the case fixed it instantly. The second surprise was the screen. I had planned around a 0.96 inch SSD1315, but the one on my desk was a 1.12 inch 128x128 SH1107, so the display driver had to change before anything would draw.",
        images: [1],
      },
      {
        heading: "1 FPS to 16 FPS",
        takeaway: "Switching the OLED from software to the ESP32's hardware I2C took the sweep from 1 fps to 16 fps.",
        body: "First light worked, but the sweep moved at one frame per second. The display was on software I2C, which wiggles the pins from the CPU one bit at a time, and a full 128x128 frame is 2 KB per update. The fix was switching to the ESP32's hardware I2C peripheral on the same two Grove pins and running the bus at 400 kHz. Same wires, 16x the frame rate, which is about the ceiling for pushing a whole frame over I2C. There was a second hidden speed trap in the radar library: its update call busy-waits for the entire timeout you pass it, so the example's 100 ms timeout alone would have capped the screen at 10 fps. I cut it to 5 ms.",
        images: [0],
        code: `// Same two Grove pins, now on the hardware I2C peripheral
#define OLED_SCL D0
#define OLED_SDA D10
U8G2_SH1107_SEEED_128X128_F_HW_I2C u8g2(U8G2_R0, U8X8_PIN_NONE, OLED_SCL, OLED_SDA);

void setup() {
  u8g2.setBusClock(400000);   // 400 kHz fast mode: 1 fps -> 16 fps
  u8g2.begin();
}

void loop() {
  mmWave.update(5);           // library busy-waits for the full timeout, keep it short
  // draw grid, sweep, dots, HUD...
}`,
      },
      {
        heading: "Drawing the Radar",
        takeaway: "Vitals only show after 3 seconds of stillness within 1.5 m — the radar's numbers are junk while you move.",
        body: "The radar reports each person as an x/y position in meters about 8 times a second. The display maps that onto a semicircle with 6 m at the rim, draws a sweeping beam with a short trail, and pings a ring around each target as the beam passes over it. The header shows how many people it sees and how far away the closest one is. Heart and breathing only show up after you have been still for 3 seconds within 1.5 m. Start moving and they drop back to dashes with a hold still hint, because the radar's vital sign numbers are junk while you move. Seeed says those modes are meant for sleep monitoring, so I treat them as a fun readout, not a medical one.",
        images: [2, 3],
      },
      {
        heading: "What the Radar Actually Sees",
        takeaway: "The radar locked onto a chair after I stood up — moving it to face open floor fixed the tracking.",
        body: "Placement mattered way more than code. My first test had the radar sitting low on the desk, aimed at my chair. It tracked me out to about 1.8 m, then lost me and locked onto the chair instead, even reporting a heart rate from it. The radar is designed to hold on to people who sit still so it does not lose someone on a couch, which means a chair that sways after you stand up turns into a sticky ghost. I moved the chair and put the radar at the desk edge facing open floor, and it tracked me sitting on my bed 1.6 m away for over two and a half minutes. I also confirmed the radar was already on the latest firmware (1.6.12) by asking it directly, which ruled out a risky firmware flash before I ever needed one.",
        images: [4],
      },
      {
        heading: "The Handheld Case",
        takeaway: "A parametric CadQuery model runs its own fit check before it ever exports a shell to print.",
        body: "The next build is a handheld case, so it feels like the one in the game. The design is done but not printed yet. It is shaped like a radar gun: the radar faces straight out the front, the screen sits on top tilted 35 degrees up toward your eyes, and a raked pistol grip holds an 18650 cell and a charge and 5 V boost board. A USB-C cutout under the radar keeps the XIAO's data port reachable for flashing firmware. Two shell halves close around everything with five M3 screws into heat-set inserts, about 50 x 73 x 133 mm overall. The case is a parametric CadQuery model, so every dimension is a variable at the top of one Python script. Before it exports anything, the script runs a fit check: it intersects stand-ins for the radar kit, OLED, battery, boost board and switch with both shell halves and reports any overlap or anything poking out.",
        images: [5],
      },
      {
        heading: "Sizing the Radar Window",
        takeaway: "A 60 GHz signal has a 5 mm wavelength in air, so the window's thickness had to be tuned to the millimeter.",
        body: "A 60 GHz signal has a 5 mm wavelength in air, so a few millimeters of plastic in front of the antenna matter. TI's radome design guide gives two rules. First, make the plastic a whole number of half wavelengths thick, measured inside the material, so the reflections off its front and back cancel. PLA and PETG have a dielectric constant of about 2.7 to 3, which puts the wavelength inside the plastic at about 3 mm and half of that at 1.5 mm. Second, keep the plastic a whole number of half wavelengths from the antenna, which is 2.5 mm in air. The radome is its own part on purpose. Swapping plates lets me compare no window, 1.5 mm and 3 mm back to back without reprinting the shell.",
        images: [6, 7],
        imageAspect: "1 / 1",
      },
      {
        heading: "Where It Stands",
        takeaway: "It works on USB power today; the case is designed but not printed, and a color OLED is next.",
        body: "It works on USB power: the sweep, live dots, target count and distance, and vitals when you hold still. The handheld case is designed but not printed. A few board dimensions are still estimates from datasheets, so the next step is to check them with calipers, print it, and test radome thickness against tracking range. After that: a proper walk test past 3 m, a smoother heart rate with a heart icon that pulses at your measured rate, and a color OLED. The current screen can only light up white, and a green radar with a fading phosphor trail is the whole point.",
      },
    ],
  },
  {
    id: "stellar-sleep",
    title: "Stellar Sleep: Operations & Product",
    subtitle: "Operations Engineer · YC-Backed Startup · Spring 2026",
    coverColor: "#a78bfa",
    coverImage: null,
    category: "OPERATIONS / PRODUCT",
    tags: ["SQL", "Metabase", "ElevenLabs AI", "UX Research", "CRM", "Customer Journey"],
    blurb: "Operations Engineer at a YC-backed sleep health startup. Built a Metabase SQL analytics dashboard, produced AI-voiced onboarding videos with ElevenLabs, developed a new customer journey framework, and led CRM tool research and selection.",
    context: "Stellar Sleep is a YC-backed startup in the sleep health space. Hired directly as an Operations Engineer to improve internal tooling, user onboarding, and retention infrastructure.",
    techStack: ["SQL", "Metabase", "ElevenLabs", "Figma", "CRM Platforms"],
    clientQuote: null,
    impact: [
      "Built a Metabase SQL dashboard giving the team live visibility into key operational and user metrics",
      "Redid the full onboarding video suite using ElevenLabs AI, improving production quality and reducing turnaround time",
      "Developed a new customer journey framework surfacing key drop-off points across the user lifecycle",
      "Led research and final recommendation for a new CRM tool, evaluated against retention and lifecycle communication goals",
    ],
    images: [],
    sections: [
      {
        heading: "The Role",
        takeaway: "Operations Engineer on tooling, onboarding and the retention infrastructure behind it.",
        body: "Stellar Sleep is a YC-backed startup in the sleep health space. I joined as an Operations Engineer, working directly on internal tooling, user onboarding, and the operational infrastructure that supports retention. The work spanned data, content, and product strategy.",
      },
      {
        heading: "Metabase SQL Dashboard",
        takeaway: "Built a Metabase dashboard so the team could see key metrics without anyone writing a query.",
        body: "The team lacked centralized visibility into key operational and user metrics. I built a Metabase SQL dashboard that pulled live data and surfaced the metrics the team actually needed to track: user activity, onboarding completion, retention signals, and operational KPIs. The goal was to make data accessible without requiring anyone to write a query.",
      },
      {
        heading: "Onboarding Video Rebuild with ElevenLabs AI",
        takeaway: "Rebuilt the full onboarding video suite with ElevenLabs AI voiceover, faster to update and higher quality.",
        body: "The existing onboarding videos were outdated and low-quality. I rebuilt the full suite using ElevenLabs AI for voiceover, significantly improving production quality and cutting the time required to update or re-record content. The new videos gave users a cleaner, more professional first experience with the product.",
      },
      {
        heading: "Customer Journey and CRM Strategy",
        takeaway: "Mapped the full customer journey, found where users were dropping off, and picked a new CRM off that research.",
        body: "I mapped the full customer journey from acquisition through retention, identifying the specific lifecycle moments where users were dropping off. That research informed a new customer journey framework and a structured CRM tool evaluation. I compared platforms against Stellar Sleep's needs around segmentation, automation, and ease of use, and delivered a final recommendation with an implementation roadmap.",
      },
    ],
  },
  {
    id: "capitol-ai",
    title: "Capitol AI: Product Strategy, UX Research & AI Workflows",
    subtitle: "Ascend Consulting Group · 3 Engagements · 2024-25",
    coverColor: "#60a5fa",
    coverImage: "/capitol-ai-imgs/ACG x Capitol AI.png",
    category: "CONSULTING / PM",
    tags: ["Product Management", "UX Research", "AI Workflows", "Frontend Dev", "Figma"],
    intro: "3 consecutive engagements with a YC-backed AI startup building an enterprise workflow composer. Progressed from Co-PM to Head PM to Strategic Lead, running 100+ user interviews, shipping a live frontend demo, and owning platform differentiation strategy for Capitol AI's Workflow Composer.",
    techStack: ["HTML", "CSS", "JavaScript", "Canvas API", "Figma"],
    clientQuote: null,
    stats: [
      { value: "3", label: "Consecutive engagements", note: "Co-PM to Head PM to Strategic Lead" },
      { value: "100+", label: "User interviews run", note: "Training Academy onboarding audit" },
      { value: "1", label: "Working demo shipped", note: "Stockflow Tracker proof-of-concept" },
      { value: "4", label: "Competitors benchmarked", note: "n8n, CrewAI, Langdock, Lindy" },
    ],
    images: [
      { src: "/capitol-ai-imgs/recap_image8.png", contain: true },         // 0 - Cappy chatbot
      { src: "/capitol-ai-imgs/recap_image12.png", contain: true },        // 1 - Stockflow AI workflow
      { src: "/capitol-ai-imgs/deliverable_image11.png", contain: true },  // 2 - Capitol AI platform (emails blurred)
      { src: "/capitol-ai-imgs/deliverable_image19.png", contain: true },  // 3 - workflow nodes (EY)
      { src: "/capitol-ai-imgs/deliverable_image24.png", contain: true },  // 4 - LinkedIn workflow
    ],
    githubUrl: "https://github.com/Kanishkkandoi52/Stockflow_Tracker",
    liveDemo: {
      src: "/stockflow/index.html",
      title: "Stockflow Tracker — Live Demo",
      label: "STOCKFLOW TRACKER — DEMO (simulated data)",
    },
    sections: [
      {
        heading: "The Client and the Problem",
        takeaway: "An impressive AI workflow platform with a steep onboarding and no clear identity in a crowded market.",
        body: "Capitol AI is a YC-backed startup building an enterprise AI workflow composer: a platform that lets teams build on live data, chain multi-agent reasoning, and generate layout-first outputs like slide decks, spreadsheets, and reports. The platform was technically impressive, but getting new users to that first moment of value was genuinely hard. The onboarding was steep, the use cases weren't obvious, and the product didn't yet have a clear identity in a crowded market of tools like n8n, CrewAI, and Langdock. My role across three engagements was to close those gaps.",
      },
      {
        heading: "Engagement 1: Use Cases, Workflows & Stockflow Tracker",
        takeaway: "Co-led a working proof-of-concept demo, Stockflow Tracker, to show the platform exactly what it could power.",
        body: "The first engagement started with a question: what should Capitol AI actually be used for? We brainstormed and scoped 8+ use cases: a LinkedIn networking tool, a healthcare assistant, a casing prep tool, an exam simulator, and more. For each, we built wireframes and mockups. Then we went further. I co-led the design and development of Stockflow Tracker with my Co-PM as a proof-of-concept demo to show Capitol AI exactly what their Workflow Composer platform could power. I owned the overall UI design, onboarding flow architecture, and Cappy chatbot integration. My Co-PM and I split the build, collaborated on the dashboard logic and data layer, and shipped a working frontend. Stock data and AI responses are simulated for demo purposes. We also built the Capitol AI workflows behind it: a stock research agent, a contact reminder tool, and a LinkedIn job finder. Try the demo below.",
        liveDemo: true,
      },
      {
        heading: "Cappy: Designing the Capitol AI Chatbot",
        takeaway: "Designed Cappy, a chatbot persona, so onboarding felt like talking to someone instead of reading docs.",
        body: "One of the most distinct things we built was Cappy, the Capitol AI chatbot. I designed Cappy as a character — a friendly blue robot persona that would give the platform a human face and make the onboarding feel less like reading documentation and more like getting help from someone who knew the product. Cappy was integrated into the Stockflow Tracker as the primary interface for market questions and portfolio guidance. The idea was simple: if a user doesn't know where to start, give them something they can just talk to.",
        images: [0],
      },
      {
        heading: "Engagement 2: Onboarding UX & Training Academy",
        takeaway: "100+ interviews on the Training Academy led to one recommendation: segment users by skill level from screen one.",
        body: "For the second engagement I moved into Head PM. Capitol AI had built a Training Academy to walk new users through the platform, and we ran 100+ user interviews to evaluate it module by module. The findings were detailed and structural: users felt overwhelmed by the volume of content, the audio felt robotic, the interactive and video portions were redundant, and expert vs. beginner users needed completely different paths. We delivered module-by-module UX reports, bug documentation, a full user manual, and a document of use case ideas to help the team prioritize. The central recommendation: segment users upfront so the experience matched their skill level from the first screen.",
        images: [2, 1],
      },
      {
        heading: "Engagement 3: AI Workflows & Differentiation Strategy",
        takeaway: "Every competitor converged on the same raw capability — the differentiator had to be ease of entry.",
        body: "As Strategic Lead on the third engagement, the work got more technical. We built complex AI workflows directly on the Capitol AI platform: a LinkedIn job finder, a resume improver with live web search, a connection outreach reminder tool, and a casing prep agent. We also investigated MCP tool integration, scoping how Capitol AI could let users connect to external platforms with a single connection. On the strategy side, we ran a competitive analysis against n8n, CrewAI, Langdock, and Lindy. Every competitor was converging on the same raw capability. The differentiator had to be ease of entry for non-technical users, and we built the recommendations around that.",
        images: [3, 4],
      },
      {
        heading: "What I Took Away",
        takeaway: "Technically impressive doesn't mean immediately usable — you simplify the first experience, not the product.",
        body: "Capitol AI was the project that made it click for me: technically impressive does not mean immediately usable. The Workflow Composer could do things most enterprise tools couldn't. But none of that mattered if someone felt lost in the first five minutes. Every engagement came back to the same question: how do you make something powerful feel approachable? You don't simplify the product. You simplify the first experience. That's what the Stockflow demo was showing, what Cappy was solving for, what the Training Academy research was fixing, and what the differentiation strategy was protecting.",
      },
    ],
  },
  {
    id: "pff",
    title: "Pro Football Focus: Product Strategy & UX Research",
    subtitle: "Ascend Consulting Group · 3 Engagements · 2025-26",
    coverColor: "#60a5fa",
    coverImage: "/pff-imgs/ACG X PFF Card Cover.png",
    category: "CONSULTING / PM",
    tags: ["Product Management", "UX Research", "GTM Strategy", "Sports Analytics", "Figma"],
    intro: "3 consecutive engagements with a $160M NFL analytics partner, trusted by all 32 NFL teams and 100 NCAA teams. Progressed from analyst to Head PM and sole client POC, running 100+ user interviews and driving 3x DAU and 3x retention on the Player Prop Tool launch.",
    techStack: [],
    clientQuote: {
      text: "Listen guys, we've never been able to iterate a product so quickly with this level of detail and confidence. My board is really really happy with what we came up with together which means everyone is happy. I can't thank you all enough.",
      author: "Marty Styles",
      role: "VP of Product, Pro Football Focus",
    },
    stats: [
      { value: "3x", label: "Daily users and retention", note: "Post-launch, Player Prop Tool" },
      { value: "100+", label: "User interviews run", note: "Surfaced the friction blocking adoption" },
      { value: "3", label: "Consecutive engagements", note: "Analyst to Head PM, sole client POC" },
      { value: "$160M", label: "Client company", note: "Pro Football Focus" },
    ],
    images: [
      { src: "/pff-imgs/pff-player-props.png", contain: true },
      { src: "/pff-imgs/player prop.png", contain: true },
      { src: "/pff-imgs/pff-metrics.svg", fullWidth: true },
      { src: "/pff-imgs/Draft Tool PFF.png", contain: true },
    ],
    sections: [
      {
        heading: "The Client and the Problem",
        takeaway: "Expert-grade data overwhelmed newcomers who didn't know what a \"PFF grade\" even meant.",
        body: "PFF is the most data-rich football analytics platform in the industry, trusted by every NFL team. That depth was also their biggest challenge with a new product: the Player Prop Tool was built for experts, but a fast-growing share of their audience were casual bettors who didn't know what \"PFF grade\" meant. Three things needed fixing. The data density was overwhelming for newcomers, the value prop wasn't landing in a crowded sports betting market, and mobile-web engagement was high but the experience wasn't built for it. My first engagement was as an analyst: running user interviews and focus groups to name these friction points and turn them into a structured UXR report.",
        images: [0, 1],
      },
      {
        heading: "Shaping PFF's Player Prop Tool",
        takeaway: "Promoted to Head PM; the research shaped a product that made the data feel human without losing expert depth.",
        body: "For the second engagement I was promoted to Head PM and became the main point of contact with Marty Styles, Raj Kapoor, and Channing Johnson on PFF's product team. The user interviews kept surfacing the same wall: terms like \"edge,\" \"cover probability,\" and even \"PFF grade\" were consistently confusing to newcomers who made up a growing share of PFF's audience. That research shaped everything. Slide decks, Figma customer journey flows, and new engagement concepts all came back to making the data feel human without losing what made PFF valuable to experienced users. Marty's exact words after launch: \"If we did not do this work the right way, I feel like that would have lost the day for us.\"",
        images: [2],
      },
      {
        heading: "Fantasy Football Product Revamp",
        takeaway: "Scrapped the existing fantasy product entirely and rebuilt a live draft assistant from scratch.",
        body: "For the third engagement, PFF tasked us with overhauling their fantasy product. After a thorough audit, we made the strategic call to scrap the existing product entirely and build a live fantasy draft assistant from scratch. The research process was rigorous: user interviews and survey collection surfaced concrete bugs and pain points, while running our own internal fantasy league gave us firsthand experience with the gaps in the product. Sitting in a live draft and using PFF's analyzer to make picks was genuinely a lot of fun, and it made the flaws obvious in a way no survey could. We also conducted a CBA analysis weighing multiple potential price points to determine where PFF could position the product competitively without leaving money on the table. The central design question across all of it: where is the line between a casual fantasy player who needs guidance and a competitive player who wants every data point PFF offers?",
        images: [3],
      },
      {
        heading: "What I Took Away",
        takeaway: "The best data in the world doesn't matter if the user doesn't understand it — presentation is the balance.",
        body: "Honestly, one of the coolest moments of this whole project was pulling up the Player Prop Tool after launch and seeing our research actually in the product. Features we'd debated in team calls, UX decisions shaped by interviews I ran, it was all right there. That feeling made everything click for me in a way that no deliverable really could. The big thing I learned: you can have the best data in the world, but if your user doesn't understand it, it doesn't matter. PFF had unreal analytics. The challenge in both products was making them feel accessible without losing the depth that experts rely on. Serving beginners and power users at the same time isn't a compromise, it's a product decision. The data doesn't change. The presentation does. That's the balance.",
      },
    ],
  },
  {
    id: "pneumonia",
    title: "Robust Deep Learning for Pneumonia Detection",
    subtitle: "MIT Inspirit AI Program · 2023",
    coverColor: "#38bdf8",
    coverImage: "/notebook-imgs/s3_cell22_img12.png",
    coverPosition: "center 65%",
    category: "ML / AI",
    tags: ["TensorFlow", "Keras", "CNN", "Python", "imgaug"],
    intro: "Solved out-of-distribution generalization in a chest X-ray CNN, lifting field accuracy from 74.7% to 98.8% by engineering rotation and rendering-shift augmentation into the training pipeline. No new labeled data required. Built during the MIT Inspirit AI Program, a 10-week research intensive, with a global team of 6 students.",
    techStack: ["TensorFlow", "Keras", "NumPy", "Scikit-Learn", "imgaug", "Matplotlib", "Seaborn"],
    stats: [
      { value: "+24.1pp", label: "Field accuracy gain", note: "74.7% to 98.8% avg., 5-run benchmark" },
      { value: "6x", label: "Training corpus growth", note: "No new labeled data required" },
      { value: "5", label: "Run statistical benchmark", note: "Eliminates stochastic init noise" },
    ],
    images: [
      { src: "/notebook-imgs/s3_cell22_img12.png", caption: "Clean training X-ray (upright, color-normalized)" },
      { src: "/notebook-imgs/s3_cell29_img28.png", caption: "Field data X-ray (rotated, lower-contrast rendering) - the distribution shift the baseline failed on" },
      { src: "/notebook-imgs/s2_cell37_img0.png", caption: "Baseline CNN training curve: training overfits while validation plateaus around 75% - the model memorizing clean-image features it cannot generalize" },
      { src: "/notebook-imgs/accuracy-comparison.svg", caption: "Field accuracy comparison (5-run avg.): rotation + rendering-shift augmented CNN recovers from 74.7% to 98.8%, a +24.1 pp lift with no new labeled data" },
    ],
    sections: [
      {
        heading: "The Problem: Domain Drift",
        takeaway: "A model trained only on clean X-rays learned rendering-specific features that didn't generalize to the field.",
        body: "The baseline CNN achieved ~74.7% accuracy on field data: X-rays from a different hospital's machine with lower contrast rendering and randomized orientation artifacts. Trained only on clean, high-contrast, upright images, the model learned rendering-specific features that failed to generalize.",
        images: [0, 1],
      },
      {
        heading: "Data Engineering and Pipeline Strategy",
        takeaway: "Grew the training corpus 6x with rotation and rendering-shift augmentation instead of collecting new labeled data.",
        body: "Rather than acquiring new labeled field data, I built custom rotate, grayscale, and combine_data functions using Keras and imgaug to address both sources of domain drift. Four targeted spatial transforms tackled orientation variance; a rendering-shift variant synthesized lower-contrast images matching the field data's visual distribution. All six versions were concatenated into a single corpus, growing training data 6x without any new labels.",
        code: `# Build rotation- and grayscale-augmented invariant dataset
train_data_rotated_neg20 = rotate(train_data, rotate=-20)
train_data_rotated_10    = rotate(train_data, rotate=10)
train_data_rotated_25    = rotate(train_data, rotate=25)
train_data_rotated_30    = rotate(train_data, rotate=30)
train_data_gray          = grayscale(train_data)

all_data, all_labels = combine_data(
    [train_data,
     train_data_rotated_neg20,
     train_data_rotated_10,
     train_data_rotated_25,
     train_data_rotated_30,
     train_data_gray],
    [train_labels, train_labels,
     train_labels, train_labels,
     train_labels, train_labels]
)`,
      },
      {
        heading: "Validation Framework and Benchmarking",
        takeaway: "Run-to-run variance was 8-12 points, so a single accuracy number was unreliable without a 5-run average.",
        body: "Because Keras re-randomizes weight initialization on every CNNClassifier() call, a single run's accuracy is unreliable. Variance across runs was 8–12 percentage points. A strict 5-run loop was required to compute a statistically stable mean field accuracy.",
        code: `average_accuracy = 0.0

for i in range(5):
    cnn = CNNClassifier(num_hidden_layers=5)
    cnn.fit(all_data, all_labels,
            epochs=5,
            validation_data=(test_data, test_labels),
            shuffle=True,
            callbacks=[monitor])

    field_pred   = (cnn.predict(field_data) > 0.5)
    run_accuracy = accuracy_score(field_labels, field_pred)
    print(f"Run {i+1}: {run_accuracy:.4f}")
    average_accuracy += run_accuracy / 5.0

print(f"\\nAvg. Field Accuracy: {average_accuracy:.4f}")`,
        images: [2, 3],
      },
    ],
  },
  {
    id: "attendance-counter",
    title: "Sensor-Based Attendance Counter",
    subtitle: "5-Person Team Project · University of Michigan · Spring 2025",
    coverColor: "#34d399",
    coverImage: "/engr100-imgs/final-design.png",
    category: "HARDWARE / EMBEDDED",
    tags: ["Arduino", "C++", "CAD", "Onshape", "Embedded Systems", "Sensors"],
    intro: "Designed and built a real-time bidirectional people counter using dual ultrasonic sensors and an Arduino, 3D-printed into a door-frame housing. Detects entry vs. exit via order of occlusion. No QR codes, no Google Forms, no way to fake it. Built as a semester-long team design project at Michigan, after our professor flagged the existing QR-code system as trivially gameable.",
    techStack: ["Arduino C++", "Ultrasonic Sensors", "Onshape (CAD)", "3D Printing", "MATLAB"],
    clientQuote: null,
    stats: [
      { value: "98%", label: "Counting accuracy", note: "Across repeated lecture hall trials" },
      { value: "<$40", label: "Total part cost", note: "Fully self-contained, battery powered" },
      { value: "0", label: "Ways to fake it", note: "Physical presence required at the sensor" },
    ],
    images: [
      { src: "/engr100-imgs/schematic.png", contain: true },
      { src: "/engr100-imgs/prototypes.png", contain: true },
      { src: "/engr100-imgs/final-design.png", contain: true },
    ],
    sections: [
      {
        heading: "The Problem",
        takeaway: "QR-code attendance was trivially gameable: one scan, shared in a group chat, got ten people credit.",
        body: "Our professor flagged it in lecture: students were sharing the Google Form link with friends who never attended. QR-code attendance is trivially gameable. One person scans, shares the link in a group chat, and ten people get credit for showing up. We were tasked with building something physical that actually required you to be there.",
      },
      {
        heading: "Design Process",
        takeaway: "Compared infrared, vision, pressure mats and ultrasonic ranging — landed on dual-sensor order-of-occlusion.",
        body: "We worked through an objectives tree, a morphological chart, and a numerical evaluation matrix to compare approaches: infrared beams, camera-based vision, pressure mats, and ultrasonic ranging all made the list. We landed on a dual-sensor ultrasonic system that determines direction of travel based on which sensor is occluded first. The order-of-occlusion approach is robust: it does not need image processing, it works in any lighting condition, and the logic is straightforward to implement on an Arduino.",
        images: [1],
      },
      {
        heading: "Hardware and Wiring",
        takeaway: "Two ultrasonic sensors on a 3D-printed door-frame bracket; the firing order tells you the direction of travel.",
        body: "I was responsible for wiring the Arduino and all hardware integration. The device uses two ultrasonic sensors mounted on a 3D-printed bracket that attaches to the side of a door frame, using the opposite frame as a backstop. Each sensor pings independently. When someone walks through, the sensors fire in sequence and the order tells you which direction they are going. I wired both sensors to the Arduino's digital pins, handled the power routing, and ran hardware-level testing to confirm sensor responsiveness across different distances and angles.",
        images: [0],
      },
      {
        heading: "Programming and Logic",
        takeaway: "An angled-sensor prototype was more precise but too complex to program, so we pivoted to the simpler side-mount design.",
        body: "The firmware is written in Arduino C++. The core logic: poll both sensors in a tight loop, track which one detects an object first, apply a timing window to debounce and reject false positives, then increment or decrement the running count. We also added physical buttons to manually adjust the count if needed, a 4-digit display showing the live total, and low-battery detection. An earlier prototype had the sensors angled downward from above the door frame, more precise for varying speeds, but the programming complexity made us pivot to the side-mount design which hit all functional requirements with a simpler implementation.",
      },
      {
        heading: "Testing and Results",
        takeaway: "98% counting accuracy across repeated lecture hall trials, on a battery-powered unit under $40 in parts.",
        body: "We ran systematic accuracy tests across multiple environments: a standard interior door, a wider hallway entry, and varied walking speeds from slow to brisk. Across repeated lecture hall trials the device hit 98% counting accuracy, consistently distinguishing entry from exit, on a self-contained battery-powered unit built for under $40 in parts. Battery life and sensor range were also evaluated. The final design met every requirement initialized at the start of the project.",
        images: [2],
        videos: [
          { src: "/engr100-imgs/Mode Test.mp4", label: "MODE TEST", type: "video/mp4" },
          { src: "/engr100-imgs/Invert Test.mp4", label: "INVERT TEST", type: "video/mp4" },
        ],
      },
    ],
  },
  {
    // Lean format: one intro, a numbers strip, and a one-line takeaway per section
    // with the full write-up folded underneath. See ProjectDetail.jsx.
    id: "warehouse-robot",
    title: "Warehouse Vision Robot",
    subtitle: "Independent Hardware Project · Payless Decor · Summer 2026 - Now",
    coverColor: "#34d399",
    // Cover: KiCad render of the custom drive board. Swap for a robot photo
    // (public/warehouse-robot-imgs/cover.jpg) once there is a good one.
    coverImage: "/warehouse-robot-imgs/pcb-top.jpg",
    coverPosition: "center 30%",
    coverZoom: 1.06, // the render has a white margin; crop it on the Projects card
    category: "ROBOTICS / EMBEDDED",
    tags: ["ROS2", "Python", "C++", "Raspberry Pi", "Arduino Uno", "Pi Pico 2", "RPLIDAR A1M8", "SLAM", "KiCad", "4-layer PCB"],
    intro: "An autonomous inventory robot for a real customer, Payless Decor. The job: drive the warehouse aisles at night, read barcodes off the racking, and push counts into the inventory system they already use. I am building all of it, from the chassis and power system to the firmware and ROS2 navigation. It drives today. Mapping and barcode reading are next.",
    stats: [
      { value: "$4.4M", label: "Inventory counted by hand today" },
      { value: "12.8 A", label: "Worst-case stall current the power system is sized for" },
      { value: "5", label: "Hardware and spec defects caught in bring-up" },
      { value: "128", label: "Parts on the custom 4-layer drive board" },
    ],
    clientQuote: null,
    // IMAGE SLOTS: put files in public/warehouse-robot-imgs/, then uncomment the entries
    // below and the matching `images: [n]` lines in the sections. Indexes are positional,
    // so keep the order stable when you uncomment. Section pictures always show, even
    // while the section's write-up is folded.
    images: [
      { src: "/warehouse-robot-imgs/pcb-top.jpg", contain: true },       // 0 - drive board, top copper + silkscreen
      { src: "/warehouse-robot-imgs/pcb-layers.jpg", contain: true },    // 1 - all four copper layers
      // { src: "/warehouse-robot-imgs/chassis.jpg", contain: true },    // 2 - bare chassis and drivetrain
      // { src: "/warehouse-robot-imgs/wiring.jpg", contain: true },     // 3 - power and fuse layout
      // { src: "/warehouse-robot-imgs/lidar-scan.png", contain: true }, // 4 - RPLIDAR scan in RViz
      // { src: "/warehouse-robot-imgs/mast.jpg", contain: true },       // 5 - camera mast
      // { src: "/warehouse-robot-imgs/dashboard.png", contain: true },  // 6 - inventory dashboard
    ],
    // VIDEO SLOTS: drop clips in public/warehouse-robot-imgs/ and uncomment the `videos`
    // block inside the status section below.
    sections: [
      {
        heading: "Why It Matters",
        takeaway: "A full count takes two people up to 14 days, and every product being counted is frozen from sale.",
        body: [
          "Payless Decor's warehouse is about 39K sq ft with a 24 ft ceiling: fourteen rows of racking, four levels high, holding 1,598 active SKUs and roughly $4.4M in inventory. All of it is counted by hand. Two people on ladders and forklifts get through one to two rows a day, so a full pass takes 7 to 14 two-person days.",
          "The labor hurts, but the bigger cost is sales. While a SKU is being counted its availability is switched off, because new orders reserving stock mid-count make it impossible to tell what was counted from what was already promised. The goal today is one count a quarter. Monthly would mean actually knowing what is on the shelf, but at this pace it triples the labor and triples the freeze days.",
          "That is the case for the robot. Run it at night when sales are slow, and monthly counts stop being a staffing question.",
        ],
      },
      {
        heading: "The Platform",
        takeaway: "A Raspberry Pi runs ROS2 and does the thinking. A microcontroller underneath handles motors, encoders and odometry in real time.",
        body: [
          "Four-wheel skid-steer on a 310 x 256 mm chassis with 130 mm wheels. A Raspberry Pi runs ROS2. An Arduino Uno Rev3 sits underneath it and does the real-time work: motor control, encoder counting, and the odometry stream. An RPLIDAR A1M8 handles SLAM and obstacle avoidance at roughly 8 to 12 m range, and the barcode camera rides on a mast so it can see up the racking.",
          "The Uno is the only microcontroller in the first build. That matters more than it sounds like it should: the first decision below is entirely a consequence of it.",
        ],
        // images: [2],
      },
      {
        heading: "Decision 1: The Encoder Spec Was Impossible",
        takeaway: "The vendor spec needed four interrupt pins and the chip has two. I caught it before it could quietly corrupt the map.",
        body: [
          "The vendor spec implied 4x quadrature decoding, which means catching every edge on both channels of both wheel encoders: four interrupt pins. The ATmega328P has two. Not a tuning problem, not a firmware problem, just not physically possible on this chip. I redesigned for 2x decoding, one interrupt per encoder, and recalculated the odometry constant to 0.62 mm per count.",
          "Catching it before navigation tuning was the whole point. A wrong odometry constant does not fail loudly. The robot still drives, the stack still runs, the map just quietly comes out wrong and you spend a week blaming the LIDAR.",
        ],
      },
      {
        heading: "Decision 2: Sizing the Fuse to Fail First",
        takeaway: "Dropped the fuse from 40 A to 20 A, so an overcurrent shows up as a blown fuse instead of a silent battery cutout.",
        body: [
          "Worst case on this platform is all four motors stalled at once, which pulls 12.8 A. I sized the protection around that number and dropped the fuse from 40 A to 20 A. A 40 A fuse sat above the BMS cutoff, so in a real overcurrent event the battery management system would trip first.",
          "That is the wrong failure. A blown fuse is obvious: you see it, you swap it, you know exactly what happened. A BMS cutout looks like the robot died for no reason, and you go hunting through firmware and wiring for a fault that was never there. I would rather lose a fuse than lose an afternoon.",
        ],
        // images: [3],
      },
      {
        heading: "Decision 3: A Serial Link That Fails Safe",
        takeaway: "If the microcontroller stops hearing from the Pi for 500 ms, it stops the motors on its own.",
        body: [
          "The Pi and the Uno talk over serial with framed motor commands, so a partial or garbled message is rejected instead of half-executed. Odometry comes back the other way at 20 Hz, fast enough for the navigation stack without saturating the link.",
          "The part I care about most is the watchdog. The Pi runs a full Linux userspace and ROS2, and things on that side can hang, crash, or get scheduled out. None of that should end with a robot still driving toward a rack, especially one that is supposed to run at night with nobody around to hit a stop button.",
        ],
      },
      {
        heading: "Decision 4: One Board Instead of a Wiring Nest",
        takeaway: "Designed a 4-layer board in KiCad that replaces four driver modules, the Uno, the buck converter and the loose wiring. Two board-killing footprint bugs were caught before ordering.",
        body: [
          "Getting it driving took four BTS7960 motor driver modules, the Uno, a buck converter, an inline fuse, an e-stop, and a nest of jumper wires that did not fit on the deck. Every loose jumper on a robot that drives over a warehouse floor is a fault waiting to happen. So I designed one 116 x 84 mm, 4-layer board to replace all of it.",
          "A Raspberry Pi Pico 2 takes over from the Uno. It can interrupt on any pin, so every encoder channel gets its own and the two-interrupt ceiling from Decision 1 goes away. Each wheel gets a TI DRV8874 driver limited to about 2.5 A, which drops the four-motor stall case from 12.8 A to about 10 A and lets the fuse come down to 15 A. A 6 A TI buck converter feeds the Pi 5 over USB-C. The e-stop cuts motor power only, so hitting it stops the wheels without rebooting the Pi.",
          "Each copper layer has one job: parts and signals on top, solid ground directly beneath so every signal has its return path under it, a full 12 V motor power plane behind the e-stop, and a bottom layer for crossings. That matters with a buck converter and four motor drivers switching fast on one small board.",
          "Two bugs were caught before ordering. The XT60 footprint had battery polarity reversed, which would have blown the fuse on first plug-in. The inductor footprint matched no real part that could carry the current, so I moved to a Coilcraft XAL7030 rated for 10 A. DRC is clean and the board matches the schematic part for part: 128 parts, 88 nets.",
          "Five boards are going to JLCPCB, two of them assembled. It is not proven until it is on the bench, and first boards usually need a fix or two. That is why I am ordering five.",
        ],
        images: [0, 1],
        imageAspect: "4 / 3",
      },
      {
        heading: "What Went Wrong",
        takeaway: "Most of the schedule has gone to finding hardware defects, and one problem is still open: a taller camera mast makes the robot worse to drive.",
        body: [
          "The chassis shipped with misaligned motor inserts and the wrong bearings, so the first real task was sourcing replacements instead of building. Odometry drift was a persistent fight tied to the encoder rework, until I wrote firmware to correct it across all four drive motors. Five hardware and spec defects have been diagnosed so far.",
          "The mast is an open problem. Product goes up to 22 ft, so a ground robot is always reaching. Raising the camera to see more of the racking also raised the center of gravity and made the robot worse to drive. I have not solved that tradeoff yet, and I am not going to pretend a taller robot with a heavier top is fine.",
        ],
        // images: [5],
      },
      {
        heading: "Where It Stands and What Is Next",
        takeaway: "It drives and the LIDAR is verified. Mapping, barcode reading and the dashboard are not built yet.",
        body: [
          "Bring-up is done: the power system, the Pi-to-Uno link and the drive firmware are running the robot, and the LIDAR publishes clean scan geometry at about 7 Hz. The custom drive board gets brought up on the bench before it goes anywhere near the robot. Calling this a working inventory robot today would be a lie. Calling it a working robot is fair.",
          "Next is SLAM on the real warehouse floor, then the barcode pipeline, which is messier than it sounds: labels mix Code 39 and Code 128, some SKUs carry GTINs and others Payless Decor's own numbers, and one scan can mean a single unit or a box of 6. Then the dashboard, the point where it stops being a robot and starts being an inventory system.",
          "I also want to find out whether this works as a product beyond one building. Payless Decor is enough to build against and not enough to know if it generalizes.",
          "Longer term, I think the answer is a drone. The top rack levels are where people need ladders today and where a ground robot struggles to see, and every inch of mast makes it more top-heavy. A drone gets height for free, at the cost of problems I have not solved: flying indoors without GPS, staying clear of racking and forklifts, flight time for a 39K sq ft floor, and holding steady long enough to read a barcode. The barcode pipeline and dashboard carry over either way. This is early research, not a plan.",
        ],
        // images: [4, 6],
        // videos: [
        //   { src: "/warehouse-robot-imgs/lidar-scan.mp4", label: "LIDAR SCAN", type: "video/mp4" },
        //   { src: "/warehouse-robot-imgs/teleop.mp4", label: "TELEOP TEST", type: "video/mp4" },
        // ],
      },
    ],
  },
];

export const RESUME_PDF_URL = "/resume.pdf";

export const PITCH = "Electrical engineering student building at the intersection of defense tech, hardware, and product.";

// Headline numbers on the About page. Each one is backed by a project card or the resume.
// High-score table on the About page. Lead with outcomes and scale, strongest first.
export const STATS = [
  { value: "$50M", label: "Deposit target",            note: "Bank product I proposed and led as PM" },
  { value: "3x",   label: "Daily users and retention", note: "Pro Football Focus launch, as Head PM" },
  { value: "$4.4M", label: "Inventory to count",       note: "Warehouse robot for a real customer" },
  { value: "3",    label: "DARPA programs",            note: "Research I lead at Michigan Defense Tech" },
  { value: "3.91", label: "Major GPA",                 note: "Electrical Engineering" },
];

// Mirrors the Skills line on the resume
export const SKILLS = [
  { group: "HARDWARE", items: ["Circuit design","PCB schematic capture & layout","Fuse sizing","Soldering & crimping","BLDC motor drivetrains","Hardware bring-up & fault isolation","Sensor integration (LIDAR, ultrasonic, IMU, camera)","UART & I2C","Oscilloscope","Multimeter","3D printing"] },
  { group: "SOFTWARE & TOOLS", items: ["C++","Python","MATLAB","LTspice","Altium","KiCad","ROS2","Arduino","Raspberry Pi","Onshape (CAD)","Linux","Git","TypeScript","React"] },
];

export const HOBBIES = ["Vinyls","Backpacking","Basketball","Golf","Video Production","App Dev"];

export const TOP_FILMS = [
  {
    title: "Reservoir Dogs", year: 1992, rating: 4, director: "Tarantino",
    poster: "/media/film-reservoir-dogs.jpg",
  },
  {
    title: "City of God", year: 2002, rating: 5, director: "Meirelles",
    poster: "/media/film-city-of-god.jpg",
  },
  {
    title: "The Prestige", year: 2006, rating: 4.5, director: "Nolan",
    poster: "/media/film-the-prestige.jpg",
  },
  {
    title: "Memento", year: 2000, rating: 5, director: "Nolan",
    poster: "/media/film-memento.jpg",
  },
  {
    title: "Mulholland Drive", year: 2001, rating: 4.5, director: "Lynch",
    poster: "/media/film-mulholland-drive.jpg",
  },
];

export const TOP_ARTISTS = [
  {
    name: "Kanye West", genre: "Hip-Hop / Rap",
    image: "/media/artist-kanye-west.jpg",
    gradient: "linear-gradient(135deg, #1a0533 0%, #4a1060 100%)",
  },
  {
    name: "The Smiths", genre: "Indie / Post-Punk",
    image: "/media/artist-the-smiths.jpg",
    gradient: "linear-gradient(135deg, #0f2010 0%, #2d5a1b 100%)",
  },
  {
    name: "Chris Stussy", genre: "Deep House / Techno",
    image: null,
    gradient: "linear-gradient(135deg, #001233 0%, #023e8a 100%)",
  },
  {
    name: "Nine Vicious", genre: "Experimental Rap",
    image: "/media/artist-nine-vicious.jpg",
    gradient: "linear-gradient(135deg, #1a0010 0%, #6b0020 100%)",
  },
  {
    name: "Pz'", genre: "Experimental Rap",
    image: null,
    gradient: "linear-gradient(135deg, #001a1a 0%, #005f5f 100%)",
  },
];

export const CONTACT_LINKS = [
  { label:"EMAIL",    href:"mailto:jedrose@umich.edu",                display:"jedrose@umich.edu",          icon:"✉" },
  { label:"LINKEDIN", href:"https://www.linkedin.com/in/jedroseman/", display:"linkedin.com/in/jedroseman", icon:"in" },
  { label:"GITHUB",   href:"https://github.com/jedrose",             display:"github.com/jedrose",         icon:"{}" },
  { label:"PHONE",    href:"tel:4044011077",                         display:"404.401.1077",               icon:"☏" },
];