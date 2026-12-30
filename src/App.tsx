import { useMemo, useRef, useState } from 'react';
import type { ToolSource } from '@tensorpass/aiconnect';
import { AiChatInline } from '@tensorpass/aiconnect-react';
import type { AiModuleHandle, ChatTurn } from '@tensorpass/aiconnect-react';
import { profile, projects, skillGroups, suggestedQuestions } from './data';
import type { Project } from './data';
import { searchProjects } from './search.mjs';

const categories = ['All', 'AI', 'Full Stack', 'Backend', 'Trading'] as const;

const systemPrompt = `You are the portfolio assistant for ${profile.name}, a ${profile.role} based in ${profile.location}.
Answer only from the portfolio facts and tool results available in this conversation. Do not invent employers, metrics, users, revenue, production scale, education details, or contact details.
When a visitor asks about projects, skills, or fit for a role, call search_projects first and ground the answer in its results.
Keep answers concise, specific, and helpful for a recruiter or engineering manager. Include repository links when discussing a project.
Profile links: GitHub ${profile.links.github}; Portfolio ${profile.links.portfolio}; LinkedIn ${profile.links.linkedin}; LeetCode ${profile.links.leetcode}.`;

const portfolioTools: ToolSource = {
  async listTools() {
    return [
      {
        name: 'search_projects',
        description:
          'Search Siddharth Singh Sengar’s portfolio projects by keyword, technology, project type, or category. Use this before recommending or describing projects.',
        annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'Keywords or technologies to search for, such as RAG, React, Node.js, C++, or trading.',
            },
            category: {
              type: 'string',
              enum: ['All', 'AI', 'Full Stack', 'Backend', 'Trading'],
              description: 'Optional project category filter.',
            },
          },
          additionalProperties: false,
        },
      },
      {
        name: 'get_profile_links',
        description: 'Return Siddharth’s public GitHub, portfolio, LinkedIn, and LeetCode links.',
        annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      },
    ];
  },
  async callTool(name, args) {
    if (name === 'search_projects') {
      const query = typeof args.query === 'string' ? args.query : '';
      const category = typeof args.category === 'string' ? args.category : 'All';
      return JSON.stringify(searchProjects(projects, query, category));
    }
    if (name === 'get_profile_links') {
      return JSON.stringify({ githubUsername: profile.githubUsername, ...profile.links });
    }
    throw new Error(`Unknown tool: ${name}`);
  },
};

function renderToolResults(turn: ChatTurn) {
  const found: Project[] = [];
  for (const activity of turn.tools) {
    if (activity.call.name !== 'search_projects' || !activity.result) continue;
    try {
      const parsed = JSON.parse(activity.result) as Project[];
      if (Array.isArray(parsed)) found.push(...parsed);
    } catch {
      // The model still receives the raw tool result; malformed JSON simply has no cards.
    }
  }
  const unique = [...new Map(found.map((project) => [project.id, project])).values()];
  if (unique.length === 0) return null;

  return (
    <div className="tool-results" aria-label="Projects found by the portfolio search tool">
      {unique.map((project) => (
        <a key={project.id} href={project.repo} target="_blank" rel="noreferrer">
          <strong>{project.title}</strong>
          <span>{project.stack.join(' · ')}</span>
        </a>
      ))}
    </div>
  );
}

export default function App({ siteKeyConfigured }: { siteKeyConfigured: boolean }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const chatRef = useRef<AiModuleHandle>(null);

  const visibleProjects = useMemo(
    () => searchProjects(projects, query, category),
    [query, category],
  );

  const askAssistant = (question: string) => {
    document.getElementById('assistant')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => chatRef.current?.ask(question), 350);
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Siddharth AI Portfolio home">
          <span className="brand-mark">S</span>
          <span>Siddharth<span className="brand-accent">.AI</span></span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#how-it-works">How it works</a>
          <a className="nav-cta" href="#assistant">Ask AI</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">TensorPass AI Connect project</p>
            <h1>Ask my portfolio.<br /><span>Powered by your AI.</span></h1>
            <p className="hero-text">
              I’m <strong>{profile.name}</strong>, a {profile.role} from {profile.location}. This page uses
              TensorPass AI Connect so visitors can explore my projects through their own AI account,
              while a local portfolio tool grounds every project answer in real data.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#assistant">Try the AI assistant</a>
              <a className="button secondary" href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub @{profile.githubUsername}
              </a>
            </div>
            <div className="hero-stats" aria-label="Portfolio highlights">
              <div><strong>{projects.length}</strong><span>featured projects</span></div>
              <div><strong>AI + Full Stack</strong><span>core focus</span></div>
              <div><strong>BYO AI</strong><span>visitor account model</span></div>
            </div>
          </div>

          <aside className="hero-card" aria-label="AI Connect status">
            <div className="status-row">
              <span className={`status-dot ${siteKeyConfigured ? 'ready' : 'setup'}`} />
              <strong>{siteKeyConfigured ? 'AI Connect site key configured' : 'Site key setup pending'}</strong>
            </div>
            <p>
              {siteKeyConfigured
                ? 'The chat can use TensorPass free answers when available, or the visitor’s connected AI account.'
                : 'The real AI Connect chat is wired in, but this build has no TensorPass site key yet. Without one, free answers are unavailable and visitors may need to connect their own AI account or AI Wallet.'}
            </p>
            <ul>
              <li>Real <code>@tensorpass/aiconnect-react</code> inline chat</li>
              <li>Local <code>search_projects</code> tool for grounded answers</li>
              <li>No fake AI responses and no provider API key in the browser</li>
            </ul>
          </aside>
        </section>

        {!siteKeyConfigured && (
          <section className="setup-banner" role="status">
            <strong>Setup note:</strong> add <code>VITE_TENSORPASS_SITE_KEY</code> after creating a TensorPass
            site key, then rebuild. The portfolio, search, and project links below already work without it.
          </section>
        )}

        <section id="assistant" className="assistant-section">
          <div className="section-heading">
            <p className="eyebrow">AI Connect assistant</p>
            <h2>Explore the work by asking</h2>
            <p>
              Suggested questions are sent to the real AI Connect module. The assistant can call the local
              portfolio search tool before answering.
            </p>
          </div>

          <div className="suggestions" aria-label="Suggested questions">
            {suggestedQuestions.map((question) => (
              <button key={question} type="button" onClick={() => askAssistant(question)}>
                {question}
              </button>
            ))}
          </div>

          <div className="chat-frame">
            <AiChatInline
              ref={chatRef}
              system={systemPrompt}
              tools={portfolioTools}
              title="Ask about Siddharth"
              intro="Ask about projects, skills, or role fit. Project answers are grounded with a local search tool."
              placeholder="Which project best shows RAG experience?"
              suggestions={suggestedQuestions}
              toolLabels={{
                search_projects: 'Searching portfolio projects',
                get_profile_links: 'Loading profile links',
              }}
              renderToolResults={renderToolResults}
              credit
            />
          </div>
        </section>

        <section id="projects" className="projects-section">
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2>Projects you can inspect</h2>
            <p>Search locally by technology or filter by category. The same search logic powers the AI tool.</p>
          </div>

          <div className="project-controls">
            <label className="search-box">
              <span>Search projects</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try RAG, React, C++, WebSockets…"
                type="search"
              />
            </label>
            <div className="category-tabs" aria-label="Project categories">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={category === item ? 'active' : ''}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <p className="result-count" role="status">
            {visibleProjects.length} of {projects.length} projects shown
          </p>

          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-meta">
                  <span>{project.category}</span>
                  <a href={project.repo} target="_blank" rel="noreferrer">Repository ↗</a>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <div className="chips">
                  {project.stack.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>

          {visibleProjects.length === 0 && (
            <div className="empty-state">
              No project matches that search yet. Try a broader term such as “React”, “Python”, or “AI”.
            </div>
          )}
        </section>

        <section id="skills" className="skills-section">
          <div className="section-heading">
            <p className="eyebrow">Capabilities</p>
            <h2>Skills across AI and product engineering</h2>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article key={group.label}>
                <h3>{group.label}</h3>
                <div className="chips">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="architecture-section">
          <div className="section-heading">
            <p className="eyebrow">Architecture</p>
            <h2>How AI Connect is used here</h2>
          </div>
          <div className="steps">
            <article>
              <span>01</span>
              <h3>Visitor brings the AI</h3>
              <p>AI Connect connects the chat to the visitor’s own AI account or AI Wallet instead of a site-owned provider key.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Portfolio tool grounds answers</h3>
              <p>The model can call <code>search_projects</code>, a read-only local tool over the project data on this page.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Site key unlocks free answers</h3>
              <p>A TensorPass site key enables free answers when available. Without it, the visitor may need to connect an account first.</p>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <div>
          <strong>{profile.name}</strong>
          <span>{profile.role} · {profile.location}</span>
        </div>
        <nav aria-label="Profile links">
          <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.links.portfolio} target="_blank" rel="noreferrer">Portfolio</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.links.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
        </nav>
      </footer>
    </div>
  );
}
