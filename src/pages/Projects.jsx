import { displayTitle } from '../caseStudies';
import { BASE, FEATURED, LINKS, INTERNSHIP_WORK, REPOS } from '../data';

// What I did on each project, shown as a chip on the card (matches each case study's own role line).
const OWN = {
  'onboarding-document-ocr': 'I built this module',
  'realtime-employee-tracking': 'I built the backend',
  'meeting-face-authentication': 'I worked on verification + attendance',
  'ai-training-assessment': 'I contributed',
  'lecture-to-notes-platform': 'I worked on the backend',
  'langchain-rag-studio': 'Author, design to CI',
};

function FeaturedCard({ project, n }) {
  return (
    <a className={`featured-card ${project.lead ? 'flagship' : ''}`} href={`#/work/${project.slug}`} aria-label={`Read case study: ${displayTitle(project)}`}>
      <div className="featured-top"><span className="eyebrow">{project.type}</span><span className="project-mark">↗</span></div>
      <h3><span className="card-num">{String(n).padStart(2, '0')}</span>{displayTitle(project)}</h3>
      <p>{project.summary}</p>
      <div className="tags">{project.cardStack.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <div className="featured-foot"><small className="own-chip">{OWN[project.slug]}</small><span className="read-cs">Read case study →</span></div>
    </a>
  );
}

function GroupHead({ mark, title, meta }) {
  return (
    <div className="wrap group-head">
      <span className="group-mark">{mark}</span>
      <div><h3>{title}</h3><p>{meta}</p></div>
    </div>
  );
}

export default function Projects() {
  const lanciere = FEATURED.filter((p) => p.company === 'Lanciere Technologies');
  const rama = FEATURED.filter((p) => p.company === 'RamanaSoft');
  const repo = REPOS[0];
  return (
    <section id="projects">
      <div className="wrap section-head">
        <span className="eyebrow">Selected work</span>
        <h2>Building useful AI, <em>not just demos.</em></h2>
        <p className="sub">Each project page says exactly what I worked on, how the system works and where its limits are. Start with the first card in each group.</p>
      </div>

      <GroupHead mark="A" title="Professional work · Lanciere Technologies" meta="Feb 2025 — Sep 2026 · AI Developer · production modules of team platforms" />
      <div className="wrap featured-grid">
        {lanciere.map((p, i) => <FeaturedCard key={p.slug} project={p} n={i + 1} />)}
      </div>

      <GroupHead mark="B" title="Internship · RamanaSoft" meta="Nov 2024 — Jan 2025 · AI & Data Science Intern · my main project was LangChain RAG Studio" />
      <div className="wrap featured-grid">
        {rama.map((p, i) => <FeaturedCard key={p.slug} project={p} n={i + 1} />)}
        <div className="repo-links">
          <span>Live browser demo and source for this project</span>
          <a href={`${BASE}${repo.demo}`} target="_blank" rel="noreferrer">Live demo ↗</a>
          <a href={`${LINKS.github}/${repo.gh}`} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </div>
      <div className="wrap sample-head"><h4>More internship work samples</h4><span>Each opens a browser demo or write-up using the real figures</span></div>
      <div className="wrap sample-grid">
        {INTERNSHIP_WORK.map((w) => (
          <article className="sample-card" key={w.title}>
            <span className="work-badge">{w.badge}</span>
            <h4>{w.title}</h4>
            <p>{w.text}</p>
            <div className="ml"><a href={`${BASE}${w.demo}`} target="_blank" rel="noreferrer">View work sample ↗</a><a href={`${LINKS.github}/${w.gh}`} target="_blank" rel="noreferrer">GitHub ↗</a></div>
          </article>
        ))}
      </div>
    </section>
  );
}
