/*
  ============================================================
  GOBIND SINGH — PORTFOLIO CONTENT
  ============================================================
  This is the ONLY file you need to edit to change the website.
  See README.md for step-by-step instructions.

  Rules:
  - Text goes inside "double quotes".
  - Every item in a list ends with a comma, except the last one.
  - Media paths are relative to the site, e.g. "assets/images/orient/2.jpg"

  Media types you can use in a project's "media" list:
    { type: "image",   src: "assets/images/orient/1.jpg", caption: "..." }
    { type: "video",   src: "assets/videos/orient-demo.mp4", caption: "..." }   (keep under 25 MB)
    { type: "youtube", id: "dQw4w9WgXcQ", caption: "..." }                     (the code after watch?v=)
    { type: "model",   src: "assets/models/orient.glb", caption: "..." }        (3D, rotatable)
  ============================================================
*/

window.PORTFOLIO = {

  profile: {
    name: "Gobind Singh",
    title: "Mechatronics Engineer",
    avatar: "assets/images/profile/gobind.jpg",
    email: "gsingh2_be23@thapar.edu",
    linkedin: "https://linkedin.com/in/gobind-singh-75301a278",
    github: "https://github.com/gobind28-droid",
    resume: "",                               // e.g. "assets/Gobind-Singh-Resume.pdf"
    location: "Gurgaon, India",
    tagline: "I design robots, from the mechanism up to the control loop.",
    about: [
      "I'm a mechatronics engineering student at Thapar Institute of Engineering & Technology (class of 2027). I design mechanisms in CAD, build them, and tune the controllers that run them.",
      "My main project is Orient, a 3-DOF Stewart-style platform that balances a ball, which I've rebuilt three times. Each revision went after free play in the linkages, and the third has almost none left. I've also built a scaled-up bipedal robot, based on the open-source Open Duck Mini.",
      "I led the mechanical team at Team G-Force and, before that, the brakes department for Team Oorja's go-kart, which finished 6th nationally. I'm looking for master's programmes and roles in robotics and mechanical design."
    ],
    highlights: [
      { label: "Orient platform", value: "Rev C" },
      { label: "Settling response", value: "< 0.7 s" },
      { label: "Brake pedal load", value: "2000 N" },
      { label: "National karting", value: "6th" }
    ]
  },

  categories: ["All", "Robotics & Controls", "Legged Robots", "Vehicle Design", "Product Design"],

  projects: [
    {
      id: "orient",
      dwg: "GS-01",
      title: "Orient",
      subtitle: "3-DOF Stewart-style ball-balancing platform",
      category: "Robotics & Controls",
      status: "Completed",
      time: "2026",
      featured: true,
      summary: "A 3-DOF Stewart-style platform that tilts to keep a ball centred, using an overhead camera for feedback and a PID loop for control.",
      description: [
        "Orient is a 3-DOF Stewart-style parallel platform. Three servos around the base each drive a pair of arms, which push links up to a clear acrylic plate. A camera on the overhead arm tracks the ball, and a PID controller works out the plate tilt needed to bring it back to the setpoint and drives the servos to get there.",
        "I designed the base, servo mounts, linkages and camera arm in SolidWorks and 3D printed them. Most of the work went into the mechanism. Any free play in the linkages shows up as the ball wandering around the setpoint, because the controller commands an angle the plate doesn't actually reach. Each revision went after that slack.",
        "The photos and videos here are of Rev B, the second iteration."
      ],
      revisions: [
        { rev: "A", change: "First build: proof of concept for the platform and vision loop.", result: "Working balance; noticeable linkage slack." },
        { rev: "B", change: "Redesigned and scaled up the structure; reworked the linkage joints and added the overhead camera arm. Full SolidWorks assembly of 24 parts: labelled 3D model and parts list below.", result: "About 85% less free play; stiffer frame. Shown in the photos and videos." },
        { rev: "C", change: "Third iteration: a new round base with the three servo mounts built in, replacing the base plate and separate motor brackets, and a revised plate joint. 17 parts, down from 24. Labelled 3D model and parts list below.", result: "Almost no free play left in the linkages.", current: true }
      ],
      specs: [
        "Configuration: 3-DOF parallel platform",
        "Actuation: 3 RDS3235 servos, each driving a pair of arms",
        "Feedback: overhead camera, vision-based ball tracking",
        "Control: PID on ball position",
        "Response time: under 0.7 s (MATLAB simulation)",
        "Platform: clear acrylic plate on 3D-printed base"
      ],
      link: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/orient-rev-c",
      boms: [
        { title: "Rev C parts list", link: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/orient-rev-c", items: [
          { no: 1, part: "Base with integrated servo mounts", qty: 1, note: "155 \u00d7 156 \u00d7 73 mm round pedestal with the three servo mounts built in (new)" },
          { no: 2, part: "Servo motor (RDS3235)", qty: 3, note: "Simplified model in CAD (same as Rev B)" },
          { no: 3, part: "Servo arm v2.1", qty: 6, note: "Two per servo, one on each side (same as Rev B)" },
          { no: 4, part: "Connecting link", qty: 3, note: "63 mm link from the servo arms up to the plate (same as Rev B)" },
          { no: 5, part: "Plate joint", qty: 3, note: "Revised clevis joining each link to the plate (changed)" },
          { no: 6, part: "Balancing plate", qty: 1, note: "200 mm disc, three M3 tabs, 3 mm sheet (same as Rev B)" }
        ] },
        { title: "Rev B parts list", link: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/orient-rev-b", items: [
            { no: 1, part: "Base plate", qty: 1, note: "271 \u00d7 317 mm base; raised centre mount carries the motor brackets" },
            { no: 2, part: "Motor bracket", qty: 3, note: "Holds one servo to the base" },
            { no: 3, part: "Servo motor", qty: 3, note: "RDS3235 digital servo (simplified model in CAD)" },
            { no: 4, part: "Servo arm v2.1", qty: 6, note: "Two per servo, one on each side" },
            { no: 5, part: "Connecting link", qty: 3, note: "63 mm link from the servo arms up to the plate" },
            { no: 6, part: "Plate joint", qty: 3, note: "Clevis joining each link to the balancing plate" },
            { no: 7, part: "Balancing plate", qty: 1, note: "200 mm disc, three M3 tabs; 3 mm sheet cut from DXF" },
            { no: 8, part: "Camera stand", qty: 1, note: "350 mm tapered stand for the overhead camera" },
            { no: 9, part: "Camera mount, head", qty: 1, note: "Outer end of the camera arm; camera sits underneath" },
            { no: 10, part: "Camera mount, arm", qty: 1, note: "Joins the camera head to the top of the stand" },
            { no: 11, part: "Camera module v2.1", qty: 1, note: "25 \u00d7 24 mm camera board" }
        ] }
      ],
      tags: ["SolidWorks", "MATLAB", "Simulink", "PID", "Computer vision", "3D printing"],
      learning: ["Backlash and its effect on control", "Parallel-mechanism kinematics", "PID tuning", "Vision-based feedback"],
      media: [
        { type: "image", src: "assets/images/orient/1.jpg", caption: "Orient Rev B with the overhead camera arm." },
        { type: "video", src: "assets/videos/orient-balance.mp4", poster: "assets/images/orient/poster-balance.jpg", caption: "Balancing: the platform brings the ball back to centre after it is disturbed." },
        { type: "video", src: "assets/videos/orient-tracking.mp4", poster: "assets/images/orient/poster-tracking.jpg", caption: "Vision loop: the camera feed on screen tracks the ball while the platform responds." },
        { type: "video", src: "assets/videos/orient-motion.mp4", poster: "assets/images/orient/poster-motion.jpg", caption: "Motion test of the platform." },
        { type: "video", src: "assets/videos/orient-calibration.mp4", poster: "assets/images/orient/poster-calibration.jpg", caption: "Working on Orient and calibrating it." },
        { type: "model", src: "assets/models/orient-c/assembly.glb", poster: "assets/cad/orient-c/00-assembly.jpg", orbit: "-55deg 65deg auto", caption: "Rev C final assembly, 17 parts. Numbered labels match the Rev C parts list below. Drag to rotate, scroll to zoom.", hotspots: [
          { no: 1, label: "Base with integrated servo mounts", pos: "-0.0604m 0.0000m 0.0290m", normal: "-0.790m 0.000m 0.613m" },
          { no: 2, label: "Servo motor (RDS3235)", pos: "0.0765m 0.0710m -0.0342m", normal: "0.977m 0.000m -0.212m" },
          { no: 3, label: "Servo arm v2.1", pos: "0.0070m 0.0634m 0.0955m", normal: "0.067m 0.000m 0.998m" },
          { no: 4, label: "Connecting link", pos: "-0.0982m 0.0703m -0.0693m", normal: "-0.884m 0.000m -0.468m" },
          { no: 5, label: "Plate joint", pos: "-0.1151m 0.1389m -0.0768m", normal: "-0.888m 0.000m -0.459m" },
          { no: 6, label: "Balancing plate", pos: "-0.0089m 0.1419m 0.1174m", normal: "-0.062m 0.000m 0.998m" }
        ] },
        { type: "model", src: "assets/models/orient-b/assembly.glb", poster: "assets/cad/orient-b/00-assembly.jpg", orbit: "-55deg 70deg 95%", caption: "Rev B final assembly, 24 parts. Numbered labels match the Rev B parts list below. Drag to rotate, scroll to zoom.", hotspots: [
          { no: 1, label: "Base plate", pos: "-0.0405m 0.0000m 0.1519m", normal: "-0.209m 0.000m 0.978m" },
          { no: 2, label: "Motor bracket", pos: "-0.0300m 0.0400m -0.0868m", normal: "-0.520m 0.000m -0.854m" },
          { no: 3, label: "Servo motor", pos: "0.0735m 0.0600m -0.0188m", normal: "0.969m 0.000m 0.247m" },
          { no: 4, label: "Servo arm v2.1", pos: "-0.0941m 0.0504m 0.0215m", normal: "-0.847m 0.000m 0.531m" },
          { no: 5, label: "Connecting link", pos: "-0.0040m 0.1011m -0.1495m", normal: "-0.036m 0.000m -0.999m" },
          { no: 6, label: "Plate joint", pos: "0.1207m 0.1211m 0.0235m", normal: "0.892m 0.000m 0.451m" },
          { no: 7, label: "Balancing plate", pos: "-0.0075m 0.1291m -0.1725m", normal: "-0.055m 0.000m -0.998m" },
          { no: 8, label: "Camera stand", pos: "-0.0030m 0.1560m 0.1627m", normal: "-0.015m 0.000m 1.000m" },
          { no: 9, label: "Camera mount, head", pos: "-0.0019m 0.3834m 0.0475m", normal: "-0.023m 0.000m 1.000m" },
          { no: 10, label: "Camera mount, arm", pos: "0.0000m 0.3560m 0.1500m", normal: "-0.000m 0.000m 1.000m" },
          { no: 11, label: "Camera module v2.1", pos: "0.0000m 0.3470m -0.0375m", normal: "-0.000m 0.000m -0.998m" }
        ] },
        { type: "image", src: "assets/cad/orient-b/07-balancing-plate-drawing.jpg", caption: "Rev B balancing plate (item 7): 200 mm disc with three M3 mounting tabs, drawn for cutting." },
        { type: "image", src: "assets/images/orient/4.jpg", caption: "Base assembly in SolidWorks: three servos, each with a pair of arms." },
        { type: "image", src: "assets/images/orient/5.jpg", caption: "Servo pairs and linkage arms, isometric view." },
        { type: "image", src: "assets/images/orient/6.jpg", caption: "Full assembly with the camera arm." },
        { type: "image", src: "assets/images/orient/2.jpg", caption: "On the bench during assembly, with all three servos fitted." },
        { type: "image", src: "assets/images/orient/3.jpg", caption: "Side view of the linkages and acrylic plate." },
        { type: "image", src: "assets/images/orient/7.jpg", caption: "Receiving certificates at TIET's Experiential Learning Centre." }
      ]
    },
    {
      id: "biped",
      dwg: "GS-02",
      title: "Bipedal robot",
      subtitle: "A scaled-up Open Duck Mini",
      category: "Legged Robots",
      status: "Completed",
      time: "Oct – 20 Nov 2026",
      summary: "A scaled-up bipedal walking robot, based on the open-source Open Duck Mini. We built the original first to learn from it.",
      description: [
        "We started by building the <a href=\"https://github.com/apirrone/Open_Duck_Mini\" target=\"_blank\" rel=\"noopener\">Open Duck Mini</a>, an open-source bipedal robot (the black one in the photos). It was our reference: building and running it showed us where its problems were before we committed to a design of our own.",
        "We then designed and built a scaled-up version (the blue one). We scaled the design up 1.3×, the largest size that keeps the joint torques within the servos' 30 kg·cm limit. I worked on the legs, hips and body in SolidWorks, and the parts were 3D printed and fitted with servos."
      ],
      specs: [
        "Reference design: Open Duck Mini (open source)",
        "Our version: scaled up 1.3×, redesigned in SolidWorks",
        "Scale limit: servo torque, 30 kg·cm",
        "Actuators: Feetech STS3215 serial bus servos",
        "Build: 3D-printed structure, TPU foot pads",
        "Height: 525 mm", "Servos: 14", "Parts: 46 (21 different)"
      ],
      link: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/biped",
      boms: [
        { title: "Parts list", link: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/biped", items: [
          { no: 1, part: "Head shell", qty: 1, note: "Outer head shell, 197 \u00d7 198 mm" },
          { no: 2, part: "Head roll mount", qty: 1, note: "Carries the head roll servo" },
          { no: 3, part: "Head yaw-to-roll bracket", qty: 1, note: "Joins the head yaw and roll axes" },
          { no: 4, part: "Head pitch-to-yaw bracket", qty: 1, note: "Joins the neck pitch and head yaw axes" },
          { no: 5, part: "Neck link", qty: 1, note: "Neck pitch link" },
          { no: 6, part: "Torso top cover", qty: 1, note: "Top of the torso shell" },
          { no: 7, part: "Torso front cover", qty: 1, note: "Front of the torso shell, with vents" },
          { no: 8, part: "Back cover", qty: 1, note: "Back of the torso shell" },
          { no: 9, part: "Torso bottom cover", qty: 1, note: "Underside of the torso shell" },
          { no: 10, part: "Trunk frame, top", qty: 1, note: "Internal trunk frame, upper" },
          { no: 11, part: "Trunk frame, bottom", qty: 1, note: "Internal trunk frame, lower" },
          { no: 12, part: "Hip roll mount, top", qty: 3, note: "Holds a hip roll servo (top half)" },
          { no: 13, part: "Hip roll mount, bottom", qty: 2, note: "Holds a hip roll servo (bottom half)" },
          { no: 14, part: "Hip roll-to-pitch bracket, left", qty: 1, note: "Hip bracket from roll to pitch axis, left leg" },
          { no: 15, part: "Hip roll-to-pitch bracket, right", qty: 1, note: "Hip bracket from roll to pitch axis, right leg" },
          { no: 16, part: "Leg link (thigh and shin)", qty: 4, note: "Same part used for both thighs and both shins" },
          { no: 17, part: "Foot", qty: 2, note: "Main foot" },
          { no: 18, part: "Foot side plate, 4 mm", qty: 2, note: "4 mm side plate on each foot" },
          { no: 19, part: "Foot side plate, 16 mm", qty: 2, note: "16 mm side plate on each foot" },
          { no: 20, part: "Foot pad, TPU", qty: 4, note: "Printed in TPU for grip, two per foot" },
          { no: 21, part: "Servo, Feetech STS3215", qty: 14, note: "Feetech STS3215 serial bus servo, the model includes its case, horns, screws and connectors" }
        ] }
      ],
      tags: ["SolidWorks", "3D printing", "Kinematics", "Balance control"],
      learning: ["Learning from an open-source design", "Scaling a mechanism to an actuator torque limit"],
      media: [
        { type: "image", src: "assets/images/biped/1.jpg", caption: "Our scaled-up version (blue, left) next to the Open Duck Mini we built as a reference (black, right)." },
        { type: "model", src: "assets/models/biped/assembly.glb", poster: "assets/cad/biped/00-assembly.jpg", orbit: "60deg 72deg 112%", caption: "Final assembly of the scaled-up biped, 46 parts. Numbered labels match the parts list below. Drag to rotate, scroll to zoom.", hotspots: [
          { no: 1, label: "Head", pos: "0.1380m 0.4650m 0.0892m", dx: -220, dy: -49 },
          { no: 2, label: "Head roll mount", pos: "0.1207m 0.5130m 0.0270m", dx: 181, dy: -40 },
          { no: 3, label: "Yaw-to-roll bracket", pos: "0.0806m 0.4830m 0.0116m", dx: 190, dy: 45 },
          { no: 4, label: "Pitch-to-yaw bracket", pos: "0.0505m 0.4651m 0.0205m", dx: -237, dy: -80 },
          { no: 5, label: "Neck link", pos: "0.0560m 0.3916m 0.0256m", dx: 215, dy: 11 },
          { no: 6, label: "Torso top cover", pos: "0.0893m 0.3627m 0.0689m", dx: -214, dy: -93 },
          { no: 7, label: "Torso front cover", pos: "0.0993m 0.2889m 0.0361m", dx: 203, dy: 66 },
          { no: 8, label: "Back cover", pos: "-0.0982m 0.3136m 0.0552m", dx: -143, dy: -46 },
          { no: 9, label: "Torso bottom cover", pos: "0.0893m 0.2596m 0.0689m", dx: 236, dy: 146 },
          { no: 10, label: "Trunk frame, top", pos: "0.0559m 0.3445m 0.0228m", dx: 213, dy: 21 },
          { no: 11, label: "Trunk frame, bottom", pos: "0.0381m 0.2582m 0.0352m", dx: 232, dy: 110 },
          { no: 12, label: "Hip roll mount, top", pos: "0.0396m 0.3013m 0.0495m", dx: -207, dy: -35 },
          { no: 13, label: "Hip roll mount, bottom", pos: "0.0351m 0.2612m 0.0505m", dx: -204, dy: 32 },
          { no: 14, label: "Roll-to-pitch, left", pos: "0.0445m 0.2704m -0.0395m", dx: 169, dy: 20 },
          { no: 15, label: "Roll-to-pitch, right", pos: "0.0448m 0.2856m 0.1215m", dx: -147, dy: -11 },
          { no: 16, label: "Leg link", pos: "0.0190m 0.1355m 0.1091m", dx: -150, dy: -33 },
          { no: 17, label: "Foot", pos: "0.0409m 0.0359m 0.1144m", dx: -156, dy: -75 },
          { no: 18, label: "Foot side plate, 4 mm", pos: "0.0621m 0.0149m 0.1286m", dx: -154, dy: -2 },
          { no: 19, label: "Foot side plate, 16 mm", pos: "0.0434m 0.0130m 0.1046m", dx: 284, dy: -5 },
          { no: 20, label: "TPU foot pad", pos: "0.0415m 0.0030m 0.1050m", dx: -165, dy: -49 },
          { no: 21, label: "STS3215 servo", pos: "0.1167m 0.4923m 0.0111m", dx: 169, dy: -5 }
        ] },
        { type: "video", src: "assets/videos/biped-walk-1.mp4", poster: "assets/images/biped/poster-walk-1.jpg", caption: "Open Duck Mini reference build: walking test." },
        { type: "video", src: "assets/videos/biped-walk-2.mp4", poster: "assets/images/biped/poster-walk-2.jpg", caption: "Open Duck Mini: walking and turning on the floor." },
        { type: "video", src: "assets/videos/biped-walk-3.mp4", poster: "assets/images/biped/poster-walk-3.jpg", caption: "Open Duck Mini: longer walking test." },
        { type: "image", src: "assets/images/biped/2.jpg", caption: "Scaled-up design in SolidWorks: full assembly with body shell and head." },
        { type: "image", src: "assets/images/biped/3.jpg", caption: "Legs, hips and neck without the body shell." },
        { type: "image", src: "assets/images/biped/4.jpg", caption: "Leg and hip design." },
        { type: "image", src: "assets/images/biped/5.jpg", caption: "Scaled-up legs, printed and fitted with servos." },
        { type: "image", src: "assets/images/biped/9.jpg", caption: "Working on the Open Duck Mini legs." },
        { type: "video", src: "assets/videos/biped-leg-test.mp4", poster: "assets/images/biped/poster-leg-test.jpg", caption: "Testing the leg servos on the Open Duck Mini." },
        { type: "image", src: "assets/images/biped/6.jpg", caption: "Assembling the legs of the Open Duck Mini reference build." },
        { type: "image", src: "assets/images/biped/7.jpg", caption: "The Open Duck Mini legs and hips, assembled." },
        { type: "image", src: "assets/images/biped/8.jpg", caption: "With the team at TIET's Experiential Learning Centre, both bipeds in front." }
      ]
    },
    {
      id: "gokart-brakes",
      dwg: "GS-03",
      title: "Go-kart braking system",
      subtitle: "Team Oorja, TIET",
      category: "Vehicle Design",
      status: "Completed",
      time: "Oct 2023 – Aug 2025",
      summary: "I led the brakes department for Team Oorja's go-kart, which finished 6th nationally at the Indian Karting Race 2024.",
      description: [
        "I designed the kart's hydraulic disc-brake system, from the pedal ratio and master-cylinder sizing through to structural and thermal analysis in ANSYS, and helped fabricate it: cutting, welding and surface finishing.",
        "We chose disc brakes over drums because they are more compact, cool better through the drilled rotor, resist fade under repeated hard stops and are easier to service. The design goal was the shortest stopping distance without locking the wheels.",
        "The pedal went through several iterations. The design target was a 2000 N driver load, so each version was checked against that case until the final 7:1 pedal held it with margin.",
        "At the Indian Karting Race at Buddh International Circuit (2024) the team finished 6th nationally. I made last-minute technical fixes that kept the kart qualified for the advanced rounds. We also competed in the 12th Go-Kart Design Challenge at Kari Motor Speedway (2025)."
      ],
      revisions: [
        { rev: "A", change: "First brake calculations at a 4:1 pedal ratio, comparing 12 mm and 14 mm master-cylinder bores.", result: "12 mm bore chosen for higher line pressure; pedal ratio raised for the next iteration." },
        { rev: "B", change: "Early pedal concept modelled and simulated in SolidWorks.", result: "Minimum factor of safety 1.01: too little margin." },
        { rev: "C", change: "Final 7:1 pedal with a lightened, cranked profile, checked in ANSYS at 2000 N.", result: "Minimum factor of safety 1.18, 2.1 mm peak deflection.", current: true }
      ],
      specs: [
        "Pedal ratio: 7:1",
        "Pedal design load: 2000 N",
        "Master cylinder: 12 mm bore",
        "Caliper: 30 mm bore, fixed, twin-piston",
        "Disc: 190 mm diameter, drilled",
        "Brake line: 3 mm, DOT 3 fluid",
        "Calculated line pressure: about 11.8 MPa",
        "Calculated braking torque: about 570 N·m",
        "Stopping distance: 4.5 m from 50 km/h (3.3 m calculated)"
      ],
      tags: ["SolidWorks", "ANSYS Structural", "ANSYS Thermal", "Hydraulic brakes", "Fabrication", "Welding"],
      learning: ["Designing to a load case", "Iterating on factor of safety", "Thermal behaviour of brake discs", "Leading a department"],
      media: [
        { type: "image", src: "assets/images/gokart-brakes/1.jpg", caption: "E-177, Team Oorja's electric kart." },
        { type: "video", src: "assets/videos/gokart-track.mp4", poster: "assets/images/gokart-brakes/poster-track.jpg", caption: "Track testing." },
        { type: "image", src: "assets/images/gokart-brakes/2.jpg", caption: "Final pedal, ANSYS: factor of safety at 2000 N (minimum 1.18)." },
        { type: "image", src: "assets/images/gokart-brakes/3.jpg", caption: "Final pedal, ANSYS: von Mises stress at 2000 N." },
        { type: "image", src: "assets/images/gokart-brakes/4.jpg", caption: "Final pedal, ANSYS: total deformation at 2000 N (2.1 mm peak)." },
        { type: "image", src: "assets/images/gokart-brakes/5.jpg", caption: "Brake disc, ANSYS steady-state thermal under two load cases (peak 169 °C and 233 °C)." },
        { type: "image", src: "assets/images/gokart-brakes/6.jpg", caption: "Rev B: early pedal concept, SolidWorks factor-of-safety plot (minimum 1.01)." },
        { type: "video", src: "assets/videos/gokart-pedal.mp4", poster: "assets/images/gokart-brakes/poster-pedal.jpg", caption: "Brake pedal and master cylinder fitted to the kart." },
        { type: "video", src: "assets/videos/gokart-fabrication.mp4", poster: "assets/images/gokart-brakes/poster-fabrication.jpg", caption: "Fabrication in the team workshop." },
        { type: "image", src: "assets/images/gokart-brakes/7.jpg", caption: "In the bare chassis during the build, June 2024." },
        { type: "image", src: "assets/images/gokart-brakes/8.jpg", caption: "Team Oorja at the Formula Imperial & Indian Karting Race 2024." },
        { type: "image", src: "assets/images/gokart-brakes/9.jpg", caption: "Team Oorja at the 12th Go-Kart Design Challenge." }
      ]
    },
    {
      id: "garud-pak",
      dwg: "GS-04",
      title: "Garud Pak",
      subtitle: "Quick-assembly cardboard fixed-wing UAV",
      category: "Product Design",
      status: "Completed",
      time: "Jan – 26 Nov 2026",
      summary: "A 1.85 m fixed-wing UAV built entirely from cardboard, designed to be assembled in the field within 10 minutes for a problem statement set by the army.",
      description: [
        "Garud Pak was our capstone project. The brief was a cheap, expendable UAV that can be carried flat and put together in the field within a 10-minute benchmark. Our answer is a high-wing, single-motor fixed-wing aircraft with a 1,850 mm wingspan and a 1,160 mm cardboard box fuselage.",
        "The whole airframe is cardboard, using different thicknesses and flute sizes for different jobs. The wing is built from cardboard ribs threaded onto a spar and located on the fuselage with dowel pins, so it can be fitted and removed quickly. Every control surface is driven by its own SG90 servo, and the motor, ESC, flight controller, GPS, LiDAR and FPV camera all sit inside the fuselage.",
        "I designed the fuselage to fold flat and assemble within the benchmark. We checked the airflow over the wing section with CFD in ANSYS Fluent and the wing's structure in ANSYS Mechanical, and bench-tested the motor and propeller on a thrust stand.",
        "The final assembly is below as a labelled 3D model, with its parts list."
      ],
      boms: [
        { title: "Parts list", link: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/garud-pak", linkText: "Assembly STEP file", items: [
          { no: 1, part: "Wing", qty: 1, note: "1,850 mm span, 250 mm chord; all-cardboard ribs and skin on a spar, with ailerons" },
          { no: 2, part: "Horizontal tail", qty: 1, note: "550 mm span" },
          { no: 3, part: "Vertical tail", qty: 1, note: "260 mm tall" },
          { no: 4, part: "Fuselage", qty: 1, note: "90 \u00d7 90 \u00d7 1,160 mm cardboard box section that carries the avionics" },
          { no: 5, part: "Wing dowel pin", qty: 2, note: "Locate the wing on the fuselage" },
          { no: 6, part: "Motor, Turnigy D2826 2200 kV", qty: 1, note: "Brushless outrunner, nose-mounted tractor" },
          { no: 7, part: "Propeller", qty: 1, note: "Three-blade" },
          { no: 8, part: "ESC, 30 A SimonK", qty: 1, note: "Speed controller for the motor" },
          { no: 9, part: "GPS module", qty: 1, note: "Position for autonomous flight" },
          { no: 10, part: "Flight controller, SpeedyBee F405 Wing Mini", qty: 1, note: "Fixed-wing flight controller with power board and shield, on M2 spacers" },
          { no: 11, part: "LiDAR (Luna)", qty: 1, note: "Distance sensor" },
          { no: 12, part: "FPV camera", qty: 1, note: "Live video for the pilot" },
          { no: 13, part: "Servo, TowerPro SG90", qty: 1, note: "One per control surface; only one is modelled in the CAD" }
        ] }
      ],
      link: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/garud-pak",
      specs: [
        "Wingspan: 1,850 mm",
        "Wing chord: 250 mm",
        "Length: 1,160 mm",
        "Tail: 550 mm horizontal, 260 mm vertical",
        "Structure: all cardboard, in different thicknesses and flute sizes",
        "Control: one SG90 servo per control surface",
        "Motor: Turnigy D2826 2200 kV, 30 A ESC",
        "Flight controller: SpeedyBee F405 Wing Mini",
        "Sensors: GPS, Luna LiDAR, FPV camera",
        "Assembly target: 10 minutes or less"
      ],
      tags: ["SolidWorks", "Creo", "ANSYS Fluent", "ANSYS Mechanical", "Design for assembly", "Fixed-wing UAV"],
      learning: ["Designing for fast field assembly", "Low-cost structures", "Wing aerodynamics with CFD"],
      media: [
        { type: "image", src: "assets/images/garud-pak/1.jpg", caption: "The team with the finished Garud Pak." },
        { type: "model", src: "assets/models/garud-pak-assembly.glb", poster: "assets/images/garud-pak/poster-assembly.jpg", orbit: "-62deg 58deg 78%", caption: "Final assembly. Numbered labels match the parts list below; the fuselage is shown see-through so the avionics are visible. Drag to rotate, scroll to zoom.", hotspots: [
          { no: 1, label: "Wing", pos: "0.6475m -0.0003m 0.1583m" },
          { no: 2, label: "Horizontal tail", pos: "-0.2200m -0.0369m -0.5367m" },
          { no: 3, label: "Vertical tail", pos: "-0.0086m 0.2049m -0.5253m" },
          { no: 4, label: "Fuselage", pos: "0.0225m -0.0668m -0.4500m" },
          { no: 5, label: "Wing dowel pin", pos: "0.0000m -0.0318m 0.0328m" },
          { no: 6, label: "Motor", pos: "0.0011m -0.0686m 0.5746m", dx: 161, dy: -84 },
          { no: 7, label: "Propeller", pos: "0.0383m -0.0679m 0.5972m", dx: 105, dy: -23 },
          { no: 8, label: "ESC", pos: "0.0000m -0.0951m 0.5247m", dx: 146, dy: 28 },
          { no: 9, label: "GPS", pos: "0.0000m -0.1088m 0.4383m", dx: 161, dy: 83 },
          { no: 10, label: "Flight controller", pos: "-0.0001m -0.1014m 0.3532m", dx: 145, dy: 125 },
          { no: 11, label: "LiDAR", pos: "-0.0000m -0.1138m 0.2708m", dx: -75, dy: 109 },
          { no: 12, label: "FPV camera", pos: "-0.0095m -0.0123m 0.4783m", dx: 144, dy: -107 },
          { no: 13, label: "Servo", pos: "0.2068m -0.0331m -0.5456m" }
        ] },
        { type: "image", src: "assets/images/garud-pak/2.jpg", caption: "Airframe assembled on the floor." },
        { type: "image", src: "assets/images/garud-pak/8.jpg", caption: "General arrangement drawing: top, front, side and isometric views." },
        { type: "image", src: "assets/images/garud-pak/9.jpg", caption: "Top view with dimensions: 1,160 mm long, 250 mm wing chord, 550 mm tailplane." },
        { type: "image", src: "assets/images/garud-pak/10.jpg", caption: "Side view with tail and fuselage dimensions." },
        { type: "image", src: "assets/images/garud-pak/11.jpg", caption: "Wing drawing: 1,850 mm span, 250 mm chord." },
        { type: "image", src: "assets/images/garud-pak/12.jpg", caption: "CFD in ANSYS Fluent: velocity vectors around the wing section." },
        { type: "image", src: "assets/images/garud-pak/13.jpg", caption: "CFD in ANSYS Fluent: 3D view of the flow over the wing section." },
        { type: "image", src: "assets/images/garud-pak/14.jpg", caption: "ANSYS Mechanical: total deformation of the wing under load." },
        { type: "video", src: "assets/videos/garud-thrust-test.mp4", poster: "assets/images/garud-pak/poster-thrust.jpg", caption: "Motor and propeller on a thrust stand." },
        { type: "video", src: "assets/videos/garud-motor-bench.mp4", poster: "assets/images/garud-pak/poster-bench.jpg", caption: "Bench-testing the motor and ESC." },
        { type: "image", src: "assets/images/garud-pak/3.jpg", caption: "Wing ribs threaded onto the spar." },
        { type: "image", src: "assets/images/garud-pak/4.jpg", caption: "Cutting the cardboard ribs." },
        { type: "image", src: "assets/images/garud-pak/5.jpg", caption: "Building in the workshop." },
        { type: "image", src: "assets/images/garud-pak/6.jpg", caption: "Laminated corrugated cardboard. The airframe uses different thicknesses and flute sizes." },
        { type: "image", src: "assets/images/garud-pak/7.jpg", caption: "Wing-to-fuselage joint." }
      ]
    }
  ],

  /*
    CAD LIBRARY — every design Gobind has made.
    The "CAD library" menu item appears automatically once this list has at least one entry.
    Example entry:
    {
      title: "Brake pedal, 7:1",
      software: "SolidWorks",
      image: "assets/cad/brake-pedal.png",       // a render or screenshot
      model: "assets/models/brake-pedal.glb",    // optional, makes it rotatable
      files: "https://github.com/gobind28-droid/cad-library/tree/main/brake-pedal"   // optional link to source files
    },
  */
  cad: [
    {
      id: "biped",
      title: "Bipedal robot: final assembly",
      software: "SolidWorks · 46 parts",
      image: "assets/cad/biped/00-assembly.jpg",
      model: "assets/models/biped/assembly.glb",
      note: "The scaled-up Open Duck Mini with every part in position. Numbered labels match the parts below.",
      files: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/biped",
      parts: [
        { no: 1, title: "Head shell", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/01-head-shell.jpg", model: "assets/models/biped/01-head-shell.glb", note: "Outer head shell, 197 \u00d7 198 mm.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/01%20Head%20shell%20%28x1%29.STEP" },
        { no: 2, title: "Head roll mount", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/02-head-roll-mount.jpg", model: "assets/models/biped/02-head-roll-mount.glb", note: "Carries the head roll servo.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/02%20Head%20roll%20mount%20%28x1%29.STEP" },
        { no: 3, title: "Head yaw-to-roll bracket", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/03-head-yaw-to-roll-bracket.jpg", model: "assets/models/biped/03-head-yaw-to-roll-bracket.glb", note: "Joins the head yaw and roll axes.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/03%20Head%20yaw-to-roll%20bracket%20%28x1%29.STEP" },
        { no: 4, title: "Head pitch-to-yaw bracket", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/04-head-pitch-to-yaw-bracket.jpg", model: "assets/models/biped/04-head-pitch-to-yaw-bracket.glb", note: "Joins the neck pitch and head yaw axes.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/04%20Head%20pitch-to-yaw%20bracket%20%28x1%29.STEP" },
        { no: 5, title: "Neck link", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/05-neck-link.jpg", model: "assets/models/biped/05-neck-link.glb", note: "Neck pitch link.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/05%20Neck%20link%20%28x1%29.STEP" },
        { no: 6, title: "Torso top cover", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/06-torso-top-cover.jpg", model: "assets/models/biped/06-torso-top-cover.glb", note: "Top of the torso shell.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/06%20Torso%20top%20cover%20%28x1%29.STEP" },
        { no: 7, title: "Torso front cover", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/07-torso-front-cover.jpg", model: "assets/models/biped/07-torso-front-cover.glb", note: "Front of the torso shell, with vents.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/07%20Torso%20front%20cover%20%28x1%29.STEP" },
        { no: 8, title: "Back cover", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/08-back-cover.jpg", model: "assets/models/biped/08-back-cover.glb", note: "Back of the torso shell.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/08%20Back%20cover%20%28x1%29.STEP" },
        { no: 9, title: "Torso bottom cover", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/09-torso-bottom-cover.jpg", model: "assets/models/biped/09-torso-bottom-cover.glb", note: "Underside of the torso shell.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/09%20Torso%20bottom%20cover%20%28x1%29.STEP" },
        { no: 10, title: "Trunk frame, top", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/10-trunk-frame-top.jpg", model: "assets/models/biped/10-trunk-frame-top.glb", note: "Internal trunk frame, upper.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/10%20Trunk%20frame%2C%20top%20%28x1%29.STEP" },
        { no: 11, title: "Trunk frame, bottom", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/11-trunk-frame-bottom.jpg", model: "assets/models/biped/11-trunk-frame-bottom.glb", note: "Internal trunk frame, lower.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/11%20Trunk%20frame%2C%20bottom%20%28x1%29.STEP" },
        { no: 12, title: "Hip roll mount, top", qty: 3, software: "SolidWorks · STEP", image: "assets/cad/biped/12-hip-roll-mount-top.jpg", model: "assets/models/biped/12-hip-roll-mount-top.glb", note: "Holds a hip roll servo (top half).", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/12%20Hip%20roll%20mount%2C%20top%20%28x3%29.STEP" },
        { no: 13, title: "Hip roll mount, bottom", qty: 2, software: "SolidWorks · STEP", image: "assets/cad/biped/13-hip-roll-mount-bottom.jpg", model: "assets/models/biped/13-hip-roll-mount-bottom.glb", note: "Holds a hip roll servo (bottom half).", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/13%20Hip%20roll%20mount%2C%20bottom%20%28x2%29.STEP" },
        { no: 14, title: "Hip roll-to-pitch bracket, left", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/14-hip-roll-to-pitch-bracket-left.jpg", model: "assets/models/biped/14-hip-roll-to-pitch-bracket-left.glb", note: "Hip bracket from roll to pitch axis, left leg.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/14%20Hip%20roll-to-pitch%20bracket%2C%20left%20%28x1%29.STEP" },
        { no: 15, title: "Hip roll-to-pitch bracket, right", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/biped/15-hip-roll-to-pitch-bracket-right.jpg", model: "assets/models/biped/15-hip-roll-to-pitch-bracket-right.glb", note: "Hip bracket from roll to pitch axis, right leg.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/15%20Hip%20roll-to-pitch%20bracket%2C%20right%20%28x1%29.STEP" },
        { no: 16, title: "Leg link (thigh and shin)", qty: 4, software: "SolidWorks · STEP", image: "assets/cad/biped/16-leg-link-thigh-and-shin.jpg", model: "assets/models/biped/16-leg-link-thigh-and-shin.glb", note: "Same part used for both thighs and both shins.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/16%20Leg%20link%20%28thigh%20and%20shin%29%20%28x4%29.STEP" },
        { no: 17, title: "Foot", qty: 2, software: "SolidWorks · STEP", image: "assets/cad/biped/17-foot.jpg", model: "assets/models/biped/17-foot.glb", note: "Main foot.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/17%20Foot%20%28x2%29.STEP" },
        { no: 18, title: "Foot side plate, 4 mm", qty: 2, software: "SolidWorks · STEP", image: "assets/cad/biped/18-foot-side-plate-4-mm.jpg", model: "assets/models/biped/18-foot-side-plate-4-mm.glb", note: "4 mm side plate on each foot.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/18%20Foot%20side%20plate%2C%204%20mm%20%28x2%29.STEP" },
        { no: 19, title: "Foot side plate, 16 mm", qty: 2, software: "SolidWorks · STEP", image: "assets/cad/biped/19-foot-side-plate-16-mm.jpg", model: "assets/models/biped/19-foot-side-plate-16-mm.glb", note: "16 mm side plate on each foot.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/19%20Foot%20side%20plate%2C%2016%20mm%20%28x2%29.STEP" },
        { no: 20, title: "Foot pad, TPU", qty: 4, software: "SolidWorks · STEP", image: "assets/cad/biped/20-foot-pad-tpu.jpg", model: "assets/models/biped/20-foot-pad-tpu.glb", note: "Printed in TPU for grip, two per foot.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/20%20Foot%20pad%2C%20TPU%20%28x4%29.STEP" },
        { no: 21, title: "Servo, Feetech STS3215", qty: 14, software: "SolidWorks · STEP", image: "assets/cad/biped/21-servo-feetech-sts3215.jpg", model: "assets/models/biped/21-servo-feetech-sts3215.glb", note: "Feetech STS3215 serial bus servo, the model includes its case, horns, screws and connectors.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/components/21%20Servo%2C%20Feetech%20STS3215%20%28x14%29.STEP" }
      ],
      misc: [
        { title: "Hip roll mount, top: earlier version", software: "Other version · STEP", note: "Not used in the final assembly; item 12 replaced it.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/biped/other-versions/Hip%20roll%20mount%2C%20top%20-%20earlier%20version%20%28roll_motor_top%29.step" }
      ]
    },
    {
      id: "orient-rev-c",
      title: "Orient Rev C: final assembly",
      software: "SolidWorks · Rev C",
      image: "assets/cad/orient-c/00-assembly.jpg",
      model: "assets/models/orient-c/assembly.glb",
      note: "The final iteration: new base with built-in servo mounts and a revised plate joint. Numbered labels match the parts below.",
      files: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/orient-rev-c",
      parts: [
        { no: 1, title: "Base with integrated servo mounts", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/orient-c/01-base.jpg", model: "assets/models/orient-c/01-base.glb", note: "155 \u00d7 156 \u00d7 73 mm round pedestal with the three servo mounts built in (new).", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-c/components/01%20Base%20with%20integrated%20servo%20mounts%20%28x1%29.STEP" },
        { no: 2, title: "Servo motor (RDS3235)", qty: 3, software: "SolidWorks · STEP", image: "assets/cad/orient-b/03-servo-motor.jpg", model: "assets/models/orient-b/03-servo-motor.glb", note: "Simplified model in CAD (same as Rev B).", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-c/components/02%20Servo%20motor%20%28RDS3235%29%20%28x3%29.STEP" },
        { no: 3, title: "Servo arm v2.1", qty: 6, software: "SolidWorks · STEP", image: "assets/cad/orient-b/04-servo-arm-v2-1.jpg", model: "assets/models/orient-b/04-servo-arm-v2-1.glb", note: "Two per servo, one on each side (same as Rev B).", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-c/components/03%20Servo%20arm%20v2.1%20%28x6%29.STEP" },
        { no: 4, title: "Connecting link", qty: 3, software: "SolidWorks · STEP", image: "assets/cad/orient-b/05-connecting-link.jpg", model: "assets/models/orient-b/05-connecting-link.glb", note: "63 mm link from the servo arms up to the plate (same as Rev B).", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-c/components/04%20Connecting%20link%20%28x3%29.STEP" },
        { no: 5, title: "Plate joint", qty: 3, software: "SolidWorks · STEP", image: "assets/cad/orient-c/05-plate-joint.jpg", model: "assets/models/orient-c/05-plate-joint.glb", note: "Revised clevis joining each link to the plate (changed).", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-c/components/05%20Plate%20joint%20%28x3%29.STEP" },
        { no: 6, title: "Balancing plate", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/orient-b/07-balancing-plate.jpg", model: "assets/models/orient-b/07-balancing-plate.glb", note: "200 mm disc, three M3 tabs, 3 mm sheet (same as Rev B).", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-c/components/06%20Balancing%20plate%20%28x1%29.STEP" }
      ]
    },
    {
      id: "orient-rev-b",
      title: "Orient Rev B: final assembly",
      software: "SolidWorks · Rev B",
      image: "assets/cad/orient-b/00-assembly.jpg",
      model: "assets/models/orient-b/assembly.glb",
      note: "The full platform with every part in position. Numbered labels match the parts below.",
      files: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/orient-rev-b",
      parts: [
        { no: 1, title: "Base plate", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/orient-b/01-base-plate.jpg", model: "assets/models/orient-b/01-base-plate.glb", note: "271 \u00d7 317 mm base; raised centre mount carries the motor brackets.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/01%20Base%20plate%20%28x1%29.STEP" },
        { no: 2, title: "Motor bracket", qty: 3, software: "SolidWorks · STEP", image: "assets/cad/orient-b/02-motor-bracket.jpg", model: "assets/models/orient-b/02-motor-bracket.glb", note: "Holds one servo to the base.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/02%20Motor%20bracket%20%28x3%29.STEP" },
        { no: 3, title: "Servo motor", qty: 3, software: "SolidWorks · STEP", image: "assets/cad/orient-b/03-servo-motor.jpg", model: "assets/models/orient-b/03-servo-motor.glb", note: "RDS3235 digital servo (simplified model).", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/03%20Servo%20motor%20%28x3%29.STEP" },
        { no: 4, title: "Servo arm v2.1", qty: 6, software: "SolidWorks · STEP", image: "assets/cad/orient-b/04-servo-arm-v2-1.jpg", model: "assets/models/orient-b/04-servo-arm-v2-1.glb", note: "Two per servo, one on each side.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/04%20Servo%20arm%20v2.1%20%28x6%29.STEP" },
        { no: 5, title: "Connecting link", qty: 3, software: "SolidWorks · STEP", image: "assets/cad/orient-b/05-connecting-link.jpg", model: "assets/models/orient-b/05-connecting-link.glb", note: "63 mm link from the servo arms up to the plate.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/05%20Connecting%20link%20%28x3%29.STEP" },
        { no: 6, title: "Plate joint", qty: 3, software: "SolidWorks · STEP", image: "assets/cad/orient-b/06-plate-joint.jpg", model: "assets/models/orient-b/06-plate-joint.glb", note: "Clevis joining each link to the balancing plate.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/06%20Plate%20joint%20%28x3%29.STEP" },
        { no: 7, title: "Balancing plate", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/orient-b/07-balancing-plate.jpg", model: "assets/models/orient-b/07-balancing-plate.glb", note: "200 mm disc, three M3 tabs; 3 mm sheet cut from DXF.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/07%20Balancing%20plate%20%28x1%29.STEP" },
        { no: 8, title: "Camera stand", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/orient-b/08-camera-stand.jpg", model: "assets/models/orient-b/08-camera-stand.glb", note: "350 mm tapered stand for the overhead camera.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/08%20Camera%20stand%20%28x1%29.STEP" },
        { no: 9, title: "Camera mount, head", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/orient-b/09-camera-mount-head.jpg", model: "assets/models/orient-b/09-camera-mount-head.glb", note: "Outer end of the camera arm; camera sits underneath.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/09%20Camera%20mount%2C%20head%20%28x1%29.STEP" },
        { no: 10, title: "Camera mount, arm", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/orient-b/10-camera-mount-arm.jpg", model: "assets/models/orient-b/10-camera-mount-arm.glb", note: "Joins the camera head to the top of the stand.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/10%20Camera%20mount%2C%20arm%20%28x1%29.STEP" },
        { no: 11, title: "Camera module v2.1", qty: 1, software: "SolidWorks · STEP", image: "assets/cad/orient-b/11-camera-module-v2-1.jpg", model: "assets/models/orient-b/11-camera-module-v2-1.glb", note: "25 \u00d7 24 mm camera board.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/components/11%20Camera%20module%20v2.1%20%28x1%29.STEP" }
      ],
      misc: [
        { title: "Spacer", qty: 1, software: "Misc part · STEP", image: "assets/cad/orient-b/misc-spacer.jpg", model: "assets/models/orient-b/misc-spacer.glb", note: "Goes between the camera stand and its joint. Not modelled in the final assembly.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/misc/Spacer%20-%20camera%20stand%20to%20joint%20%28spacer_2%29%20%28x1%29.STEP" },
        { title: "Plate joint, alternate version", software: "Other version · STEP", image: "assets/cad/orient-b/misc-plate-joint-alt.jpg", model: "assets/models/orient-b/misc-plate-joint-alt.glb", note: "Another version of the plate joint (item 6), saved as ggg.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/blob/main/cad/orient-rev-b/other-versions/Plate%20joint%20-%20alternate%20version%20%28ggg%29.STEP" }
      ]
    },
    { title: "Garud Pak: final assembly", software: "SolidWorks / Creo · STEP", image: "assets/images/garud-pak/poster-assembly.jpg", model: "assets/models/garud-pak-assembly.glb", note: "Quick-assembly cardboard fixed-wing UAV, 1,850 mm span. Open the Garud Pak project for the labelled version and parts list.", files: "https://github.com/gobind28-droid/gobind28-droid.github.io/tree/main/cad/garud-pak" }
  ],

  experience: [
    { role: "Mechanical Head", org: "Team G-Force, TIET", time: "Jul – Dec 2026",
      points: ["Led the mechanical side of the team's robots and taught juniors design and fabrication.", "Managed build deadlines and the team's additive manufacturing."] },
    { role: "Production & Assembly Intern", org: "Ramani Precision Machines Pvt. Ltd., Mohali", time: "Jun – Jul 2026",
      points: ["Worked in the production and assembly team on daily shop-floor operations over 45 days.", "Ran and improved mechanical assembly workflows on the production line."] },
    { role: "Brakes Head", org: "Team Oorja, TIET", time: "Oct 2023 – Aug 2025",
      points: ["Led the design and optimisation of the go-kart's braking system.", "Used SolidWorks and ANSYS for modelling and simulation to make the system safer and more efficient."] }
  ],

  education: [
    { degree: "B.E., Mechatronics Engineering", school: "Thapar Institute of Engineering & Technology, Patiala", time: "2023 – 2027" }
  ],

  skills: [
    { group: "Design", items: ["SolidWorks", "Creo Parametric", "AutoCAD", "Additive manufacturing"] },
    { group: "Simulation", items: ["ANSYS Structural", "ANSYS Thermal", "ANSYS Fluent", "MATLAB Simscape"] },
    { group: "Control & code", items: ["MATLAB & Simulink", "C / C++", "Python", "Arduino"] }
  ],

  certifications: [
    { name: "MATLAB control course", issuer: "MATLAB", link: "" },
    { name: "Simulink control course", issuer: "Simulink", link: "" }
  ],

  extras: ["Black belt in karate"]
};
