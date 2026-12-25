/**
 * Content for /about: Dominic Mushayi's CV.
 * Public on purpose: leave out the home address, personal phone and email,
 * date of birth, ID details and the referees' contact details.
 */

export const PERSON = {
  name: "Dominic Mushayi",
  role: "Founder, Modern Digital Labs",
  linkedin: "https://www.linkedin.com/in/dominicmushayi",
  github: "https://github.com/demenico14",
};

export const PROFILE =
  "First-class Artificial Intelligence and Machine Learning graduate with hands-on experience in full-stack development, fintech systems and ATM infrastructure. I build production-ready applications, integrate secure payment systems and deploy AI-powered tools that solve real problems in agriculture, hospitality and financial services.";

export const AWARD = {
  title: "First Prize, Best Prototype",
  event: "POTRAZ-NUST ICT Research Symposium 2026",
  date: "Oct 2026",
  host: "POTRAZ & National University of Science and Technology (NUST), Bulawayo",
  body: "First place in the prototype category at Zimbabwe's premier ICT research symposium, competing against doctors, professors and established researchers.",
  funnel: [
    { value: 236, label: "abstracts submitted" },
    { value: 98, label: "accepted" },
    { value: 62, label: "full papers" },
    { value: 31, label: "presented" },
  ],
};

export const EXPERIENCE = [
  {
    company: "Rainbow Towers Hotel",
    role: "Graduate Trainee, Research & Innovation",
    period: "Jul 2026 – Present",
    summary:
      "Rainbow Tourism Group's Graduate Trainee Research & Innovation Programme: turning hotel business problems into measurable digital, research and innovation outcomes.",
    points: [
      "Research and innovation: research design, root-cause analysis, benchmarking, data quality and Power BI dashboards, with each project measured against a baseline.",
      "Business information systems: service desk, incident, problem and change management, systems documentation and rapid low-code pilots.",
      "Workflow automation and integrations, customer and market intelligence (occupancy, ADR, RevPAR), and network security and resilience.",
    ],
  },
  {
    company: "Strategic Information Systems",
    role: "Software Engineering Intern",
    period: "Nov 2024 – Nov 2025",
    summary: "Full-stack fintech solutions and ATM infrastructure support across live banking environments.",
    points: [
      "Optimised POS systems through code refactoring, multithreading and real-time API integration, enabling dual-currency and mobile payment support.",
      "Implemented OAuth 2.0, AES-GCM encryption and role-based access control (RBAC) to reduce data exposure risk.",
      "Led full-cycle development of a React Native mobile app and a Next.js web app with Firebase: real-time authentication, transaction management and offline-capable analytics dashboards.",
      "Managed end-to-end Wincor Nixdorf ATM commissioning: RM4 recycler deployment, CrypTA firmware flashing, EMV and contactless configuration (NCR CAM II) and PCI-compliant key management with KCV verification.",
    ],
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "R", "SQL", "JavaScript", "TypeScript"] },
  { group: "ML & AI", items: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras", "Hugging Face", "LLMs", "NLP", "Computer Vision"] },
  { group: "Data", items: ["Pandas", "NumPy", "Matplotlib", "OpenCV", "Statistical Analysis", "Feature Engineering"] },
  { group: "Dev & Cloud", items: ["React Native", "Next.js", "Firebase", "AWS", "Docker", "Git", "REST APIs", "CI/CD"] },
  { group: "Domain", items: ["ATM Systems", "Cryptographic Key Injection", "PCI DSS", "EMV", "OAuth 2.0", "AES-GCM"] },
  { group: "Soft skills", items: ["Interpersonal", "Proactive & self-motivated", "Organised"] },
];

export const EDUCATION = [
  { title: "BSc (Hons) Artificial Intelligence & Machine Learning", place: "University of Zimbabwe · First Class Honours", date: "Aug 2022 – Aug 2026" },
  { title: "Cambridge International A Level", place: "Mathematics, Computer Science & Physics", date: "" },
  { title: "Cambridge International O Level / IGCSE", place: "Midlands Christian College", date: "Nov 2018 – Jun 2020" },
];

export const CERTIFICATIONS = [
  { title: "Ethical Hacker", place: "Cisco", date: "Jan 2025" },
  { title: "JavaScript Essentials 1", place: "Cisco Networking Academy", date: "Jun 2023" },
  { title: "PCAP: Programming Essentials in Python", place: "Cisco Networking Academy", date: "Nov 2022" },
  { title: "HSK Level 2, Chinese Proficiency Test", place: "Confucius Institute Headquarters (Hanban)", date: "Mar 2018" },
  { title: "HSK Level 1, Chinese Proficiency Test", place: "Confucius Institute Headquarters (Hanban)", date: "Dec 2016" },
];

export const PROJECTS = [
  {
    name: "CEAZ",
    tag: "Client website",
    href: "https://ceaz.co.zw",
    body: "The website for the Catering Employers' Association of Zimbabwe, the employers' voice in the catering and hospitality industry. It brings collective agreements, wage schedules, labour guidance, membership and association news together in one place.",
  },
  {
    name: "Chirimwa",
    tag: "AI & Machine Learning",
    href: "https://chirimwa.co.zw",
    body: "AI-powered crop yield and disease prediction for smallholder farmers. It analyses satellite imagery and land data to forecast yields and shows the insights through a web interface. My University of Zimbabwe final-year project, and the prototype that won the POTRAZ-NUST symposium.",
  },
  {
    name: "Rattle Road",
    tag: "Mobile game · Android",
    href: "/rattleroad",
    body: "A cartoon physics hill-driving game across Zimbabwe: eight places to drive, from Harare City and Matobo Hills to Hwange, Kariba, Victoria Falls and Great Zimbabwe, six vehicles from a Rank Runner minibus to a Scotch Cart, and upgrades bought with Baobab coins. Free on Google Play.",
  },
  {
    name: "Modern Digital Labs",
    tag: "Software development practice",
    href: "/",
    body: "My software development practice: custom web, mobile and AI-driven solutions for clients across Zimbabwe, from requirements gathering through development, deployment and ongoing support.",
  },
];
