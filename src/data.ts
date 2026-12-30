export type ProjectCategory = 'AI' | 'Full Stack' | 'Backend' | 'Trading';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  highlights: string[];
  repo: string;
}

export const profile = {
  name: 'Siddharth Singh Sengar',
  role: 'Full-Stack & AI Engineer',
  location: 'Gurugram, India',
  githubUsername: 'mpca100-gif',
  links: {
    github: 'https://github.com/mpca100-gif',
    portfolio: 'https://siddharth12312-github-io.vercel.app/',
    linkedin: 'https://www.linkedin.com/in/siddharthsengar-iitp',
    leetcode: 'https://leetcode.com/u/sidpratap3456/',
  },
};

export const skillGroups = [
  { label: 'AI / ML', skills: ['LangChain', 'RAG', 'AI Agents', 'PyTorch', 'vLLM', 'OpenAI / Gemini APIs'] },
  { label: 'Frontend', skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Redux'] },
  { label: 'Backend', skills: ['Python', 'FastAPI', 'Django', 'Node.js', 'Express', 'REST APIs'] },
  { label: 'Data & DevOps', skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Qdrant / Chroma', 'Docker', 'AWS', 'Kubernetes'] },
];

export const projects: Project[] = [
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    category: 'AI',
    summary: 'Resume parsing and role-fit analysis that compares candidate skills with a job description and surfaces gaps.',
    stack: ['Python', 'FastAPI', 'React', 'LLM APIs', 'SQLite'],
    highlights: ['Structured skill extraction', 'Job-description matching', 'Actionable improvement suggestions'],
    repo: 'https://github.com/mpca100-gif/ai-resume-analyzer',
  },
  {
    id: 'enterprise-rag',
    title: 'Enterprise RAG Platform',
    category: 'AI',
    summary: 'Document question-answering platform built around retrieval-augmented generation and grounded responses.',
    stack: ['Python', 'FastAPI', 'LangChain', 'Vector Search', 'React'],
    highlights: ['Document ingestion pipeline', 'Semantic retrieval', 'Grounded answer generation'],
    repo: 'https://github.com/mpca100-gif/enterprise-rag-platform',
  },
  {
    id: 'workforce-portal',
    title: 'Workforce Resource Portal',
    category: 'Full Stack',
    summary: 'Internal workforce and resource-management portal with role-based workflows and operational dashboards.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    highlights: ['Role-based access', 'Resource allocation views', 'Dashboard reporting'],
    repo: 'https://github.com/mpca100-gif/workforce-resource-portal',
  },
  {
    id: 'shopbase',
    title: 'ShopBase E-commerce',
    category: 'Full Stack',
    summary: 'E-commerce application covering product discovery, cart flows and order-management foundations.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    highlights: ['Product catalog', 'Cart and checkout flow', 'Admin-ready data model'],
    repo: 'https://github.com/mpca100-gif/shopbase-ecommerce',
  },
  {
    id: 'realtime-chat',
    title: 'Real-Time Chat Engine',
    category: 'Backend',
    summary: 'Real-time messaging engine focused on low-latency delivery, rooms and presence-style interactions.',
    stack: ['Node.js', 'WebSockets', 'Redis', 'React', 'TypeScript'],
    highlights: ['Room-based messaging', 'Live message delivery', 'Scalable event design'],
    repo: 'https://github.com/mpca100-gif/realtime-chat-engine',
  },
  {
    id: 'algo-trading',
    title: 'Algo Trading & Market Making',
    category: 'Trading',
    summary: 'Paper-trading and market-making software exploring order books, spread quoting, risk controls and backtesting.',
    stack: ['C++', 'Python', 'Market Data', 'Risk Management', 'Backtesting'],
    highlights: ['Double-sided spread quoting', 'Stop-loss and drawdown guards', 'Paper-trading only'],
    repo: 'https://github.com/mpca100-gif/algo-trading-india',
  },
];

export const suggestedQuestions = [
  'Which project best shows Siddharth’s RAG experience?',
  'Show projects built with React and Node.js.',
  'What has Siddharth built in algo trading?',
  'Summarize Siddharth’s strongest AI skills.',
];
