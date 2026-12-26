// Single source for everything the site says. Facts come from the resume
// (public/resume.pdf) and the project repositories; don't add claims here that
// neither of them supports.

export const LINKS = {
  email: "vaibhavjain24102006@gmail.com",
  github: "https://github.com/Vaibhav24102006",
  linkedin: "https://www.linkedin.com/in/vaibhav-jain-56b0b8328",
  resume: "/resume.pdf",
} as const;

export const NAV = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/cosmos", label: "Cosmos" },
  { href: "/contact", label: "Contact" },
] as const;

export type Shot = { src: string; width: number; height: number; alt: string; caption: string };
export type Step = { name: string; note: string; end?: "ok" | "stop" };

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: string;
  stack: string[];
  summary: string;
  body: string[];
  /** What Vaibhav built. Only set when the resume or commit history supports it. */
  contribution?: string;
  flow?: Step[];
  shots: Shot[];
  /** How the screenshots were made, or why there are none. */
  shotNote: string;
  facts?: { title: string; rows: [string, string][]; note?: string };
  limits?: string[];
  source?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "anglebot",
    title: "AngelGuard",
    category: "Defensive security",
    status: "Prototype",
    stack: ["Python", "PyQt", "SQLite", "pefile"],
    summary:
      "A Windows tool that watches a folder for new programs, inspects each one without running it, and explains the risk.",
    body: [
      "Most people decide whether to open a download by its name and icon. AngelGuard reads the file itself: its headers, the system functions it imports, and how random its contents look, which can point to packed or hidden code.",
      "The warning, the details view and the history all read the same saved result, so the score and the reasons never disagree. The repository is called AngleBot.",
    ],
    contribution:
      "Built the folder monitoring, static analysis of executables, risk scoring, saved history and desktop interface.",
    flow: [
      { name: "New program", note: "Folder monitor waits until the file is complete" },
      { name: "Static analysis", note: "Headers, imports and entropy. The file is never run" },
      { name: "Risk score", note: "Fixed rules, 0 to 100" },
      { name: "Saved result", note: "One SQLite record with the reasons" },
      { name: "Warning", note: "Shown for suspicious and high-risk files", end: "stop" },
    ],
    shots: [
      { src: "/projects/anglebot/history.webp", width: 1200, height: 700, alt: "AngelGuard history window listing three test files with their classification and score", caption: "Analysis history" },
      { src: "/projects/anglebot/analysis-details.webp", width: 1200, height: 800, alt: "AngelGuard details window showing a high-risk result with its reasons and section entropy", caption: "Details for one file, with the reasons behind its score" },
      { src: "/projects/anglebot/warning.webp", width: 750, height: 677, alt: "AngelGuard warning dialog for a high-risk file", caption: "The warning a user sees" },
    ],
    shotNote: "Real interface, captured with harmless test files made for the purpose.",
    facts: {
      title: "How the score adds up",
      rows: [
        ["High-entropy section", "+40"],
        ["Not a valid Windows program", "+40"],
        ["Empty or malformed file", "+30"],
        ["Suspicious import", "+20"],
      ],
      note: "20 or more is Suspicious. 60 or more is High risk.",
    },
    limits: [
      "It warns and explains. It doesn't delete, quarantine or block anything.",
      "Many harmless programs use an import on the suspicious list, so false positives are expected.",
      "Files over 50 MB are skipped and reported as not analysed, never as safe.",
    ],
    source: "https://github.com/Vaibhav24102006/AngleBot",
  },
  {
    slug: "forensicflow",
    title: "ForensicFlow",
    category: "Digital forensics",
    status: "In development",
    stack: ["FastAPI", "React", "YOLOv8", "Hugging Face"],
    summary: "Upload an image and get a report on its metadata, signs of editing and signs of AI generation.",
    body: [
      "A single check rarely settles whether an image can be trusted. ForensicFlow runs several, then puts the results in one report with an authenticity score from 0 to 100.",
    ],
    flow: [
      { name: "Image", note: "Uploaded in the browser" },
      { name: "Objects", note: "What the picture contains, using YOLOv8" },
      { name: "Metadata", note: "Camera, timestamps, location, editing software" },
      { name: "AI check", note: "Model and pixel statistics" },
      { name: "Report", note: "Score, risk level and next steps", end: "ok" },
    ],
    shots: [
      { src: "/projects/forensicflow/upload.webp", width: 1200, height: 700, alt: "ForensicFlow upload screen, ready for an image", caption: "Upload screen, before an analysis" },
    ],
    shotNote: "Real interface, captured before an analysis was run.",
    limits: ["The scores are indicators for a person to weigh. They aren't proof that an image is real or fake."],
  },
  {
    slug: "research-harness",
    title: "Security Research Harness",
    category: "Application security",
    status: "Experimental, in development",
    stack: ["Python", "Ollama", "Burp Suite"],
    summary: "Connects Burp Suite to language models on my own machine to help with vulnerability research on authorized targets.",
    body: [
      "Language models are quick to suggest that something is vulnerable, and often wrong. The harness treats every suggestion as unproven until an evidence check passes.",
      "Traffic goes from Burp Suite through a local bridge to a model running in Ollama, and the research stays inside a defined scope.",
    ],
    contribution:
      "Designed the harness and its Burp Suite bridge, and built the validation step that rejects a finding unless its evidence checks pass.",
    flow: [
      { name: "Authorized target", note: "Defined scope" },
      { name: "Burp Suite", note: "Requests, through a local bridge" },
      { name: "Local model", note: "Suggests what to look at, using Ollama" },
      { name: "Evidence check", note: "Fails closed: no proof, no finding" },
      { name: "Finding", note: "Ready for me to review", end: "ok" },
    ],
    shots: [],
    shotNote: "No screenshots yet. The diagram shows how it works.",
    limits: [
      "Tested with synthetic evidence so far.",
      "It's a research aid. It doesn't test targets by itself and isn't ready for production use.",
    ],
  },
  {
    slug: "complaint-analysis",
    title: "Cybercrime Complaint Analysis",
    category: "Cyber investigation",
    status: "Prototype",
    stack: ["Python", "FastAPI", "SQLite", "PaddleOCR", "Tesseract", "OpenCV", "Ollama"],
    summary: "Turns complaint documents into structured records that an officer reviews, without data leaving the machine.",
    body: [
      "Built during my internship at Rajasthan Police Headquarters, Jaipur. Complaints arrive as documents, and someone has to turn them into records that can be searched and reviewed.",
      "Everything runs locally, so sensitive complaint data is never sent to an outside AI service.",
    ],
    contribution:
      "Built the FastAPI backend, the database layer and the text-recognition pipeline, combining rule-based extraction with a local model.",
    flow: [
      { name: "Document", note: "Cleaned up with OpenCV" },
      { name: "Text recognition", note: "PaddleOCR, with Tesseract as fallback" },
      { name: "Extraction", note: "Rules first, local model in support" },
      { name: "Validation", note: "Checks on each extracted field" },
      { name: "Officer review", note: "A person makes the decision", end: "ok" },
    ],
    shots: [],
    shotNote: "No screenshots or source link, because this was built for a police department.",
  },
  {
    slug: "oasis",
    title: "Oasis",
    category: "Web",
    status: "Web project",
    stack: ["WordPress", "WooCommerce"],
    summary: "A storefront for consoles and action figures, with filters, product pages and a cart.",
    body: ["An online shop for gamers. Visitors browse by category, filter by price, open a product and add it to a slide-out cart."],
    shots: [
      { src: "/projects/oasis/product.webp", width: 1120, height: 574, alt: "Oasis product page for a collectible figure with price and add to cart button", caption: "Product page" },
      { src: "/projects/oasis/consoles.webp", width: 985, height: 574, alt: "Oasis console category with search, price filter and products", caption: "Category page with filters" },
      { src: "/projects/oasis/cart.webp", width: 985, height: 574, alt: "Oasis slide-out shopping cart", caption: "Slide-out cart" },
    ],
    shotNote: "Original screenshots from the project, cropped to the page.",
  },
  {
    slug: "fit-india",
    title: "Fit India",
    category: "Web",
    status: "Hackathon project",
    stack: ["HTML", "JavaScript", "Tailwind CSS"],
    summary: "A health and fitness site with a diet-plan form, product catalogue and cart.",
    body: ["Made for the Reckon 6.0 hackathon. Visitors enter their details for a diet plan, or browse supplements and equipment by category."],
    shots: [
      { src: "/projects/fit-india/products.webp", width: 1200, height: 701, alt: "Fit India product catalogue with category filters", caption: "Product catalogue" },
      { src: "/projects/fit-india/home.webp", width: 1200, height: 419, alt: "Fit India home page introduction", caption: "Home page" },
    ],
    shotNote: "Real pages, rendered from the project's code.",
    source: "https://github.com/Vaibhav24102006/fit-india",
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const RESEARCH: { name: string; question: string }[] = [
  { name: "IDOR / BOLA", question: "Can I open someone else's record by changing its ID?" },
  { name: "Broken access control", question: "Does the server check permission, or only hide the button?" },
  { name: "Privilege escalation", question: "Can an ordinary account do what an admin can?" },
  { name: "Authentication", question: "Can a login, reset or session be skipped or reused?" },
  { name: "OAuth / OIDC", question: "Can a sign-in be redirected or swapped to another account?" },
  { name: "API security", question: "Does the API allow things the app never shows?" },
  { name: "Tenant isolation", question: "Can one customer reach another customer's data?" },
];

/** start/end are days from 1 May 2026, used to draw the timeline to scale. */
export type Job = { id: string; role: string; org: string; place: string; dates: string; start: number; end: number; points: string[] };

export const JOBS: Job[] = [
  {
    id: "rajasthan",
    role: "Intern",
    org: "Rajasthan Police Headquarters",
    place: "Jaipur",
    dates: "5 May – 5 June 2026",
    start: 4,
    end: 36,
    points: [
      "Built a prototype that turns cybercrime complaint documents into structured records for officers to review.",
      "Developed its offline text-recognition pipeline, with checks on each extracted field.",
      "Studied how the Intelligence and Financial Fraud branches work, including the 1930 cyber-fraud portal.",
    ],
  },
  {
    id: "amroha",
    role: "Intern",
    org: "Amroha",
    place: "Uttar Pradesh",
    dates: "10 – 20 June 2026",
    start: 40,
    end: 51,
    points: ["Supported cybersecurity awareness activities, investigation-support tasks and technical documentation."],
  },
  {
    id: "agra",
    role: "Cyber Volunteer",
    org: "Cyber Cell, Police Commissionerate Agra",
    place: "Agra",
    dates: "5 July – 5 August 2026",
    start: 65,
    end: 97,
    points: [
      "Analysed Android app files without running them, in support of cyber investigations.",
      "Contributed to internal work within the cyber cell.",
    ],
  },
];

export const SKILL_COLUMNS = ["Bug bounty", "Research harness", "AngelGuard", "ForensicFlow", "Police cyber work", "Labs and courses"];
export const SKILLS: { group: string; rows: [string, number[]][] }[] = [
  {
    group: "Testing",
    rows: [
      ["Access-control and auth testing", [0]],
      ["API security", [0]],
      ["Burp Suite", [0, 1]],
      ["Nmap, Wireshark", [5]],
      ["Kali Linux, Metasploit", [5]],
    ],
  },
  {
    group: "Analysis",
    rows: [
      ["Windows executables (static)", [2]],
      ["Android apps (static)", [4]],
      ["Text recognition, OpenCV", [4]],
    ],
  },
  {
    group: "Building",
    rows: [
      ["Python", [1, 2, 3, 4]],
      ["FastAPI", [3, 4]],
      ["SQLite", [2, 4]],
      ["Local AI models (Ollama)", [1, 4]],
      ["React", [3]],
    ],
  },
];

export const TRAINING: { name: string; detail: string; kind: "Certificate" | "Training" | "Seminar" }[] = [
  { name: "Google Cybersecurity", detail: "Professional Certificate", kind: "Certificate" },
  { name: "CEH v13 coursework", detail: "LinkedIn Learning. Course completed, not the EC-Council certification", kind: "Training" },
  { name: "TryHackMe", detail: "Junior Penetration Tester path, Web Application Security labs, Advent of Cyber", kind: "Training" },
  { name: "Source Code Seminar", detail: "Secure coding and cybersecurity awareness", kind: "Seminar" },
  { name: "KAVACH 1.0", detail: "Cybersecurity awareness and threat prevention", kind: "Seminar" },
];
