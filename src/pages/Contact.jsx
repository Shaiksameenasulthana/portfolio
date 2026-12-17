import { LINKS } from '../data';
export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap contact-panel">
        <span className="eyebrow">Have a role or a project in mind?</span>
        <h2>Let's make<br /><em>something useful.</em></h2>
        <p>I'm interested in opportunities across AI Engineering, GenAI / LLM development and Python backend engineering.</p>
        <div className="contact-actions"><a className="btn" href={LINKS.email}>Start a conversation ↗</a><a className="btn secondary" href={LINKS.resume} download>Download résumé ↓</a></div>
        <div className="contact-links"><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={LINKS.phone}>Phone ↗</a></div>
      </div>
    </section>
  );
}
