import { BASE } from '../data';

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap section-head">
        <span className="eyebrow">Career journey</span>
        <h2>Experience & <em>education.</em></h2>
        <p className="sub">Professional responsibilities, internship experience and academic background.</p>
      </div>
      <div className="wrap timeline">
        <article className="timeline-card">
          <div className="timeline-meta"><span className="eyebrow">Professional experience</span><span>Feb 2025 — Sep 2026</span></div>
          <h3>AI Developer <span>· Lanciere Technologies</span></h3>
          <p className="sub" style={{ marginTop: 6 }}>Team products in HR-tech, EdTech and video meetings. I built backend and AI modules and contributed to the wider platforms.</p>
          <ul>
            <li><b>OCR document verification.</b> Built the pipeline that reads onboarding documents, extracts fields per document type, and compares them with the candidate’s form using matching that tolerates case, date formats and common OCR confusions. Results go to HR, who make the final call. AWS S3 storage and HR notifications included.</li>
            <li><b>Real-time employee tracking.</b> Built the Django Channels, WebSockets and Redis layer behind a live admin dashboard, and the protocol used by a desktop agent and browser extension. Added defensive check-in logic and scheduled jobs to repair sessions left open.</li>
            <li><b>Face verification and AI attendance.</b> Worked on identity checks with InsightFace embeddings and in-session monitoring with MediaPipe for a meeting platform.</li>
            <li><b>LLM workflows.</b> Contributed to transcript processing, class summarisation, question generation, mock tests and rubric-based candidate evaluation, and integrated OpenAI and Groq-hosted Llama models for different tasks.</li>
            <li><b>Lecture-to-notes platform.</b> Worked on the backend of an AI product that turns recorded lectures into notes, mind maps, flashcards and quizzes through a speech-to-text and LLM pipeline.</li>
          </ul>
          <div className="tags"><span>Python</span><span>Django</span><span>FastAPI</span><span>LLM APIs</span><span>Computer Vision</span><span>AWS</span></div>
        </article>
        <article className="timeline-card">
          <div className="timeline-meta"><span className="eyebrow">Internship</span><span>Nov 2024 — Jan 2025</span></div>
          <h3>AI & Data Science Intern <span>· RamanaSoft</span></h3>
          <p className="sub" style={{ marginTop: 6 }}>Where I learned to build and measure GenAI and ML systems. My main project was LangChain RAG Studio.</p>
          <ul>
            <li><b>LangChain RAG Studio (main project).</b> Turned separate LangChain notebooks into one tested Python package: hybrid-search document Q&A (FAISS + BM25 + rank fusion) with citations, text-to-SQL behind a safety validator and read-only connection, resume matching for human reviewers, and a retrieval-evaluation harness (hit-rate@k, MRR@k). Runs offline with no API key or with OpenAI. 36 tests and GitHub Actions CI. <a className="more" href="#/work/langchain-rag-studio">Read the case study →</a></li>
            <li><b>NLP sentiment package.</b> Reusable package (cleaning, TF-IDF, four classifiers, 24 tests). Found and fixed a negation bug and measured every change with repeated cross-validation: best model 87.1% ± 1.4 accuracy on 2,000 public movie reviews against a 50% baseline. Stemming and the bug fix made no measurable difference, and I report that.</li>
            <li><b>Resume-screening RAG tool.</b> LlamaIndex, OpenAI embeddings and an in-memory vector index: plain-English questions over PDF, DOCX and TXT resumes, 17 HR screening prompts, a command-line workflow and a Flask API.</li>
            <li><b>Retail data analysis.</b> Two analyses of the Global Superstore sample dataset (51,290 order rows): an exploratory analysis with seven charts, and a modular Pandas script with data-quality checks, feature engineering and exported CSV reports.</li>
          </ul>
          <p style={{ marginTop: 18, display: 'flex', gap: 22, flexWrap: 'wrap' }}><a className="more" href={`${BASE}demos/resume-rag-intelligence.html`} target="_blank" rel="noreferrer">View resume RAG work sample ↗</a><a className="more" href={`${BASE}demos/superstore-eda.html`} target="_blank" rel="noreferrer">View exploratory analysis work sample ↗</a><a className="more" href={`${BASE}demos/pandas-analysis.html`} target="_blank" rel="noreferrer">View Pandas analysis work sample ↗</a><a className="more" href={`${BASE}demos/nlp-sentiment.html`} target="_blank" rel="noreferrer">Try the NLP sentiment model ↗</a></p>
          <div className="tags"><span>Python</span><span>Pandas</span><span>Matplotlib</span><span>Seaborn</span><span>LangChain</span><span>LlamaIndex</span><span>OpenAI Embeddings</span><span>ChromaDB</span><span>scikit-learn</span><span>NLTK</span></div>
        </article>
      </div>
      <div className="wrap education-card">
        <div><span className="eyebrow">Education</span><h3>B.Tech · Computer Science & Engineering</h3><p>Anurag Engineering College, Ananthagiri</p></div>
        <div className="education-result"><strong>8.6 / 10</strong><span>2020 — 2024 · CGPA</span></div>
      </div>
    </section>
  );
}
