// All content is taken from Suresh_Kare_Resume.pdf. Do not add claims that are not in the resume.

export const profile = {
  name: 'Suresh Kare',
  title: 'Full Stack Engineer & Backend Lead',
  role: 'Software Development Engineer 2',
  company: 'Dhan AI',
  summary:
    'I design and ship scalable, event-driven backend systems, from a service-qualification engine that integrates 8+ enterprise systems in parallel to a notification platform reaching 300K+ live users.',
  email: 'suresh20526@gmail.com',
  phone: '+91 8328577085',
  phoneHref: 'tel:+918328577085',
  linkedin: 'https://www.linkedin.com/in/sureshkare/',
  github: 'https://github.com/sureshkare',
  resumeUrl: `${import.meta.env.BASE_URL}Suresh_Kare_Resume.pdf`,
}

export const impact = [
  { value: '~4 yrs', label: 'Building distributed backend systems since Feb 2023' },
  { value: '8+', label: 'Enterprise systems integrated in parallel, streamed over SSE' },
  { value: '1M+', label: 'Notifications a year delivered to 300K+ live users' },
]

export const about = {
  paragraphs: [
    'I am a full stack engineer with close to 4 years of experience. My focus is the backend: Node.js, TypeScript, Python and Java, with front-end work in React. Most of my work is microservices and event-driven architecture with Kafka, REST and GraphQL API design, and data modeling in PostgreSQL, MongoDB and Redis.',
    'I started at Dhan AI as a Junior Software Developer on an enterprise notification platform and was promoted twice, to SDE 2. Today I own delivery end to end, lead sprint planning, and architected the Service Qualification Engine from scratch. I care about the parts that keep systems running: containerization, CI/CD, automated testing, observability, quick root-cause fixes in production, and mentoring the engineers around me.',
  ],
  facts: [
    { label: 'Languages', value: 'English, Telugu' },
    { label: 'Interests', value: 'Technical blogging, open source contribution' },
    { label: 'Exploring', value: 'Agentic AI' },
  ],
}

export type Role = {
  title: string
  company: string
  period: string
  current?: boolean
  points: string[]
  environment: string[]
}

export const experience: Role[] = [
  {
    title: 'Software Development Engineer 2',
    company: 'Dhan AI',
    period: 'Apr 2026 – Present',
    current: true,
    points: [
      'Owned delivery end to end, from gathering requirements to production release, and led sprint planning for the team.',
      'Architected and built the Service Qualification Engine from scratch to production-ready, integrating 8+ enterprise systems in parallel with real-time results over Server-Sent Events.',
      'Worked on the Service Qualification Engine and the Field Services & Operations Platform at the same time, delivering both on schedule.',
      'Mentored teammates through code reviews, pairing and shared ownership, helping them grow into bigger roles.',
      'Took ownership of production issues, driving triage, root-cause analysis and fixes to keep platforms stable.',
    ],
    environment: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'Server-Sent Events', 'Microservices', 'System Design', 'Kubernetes', 'Elastic Stack'],
  },
  {
    title: 'Software Development Engineer 1',
    company: 'Dhan AI',
    period: 'Jun 2025 – Apr 2026',
    points: [
      'Trained interns on the codebase, engineering practices and delivery workflows, getting them productive quickly.',
      'Worked with internal stakeholders to clarify requirements, agree priorities and plan releases.',
      'Resolved production issues on the Customer Notifications Platform, improving the reliability of customer communications.',
      'Developed backend services and event-driven workflows with Node.js, TypeScript, Kafka and Redis, plus backend APIs and integrations for the Field Services & Operations Platform.',
    ],
    environment: ['Node.js', 'TypeScript', 'Kafka', 'Redis', 'PostgreSQL', 'MongoDB', 'REST APIs', 'Docker', 'Jenkins', 'GitLab CI/CD', 'Jest'],
  },
  {
    title: 'Junior Software Developer',
    company: 'Dhan AI',
    period: 'Feb 2023 – Jun 2025',
    points: [
      'Built and maintained backend services and APIs with Node.js and TypeScript for an enterprise customer notification platform.',
      'Contributed to event-driven notification workflows using Kafka and Redis, with a focus on scalability and reliability.',
      'Supported notification processing and operational troubleshooting in production.',
    ],
    environment: ['Node.js', 'TypeScript', 'JavaScript', 'Kafka', 'Redis', 'MongoDB', 'REST APIs', 'Git'],
  },
]

export const achievement = {
  title: 'Career growth & recognition',
  text: 'Recognized for resolving critical production issues quickly and reliably, driving root-cause analysis and lasting fixes that kept enterprise platforms stable.',
}

export type Project = {
  name: string
  role: string
  period: string
  outcome: { value: string; label: string }
  summary: string
  points: string[]
  stack: string[]
}

export const projects: Project[] = [
  {
    name: 'Service Qualification Engine',
    role: 'Backend Lead & Architect',
    period: 'Apr 2026 – Present',
    outcome: { value: '8+ systems', label: 'integrated in parallel, results streamed in real time' },
    summary: 'A platform built from scratch that determines address-level service availability, eligible products and speeds.',
    points: [
      'Integrated 8+ enterprise systems in parallel and streamed qualification results in real time using Server-Sent Events.',
      'Implemented asynchronous bulk qualification with BullMQ and Redis, plus nearby serviceable-address discovery.',
      'Deployed and operated the platform on Kubernetes with Elastic Stack observability.',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'SSE', 'Kubernetes'],
  },
  {
    name: 'Field Services & Operations Platform',
    role: 'Backend Engineer',
    period: 'Dec 2025 – Apr 2026',
    outcome: { value: 'Parallel delivery', label: 'shipped on schedule alongside the Service Qualification Engine' },
    summary: 'An enterprise platform supporting service activation, troubleshooting and installation workflows.',
    points: [
      'Built backend APIs and service integrations that power day-to-day operational processes.',
      'Maintained and enhanced services, resolved issues and supported delivery across the platform.',
    ],
    stack: ['Node.js', 'TypeScript', 'Backend APIs', 'Service Integrations'],
  },
  {
    name: 'Customer Notifications Platform',
    role: 'Backend Engineer',
    period: 'Feb 2023 – Dec 2025',
    outcome: { value: '1M+ / year', label: 'notifications delivered to 300K+ live users' },
    summary: 'An enterprise platform delivering notifications reliably across distributed services.',
    points: [
      'Built backend services and event-driven workflows with Kafka and Redis, focused on scalability and reliability.',
      'Supported notification processing, operational troubleshooting and platform enhancements in production.',
    ],
    stack: ['Node.js', 'TypeScript', 'Kafka', 'Redis'],
  },
]

export const skillGroups = [
  {
    id: 'core',
    label: 'Languages & Core',
    description: 'The languages and fundamentals I build with every day.',
    skills: ['Node.js', 'TypeScript', 'JavaScript', 'Python', 'Java', 'Data Structures & Algorithms', 'System Design', 'Microservices Architecture'],
  },
  {
    id: 'apis',
    label: 'APIs, Frontend & AI',
    description: 'How services talk to each other and to people.',
    skills: ['REST', 'GraphQL', 'Microservices', 'Event-Driven Architecture', 'Server-Sent Events', 'React.js', 'Agentic AI (exploring)'],
  },
  {
    id: 'data',
    label: 'Data & Messaging',
    description: 'Storage, caching, streams and queues.',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'BullMQ'],
  },
  {
    id: 'ops',
    label: 'Cloud, CI/CD & Quality',
    description: 'Shipping, running and observing it in production.',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI/CD', 'Jest', 'ELK / Elastic Stack', 'Git'],
  },
]

export const education = [
  {
    degree: 'Bachelor of Technology, Mechanical Engineering',
    school: 'International Institute of Information Technology (IIIT), Nuzvid',
    period: '2014 – 2018',
    grade: '8.3 / 10',
  },
  {
    degree: 'Intermediate (12th)',
    school: null,
    period: '2012 – 2014',
    grade: '8 / 10',
  },
]

// Add LinkedIn recommendations here, quoted exactly as written. The section stays hidden while this is empty.
export const recommendations: { quote: string; name: string; role: string }[] = []

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]
