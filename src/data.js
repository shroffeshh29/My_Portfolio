/**
 * Portfolio Data Configuration
 * ==========================================
 * All personal data is sourced from environment variables (via Vite's import.meta.env).
 * Edit the .env file in the project root to customize — no JSX edits needed.
 *
 * Vite rule: Only env vars prefixed with VITE_ are exposed to the client.
 * Do NOT put secrets in VITE_ variables — they get bundled into the JS.
 */

const env = import.meta.env

export const personal = {
  name: env.VITE_NAME || 'Esha Shroff',
  title: env.VITE_TITLE || 'Quality Assurance Engineer',
  tagline: env.VITE_TAGLINE || 'Delivering high-quality releases through thorough testing, automation, and a quality-first approach.',
  location: env.VITE_LOCATION || 'Bengaluru, India',
  email: env.VITE_EMAIL || 'eshashroff44@gmail.com',
  phone: env.VITE_PHONE || '+91-7440830048',
  github: env.VITE_GITHUB_URL || 'https://github.com/shroffeshh29',
  linkedin: env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/esha-shroff-00955a209/',
}

export const about = [
  `I am a Quality Assurance Engineer with 2.5+ years of experience ensuring software quality across enterprise banking and decision-management platforms. My expertise spans test planning, test case design, API testing, database validation, defect management, and test automation using Playwright with TypeScript.`,
  `I also build tools that make QA work faster. My project "Test Strategy Buddy" transforms Jira requirements into structured test strategies, test plans, and test cases, reducing manual test design effort.`,
  `I thrive in Agile environments where quality is a shared responsibility. From authoring 500+ test cases to building 200+ Playwright scenarios that reduced regression effort by ~40%, I bring strong analytical skills, stakeholder collaboration, and a quality-first approach to every release cycle.`
]

export const skills = [
  {
    category: 'Testing',
    items: ['Manual Testing', 'Functional Testing', 'Regression Testing', 'Smoke & Sanity', 'Integration Testing', 'System Testing', 'UAT', 'API Testing', 'Automation Testing']
  },
  {
    category: 'Tools',
    items: ['Playwright (TypeScript)', 'Postman', 'Jira', 'QTest', 'VS Code', 'Git']
  },
  {
    category: 'Database',
    items: ['SQL', 'Data Integrity Checks', 'Query-based Verification', 'Backend Validation']
  },
  {
    category: 'Web / UI',
    items: ['HTML', 'CSS', 'Cross-browser Inspection & Validation']
  },
  {
    category: 'Methodologies',
    items: ['Agile', 'Scrum', 'Sprint Planning', 'Stand-ups', 'Retrospectives']
  },
  {
    category: 'Frameworks',
    items: ['Next.js', 'React', 'Tailwind CSS']
  }
]

const githubBase = personal.github === 'https://github.com/YOUR_GITHUB_USERNAME'
  ? 'https://github.com/YOUR_GITHUB_USERNAME'
  : personal.github

export const projects = [
  {
    id: 1,
    title: 'Test Strategy Buddy',
    description: 'An AI-powered application that transforms Jira requirements into structured test strategies, test plans, and test cases. Reduces manual test design effort and improves QA productivity through automated test artifact generation, in-app management, export capabilities, and integrated defect creation.',
    techStack: ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'JIRA REST API', 'RicePot', 'Blast'],
    github: `${githubBase}/test-strategy-buddy`,
    liveDemo: 'https://test-strategy-buddy-gules.vercel.app',
    featured: true,
  },
]

export const experience = [
  {
    id: 1,
    company: 'Fair Isaac Corporation (FICO)',
    role: 'QA Engineer – Associate',
    dates: 'July 2024 – Present',
    location: 'Bengaluru, India',
    achievements: [
      'Received STOM (Star of the Month) × 3 recognition for sustained quality delivery and cross-functional collaboration.',
      'Received SPOT × 4 recognition for independently owning technical go-live QA sign-offs ensuring production stability, and for authoring comprehensive test suites praised for depth of coverage & edge-case precision.',
      'Designed & executed 500+ test cases across web application and API modules for 2 enterprise banking solutions covering functional, regression, smoke/sanity, integration & UAT phases.',
      'Built Playwright + TypeScript automation suite with 200+ regression scenarios, reducing manual regression effort by ~40% per release cycle.',
      'Executed 300+ API tests via Postman — validating JSON payloads, status codes & business-rule responses across REST endpoints for fraud detection & decision management platforms.',
      'Authored 80+ SQL queries for backend data integrity validation, ensuring UI–DB consistency and accuracy of risk-scoring outputs against expected business logic.',
      'Logged & triaged 150+ defects in Jira & QTest with full requirement–test-case–defect traceability; average defect closure within 2 sprints.',
      'Contributed to QA ramp-up on 2 enterprise solutions by setting up test environments, authoring test plans & onboarding to Scrum ceremonies across 5 sprints.'
    ]
  },
  {
    id: 2,
    company: 'Fair Isaac Corporation (FICO)',
    role: 'QA Engineer – Intern',
    dates: 'January 2024 – June 2024',
    location: 'Bengaluru, India',
    achievements: [
      'Executed cross-browser UI validation across Chrome, Firefox & Edge; identified 30+ rendering defects ensuring consistent quality across environments.',
      'Collaborated with senior QA engineers during sprint activities, requirement reviews, and test planning sessions.'
    ]
  },
  {
    id: 3,
    company: 'Easy2Promo',
    role: 'Customer Support Executive',
    dates: 'Nov 2020 – Jan 2024',
    location: 'Remote',
    achievements: [
      'Managed and resolved 100+ customer support requests per month for international clients across multiple industries.',
      'Handled the complete support lifecycle including ticket management, issue investigation, resolution, and follow-up communication.',
      'Developed strong stakeholder management, communication, problem-solving, and time management skills while working remotely alongside full-time postgraduate studies.'
    ]
  }
]

export const certifications = [
  {
    name: 'ISTQB Foundation Level',
    provider: 'Indian Testing Board',
    date: 'October 2025',
    type: 'Certificate',
    pdf: '/certificates/istqb-foundation.pdf',
    thumbnail: '/certificates/istqb-foundation.png',
    url: '',
    description: 'Internationally recognized certification in software testing fundamentals, test design techniques, and test management. Certificate No: CTFL-149773 India.',
  },
  {
    name: 'Playwright with TypeScript',
    provider: 'Udemy',
    date: '',
    type: 'Certificate',
    pdf: '',
    thumbnail: '',
    url: '',
    description: 'End-to-end web test automation with Playwright and TypeScript.',
  },
  {
    name: 'Software Testing Fundamentals',
    provider: 'Udemy',
    date: '',
    type: 'Certificate',
    pdf: '',
    thumbnail: '',
    url: '',
    description: 'Core software testing concepts, test design techniques, and the defect lifecycle.',
  },
]

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'SCSIT, DAVV, Indore',
    gpa: '8.90 / 10',
    year: 'May 2024'
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'SCSIT, DAVV, Indore',
    gpa: '8.76 / 10',
    year: 'May 2022'
  }
]
