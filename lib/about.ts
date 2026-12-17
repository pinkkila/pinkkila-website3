// The content of the About page: intro, "My path", skills and education.
// The texts are copied from the bio and CV documents. The "My path" stories
// are used exactly as written there. The intro is the CV profile without its
// last sentence, because that sentence is the hero text on Home. The details
// of the newest education entry are written for the site and are shorter than
// in the CV.

type TimelineEntry = {
  years: string
  title: string
  story: string
}

type SkillGroup = {
  label: string
  skills: string[]
}

type EducationEntry = {
  degree: string
  // The field of the degree, if the degree name does not say it.
  field?: string
  school: string
  period: string
  specialization: string
  // One or two sentences about the studies.
  details?: string
  links?: { label: string; href: string }[]
}

const intro =
  "I'm a full-stack web developer with a strong mix of technical and people skills. With bachelor's degrees in both software development and sales and marketing, plus work experience in sales, I understand business needs as well as technical ones."

// What I am looking for and where I am. Written for the site, it is not in
// the bio or the CV.
const availability =
  "I'm looking for a software developer role. Based in Finland and ready to relocate, in Finland or abroad."

// In chronological order, oldest first.
const timeline: TimelineEntry[] = [
  {
    years: "2010–2016",
    title: "Business studies and Kela",
    story:
      "I studied sales and marketing at Satakunta University of Applied Sciences and graduated as a Bachelor of Business Administration in 2015. In 2012 I was a trainee at Kela for six months, and from 2013 I worked there as a benefit processor, handling applications for student financial aid and conscript's allowance. At Kela I developed a systematic way of working that allowed me to process applications efficiently without compromising accuracy.",
  },
  {
    years: "2016–2021",
    title: "Music",
    story:
      "After Kela I turned to music. I worked as a freelance musician and music technologist, playing live and doing music production, and from 2017 I studied at Palmgren Conservatory. My goal was to become a Front of House engineer, the person who mixes the sound for the audience at a concert.",
  },
  {
    years: "2020",
    title: "A change of plans",
    story:
      "In 2020 I lost a large part of my high-frequency hearing. With a hearing aid it does not affect my everyday life or my work, but a Front of House engineer has to hear the range I lost, so that career was no longer possible. I completed my qualification in 2021 and moved into sales, the field of my business degree.",
  },
  {
    years: "2021–2022",
    title: "Sales at Gigantti",
    story:
      "I worked as a salesperson at Gigantti, selling consumer electronics and related services. The job was to find out what a customer needed and to explain technical products clearly, whatever their experience level. While working there I started programming in my free time. I was completely hooked on coding, so I decided to become a software developer and left at the end of 2022 to start my studies.",
  },
  {
    years: "2023–2026",
    title: "Software development",
    story:
      "I studied software development at Haaga-Helia and graduated in May 2026 with a bachelor's degree in Business Information Technology. I focused on full-stack web development, including cloud deployment, and on application security. My thesis is about the Backend for Frontend pattern with OAuth 2.0 and OpenID Connect, and in team projects I worked as Scrum Master. This work uses what the earlier years taught me: accuracy from Kela, technical work from music and an understanding of business and customers from sales.",
  },
]

const skillGroups: SkillGroup[] = [
  { label: "Backend", skills: ["Java", "Spring Boot", "REST APIs"] },
  {
    label: "Frontend & Mobile",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Zod",
    ],
  },
  {
    label: "Application Security",
    skills: ["OAuth 2.0", "OpenID Connect", "JWT", "BFF pattern"],
  },
  {
    label: "Testing",
    skills: [
      "JUnit",
      "Mockito",
      "Testcontainers",
      "Jest",
      "Vitest",
      "Playwright",
    ],
  },
  { label: "Data", skills: ["SQL", "PostgreSQL", "Flyway", "Redis"] },
  {
    label: "Cloud & DevOps",
    skills: ["AWS", "Docker", "Linux", "GitHub Actions"],
  },
  { label: "Ways of Working", skills: ["Scrum", "Git"] },
  { label: "AI Tools", skills: ["Claude Code", "JetBrains Air"] },
  { label: "Languages", skills: ["Finnish (native)", "English (fluent)"] },
]

// Newest first.
const education: EducationEntry[] = [
  {
    degree: "Bachelor's degree",
    field: "Business Information Technology",
    school: "Haaga-Helia University of Applied Sciences",
    period: "01/2023–05/2026",
    specialization: "Software Development",
    details:
      "Thesis on the Backend for Frontend pattern with OAuth 2.0 and OpenID Connect. Scrum Master in team projects.",
    links: [
      {
        label: "Thesis (in Finnish)",
        href: "https://urn.fi/URN:NBN:fi:amk-2026051211455",
      },
      {
        label: "Official study record with grades",
        href: "https://opintopolku.fi/koski/opinnot/22696f4880d545bb846a79008840a785",
      },
    ],
  },
  {
    degree: "Vocational Qualification in Music",
    school: "Palmgren Conservatory",
    period: "08/2017–05/2021",
    specialization: "Musician and Music Technologist",
  },
  {
    degree: "Bachelor's degree",
    field: "Business Administration",
    school: "Satakunta University of Applied Sciences (SAMK)",
    period: "08/2010–06/2015",
    specialization: "Sales and Marketing",
  },
]

export { availability, education, intro, skillGroups, timeline }
export type { EducationEntry, SkillGroup, TimelineEntry }
