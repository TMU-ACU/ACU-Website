/* Everything the ACU exec needs to update lives in this file.
   Leave a link as "" and its card or button stays hidden, or shows as not posted yet. */

const LINKS = {
  email: "aerocu@torontomu.ca",
  instagram: "https://www.instagram.com/aerocu/",
  discord: "",
  linkedin: "",
  linktree: "https://linktr.ee/aerospacecourseunion",
  shop: "https://muesshop.square.site/shop/acu/15",
  office: "KHE 040",
  officeMap: "https://www.google.com/maps/search/?api=1&query=Kerr+Hall+East+Toronto+Metropolitan+University",
  feedback: "",     // feedback form (blank sends people to the message form)
  drive: "https://drive.google.com/drive/folders/0B3qGvEhOOiYYOXZHNlllSGNvNGM?resourcekey=0-1Z0TNBp8K18uQ5e6cmpT5g",        // shared folder of past exams and notes
  internships: "https://www.torontomu.ca/engineering-architectural-science/programs/undergraduate-programs/aerias-internship/",
  // A resource card with a blank link stays hidden on the Academics page until you add one.
  submit: "",       // form for sending in notes and past exams
  officeHours: "",  // department office hours page
  tutoring: "",     // tutoring sign-up
  // TMU's liberal studies lists. The year in both links changes with each new calendar.
  tableA: "https://www.torontomu.ca/calendar/2026-2027/liberal-studies/table_a/",
  tableB: "https://www.torontomu.ca/calendar/2026-2027/liberal-studies/table_b/"
};

/* Sends the Contact page form straight to the ACU inbox, through web3forms.com.
   Paste the access key they emailed to that inbox. While it's blank, the form opens the visitor's email app. */
const FORM_KEY = "";

/* Events come from this Google Calendar once both lines are filled in. After that, add, move or
   delete events in Google Calendar and the site follows by itself.
     Title = event name, Location = room, Description = the short blurb.
     Put a link in the description and it becomes the Sign up button.
   id:  Google Calendar > the calendar's settings > Integrate calendar > Calendar ID
   key: a Google Cloud API key limited to the Google Calendar API and to this site's address */
const GOOGLE_CALENDAR = {
  id: "c_c5893f8ce68b5a5910d3549a976c279ed4a4ace3e4a80abb834afba8997aab38@group.calendar.google.com",
  key: "AIzaSyDEm0qZd0TJZLpn2MzEsyJRVyqvsg-_Q0U"
};

/* Past events from before the Google Calendar, and the backup list if Google can't be reached.
   date is YYYY-MM-DD, times are 24-hour. Past and upcoming sort themselves out.
   Add signup: "https://..." to show a sign-up button. */
const EVENTS = [
  { name: "First Year Aerospace Orientation", date: "2026-10-07", start: "18:00", end: "20:00", room: "ENG LG 14",
    text: "Meet the execs, explore the design teams and get to know your classmates." },
  { name: "Halloween Pancakes", date: "2026-10-27", start: "09:00", end: "11:00", room: "ENG building, 1st floor",
    text: "A pancake breakfast to take the edge off exam season." },
  { name: "Calculus 3 Mock Exam", date: "2026-10-28", start: "18:00", end: "20:00", room: "ENG LG 14",
    text: "A practice run before the real thing." },
  { name: "Clash of CAD", date: "2026-11-11",
    text: "A timed CAD tournament for every skill level, run with MUES, TMU CanSat and other student groups." },
  { name: "UTIAS Site Visit", date: "2026-11-18", start: "13:00", room: "U of T Institute for Aerospace Studies",
    text: "A trip to the University of Toronto's aerospace institute." },
  { name: "ACU Blast Off", date: "2026-11-20", start: "18:00", end: "19:30", room: "KHE 125",
    text: "Design a rocket, then launch it in the quad." },
  { name: "MIMS Lab Tour", date: "2026-11-26", start: "14:00", end: "16:00", room: "TMU Quad",
    text: "A visit to the Mixed-Reality Immersive Motion Simulation Lab." },
  { name: "Christmas Cozy Night", date: "2026-11-30", start: "18:00", end: "20:00", room: "ENG LG 04",
    text: "An evening social to close out the fall term." },
  { name: "The Unions Pub Night", date: "2026-12-03", start: "18:00", end: "21:00", room: "Met Pub",
    text: "Free food and karaoke with the other engineering course unions." }
];

/* Clubs page. type is the heading a club sits under. instagram is the handle without the @.
   discord is the part of the invite link after discord.gg/
   logo is a square picture in the clubs folder. Leave out site, discord or instagram to hide that link. */
const CLUBS = [
  { type: "Design teams", name: "MARS", text: "Metropolitan Aerospace Rocket Society",
    logo: "clubs/mars.webp", instagram: "mars.tmu", discord: "BaQZkd2TKj", site: "https://marstmu.com" },
  { type: "Design teams", name: "MACH", text: "Liquid-fuel rocketry",
    logo: "clubs/mach.webp", instagram: "machtmu", discord: "3kak7Ydu43", site: "https://machtmu.com" },
  { type: "Design teams", name: "MetRocketry", text: "Student rocketry",
    logo: "clubs/metrocketry.webp", instagram: "metrocketry", site: "https://metrocketry.squarespace.com" },
  { type: "Design teams", name: "TMU CanSat", text: "A satellite simulation, built and launched",
    logo: "clubs/cansat.webp", instagram: "tmu_cansat", site: "https://www.tmucansat.com" },
  { type: "Design teams", name: "TMet Aero Design", text: "Aircraft design team",
    logo: "clubs/tmad.webp", instagram: "tmetaerodesign", site: "https://tmetaero.space" },
  { type: "Design teams", name: "TMAV", text: "Toronto Metropolitan Aerial Vehicles, formerly RUAV",
    logo: "clubs/tmav.webp", instagram: "tmetaerialvehicles", discord: "zynGDXK9nb", site: "https://tmetav.com" },
  { type: "Student chapters", name: "AIAA TMU", text: "American Institute of Aeronautics and Astronautics",
    logo: "clubs/aiaa.webp", instagram: "aiaa.tmu", discord: "KStmRncjf2" },
  { type: "Student chapters", name: "CASI TMU", text: "Canadian Aeronautics and Space Institute",
    logo: "clubs/casi.webp", instagram: "casitmu", site: "https://casiaero.github.io/Website/" },
];

/* The exec, in the order they appear. group is "exec" for the president and VPs, "reps" for specialists and year reps.
   Photos go in the team folder, about 480 x 600. Leave photo as "" to show an outline instead.
   Add link: "https://www.linkedin.com/in/..." or link: "mailto:..." to change the Contact link,
   which otherwise emails the ACU inbox with their role in the subject. */
const TEAM = [
  { role: "President", name: "Sanaz Naser", group: "exec", photo: "" },
  { role: "VP Operations", name: "Amolika Srivastava", group: "exec", photo: "" },
  { role: "VP Academic", name: "Onikesh Mondal", group: "exec", photo: "" },
  { role: "VP Finance", name: "Lakshya Dhawan", group: "exec", photo: "" },
  { role: "VP Communications", name: "Purvi Mistry", group: "exec", photo: "" },
  { role: "VP Outreach", name: "Aarav Chahal", group: "exec", photo: "" },
  { role: "VP Sponsorships", name: "Yokhai Elijah", group: "exec", photo: "" },
  { role: "VP Student Life", name: "Ben Bezawork", group: "exec", photo: "" },
  { role: "Finance Specialist", name: "Patricio Gonzalez", group: "reps", photo: "" },
  { role: "Sponsorships Specialist", name: "Omar Ahmed", group: "reps", photo: "" },
  { role: "Third Year Rep", name: "Maryam Basheer", group: "reps", photo: "" },
  { role: "Second Year Rep", name: "Peter Taormina", group: "reps", photo: "" },
  { role: "First Year Rep", name: "Bhadra Menon", group: "reps", photo: "" }
];

/* Sponsors page. It stays hidden, along with every link to it, until tiers has something in it.
   reach:   [["500+", "aerospace students"]]
   tiers:   [{ name: "Gold", price: "$5,000+", benefits: ["Logo on event materials"] }]
   current: [{ name: "Company", logo: "sponsors/company.webp", site: "https://..." }]
   package: the file name of the sponsorship package PDF, once it's uploaded here */
const SPONSORS = {
  intro: "",
  reach: [],
  tiers: [],
  other: "",
  current: [],
  package: ""
};

/* Student reviews by course code, for example:
   "AER 504": [{ by: "First name", text: "What you wish you knew going in." }] */
const REVIEWS = {};

/* From the TMU 2026-2027 undergraduate calendar. */
const COURSES = {
  1: ["CEN 100|Introduction to Engineering","CEN 199|Writing Skills","CHY 102|General Chemistry","MTH 140|Calculus I","MTH 141|Linear Algebra","PCS 211|Physics: Mechanics"],
  2: ["AER 222|Engineering Design and Graphical Communication","CPS 125|Digital Computation and Programming","ECN 801|Principles of Engineering Economics","MTH 240|Calculus II","MTL 200|Materials Science Fundamentals","PCS 125|Physics: Waves and Fields"],
  3: ["AER 309|Basic Thermodynamics","AER 316|Fluid Mechanics","AER 318|Dynamics","AER 320|Statics and Intro to Strength of Materials","CMN 432|Communication in the Engineering Professions","MTH 425|Differential Equations and Vector Calculus"],
  4: ["AER 403|Mechanisms and Vibrations","AER 404|Intro to Aerospace Engineering Design","AER 416|Flight Mechanics","AER 423|Thermodynamics and Heat Transfer","EES 512|Electric Circuits","MTH 410|Statistics"],
  5: ["AER 504|Aerodynamics","AER 507|Materials and Manufacturing","AER 520|Stress Analysis","EES 612|Electric Machines and Actuators","MTH 510|Numerical Analysis"],
  6: ["AER 509|Control Systems","AER 606|Component Design and Material Selection","AER 615|Aircraft Performance","AER 621|Aerospace Structural Design","AER 622|Gas Dynamics"],
  7: [],
  8: ["AER 710|Propulsion","CEN 800|Law and Ethics in Engineering Practice"]
};
const STREAMS = {
  Aircraft: { 6: ["AER 626|Applied Finite Elements"], 7: ["AER 715|Avionics and Systems","AER 716|Aircraft Stability and Control","AER 722|Aeroelasticity"], 8: ["AER 814|Aircraft Design Project"] },
  Avionics: { 6: ["AER 699|Aerospace Sensors"], 7: ["AER 715|Avionics and Systems","AER 716|Aircraft Stability and Control","EES 508|Digital Systems"], 8: ["AER 822|Avionics Design Project"] },
  Spacecraft: { 6: ["AER 721|Orbital Dynamics"], 7: ["AER 723|Introduction to Space Systems Design","AER 817|Systems Engineering","AER 821|Spacecraft Attitude Dynamics and Control"], 8: ["AER 813|Space Systems Design Project"] }
};
const NOTES = {
  1: "Liberal studies: one lower-level course",
  5: "Liberal studies: one lower-level course",
  7: { Aircraft: ["Core elective: one of AER 817, AER 827 or AER 850", "Liberal studies: one of ENG 503, GEO 702, HST 701, PHL 709 or POL 507"],
       Avionics: ["Core elective: one of AER 817, AER 827 or AER 850", "Liberal studies: one of ENG 503, GEO 702, HST 701, PHL 709 or POL 507"],
       Spacecraft: ["Core elective: one of AER 715, AER 827 or AER 850", "Liberal studies: one of ENG 503, GEO 702, HST 701, PHL 709 or POL 507"] },
  8: ["Core elective: one of AER 627, AER 818, AER 870 or CEN 810", "Liberal studies: one upper-level course"]
};

/* What each course needs first, from its page in the 2026-2027 calendar. These drive the highlights on the course tree.
   A course that isn't listed has no prerequisites. EES 612 accepts EES 512 or MTE 401. */
const PREREQS = {
  "MTL 200": ["CHY 102"],
  "MTH 240": ["MTH 140"],
  "AER 309": ["CPS 125", "MTH 240", "PCS 211"],
  "AER 316": ["MTH 240", "PCS 125", "PCS 211"],
  "AER 318": ["AER 222", "MTH 141", "MTH 240", "PCS 211"],
  "AER 320": ["AER 222", "MTH 141", "MTH 240", "MTL 200", "PCS 211"],
  "MTH 425": ["MTH 140", "MTH 141", "MTH 240"],
  "AER 403": ["AER 318", "MTH 425"],
  "AER 404": ["AER 222", "AER 318", "AER 320", "CEN 100"],
  "AER 416": ["AER 316"],
  "AER 423": ["AER 309", "AER 316"],
  "EES 512": ["MTH 140", "MTH 141"],
  "MTH 410": ["MTH 141", "MTH 240"],
  "AER 504": ["AER 416", "CEN 199", "CMN 432", "MTH 425"],
  "AER 507": ["AER 320", "AER 423", "CEN 100"],
  "AER 520": ["AER 320", "CEN 199", "CMN 432", "MTH 410", "MTH 425"],
  "EES 612": ["CEN 199", "EES 512"],
  "MTH 510": ["MTH 141", "MTH 240"],
  "AER 509": ["AER 403", "CMN 432", "EES 612"],
  "AER 606": ["AER 404", "AER 507", "AER 520", "ECN 801"],
  "AER 615": ["AER 504"],
  "AER 621": ["AER 404", "AER 504", "AER 507", "AER 520", "CMN 432", "ECN 801"],
  "AER 622": ["AER 423", "AER 504"],
  "AER 626": ["AER 520", "CPS 125", "MTH 510"],
  "AER 699": ["EES 512", "MTH 425"],
  "AER 721": ["AER 403", "MTH 510"],
  "AER 710": ["AER 622"],
  "AER 715": ["AER 416", "AER 509", "MTH 410"],
  "AER 716": ["AER 320", "AER 509", "AER 615"],
  "AER 722": ["AER 403", "AER 621"],
  "EES 508": ["EES 512", "CEN 199"],
  "AER 723": ["AER 509", "AER 606", "MTH 510"],
  "AER 817": ["AER 606", "MTH 410"],
  "AER 821": ["AER 509", "AER 721"],
  "AER 814": ["AER 626", "AER 715", "AER 716", "AER 722"],
  "AER 822": ["AER 699", "AER 715", "AER 716", "EES 508"],
  "AER 813": ["AER 721", "AER 723"]
};
/* Can be taken in the same term. */
const COREQS = { "AER 721": ["AER 622"] };

/* Courses with a past-tests shortcut on the homepage. Each needs a folder in TESTS below. */
const HOME_TESTS = ["MTH 140", "MTH 141", "PCS 211", "CHY 102", "MTH 240", "AER 222", "AER 316", "AER 318", "AER 416", "AER 504"];

/* Each course's folder in the ACU Test Bank. Courses listed here get a "Past tests" button on the tree. */
const TESTS = {
  "AER 222": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYVE5UMGpIN1NiRFU?resourcekey=0-BxeWzQEAicM2wEccikTwwA",
  "CHY 102": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYSTJMNTJlR3Joanc?resourcekey=0-8Ep0DA6DqMA9nHyAAOw3Vg",
  "CPS 125": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYa1gtUmszdXRlWDg?resourcekey=0-Q9VTbLVXH7zuDSOw8hUDfQ",
  "ECN 801": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYX3ZQTU5aMmtWRHc?resourcekey=0-75q5-wnLzE9BsFPA45W-1w",
  "MTH 140": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYNGQ4Sk02NFFTaVE?resourcekey=0-hobIFhJbFTGhSw8hVD8AkA",
  "MTH 141": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYdUtGUE1kanJrZmM?resourcekey=0-XtWKoKpF5d_1w_mx8Odo1g",
  "MTH 240": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYXzV5VGgza3RRR0k?resourcekey=0-9090Q0Dy9abx5l9Brdp-OA",
  "MTL 200": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYTUhUM05LcE5KQU0?resourcekey=0-eR5IgUrlyVP9Asehjz0p5A",
  "PCS 125": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYaGNxaDM1RjNDS1E?resourcekey=0-_rUSbm_b-XhkZlxyfmbDxA",
  "PCS 211": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYUzYxYjFtRE1tOFU?resourcekey=0-WoBa8nEGkjxhxx1-l0_49g",
  "AER 309": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYLW5ZOHZZbFpJNU0?resourcekey=0-oRQYFrMtW-pq2S4l_P-V0Q",
  "AER 316": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYeGs1VDNqeTZOOEE?resourcekey=0-pZD9-hOfLUlz9bWudw1aYQ",
  "AER 318": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYMjBMU1ZLWlYxSjg?resourcekey=0-vjOhS9WY3EHdu6ogGbDthg",
  "AER 320": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYY1hrcnVhRVJJQjQ?resourcekey=0-O9oXnk6VE1FFm-F_RwC04A",
  "AER 403": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYYXJ1TXVHMWlScTg?resourcekey=0-y9B50dmwdLbginJO3ohIoA",
  "AER 404": "https://drive.google.com/drive/folders/1QuqlgxNT7zqJnob9ZRz11_0ZWJnSvJ_C",
  "AER 416": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYanY3RE1tY0k3VzA?resourcekey=0-8ZQ0RL44JLOtZEns-GiVZw",
  "AER 423": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYdWY0VGk3b1FGWlU?resourcekey=0-dp3JorFi7tf0Hat1X5LeUQ",
  "EES 512": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYbmdrZHJ3X0V3bW8?resourcekey=0-XRbR06a73_weQQZ8Nn__bw",
  "MTH 410": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYN0hOeHQyc2F6eEE?resourcekey=0-nbg06uMx8wiBi2-RiDJ9gQ",
  "MTH 425": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYaXRyNUdUZ09JZkk?resourcekey=0-oAwgFCyzjcb3Uc3yWeTvlw",
  "AER 504": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYeFVTNDB0czNVSDA?resourcekey=0-rU9ST_FADMXW3Cf-jYI17A",
  "AER 507": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYTFVCVGg4RWd3M0k?resourcekey=0-1tIWlqjEpA_YSUfWIveNDg",
  "AER 509": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYa2pkQWtjTjR5Zkk?resourcekey=0-wP56csIcDRiDh9-_qxm6Og",
  "AER 520": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYNnlsNndCMm81UDg?resourcekey=0-JYjf88qrMkrzSwAjJsWV0w",
  "AER 606": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYV2hCZDRuRlBydVk?resourcekey=0-nSqwPL_zh_r4HXhItzMhdQ",
  "AER 615": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYcDVaTTlfeUhFWVk?resourcekey=0-W9OOFTLSrPysE8qO9DjorQ",
  "AER 621": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYZXJXdkdRN0dtNUE?resourcekey=0-POYZQ-tzMv8zmQybwBPLTA",
  "AER 622": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYdTNEODVkcGNJdFE?resourcekey=0-wCJ_T8YtbGTyDl0bvVtIJQ",
  "EES 612": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYVmhmdUgxMkZEaVE?resourcekey=0-POJTCwHaS7ssqf91gwEa5Q",
  "MTH 510": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYUHByLWJUSFVlTkE?resourcekey=0-2VoJb1zpWbfjugHjmhOfEQ",
  "AER 710": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYNWN6RDA3MFNKb2M?resourcekey=0-_aI_HimNWZOEZY4cLCCRgA",
  "AER 715": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYLWNhcVhOd3REZ1E?resourcekey=0-ymzFqfXZmqNH_C7VpDJtGw",
  "AER 721": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYX2NNX0QtUXdUM00?resourcekey=0-wVEI3SqpH_80pqNiYNEN_Q",
  "AER 722": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYOXBPRzdVeFpZdEk?resourcekey=0-PxfkBYb3cWzjZlrGizoS7Q",
  "AER 723": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYZW9WZFN6NHRkZVE?resourcekey=0-OojQj2lp_bx72k0oWkHqvA",
  "AER 817": "https://drive.google.com/drive/folders/0B3qGvEhOOiYYcEFvU194WEZWclE?resourcekey=0-lpWM51UifENb5jw0AgJuQw"
};
