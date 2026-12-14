export const handle = "kushjainv1903";
export const github = "https://github.com/" + handle;
export const owner = {
  name: "Kush Jain",
  email: "kushjainv@gmail.com",
  photo: "/images/kush.png",
  alt: "Kush Jain in a black suit against a dark studio backdrop",
  cal: "kush-jain-xpzmyf",
  // TODO(owner) Confirm the shared resume opens publicly and points to the current PDF.
  resume:
    "https://drive.google.com/file/d/1FVb4j5cexMBiuKFYNg3adzIUQxdr_0bG/view?usp=sharing",
  // TODO(owner) Confirm the role, availability and pitch.
  role: "Full-stack Developer",
  availability: "Open to opportunities",
  pitch:
    "I build web apps, APIs, and mobile tools that make everyday tasks simpler.",
  // TODO(owner) Personalize the bio and interests.
  bio: "I’m Kush, a developer who likes turning a messy problem into a small, useful tool. My projects range from a study planner to a bug tracker and an AR measuring app.",
  focus:
    "I work across the interface and the API, from modelling the data to designing what happens when someone taps a button.",
  interests: ["Developer tools", "Learning technology", "Augmented reality"],
  // TODO(owner) Verify the skills and stack against your experience.
  skills: ["Python", "JavaScript", "React", "Node.js", "Kotlin"],
  socials: {
    GitHub: github,
    LinkedIn: "https://www.linkedin.com/in/kush-jain-98bb65297",
    LeetCode: "https://leetcode.com/u/master_kush/",
    Instagram: "https://www.instagram.com/kushvj19/",
  },
};
export const booking = "https://cal.com/" + owner.cal;
export const sections = [
  ["home", "Home"],
  ["about", "About me"],
  ["projects", "Featured projects"],
  ["stack", "Tech stack"],
  ["github", "GitHub activity"],
  ["book", "Book a call"],
  ["contact", "Contact"],
] as const;
export const copy = {
  skip: "Skip to content",
  menu: "Open section menu",
  close: "Close menu",
  navigation: "Explore",
  resume: "Resume",
  email: "Email",
  github: "GitHub",
  scroll: "Scroll to explore",
  pause: "Pause motion",
  play: "Resume motion",
  interests: "Interests",
  skills: "Core skills",
  built: "Built with",
  top: "Back to top",
};
export const stack = [
  [
    "Languages",
    "Write API logic, browser features and native Android code.",
    ["Python", "JavaScript", "Kotlin"],
  ],
  [
    "Frontend",
    "Build interactive views and responsive dashboards.",
    ["React", "Vite", "Tailwind CSS"],
  ],
  [
    "Backend",
    "Expose study plans and manage bug reports through REST APIs.",
    ["Node.js", "Express", "FastAPI"],
  ],
  [
    "Data/AI",
    "Store project data and validate learning signals for rule-based recommendations.",
    ["MongoDB", "Mongoose", "Pydantic"],
  ],
  [
    "Cloud/DevOps",
    "Package services and automate repeatable checks.",
    ["Docker", "GitHub Actions"],
  ],
  [
    "Tools",
    "Track changes, test endpoints and build Android apps.",
    ["Git", "Pytest", "Android Studio"],
  ],
] as const;
export const built = [
  "Next.js 15",
  "TypeScript",
  "Tailwind CSS v4",
  "Framer Motion",
];
export const activity = {
  empty:
    "Recent activity isn’t available right now. Visit GitHub for the latest updates.",
  view: "View GitHub profile",
  stats: [
    "Total contributions",
    "Current streak",
    "Longest streak",
    "Most active day",
  ],
  day: "day",
  days: "days",
  commit: "commit",
  commits: "commits",
  stars: "stars",
  updated: "Updated",
  period: "Commit contributions · Last 12 months",
  languages: "Languages by code size",
  popular: "Popular repositories",
  less: "Less",
  more: "More",
  none: "—",
  noDescription: "View repository on GitHub",
  explore: "Explore commit activity by date",
  legend: "Select a day or use the arrow keys to explore activity.",
  showAll: "More languages",
};
export const demos = {
  code: "Code",
  live: "Live",
  preview: "Live preview",
  close: "Close preview",
  role: "Role",
  note: "Interactive example running in this browser.",
  accuracy: "Topic accuracy with zero failed attempts",
  tiers: ["Critical", "Weak", "Moderate", "Strong", "Mastered"],
  ticket: "Example bug · Save button stays disabled",
  states: ["Open", "In progress", "Resolved"],
  advance: ["Start work", "Resolve", "Reopen"],
  axes: ["Width", "Height", "Depth"],
  unit: "cm",
  distance: "Distance between two points",
  ar: "Simulate moving the second anchor in 3D space.",
};
export const calendar = {
  link: "Open Cal.com",
  description: "Choose a time to talk about a project or an opportunity.",
  loading: "Loading available times…",
  failed: "The calendar is taking a while. You can book directly on Cal.com.",
  title: "Kush Jain’s booking calendar",
};
// TODO(owner) Confirm project roles. Add hosted URLs to replace the interactive examples if available.
export const projects = [
  {
    repo: "Learning-Recommendation-Engine",
    title: "Learning Recommendation Engine",
    image: "learning.png",
    alt: "Swagger interface for the learning recommendations API",
    problem: "Practice scores alone don’t tell students what to study next.",
    impact: "The API ranks topics and explains each recommendation.",
    role: "Backend developer",
    tags: ["Python", "FastAPI", "Pydantic"],
    live: "",
  },
  {
    repo: "PatchLog",
    title: "PatchLog",
    image: "patchlog.jpg",
    alt: "PatchLog dashboard in dark mode with filters and an issue list",
    problem: "Bug reports get scattered across notes and chats.",
    impact:
      "A local dashboard keeps priorities, reproduction steps and fixes together.",
    role: "Full-stack developer",
    tags: ["React", "Express", "MongoDB"],
    live: "",
  },
  {
    repo: "AR-Tape-Measure-Android",
    title: "AR Tape Measure",
    image: "measure.jpg",
    alt: "Android camera showing an augmented reality distance reading",
    problem: "Need a quick measurement without a tape measure?",
    impact:
      "Pick two points in the camera view to see the distance between them.",
    role: "Android developer",
    tags: ["Kotlin", "ARCore", "Sceneform"],
    live: "",
  },
];
