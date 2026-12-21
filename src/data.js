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
  title: env.VITE_TITLE || 'QA Engineer-1',
  tagline: env.VITE_TAGLINE || 'Delivering high-quality releases through thorough testing, automation, and a quality-first approach.',
  location: env.VITE_LOCATION || 'Bengaluru, India',
  email: env.VITE_EMAIL || 'eshashroff44@gmail.com',
  phone: env.VITE_PHONE || '+91-7440830048',
  github: env.VITE_GITHUB_URL || 'https://github.com/shroffeshh29',
  linkedin: env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/esha-shroff-00955a209/',
}

export const about = [
  `I am a Quality Assurance Engineer with 2.5+ years of experience ensuring software quality across enterprise banking and decision-management platforms. My expertise spans test planning, test case design, API testing, database validation, defect management, and test automation using Playwright with TypeScript.`,
  `I also build AI-powered tools that make QA work faster. My project "QA Buddy Pro" is a full-stack AI QA assistant that uses RAG to answer requirement queries and generate test plans and test cases, with LLM outputs evaluated against a golden dataset rather than exact-match assertions.`,
  `Recently promoted to QA Engineer-1 at FICO, I own go-live QA sign-offs and run Playwright suites in Jenkins and GitHub Actions as release quality gates. From authoring 500+ test cases to building 200+ Playwright scenarios that reduced regression effort by ~40%, I bring strong analytical skills, stakeholder collaboration, and a quality-first approach to every release cycle.`
]

export const skills = [
  {
    category: 'Testing',
    items: ['Manual Testing', 'Functional Testing', 'Regression Testing', 'Smoke & Sanity', 'Integration Testing', 'System Testing', 'Exploratory Testing', 'UAT', 'API Testing', 'Automation Testing', 'Performance Testing']
  },
  {
    category: 'Tools',
    items: ['Playwright (TypeScript)', 'Page Object Model', 'Postman', 'JMeter', 'Jira', 'QTest', 'Jenkins', 'GitHub Actions', 'Salesforce Lightning', 'Browser DevTools', 'VS Code', 'Git']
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
    items: ['Next.js', 'React', 'Tailwind CSS', 'FastAPI', 'Python', 'Qdrant', 'Supabase']
  }
]

const githubBase = personal.github === 'https://github.com/YOUR_GITHUB_USERNAME'
  ? 'https://github.com/YOUR_GITHUB_USERNAME'
  : personal.github

export const projects = [
  {
    id: 1,
    title: 'QA Buddy Pro – AI-Powered QA Assistant',
    description: 'A full-stack AI QA assistant with a Python (FastAPI) backend and Qdrant vector database for RAG-based requirement queries, LLM-generated test plans and test cases, flaky test analysis, and Jira integration endpoints. LLM outputs are evaluated against a golden dataset with rubric-based scoring (coverage, relevance, hallucination checks) instead of exact-match assertions, since AI output is probabilistic.',
    techStack: ['React', 'FastAPI', 'Python', 'Qdrant', 'Supabase', 'Groq', 'RAG'],
    github: '',
    liveDemo: 'https://qa-buddy-pro.vercel.app',
    featured: true,
  },
]

export const experience = [
  {
    id: 1,
    company: 'Fair Isaac Corporation (FICO)',
    role: 'QA Engineer-1',
    dates: 'Dec 2026 – Present',
    location: 'Bengaluru, India',
    achievements: [
      'Promoted to QA Engineer-1 in recognition of consistent quality delivery; independently own technical go-live QA sign-offs and production stability for two enterprise banking solutions.',
      'Own end-to-end test design and Playwright + TypeScript automation across both solutions, running suites in Jenkins and GitHub Actions as CI/CD release quality gates on every build.',
      'Lead automation code reviews and shape team standards and best practices for test design, keeping the framework stable, reusable and easy to maintain.',
      'Recognised with SPOT × 4 for independently owning go-live sign-offs and authoring test suites praised for depth of coverage and edge-case precision.'
    ]
  },
  {
    id: 2,
    company: 'Fair Isaac Corporation (FICO)',
    role: 'QA Engineer – Associate',
    dates: 'Jul 2024 – Nov 2026',
    location: 'Bengaluru, India',
    achievements: [
      'Designed and executed functional, regression, integration and UAT test cases across web application and API modules; helped ramp up QA on two enterprise solutions by setting up test environments and authoring test plans.',
      'Performed API and integration testing across REST services; executed 300+ API tests via Postman covering JSON payloads, status codes and business-rule responses for fraud detection and decision-management platforms.',
      'Authored 80+ SQL queries for backend data integrity validation, ensuring UI–DB consistency and accuracy of risk-scoring outputs.',
      'Designed and executed 500+ test cases across web application and API modules for 2 enterprise banking solutions, covering functional, exploratory, regression, smoke/sanity, integration and UAT phases.',
      'Built a Playwright + TypeScript automation suite with 200+ regression scenarios using Page Object Model, reducing manual regression effort by ~40% per release cycle.',
      'Integrated automated Playwright runs into CI/CD pipelines (Jenkins / GitHub Actions) as release quality gates, giving fast feedback on every build.',
      'Logged and triaged 150+ defects in Jira and QTest with full requirement–test case–defect traceability; average defect closure within 2 sprints.',
      'Investigated failures using application logs, network traces and browser DevTools to isolate root causes before raising defects.',
      'Built reusable Playwright fixtures, utilities and test-data management (setup/teardown helpers) to keep tests independent, stable and easy to maintain.',
      'Ran basic performance/load tests with JMeter to check API response times under simulated traffic.',
      'Automated and tested Salesforce Lightning UI workflows end-to-end using Playwright.',
      'Received STOM (Star of the Month) × 3 for sustained quality delivery and cross-functional collaboration.'
    ]
  },
  {
    id: 3,
    company: 'Fair Isaac Corporation (FICO)',
    role: 'QA Engineer – Intern',
    dates: 'Jan 2024 – Jun 2024',
    location: 'Bengaluru, India',
    achievements: [
      'Executed cross-browser UI validation across Chrome, Firefox and Edge; identified 30+ rendering defects.',
      'Collaborated with senior QA engineers during sprint activities, requirement reviews and test planning sessions.'
    ]
  },
  {
    id: 4,
    company: 'Easy2Promo',
    role: 'Customer Support Executive',
    dates: 'Nov 2020 – Jan 2024',
    location: 'Remote',
    achievements: [
      'Resolved 100+ customer support requests per month for international clients, owning the full ticket lifecycle while completing postgraduate studies.'
    ]
  }
]

export const certifications = [
  {
    name: 'ISTQB Certified Tester Foundation Level (CTFL)',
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
