export const profile = {
  name: "Tomás Lopes",
  role: "Software Engineer · Porto",
  email: "tomaslopes.dev@gmail.com",
  github: "https://github.com/tomasflopes",
  linkedin: "https://www.linkedin.com/in/tomasflopes/",
  cv: "/tomas-lopes-cv.pdf",
};

export type Project = {
  name: string;
  year: string;
  text: string;
  stack: string[];
  links: { label: string; href: string }[];
  status?: string;
  story?: string;
  /** A screenshot in public/projects/, 1280 by 640. */
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    name: "AntiRecurso",
    year: "2023 - 2025",
    text: "Exam prep platform for ISEP students. Multiple-choice quizzes across many subjects, used by more than 1,000 students, with over 100,000 exams completed. I also wrote the Python crawler that collected the 8,000+ questions behind it.",
    stack: ["React", "Next.js", "PHP", "TypeScript", "Python"],
    story: "antirecurso",
    image: {
      src: "/projects/antirecurso.webp",
      alt: "The AntiRecurso homepage, with buttons to practice exams and browse study notes.",
    },
    links: [
      { label: "Live", href: "https://antirecurso.nei-isep.org" },
      {
        label: "Source",
        href: "https://github.com/Nucleo-Estudantes-Informatica-ISEP/antirecurso",
      },
    ],
  },
  {
    name: "RobDroneGo",
    year: "2023",
    text: "Fleet management for robots and drones moving around a university campus, built by a team of five as the integrative project of my degree's fifth semester. Domain-driven services in Node.js and .NET, a Prolog planner that sequences tasks with a genetic algorithm, and a 3D campus view in Three.js.",
    stack: ["TypeScript", "C#", "Prolog", "MongoDB", "Three.js"],
    story: "robdronego",
    links: [
      { label: "Source", href: "https://github.com/miseEnPlace-dev/lapr5" },
    ],
  },
  {
    name: "Looplane",
    year: "2026",
    text: "Short programming challenges for students. Inputs are generated per student and answers are checked against reference solvers, so it only ever compares output text and never runs submitted code.",
    stack: ["Next.js", "PostgreSQL", "Docker"],
    story: "looplane",
    image: {
      src: "/projects/looplane.webp",
      alt: "The Looplane themes page, a grid of challenge themes such as AI, Basketball and Biology.",
    },
    links: [
      { label: "Source", href: "https://github.com/tomasflopes/looplane" },
    ],
  },
  {
    name: "Progno",
    year: "2026",
    text: "A personal finance tracker for transactions, categories and recurring entries. The backend follows an onion architecture, with a type-safe tRPC API validated by Zod, and sign-in through Google or GitHub.",
    stack: ["Fastify", "tRPC", "Prisma", "React"],
    links: [],
    status: "In progress",
  },
  {
    name: "Damas",
    year: "2026",
    text: "Spanish checkers in the browser, written in plain TypeScript with the game rules covered by tests.",
    stack: ["TypeScript", "Jest"],
    links: [{ label: "Source", href: "https://github.com/tomasflopes/damas" }],
  },
  {
    name: "Sampi",
    year: "2020",
    text: "My final high school project and my first fullstack one: a mobile app for my friends' Sunday football league, to keep every match and stat.",
    stack: ["React Native", "Node.js", "MongoDB"],
    story: "sampi",
    links: [{ label: "Source", href: "https://github.com/tomasflopes/sampi" }],
  },
];

export type Station = {
  id: string;
  name: string;
  year: string;
  line: "work" | "projects" | "both";
  title: string;
  org?: string;
  text?: string;
  points?: string[];
  links?: { label: string; href: string }[];
  current?: boolean;
};

/** A stop for a project: its name, text and links come from `projects`. */
function projectStation(
  name: string,
  stop: Pick<Station, "id" | "year" | "org">,
): Station {
  const project = projects.find((p) => p.name === name);
  if (!project) throw new Error(`No project called "${name}" in content.ts`);
  return {
    ...stop,
    name,
    title: name,
    line: "projects",
    text: project.text,
    links: project.links,
  };
}

/** Newest first: the line opens on today and rides back in time. */
export const stations: Station[] = [
  {
    id: "blip-engineer",
    name: "Software Engineer",
    year: "2026",
    line: "work",
    title: "Software Engineer",
    org: "Blip",
    points: [
      "Backend features in Java and Scala, on Spring and Kafka.",
      "Technical planning for features that span 7 microservices.",
      "Code reviews, deployments and Python automation.",
    ],
    current: true,
  },
  {
    id: "teaching",
    name: "Teaching",
    year: "2026",
    line: "both",
    title: "Guest Assistant Professor",
    org: "Departamento de Engenharia Informática, ISEP",
    text: "Practical classes of Algorithms and Programming for first-year students.",
    current: true,
  },
  projectStation("Progno", {
    id: "progno",
    year: "2026",
    org: "Side project, in progress",
  }),
  projectStation("Looplane", {
    id: "looplane",
    year: "2026",
    org: "Side project",
  }),
  {
    id: "msc",
    name: "MSc",
    year: "2025",
    line: "both",
    title: "MSc Software Engineering",
    org: "Instituto Superior de Engenharia do Porto",
    text: "Back at ISEP for a master's, alongside work.",
  },
  {
    id: "blip-associate",
    name: "Associate Engineer",
    year: "2025",
    line: "work",
    title: "Associate Software Engineer",
    org: "Blip",
    text: "Backend services with Java, Kafka and Cassandra.",
  },
  {
    id: "enei",
    name: "ENEI",
    year: "2024",
    line: "projects",
    title: "Head Coordinator, ENEI'25",
    org: "Encontro Nacional de Estudantes de Informática",
    text: "Led the organization of the national meeting of computer science students, run by NEI-ISEP, NIAEFEUP and NCGM. Four days at FEUP and ISEP in April 2025, with 500+ participants, 21 talks, 33 workshops, competitions and a job fair.",
    links: [{ label: "Website", href: "https://www.eneiconf.pt" }],
  },
  {
    id: "blip-intern",
    name: "Blip Intern",
    year: "2024",
    line: "work",
    title: "Application Engineering Intern",
    org: "Blip",
    text: "Restructured an Apache Storm cluster, cutting its resource usage by 50%.",
  },
  projectStation("RobDroneGo", {
    id: "robdronego",
    year: "2023",
    org: "Degree project (LAPR-5), team of five",
  }),
  {
    id: "nei-isep",
    name: "NEI-ISEP",
    year: "2023",
    line: "projects",
    title: "President, NEI-ISEP",
    org: "Núcleo de Estudantes de Informática do ISEP",
    text: "Led the computer engineering student association in 2023/24, a team of 60+ members across several departments, and represented it in presentations and workshops.",
  },
  projectStation("AntiRecurso", {
    id: "antirecurso",
    year: "2023",
    org: "NEI-ISEP, the student association I presided over in 2023/24",
  }),
  {
    id: "critical",
    name: "Critical Manufacturing",
    year: "2023",
    line: "work",
    title: "Software Developer Intern",
    org: "Critical Manufacturing",
    text: "Built a dashboard for analyzing product test suites, used by the team and by clients.",
  },
  {
    id: "bsc",
    name: "ISEP",
    year: "2021",
    line: "both",
    title: "BSc Computer Engineering",
    org: "Instituto Superior de Engenharia do Porto",
    text: "Finished in 2024 with a final grade of 17/20.",
  },
  projectStation("Sampi", {
    id: "sampi",
    year: "2020",
    org: "High school final project",
  }),
  {
    id: "high-school",
    name: "Colégio de Gaia",
    year: "2017",
    line: "both",
    title: "IT and Multimedia Technologies",
    org: "Colégio de Gaia · Double-certification course",
    text: "High school focused in IT, from 2017 to 2020. Where both lines start.",
  },
];

export const glance: { label: string; title: string; detail: string }[] = [
  {
    label: "Now",
    title: "Software Engineer at Blip",
    detail: "Backend Engineer in Java and Scala, on Spring and Kafka.",
  },
  {
    label: "Teaching",
    title: "Guest Assistant Professor at ISEP",
    detail: "Algorithms and Programming for first-year students.",
  },
  {
    label: "Education",
    title: "MSc Software Engineering, ISEP",
    detail: "In progress, finishing in 2028.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Java", "Scala", "TypeScript", "Python", "SQL"],
  },
  {
    group: "Backend",
    items: ["Spring", "Kafka", "Apache Storm", "Node.js", "Fastify"],
  },
  {
    group: "Data",
    items: ["Cassandra", "PostgreSQL", "MongoDB", "Elasticsearch"],
  },
  { group: "Frontend", items: ["React", "Next.js", "CSS"] },
  {
    group: "Tooling",
    items: ["Docker", "Git", "GitHub Actions", "JUnit", "Bash"],
  },
];
