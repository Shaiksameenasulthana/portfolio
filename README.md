# Sameena Sulthana — 2026 Portfolio

A React + Vite portfolio focused on AI engineering, GenAI / LLM applications, Python backend development, and computer vision.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

```bash
npm run deploy
```

The Vite base path is configured in `vite.config.js` for the existing GitHub Pages project URL. Keep `public/Sameena_Sulthana.pdf` updated with the latest approved résumé before publishing.

## Main content files

- `src/caseStudies.js` — **professional project case studies** (cards + dedicated pages are generated from this file).
- `src/pages/CaseStudy.jsx` — case-study page template (opens at `#/work/<slug>`).
- `src/components/FlowDiagram.jsx` — interactive high-level architecture diagram.
- `public/demos/lecture-notes-pipeline.html` — independent, browser-only lecture-to-notes demo (fictional data).
- `public/demos/meeting-face-auth-demo.html` — independent, browser-only face-verification and monitoring demo (synthetic numbers, illustrative thresholds).
- `public/demos/employee-tracking-pipeline.html` — independent, browser-only tracking-pipeline demo (fictional data; agent/extension toggles, check-in, forgotten check-out, shared laptop, agent crash).
- `public/demos/ai-training-assessment-pipeline.html` — independent, browser-only demo in three tabs: (1) full task-evaluation pipeline (upload checks, background job with progress, fingerprint cache, relevance guard, topic research, code applicability, scoring, weighted result, fallback, failure and retry, role views); (2) full mock-test lifecycle (start and question preparation, system and face checks, timed exam with code editor, three proctoring layers, auto-save and resume, results, storage, reports, trainer view); (3) where data lives. Fictional data; AI scores are pre-written samples; weights, thresholds and limits are illustrative values in the `CFG` / `MCFG` blocks.
- Mock-test **question generation and storage** are shown as an *illustrative* design because that service is not in the supplied documents. Replace that section with the real design once you confirm it is publishable.
- `public/demos/resume-rag-intelligence.html` — internship **work sample**: documents the Resume RAG Intelligence tool (architecture, 17 screening prompts, API, stack, security, limitations). Replaces the earlier simulated resume demo.
- `public/demos/superstore-eda.html` — internship **work sample**: Global Superstore exploratory analysis with real figures and seven charts (`public/demos/superstore-eda/`). Replaces the earlier hand-typed demo.
- `public/demos/pandas-analysis.html` — internship **work sample** (not a project card): static page summarising a Pandas analysis of the Global Superstore sample dataset, using the real figures and charts from the analysis repository. Linked from the internship entry in `src/pages/Experience.jsx` and from a badged "Internship work sample" cards at the start of the Projects row (`INTERNSHIP_WORK` in `src/data.js`; all four samples). Charts live in `public/demos/pandas-analysis/`.
- `public/demos/nlp-sentiment.html` — internship **work sample**: the real trained sentiment model (TF-IDF + Logistic Regression, 5,000 word weights exported from scikit-learn) running in the browser, with measured results and limitations. JavaScript output was verified against scikit-learn. Charts live in `public/demos/nlp-sentiment/`. Source project: the `NLP-Text-Processing-and-Sentiment-Analysis` repository. Linked from the internship entry and the INTERNSHIP_WORK cards.
- `public/demos/langchain-rag-studio.html` — **RamanaSoft internship project** demo for LangChain RAG Studio (case study at `#/work/langchain-rag-studio`). Browser-only: document search, five SQL reports, a live SQL-safety validator, resume keyword matching and the retrieval-evaluation harness. Data is the repository's own (fictional handbook, six synthetic resumes, 10 gold questions, and report results from running the project's seeded `sample_data.py` generator: 500 synthetic customers, 500 synthetic loan applicants). The ranking, report matching and `validate_sql` logic are JavaScript ports of `offline.py` and `sql_qa.py`; the handbook is split by paragraph here (the app uses 1,000/200 chunks). The model-backed FAISS + BM25 + LLM path is **not** running. Replaces the earlier hand-written Text-to-SQL demo, whose schema was invented.
- `public/demos/document-ocr-verification.html` — independent, browser-only OCR-verification demo (fictional text; checksum, normalisation, fuzzy matching, candidate vs HR views).
- `src/data.js` — profile links, internship work samples, selected code repositories and skills (featured work is re-exported from `caseStudies.js`).
- `src/pages/Hero.jsx` — hero section.
- `src/pages/Projects.jsx` — professional case-study cards and code and data explorations.
- `src/pages/Experience.jsx` — employment, internship and education.
- `src/pages/Skills.jsx` — technical skills.
- `src/pages/About.jsx` — profile summary.
- `src/pages/Contact.jsx` — contact links.
- `src/index.css` — visual theme and responsive styling.

## Content accuracy notes

Professional project cards are summaries of work described in the supplied portfolio and prior project context. They are not presented as public live demos. Add repository or demo links only when the relevant public project is available and approved for sharing. The existing voice assistant is a browser-based portfolio helper; its current scripted knowledge base should not be described as a live LLM integration unless it is connected to a model API.

## Case studies

Each professional project has a page at `#/work/<slug>`, e.g. `#/work/lecture-to-notes-platform`. Hash routing keeps deep links working on GitHub Pages; existing anchors such as `#projects` still work.

Sections render only when they have content: problem, solution, stack, architecture, workflow, my contribution, implementation, challenges, results and learnings. Sections without verified information are left out rather than guessed. To add one, give the project in `caseStudies.js` a `challenges: [['Heading', 'Text'], ...]` or `outcomes: ['...']` field.

### Before publishing, review

- **LangChain RAG Studio:** the card and case study say 36 test functions (counted from the repository). I could not install LangChain in the build environment, so I did not run the test suite. Run `pytest -q` and `ruff check .` in the repository and confirm they pass before keeping the "tests and CI" claims. Confirm the GitHub repository name `LangChain-RAG-Projects` and that it is public, and push the upgraded bundle so the portfolio links match it.

- **Problem statements** for the non-flagship projects were written from each project's stated purpose. Confirm they match reality.
- **Product names are withheld.** The flagship is titled "AI Lecture-to-Notes Platform". Only rename it if your employer approves.
- **Exports:** the earlier card said DOCX/PPTX, but the project documentation says PDF/DOCX. All mentions (case study, experience, skills, voice assistant) now say PDF/DOCX. Update them together if PPTX was also supported.
- **AI Training & Assessment** was enriched from the platform documentation. The product name, rubric weights, thresholds and all security/weakness findings from the internal interview guide are deliberately left out. Only the four items under *My contribution* are claims about your own work; promote platform items to a *Challenges* section only for things you personally solved.
- Confirm with your employer that the high-level descriptions are acceptable to publish.

### Intake template for adding detail to a project

```
Project / slug:
My role & dates:            Team size:
Modules / files I owned:    (bullet list)
Tech I personally used:     vs. team stack:
2–3 challenges I solved:    problem → what I did → result
Verifiable outcomes:        (shipped to prod, replaced manual step, numbers you can prove)
Must NOT be mentioned:
```
