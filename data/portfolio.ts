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
    "https://drive.google.com/file/d/1KgForON5E2ZMjHMyUVNJa4foIePm459M/view?usp=sharing",
  role: "AI/ML & Python Backend Developer",

  availability: "Open to opportunities",

  pitch: "I build machine learning applications and the Python APIs that power them.",
  bio: "I’m Kush. I like building tools that help people decide what to do next.",
  focus: "Take my study planner. A score tells you how you did on a practice test, but what should you study tomorrow? I built a Python API that ranks topics, explains its choices and has 133 unit and integration tests.",
  interests: ["AI agents", "LLM applications", "MLOps"],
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
  ["projects", "Selected work"],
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
  work: "View projects",
  pause: "Pause motion",
  play: "Resume motion",
  interests: "Currently exploring",
  built: "This site was built with",
  top: "Back to top",
};
export const stack = [
  ["Python", "FastAPI", "Pydantic", "Pytest", "Docker", "AWS", "Git", "MySQL", "MongoDB"],
  ["TensorFlow", "Keras", "scikit-learn", "pandas", "NumPy", "Matplotlib", "SQL", "C", "C++"],
] as const;
export const stackIntro = "I train models with scikit-learn and TensorFlow, serve predictions with FastAPI and package services with Docker.";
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
  stats: ["Current streak", "Longest streak", "Most active day"],
  day: "day",
  days: "days",
  contribution: "contribution",
  contributions: "contributions",
  stars: "stars",
  updated: "Updated",
  period: "in the last year",
  languages: "Most used languages",
  less: "Less",
  more: "More",
  none: "—",
  explore: "Explore GitHub contributions by date",
  legend: "Select a day or use the arrow keys to explore activity.",
  showAll: "More languages",
};
export const demos = {
  code: "Code",
  live: "Live",
  preview: "Try demo",
  screenshot: "Screenshot",
  note: "Interactive example",
  accuracy: "Topic accuracy",
  mastery: "Topic mastery",
  steps: ["Review the basics", "Practise this topic", "Try mixed questions", "Try a challenge", "Move to the next topic"],
  tiers: ["Critical", "Weak", "Moderate", "Strong", "Mastered"],
  ticket: "Save button stays disabled",
  states: ["Open", "In progress", "Resolved"],
  advance: ["Start work", "Resolve", "Reopen"],
  axes: ["Width", "Height", "Depth"],
  unit: "cm",
  distance: "Distance between two points",
  ar: "Adjust the second point",
  status: "Issue status",
};
export const calendar = {
  link: "Open Cal.com",
  description: "Have a project in mind?",
  hide: "Close calendar",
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
      "PatchLog keeps priorities, reproduction steps and fixes together in one issue tracker.",
    role: "Developer",
    tags: ["MongoDB", "REST APIs", "Docker"],
    live: "https://patchlog-three.vercel.app/",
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
    tags: ["ARCore", "Android Studio"],
    live: "",
  },
];
