// All content is taken from Suresh_Kare_Resume.pdf. Do not add claims that are not in the resume.

export const profile = {
  name: 'Suresh Kare',
  title: 'Full Stack Engineer & Backend Lead',
  role: 'Software Development Engineer 2',
  company: 'Dhan AI',
  summary:
    'I make backend systems fast and reliable: I have cut API latency by 50%, stopped a Kafka crash loop in production, and architected a service-qualification engine that integrates 8+ enterprise systems in parallel.',
  email: 'suresh20526@gmail.com',
  phone: '+91 8328577085',
  phoneHref: 'tel:+918328577085',
  linkedin: 'https://www.linkedin.com/in/sureshkare/',
  github: 'https://github.com/sureshkare',
  resumeUrl: `${import.meta.env.BASE_URL}Suresh_Kare_Resume.pdf`,
}

export const impact = [
  { value: '50%', label: 'Lower API latency after fixing memory leaks in a legacy Node.js service' },
  { value: '60%', label: 'Better system performance after fixing a Kafka consumer crash loop' },
  { value: '8+', label: 'Enterprise systems integrated in parallel, streamed over SSE' },
  { value: '1M+', label: 'Notifications a year delivered to 300K+ live users' },
]

export const about = {
  paragraphs: [
    'I am a backend-focused full stack engineer with nearly 4 years of experience building distributed systems that enterprise platforms rely on at scale. I specialize in making services fast and reliable: I have cut API latency by up to 50% through smarter data access and caching, and I design event-driven microservices that hold up under real production load.',
    'I own features end to end, from API design and data modeling to deployment and monitoring, and I write code with security and maintainability in mind. I started at Dhan AI as a Junior Software Developer and was promoted twice, to SDE 2. Beyond my own work, I communicate clearly across teams, mentor engineers and help raise the bar for code quality.',
    'I am certified as a Claude Developer and a Claude Forward Deployed Engineer, and I am increasingly focused on bringing AI capabilities into production systems.',
  ],
  facts: [
    { label: 'Languages', value: 'English, Telugu' },
    { label: 'Interests', value: 'Technical blogging, open source contribution' },
    { label: 'Focus', value: 'Bringing AI capabilities into production systems' },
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
      'Fixed a Kafka consumer bug where an uncommitted offset caused a message to be reprocessed in a loop, flooding the system and crashing it. The fix stopped the crashes and improved system performance by 60%.',
      'Mentored teammates through code reviews, pairing and shared ownership, helping them grow into bigger roles.',
      'Took ownership of production issues, driving triage, root-cause analysis and fixes to keep platforms stable.',
    ],
    environment: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'Server-Sent Events', 'Microservices', 'System Design', 'Kubernetes', 'Elastic Stack', 'Kibana', 'Git', 'GitLab', 'GitHub', 'Jira', 'Confluence', 'AWS'],
  },
  {
    title: 'Software Development Engineer 1',
    company: 'Dhan AI',
    period: 'Jun 2025 – Apr 2026',
    points: [
      'Worked with internal stakeholders to clarify requirements, agree priorities and plan releases.',
      'Resolved production issues on the Customer Notifications Platform, improving the reliability of customer communications.',
      'Fixed memory leaks in a legacy Node.js service, which stopped recurring production restarts and cut API latency by 50%.',
      'Developed backend services and event-driven workflows with Node.js, TypeScript, Kafka and Redis, plus backend APIs and integrations for the Field Services & Operations Platform.',
    ],
    environment: ['Node.js', 'TypeScript', 'Kafka', 'Redis', 'PostgreSQL', 'MongoDB', 'REST APIs', 'Docker', 'Jenkins', 'GitLab CI/CD', 'Jest', 'Azure'],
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
    environment: ['Node.js', 'TypeScript', 'JavaScript', 'Kafka', 'Redis', 'MongoDB', 'REST APIs', 'Git', 'GCP'],
  },
]

export const certifications = [
  {
    title: 'Certified Claude Developer',
    text: 'Building production applications with Claude, covering prompt design, tool use and APIs.',
  },
  {
    title: 'Certified Claude Forward Deployed Engineer (FDE)',
    text: 'Deploying Claude-powered solutions into enterprise production environments.',
  },
]

export const achievement = {
  title: 'Career growth & recognition',
  text: 'Recognized for resolving critical production issues quickly and reliably, driving root-cause analysis and lasting fixes that kept enterprise platforms stable.',
}

export type Project = {
  name: string
  role: string
  outcome: { value: string; label: string }
  summary: string
  points: string[]
  stack: string[]
}

export const projects: Project[] = [
  {
    name: 'Service Qualification Engine',
    role: 'Lead Engineer',
    outcome: { value: '8+ systems', label: 'integrated in parallel, results streamed in real time' },
    summary: 'A platform built from scratch that determines address-level service availability, eligible products and speeds.',
    points: [
      'Integrated 8+ enterprise systems in parallel and streamed qualification results in real time using Server-Sent Events.',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'Kubernetes'],
  },
  {
    name: 'Field Services & Operations Platform',
    role: 'Backend Engineer',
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
    skills: ['Node.js', 'TypeScript', 'JavaScript', 'Python', 'Java', 'Data Structures & Algorithms', 'High-Level System Design', 'Microservices'],
  },
  {
    id: 'apis',
    label: 'APIs, Frontend & AI',
    description: 'How services talk to each other and to people.',
    skills: ['REST', 'GraphQL', 'Microservices', 'Event-Driven Architecture', 'Server-Sent Events', 'React.js', 'BullMQ', 'Claude: prompt design, tool use & APIs'],
  },
  {
    id: 'data',
    label: 'Databases & Messaging',
    description: 'Storage, caching, streams and queues.',
    skills: ['PostgreSQL', 'MySQL', 'MSSQL', 'MongoDB', 'NoSQL', 'Redis', 'Elasticsearch', 'Kafka'],
  },
  {
    id: 'ops',
    label: 'Cloud, CI/CD & Quality',
    description: 'Shipping, running and observing it in production.',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI/CD', 'Jest', 'ELK / Elastic Stack', 'Git', 'AWS', 'Azure', 'GCP'],
  },
]

export const education = [
  {
    degree: 'Bachelor of Technology, Mechanical Engineering',
    school: 'International Institute of Information Technology (IIIT), Nuzvid, India',
    period: '2014 – 2018',
    grade: '8.3 / 10',
  },
  {
    degree: 'Intermediate (12th)',
    school: 'Board of Intermediate Education, Andhra Pradesh',
    period: '2012 – 2014',
    grade: '8 / 10',
  },
  {
    degree: 'Secondary School Certificate (10th)',
    school: 'Board of Secondary Education, Andhra Pradesh',
    period: 'Mar 2012',
    grade: '9.7 / 10',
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
