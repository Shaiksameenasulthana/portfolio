import { PHOTO } from '../data';

export default function About() {
  return (
    <section id="about">
      <div className="wrap about-layout">
        <div className="about-photo"><img src={PHOTO} alt="Sameena Sulthana" loading="lazy" /><span>ABOUT / 2026</span></div>
        <div className="about-copy"><span className="eyebrow">A little about me</span><h2>I build AI features<br /><em>that survive real use.</em></h2>
          <p>I am an AI engineer and Python backend developer. At Lanciere Technologies I built the OCR document-verification module of an employee portal, the real-time backend of an employee-tracking module, and worked on the face-verification and attendance services of a meeting platform. I also contributed to LLM-based assessment and training workflows.</p>
          <p>What I care about most is what happens after the demo: validating model output before it reaches a user, keeping a human in the loop for decisions, and measuring results instead of eyeballing them. My RamanaSoft internship project, LangChain RAG Studio, was built around exactly that: it turns LangChain notebooks into a tested package with hybrid retrieval, guarded text-to-SQL, an evaluation harness, 36 tests and CI.</p>
          <p>The same internship also produced a measured NLP sentiment model (87.1% ± 1.4 cross-validated accuracy against a 50% baseline), a resume-screening RAG tool and two retail-data analyses.</p>
          <div className="about-facts"><div><span>EDUCATION</span><strong>B.Tech, CSE</strong></div><div><span>LOCATION</span><strong>Hyderabad, India</strong></div><div><span>FOCUS</span><strong>AI + Python Backend</strong></div></div>
        </div>
      </div>
    </section>
  );
}
