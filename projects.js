// Project content for project.html. Each entry is one project page.
// Generated from the same source as the cards on index.html: keep them in sync.
window.PROJECTS = [
 {
  "slug": "argo-hud",
  "section": "work",
  "wide": true,
  "flip": false,
  "cats": "xr",
  "title": "Heads-up interface for DigiLens ARGO smart glasses",
  "meta": "TAMIZH R&D · 2026 · Smart glasses",
  "short": "Smart-glasses interface flows designed in Figma and built in Unity for a 480 × 480 monochrome green display, then tested on the real device.",
  "coverAlt": "Green heads-up interface text glowing inside a smart-glasses lens",
  "org": "TAMIZH Research & Development",
  "role": "XR Design Engineer",
  "period": "Jun 2026 — Present",
  "place": "Chennai",
  "tags": [
   "Figma",
   "Unity",
   "C#",
   "OpenXR",
   "STM32",
   "Rubik Pi 3",
   "Android / ADB"
  ],
  "summary": "I design and build the interface for DigiLens ARGO smart glasses: a 480 × 480 monochrome green display that sits in front of the wearer's eye. Each flow goes from Figma to Unity and is tested on the glasses themselves.",
  "highlights": [
   [
    "480 × 480",
    "pixel display, monochrome green"
   ],
   [
    "On-device",
    "every animation and interaction tested on the glasses"
   ]
  ],
  "sections": [
   {
    "title": "Designing for a tiny display",
    "body": [
     "Everything has to read at a glance, in one colour, on a small see-through screen. I designed the interface flows in Figma, then implemented the UI components in Unity: animations, panel transitions, scrolling, button interactions, typography and audio feedback."
    ]
   },
   {
    "title": "Making it work on real hardware",
    "bullets": [
     "Validated the interfaces on the ARGO glasses and on a projector-based prototype.",
     "Tested camera and sensor data workflows with STM32 and an OIS camera, checking outputs through Android Logcat and TCP-based Unity integration.",
     "Investigated device-level issues across ARGO and Rubik Pi 3: profiling, Android OS flashing, GPU/OpenCL compatibility, display flicker and OpenXR runtime compatibility.",
     "Evaluated Bluetooth and Wi-Fi camera-frame transfer, measuring frame counts and battery usage, and documented the results."
    ]
   }
  ],
  "media": [
   {
    "type": "video",
    "src": "assets/projects/argo-hud/hud.mp4",
    "poster": "assets/projects/argo-hud/hud.jpg",
    "caption": "The interface running on the glasses: guiding the wearer to a location, connecting, locking on and syncing.",
    "audio": true,
    "w": 400,
    "h": 320
   }
  ],
  "cover": "assets/projects/argo-hud/cover.jpg",
  "coverSize": [
   478,
   299
  ],
  "specs": []
 },
 {
  "slug": "ncert-ar",
  "section": "work",
  "wide": true,
  "flip": true,
  "cats": "xr",
  "title": "AR learning modules for NCERT textbooks",
  "meta": "Akcero Software · 2026 · Educational AR",
  "short": "Interactive AR lessons that bring textbook pages to life on Android, plus an asset pipeline that made the app 82% smaller.",
  "coverAlt": "A 3D sunflower standing on an open science textbook in augmented reality",
  "org": "Akcero Software",
  "role": "AR Developer Intern",
  "period": "Feb — May 2026",
  "place": "Hyderabad",
  "tags": [
   "Unity",
   "C#",
   "AR Foundation",
   "Vuforia",
   "Unity Addressables",
   "Firebase"
  ],
  "summary": "Students point a phone at a page in their NCERT textbook and the lesson appears in 3D. I built these AR modules in Unity and re-engineered how their 3D content is delivered, so the app stays light enough for everyday Android phones.",
  "highlights": [
   [
    "−82%",
    "Android app size, from 238 MB to 43 MB"
   ]
  ],
  "sections": [
   {
    "title": "Lessons that jump off the page",
    "body": [
     "I developed interactive AR learning modules for NCERT textbook content using Unity, C#, AR Foundation and Vuforia, bringing educational 3D models into the phone's camera view.",
     "Marker-based tracking with Vuforia Extended Tracking keeps the 3D content in place even when the page briefly leaves the camera's view."
    ]
   },
   {
    "title": "Making the app 82% lighter",
    "body": [
     "With every 3D model packed inside, the Android app weighed 238 MB. I designed an asset-delivery workflow using Unity Addressables and Firebase-hosted content, so models are fetched when a lesson needs them. The package dropped to 43 MB."
    ]
   },
   {
    "title": "Testing",
    "bullets": [
     "Tested content loading, tracking behaviour and asset delivery on supported Android devices to validate the learning experience and the lightweight deployment."
    ]
   }
  ],
  "media": [
   {
    "type": "video",
    "src": "assets/projects/ncert-ar/photosynthesis.mp4",
    "poster": "assets/projects/ncert-ar/photosynthesis.jpg",
    "caption": "A photosynthesis lesson: moving the phone towards the textbook page, the page is recognised and a 3D plant pops up on it.",
    "audio": false,
    "w": 382,
    "h": 848
   }
  ],
  "cover": "assets/projects/ncert-ar/cover.jpg",
  "coverSize": [
   1200,
   750
  ],
  "specs": []
 },
 {
  "slug": "automobile-xr",
  "section": "work",
  "wide": true,
  "flip": false,
  "cats": "xr",
  "title": "Automobile XR application",
  "meta": "Satori XR · 2025 · Automotive XR",
  "short": "Interactive 3D vehicle models in AR, so people can explore a scooter part by part in their own space.",
  "coverAlt": "A red and black TVS Ntorq 125 scooter placed on a tiled floor in augmented reality",
  "org": "Satori XR",
  "role": "XR Developer Intern",
  "period": "Jan — Feb 2025",
  "place": "Chennai",
  "tags": [
   "Unity",
   "C#",
   "ARCore",
   "AR / VR"
  ],
  "summary": "At Satori XR I worked on an automobile XR application in Unity and C#: interactive 3D vehicles that people can place in a real room and explore component by component.",
  "highlights": [],
  "sections": [
   {
    "title": "What I did",
    "bullets": [
     "Developed the application in Unity and C#, integrating interactive 3D vehicle models into immersive AR/VR experiences.",
     "Implemented interactive application logic and user-interface components.",
     "Worked with Google ARCore for mobile augmented reality.",
     "Tested AR/VR functionality to improve interaction with, and visualisation of, automotive components.",
     "Supported optimisation and deployment to mobile and immersive platforms."
    ]
   }
  ],
  "media": [
   {
    "type": "image",
    "src": "assets/projects/automobile-xr/ntorq-ar.jpg",
    "caption": "A TVS Ntorq 125 placed on the floor in AR, with hotspots to explore the chassis and engine.",
    "alt": "A TVS Ntorq 125 placed on the floor in AR, with hotspots to explore the chassis and engine.",
    "w": 1295,
    "h": 911
   }
  ],
  "cover": "assets/projects/automobile-xr/cover.jpg",
  "coverSize": [
   1235,
   772
  ],
  "specs": []
 },
 {
  "slug": "vr-ev",
  "section": "project",
  "wide": true,
  "flip": false,
  "cats": "xr eng",
  "title": "VR-teleoperated electric two-wheeler with anti-lock braking",
  "meta": "Final-year project · 2025 — 2026 · VR + EV",
  "short": "Drive an electric two-wheeler remotely through a VR headset, with an adaptive ABS controlling the brakes. Winner of the Best Project Award.",
  "coverAlt": "Professors and the project team examining the electric two-wheeler during the evaluation",
  "status": "Research paper in progress",
  "org": "College of Engineering, Guindy",
  "role": "Final-year project",
  "period": "Jul 2025 — Apr 2026",
  "place": "Chennai",
  "tags": [
   "VR",
   "Teleoperation",
   "ABS control",
   "Electric vehicles"
  ],
  "summary": "A virtual-reality teleoperation system for an electric two-wheeler. The operator drives the vehicle remotely with an immersive first-person view, while an adaptive anti-lock braking system regulates brake pressure on the fly.",
  "highlights": [
   [
    "Best Project",
    "Award, Department of Electrical & Electronics Engineering, CEG"
   ]
  ],
  "sections": [
   {
    "title": "How it works",
    "body": [
     "Instead of sitting on the vehicle, the operator wears a VR headset and controls it remotely from a first-person view.",
     "An adaptive ABS control system regulates brake pressure dynamically, so braking stays controlled without the wheels locking."
    ]
   },
   {
    "title": "Outcome",
    "body": [
     "The project won the Best Project Award in the Department of Electrical and Electronics Engineering.",
     "A research paper on this work is in progress."
    ]
   }
  ],
  "media": [
   {
    "type": "video",
    "src": "assets/projects/vr-ev/evaluation.mp4",
    "poster": "assets/projects/vr-ev/evaluation.jpg",
    "caption": "Project evaluation with the professors: walking the panel through the system, then running the vehicle.",
    "audio": true,
    "w": 854,
    "h": 480
   },
   {
    "type": "image",
    "src": "assets/projects/vr-ev/vehicle.jpg",
    "caption": "The VR-teleoperated electric two-wheeler, ready for a remote test run.",
    "alt": "The VR-teleoperated electric two-wheeler, ready for a remote test run.",
    "w": 690,
    "h": 431
   }
  ],
  "cover": "assets/projects/vr-ev/cover.jpg",
  "coverSize": [
   1152,
   720
  ],
  "specs": []
 },
 {
  "slug": "atm",
  "section": "project",
  "wide": true,
  "flip": true,
  "cats": "xr",
  "title": "Artificial Time Machine (A.T.M)",
  "meta": "Research lead · 2024 — 2025 · Spatial computing",
  "short": "An XR system that keeps capturing real spaces, so people can step back into past moments in 3D, as themselves rather than avatars.",
  "coverAlt": "A student wearing a Meta Quest headset at a crowded project exhibition",
  "status": "Research paper in progress",
  "org": "Research project",
  "role": "Research lead",
  "period": "Oct 2024 — Sep 2025",
  "place": "Chennai",
  "tags": [
   "XR",
   "3D reconstruction",
   "Meta Quest",
   "Unity",
   "Research"
  ],
  "summary": "Many people find avatar-based Metaverse experiences unnatural. I led a research team that built the Artificial Time Machine: an XR system that continuously captures and reconstructs real-world environments over time, so people appear as themselves.",
  "highlights": [
   [
    "6 cameras",
    "capture people and places in real time"
   ]
  ],
  "sections": [
   {
    "title": "The idea",
    "body": [
     "The Metaverse struggles with adoption partly because avatars feel unnatural. A.T.M takes a different route: a 6-camera setup captures people in real time for authentic, life-like representation instead of avatars."
    ]
   },
   {
    "title": "Exploring time in 3D",
    "body": [
     "Users can explore past events in a 3D spatiotemporal framework, revisiting earlier moments as if they were there. This enables immersive monitoring, activity analysis and realistic human representation, for better situational awareness and engagement.",
     "The experience runs in both VR and AR on a Meta Quest headset."
    ]
   },
   {
    "title": "My role",
    "bullets": [
     "Led the research team behind the system.",
     "Presented it at a project exhibition, where visitors tried the experience in VR."
    ]
   },
   {
    "title": "What's next",
    "body": [
     "A research paper on A.T.M is in progress."
    ]
   }
  ],
  "media": [
   {
    "type": "video",
    "src": "assets/projects/atm/vr-reconstruction.mp4",
    "poster": "assets/projects/atm/vr-reconstruction.jpg",
    "caption": "Inside the VR experience on a Meta Quest: captured views of the exhibition hall placed around the viewer.",
    "audio": true,
    "w": 848,
    "h": 478
   },
   {
    "type": "video",
    "src": "assets/projects/atm/capture.mp4",
    "poster": "assets/projects/atm/capture.jpg",
    "caption": "The A.T.M AR app running in passthrough on the headset.",
    "audio": true,
    "w": 848,
    "h": 478
   },
   {
    "type": "image",
    "src": "assets/projects/atm/expo-demo.jpg",
    "caption": "A visitor trying A.T.M in VR at the exhibition.",
    "alt": "A visitor trying A.T.M in VR at the exhibition.",
    "w": 1280,
    "h": 853
   },
   {
    "type": "image",
    "src": "assets/projects/atm/team.jpg",
    "caption": "The A.T.M team with the demo setup and project poster.",
    "alt": "The A.T.M team with the demo setup and project poster.",
    "w": 1280,
    "h": 733
   },
   {
    "type": "image",
    "src": "assets/projects/atm/wrist-controller.jpg",
    "caption": "A 3D-printed wrist-worn prototype built during the project.",
    "alt": "A 3D-printed wrist-worn prototype built during the project.",
    "w": 960,
    "h": 700
   },
   {
    "type": "image",
    "src": "assets/projects/atm/pcb.jpg",
    "caption": "A custom PCB made for the project's electronics.",
    "alt": "A custom PCB made for the project's electronics.",
    "w": 480,
    "h": 590
   }
  ],
  "cover": "assets/projects/atm/cover.jpg",
  "coverSize": [
   800,
   500
  ],
  "specs": []
 },
 {
  "slug": "autoscope",
  "section": "project",
  "half": true,
  "wide": false,
  "flip": false,
  "cats": "xr",
  "title": "AutoScope AR",
  "meta": "2024 — 2025 · Mobile AR",
  "short": "Pick a vehicle, walk around it in a 3D garage, then switch to AR and park it in the real world.",
  "coverAlt": "A green sports car in a virtual 3D garage",
  "org": "",
  "role": "Design & development",
  "period": "Dec 2024 — Jan 2025",
  "place": "Chennai",
  "tags": [
   "Unity",
   "ARCore",
   "C#"
  ],
  "summary": "An augmented-reality vehicle visualiser. Users pick a vehicle, inspect a high-fidelity model in a 3D garage, then flip to AR mode to see it in their own surroundings.",
  "highlights": [],
  "sections": [
   {
    "title": "What it does",
    "bullets": [
     "Explore high-fidelity vehicle models in both 3D and AR modes.",
     "Switch between 3D and AR with a single toggle.",
     "Intuitive UI navigation, interactive controls and immersive audio feedback."
    ]
   },
   {
    "title": "How it's built",
    "body": [
     "All interaction logic and functionality is written in C# in Unity, with ARCore for augmented reality. I integrated optimised 3D assets and environments so it runs smoothly on a phone."
    ]
   }
  ],
  "media": [
   {
    "type": "video",
    "src": "assets/projects/autoscope/walkthrough.mp4",
    "poster": "assets/projects/autoscope/walkthrough.jpg",
    "caption": "Walkthrough: choosing a vehicle, exploring it in the 3D garage, then placing it in AR.",
    "audio": true,
    "w": 864,
    "h": 388
   },
   {
    "type": "image",
    "src": "assets/projects/autoscope/ar-mode.jpg",
    "caption": "AR mode: an electric pickup placed on the pavement outside, with the 3D/AR toggle on the right.",
    "alt": "AR mode: an electric pickup placed on the pavement outside, with the 3D/AR toggle on the right.",
    "w": 864,
    "h": 388
   },
   {
    "type": "image",
    "src": "assets/projects/autoscope/menu.jpg",
    "caption": "The home screen.",
    "alt": "The home screen.",
    "w": 480,
    "h": 215
   }
  ],
  "cover": "assets/projects/autoscope/cover.jpg",
  "coverSize": [
   576,
   360
  ],
  "specs": []
 },
 {
  "slug": "electrolearn",
  "section": "project",
  "half": true,
  "wide": false,
  "flip": false,
  "cats": "xr",
  "title": "ElectroLearn VR",
  "meta": "Educational VR · 2024",
  "short": "A VR garage where students walk around electric scooters, induction motors and DC motors to see how they're built.",
  "coverAlt": "A low-poly night scene outside a garage with ElectroLearn VR instructions",
  "org": "Course final project",
  "role": "Design & development",
  "period": "Oct — Dec 2024",
  "place": "Chennai",
  "tags": [
   "VR",
   "Unity",
   "EdTech"
  ],
  "summary": "A virtual-reality learning space for electrical engineering. Students walk into a garage and explore electric scooters, induction motors and DC motors up close, with every part labelled.",
  "highlights": [],
  "sections": [
   {
    "title": "Inside the experience",
    "body": [
     "The scene opens outside a garage. An arrow guides you in, and you open the door by tilting your head. Inside, exploded models of a DC motor, an induction motor and an electric scooter show parts such as the rotor shaft, ball bearings, armature winding and shock absorber."
    ]
   },
   {
    "title": "Built for phones",
    "body": [
     "It runs as phone-based VR in a split-screen stereo view. Interaction is hands-free: you look at objects and tilt your head."
    ]
   }
  ],
  "media": [
   {
    "type": "video",
    "src": "assets/projects/electrolearn/walkthrough.mp4",
    "poster": "assets/projects/electrolearn/walkthrough.jpg",
    "caption": "Exploring the motor and scooter parts inside the garage (one eye of the stereo view).",
    "audio": true,
    "w": 380,
    "h": 380
   },
   {
    "type": "image",
    "src": "assets/projects/electrolearn/garage-scene.jpg",
    "caption": "The start scene in Unity, with on-screen instructions.",
    "alt": "The start scene in Unity, with on-screen instructions.",
    "w": 1280,
    "h": 594
   }
  ],
  "cover": "assets/projects/electrolearn/cover.jpg",
  "coverSize": [
   950,
   594
  ],
  "specs": []
 },
 {
  "slug": "solenix",
  "section": "project",
  "wide": false,
  "flip": false,
  "cats": "eng",
  "title": "Solenix IC: Power Pulse",
  "meta": "2023 — 24 · Electromechanical",
  "short": "An internal-combustion engine assisted by a solenoid actuator, from coil design and COMSOL simulation to a working build.",
  "coverAlt": "A student team standing behind an engine connected to electronics",
  "org": "Student project",
  "role": "Coil design & simulation",
  "period": "Nov 2023 — Mar 2024",
  "place": "Chennai",
  "tags": [
   "COMSOL",
   "Coil design",
   "Simulation",
   "IC engines"
  ],
  "summary": "An electrically assisted internal-combustion engine. A solenoid-based actuation system adds electrical assistance to a conventional engine. I worked on the coil design and the COMSOL simulations used to analyse its performance and efficiency.",
  "highlights": [],
  "sections": [
   {
    "title": "From simulation to hardware",
    "body": [
     "We designed the solenoid coil and simulated its magnetic field in COMSOL Multiphysics to analyse performance and efficiency before building it. The coil was then built and integrated with the engine."
    ]
   }
  ],
  "media": [
   {
    "type": "image",
    "src": "assets/projects/solenix/team.jpg",
    "caption": "The team with the solenoid-assisted engine at the exhibition.",
    "alt": "The team with the solenoid-assisted engine at the exhibition.",
    "w": 1280,
    "h": 613
   },
   {
    "type": "image",
    "src": "assets/projects/solenix/flux-simulation.jpg",
    "caption": "COMSOL simulation of the solenoid's magnetic flux density.",
    "alt": "COMSOL simulation of the solenoid's magnetic flux density.",
    "w": 810,
    "h": 420
   },
   {
    "type": "image",
    "src": "assets/projects/solenix/coil.jpg",
    "caption": "The solenoid coil.",
    "alt": "The solenoid coil.",
    "w": 760,
    "h": 760
   }
  ],
  "cover": "assets/projects/solenix/cover.jpg",
  "coverSize": [
   800,
   500
  ],
  "specs": []
 },
 {
  "slug": "scavengex",
  "section": "project",
  "wide": false,
  "flip": false,
  "cats": "eng",
  "title": "ScavengeX Bot",
  "meta": "SINGORISON · 2023 · Robotics",
  "short": "A semi-automatic robot that cleans sewer lines so people don't have to go into manholes. Finalist at KPIT Sparkle 2023.",
  "coverAlt": "The ScavengeX robot on display next to its specification card",
  "org": "SINGORISON",
  "role": "Electronics Intern",
  "period": "Dec 2022 — Jun 2023",
  "place": "Chennai",
  "tags": [
   "Electronics",
   "Control systems",
   "Robotics"
  ],
  "summary": "ScavengeX is a semi-automatic robot that cleans both horizontal and vertical sewer lines without manual intervention, to prevent manual-scavenging deaths. I worked on its electronics and control systems.",
  "highlights": [
   [
    "Finalist",
    "KPIT Sparkle 2023"
   ]
  ],
  "specs": [
   [
    "Height",
    "1500 mm (5 ft)"
   ],
   [
    "Weight",
    "80 kg"
   ],
   [
    "Lifting capacity",
    "25 kg"
   ],
   [
    "Lifting volume",
    "22 L"
   ],
   [
    "Cleaning depth",
    "up to 6 m"
   ],
   [
    "Diameter",
    "up to 1200 mm"
   ],
   [
    "Cycle time",
    "7 min"
   ]
  ],
  "sections": [
   {
    "title": "Why it matters",
    "body": [
     "Manual scavenging, sending people into manholes to clean them, is dangerous and often fatal. ScavengeX is built to do that work without anyone going in."
    ]
   },
   {
    "title": "My part",
    "bullets": [
     "Worked on the electronics and control-system aspects of the robot.",
     "Supported the development of a technology-based approach to hazardous manhole cleaning.",
     "Contributed to the project that reached the finals of KPIT Sparkle 2023."
    ]
   }
  ],
  "media": [
   {
    "type": "image",
    "src": "assets/projects/scavengex/robot.jpg",
    "caption": "ScavengeX on display with its specification card.",
    "alt": "ScavengeX on display with its specification card.",
    "w": 540,
    "h": 800
   },
   {
    "type": "image",
    "src": "assets/projects/scavengex/clamshell.jpg",
    "caption": "The clamshell grab mechanism.",
    "alt": "The clamshell grab mechanism.",
    "w": 360,
    "h": 480
   }
  ],
  "cover": "assets/projects/scavengex/cover.jpg",
  "coverSize": [
   1200,
   750
  ]
 },
 {
  "slug": "fibre",
  "section": "project",
  "wide": false,
  "flip": false,
  "cats": "eng",
  "title": "Field distribution in single-mode vs 8-corner photonic crystal fibre",
  "meta": "Birla Cable · 2025 · Simulation",
  "short": "Finite-element simulation in COMSOL comparing how light is guided in a standard fibre and a photonic crystal fibre.",
  "coverAlt": "A 3D plot of an optical fibre's electric field, peaking sharply at the core",
  "org": "Birla Cable Limited",
  "role": "Project Intern",
  "period": "Jun — Jul 2025",
  "place": "Rewa, Madhya Pradesh",
  "tags": [
   "COMSOL",
   "FEM",
   "Optics"
  ],
  "summary": "During my internship at Birla Cable I studied optical-fibre structures and their electromagnetic behaviour, and ran finite-element simulations in COMSOL Multiphysics comparing a single-mode fibre (SMF) with an eight-corner photonic crystal fibre (PCF).",
  "highlights": [
   [
    "1.449",
    "effective mode index of the simulated guided mode"
   ]
  ],
  "sections": [
   {
    "title": "The study",
    "body": [
     "Simulation-Based Analysis of Field Distribution in Single-Mode Optical Fiber and 8-Corner Photonic Crystal Fiber using COMSOL Multiphysics.",
     "I modelled the fibre geometries, meshed them and solved for the electric field of the guided mode, applying electrical-engineering fundamentals to an optical-communication problem."
    ]
   },
   {
    "title": "Also at Birla Cable",
    "body": [
     "Gained practical exposure to optical-fibre manufacturing processes and industrial plant power systems."
    ]
   }
  ],
  "media": [
   {
    "type": "image",
    "src": "assets/projects/fibre/field-norm.jpg",
    "caption": "Electric field norm of the guided mode: the energy is concentrated in the core.",
    "alt": "Electric field norm of the guided mode: the energy is concentrated in the core.",
    "w": 918,
    "h": 595
   },
   {
    "type": "image",
    "src": "assets/projects/fibre/pcf-geometry.jpg",
    "caption": "Photonic crystal fibre geometry: the air-hole lattice around the core.",
    "alt": "Photonic crystal fibre geometry: the air-hole lattice around the core.",
    "w": 800,
    "h": 530
   },
   {
    "type": "image",
    "src": "assets/projects/fibre/mesh.jpg",
    "caption": "Finite-element mesh of the fibre cross-section, finer at the core.",
    "alt": "Finite-element mesh of the fibre cross-section, finer at the core.",
    "w": 1068,
    "h": 642
   }
  ],
  "cover": "assets/projects/fibre/cover.jpg",
  "coverSize": [
   810,
   506
  ],
  "specs": []
 }
];
