/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this one file to update the whole site.
 * ─────────────────────────────────────────────────────────────
 */

export type Entry = {
  title: string;
  /** Links the title when set. */
  href?: string;
  /** Short label on the right, such as a date. */
  meta?: string;
  description: string;
  tech?: string[];
};

export const siteUrl = "https://efrenmedina.vercel.app";

export const profile = {
  name: "Efren Medina Arias",
  title: "Software Engineer",
  /** Used by search engines and link previews. */
  summary:
    "Software engineer and Computer Science student at the University of Toronto, working with Python, Java, TypeScript, React and FastAPI.",
  bio: [
    "I’m a software engineer and Computer Science student at the University of Toronto. I like designing software that solves problems people actually feel.",
    "Lately I’ve been building tools that connect AI to everyday work. I’m looking for a 2027 software engineering internship.",
  ],
};

export const education: Entry[] = [
  {
    title: "University of Toronto",
    meta: "Expected Apr 2029",
    // \u00a0 is a non-breaking space, so the GPA stays on one line.
    description:
      "Honours Bachelor of Science, Computer Science (Co-op). GPA\u00a04.00\u00a0/\u00a04.00, Dean’s List.",
  },
];

export const experience: Entry[] = [
  {
    title: "Software Engineer Intern, Invictus Accounting Group",
    meta: "May 2026 – Aug 2026",
    description:
      "Automated financial review for 30+ accountants with software I helped take from idea to production. Shipped an internal admin dashboard and prototyped an MCP server for AI assistants. Added end-to-end tests that cut manual QA from 30 minutes to 3, and made releases a repeatable one-minute step.",
    tech: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Azure",
      "Playwright",
      "MCP",
    ],
  },
  {
    title: "Program Instructor, City of Port Alberni",
    meta: "Mar 2023 – Aug 2025",
    description:
      "Rose from volunteer to instructor in two years, leading programs and community events for 500+ participants and supervising youth activities.",
  },
];

export const projects: Entry[] = [
  {
    title: "Stock Trading Simulator",
    href: "https://github.com/EfrenMedina/paper-trading-app",
    meta: "Team project",
    description:
      "A desktop app for practising investing with real prices and pretend money, with charts, orders and a full record of every trade.",
    tech: ["Java", "Swing", "SQLite", "JUnit", "GitHub Actions"],
  },
  {
    title: "Canvas Student MCP",
    href: "https://github.com/EfrenMedina/canvas-student-mcp",
    description:
      "A read-only server that lets AI assistants look up your Canvas courses, deadlines and files.",
    tech: ["Python", "Model Context Protocol", "pytest", "GitHub Actions"],
  },
  {
    title: "Syllabus Calendar",
    href: "https://github.com/EfrenMedina/syllabus-calendar",
    description:
      "Turns a syllabus PDF into events you can check, correct and import into any calendar.",
    tech: ["Next.js", "TypeScript", "Python", "FastAPI", "Claude API", "Docker"],
  },
  {
    title: "UofT Course Navigator",
    href: "https://github.com/EfrenMedina/uoft-course-planner",
    meta: "Team project",
    description:
      "Maps prerequisites for over 5,300 courses and shows which to take next to reach the one you want.",
    tech: ["Python", "Tkinter", "Plotly", "BeautifulSoup"],
  },
];

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["Python", "Java", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "Frameworks",
    items: ["React", "Next.js", "FastAPI", "Tailwind CSS", "JUnit", "pytest", "Playwright"],
  },
  {
    category: "Tools",
    items: [
      "Git",
      "Docker",
      "Azure",
      "PostgreSQL",
      "SQLite",
      "GitHub Actions",
      "CI/CD",
      "REST APIs",
    ],
  },
  {
    category: "AI",
    items: ["Claude API", "Claude Code", "Model Context Protocol (MCP)"],
  },
];

export const links: { label: string; href: string }[] = [
  { label: "GitHub", href: "https://github.com/EfrenMedina" },
  { label: "LinkedIn", href: "https://linkedin.com/in/efrenmedinaa" },
];
