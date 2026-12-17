import { useEffect } from 'react';
import { CASE_STUDIES, findCase, displayTitle } from '../caseStudies';
import { BASE } from '../data';
import FlowDiagram from '../components/FlowDiagram';

const List = ({ items }) => <ul className="cs-list">{items.map((t) => <li key={t}>{t}</li>)}</ul>;

export default function CaseStudy({ slug }) {
  const cs = findCase(slug);
  const idx = CASE_STUDIES.indexOf(cs);

  useEffect(() => {
    document.title = cs ? `${displayTitle(cs)} · Case study | Sameena Sulthana` : 'Case study | Sameena Sulthana';
    return () => { document.title = 'Sameena Sulthana | AI Engineer · GenAI · Python Backend'; };
  }, [cs]);

  if (!cs) {
    return (
      <section className="cs cs-missing"><div className="wrap">
        <span className="eyebrow">Not found</span><h1>That case study doesn’t exist.</h1>
        <a className="btn" href="#projects">← Back to work</a>
      </div></section>
    );
  }

  // Only sections with real content are rendered, and numbering follows what is shown.
  const sections = [
    cs.problem && ['problem', 'Problem', <List items={cs.problem} />],
    cs.solution && ['solution', 'Solution', <List items={cs.solution} />],
    cs.stack && ['stack', 'Technology stack', (
      <>
        <div className="cs-stack">
          {cs.stack.map(([group, items]) => (
            <div key={group}><span>{group}</span><div className="tags">{items.map((t) => <span key={t}>{t}</span>)}</div></div>
          ))}
        </div>
        {cs.stackNote && <p className="flow-note">{cs.stackNote}</p>}
      </>
    )],
    cs.architecture && ['architecture', 'Architecture', <FlowDiagram stages={cs.architecture} note={cs.archNote || 'Independently redrawn high-level view using generic components. Select a stage for details.'} />],
    cs.workflow && ['workflow', 'End-to-end workflow', <ol className="cs-steps">{cs.workflow.map((t, i) => <li key={i}><span>{String(i + 1).padStart(2, '0')}</span><p>{t}</p></li>)}</ol>],
    cs.contributions && ['contribution', 'My contribution', (
      <div className="cs-contrib">
        <p className="cs-contrib-intro">{cs.contributions.intro}</p>
        <List items={cs.contributions.items} />
      </div>
    )],
    cs.implementation && ['implementation', cs.implementationTitle || (cs.flagship ? 'Platform engineering highlights' : 'Technical implementation'), (
      <>
        {(cs.implementationNote || cs.flagship) && <p className="flow-note top">{cs.implementationNote || 'Team-level design decisions from the platform documentation, included for system context.'}</p>}
        <div className="cs-impl">{cs.implementation.map(([h, t]) => <div key={h}><h4>{h}</h4><p>{t}</p></div>)}</div>
      </>
    )],
    ...(cs.deepDives || []).map((d, i) => [`deep-${i}`, d.title, (
      <>
        {d.note && <p className="flow-note top">{d.note}</p>}
        <ol className="cs-steps">{d.steps.map(([h, t]) => <li key={h}><span /><p><b>{h}.</b> {t}</p></li>)}</ol>
      </>
    )]),
    cs.challenges && ['challenges', 'Challenges & solutions', <div className="cs-impl">{cs.challenges.map(([h, t]) => <div key={h}><h4>{h}</h4><p>{t}</p></div>)}</div>],
    cs.outcomes && ['outcomes', 'Results', <List items={cs.outcomes} />],
    cs.learnings && ['learnings', 'Key learnings', <List items={cs.learnings} />],
  ].filter(Boolean);

  const prev = CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <article className="cs">
      <header className="cs-hero wrap">
        <a className="cs-back" href="#projects">← All work</a>
        <span className="eyebrow">{cs.type}</span>
        <h1>{displayTitle(cs)}</h1>
        <p className="cs-lead">{cs.summary}</p>
        <dl className="cs-meta">
          <div><dt>Company</dt><dd>{cs.company}</dd></div>
          <div><dt>My role</dt><dd>{cs.role}</dd></div>
          <div><dt>Domain</dt><dd>{cs.domain}</dd></div>
          <div><dt>Category</dt><dd>{cs.category}</dd></div>
        </dl>
        {cs.ownership && <p className="cs-ownership"><b>Ownership</b>{cs.ownership}</p>}
        {cs.demo && (
          <div className="cs-demo">
            <a className="btn" href={`${BASE}${cs.demo.href}`} target="_blank" rel="noreferrer">{cs.demo.label} ↗</a>
            <small>{cs.demo.note}</small>
          </div>
        )}
      </header>

      <div className="wrap cs-body">
        <nav className="cs-toc" aria-label="Case study sections">
          {sections.map(([id, title], i) => <a key={id} href={`#/work/${cs.slug}`} onClick={(e) => { e.preventDefault(); document.getElementById(`cs-${id}`)?.scrollIntoView({ behavior: 'smooth' }); }}><span>{String(i + 1).padStart(2, '0')}</span>{title}</a>)}
        </nav>
        <div className="cs-sections">
          {sections.map(([id, title, body], i) => (
            <section key={id} id={`cs-${id}`} className={`cs-sec ${id === 'contribution' ? 'highlight' : ''}`}>
              <h2><span>{String(i + 1).padStart(2, '0')}</span>{title}</h2>
              {body}
            </section>
          ))}
          {cs.confidentiality && <p className="cs-confidential"><b>Confidentiality</b>{cs.productName ? cs.confidentiality.replace(', and the product name is withheld', '') : cs.confidentiality}</p>}
        </div>
      </div>

      <nav className="wrap cs-pager" aria-label="More case studies">
        <a href={`#/work/${prev.slug}`}><small>← Previous</small><b>{displayTitle(prev)}</b></a>
        <a href={`#/work/${next.slug}`} className="next"><small>Next →</small><b>{displayTitle(next)}</b></a>
      </nav>
    </article>
  );
}
