export const BASE = import.meta.env.BASE_URL;
export const PHOTO = `${BASE}sameena.jpg`;
export const LINKS = {
  email: 'mailto:sameenasulthanashaik1234@gmail.com',
  phone: 'tel:+919618879385',
  linkedin: 'https://linkedin.com/in/shaik-sameena-sulthana',
  github: 'https://github.com/Shaiksameenasulthana',
  resume: `${BASE}Sameena_Sulthana.pdf`,
};

export const ROLES = ['LLM-powered workflows', 'RAG and retrieval systems', 'Python and Django backends', 'computer-vision pipelines', 'tested, measurable AI'];
export const STATS = [
  { val: '20 mo', label: 'in AI roles' },
];

// Featured professional work is generated from the case studies (src/caseStudies.js).
export { CASE_STUDIES as FEATURED } from './caseStudies';

export const REPOS = [
  { title: 'LangChain RAG Studio', text: 'Internship project at RamanaSoft: a tested Python package with hybrid-search document Q&A (FAISS + BM25 + rank fusion), text-to-SQL behind a safety validator, resume matching and a retrieval-evaluation harness. Runs offline with no API key or with OpenAI. 36 test functions and CI. The demo runs the offline mode on synthetic data.', demo: 'demos/langchain-rag-studio.html', gh: 'LangChain-RAG-Projects', cs: 'langchain-rag-studio' },
];

// Internship work samples shown first in the Projects section (labelled as internship work, not projects).
export const INTERNSHIP_WORK = [
  {
    badge: 'Internship work sample',
    title: 'Resume RAG Intelligence',
    text: 'Resume-screening tool from my RamanaSoft internship: ask plain-English questions about PDF, DOCX and TXT resumes using LlamaIndex, OpenAI embeddings and a vector index, with 17 HR screening prompts and a Flask API.',
    demo: 'demos/resume-rag-intelligence.html',
    gh: 'Resume-RAG-Intelligence',
  },
  {
    badge: 'Internship work sample',
    title: 'Exploratory analysis · Global Superstore',
    text: 'EDA of 51,290 retail order rows from my RamanaSoft internship: category, market and sub-category performance, monthly trends, discount vs profit, shipping and returns, with seven charts.',
    demo: 'demos/superstore-eda.html',
    gh: 'Global-Superstore-EDA',
  },
  {
    badge: 'Internship work sample',
    title: 'Pandas data analysis · Global Superstore',
    text: 'Modular Pandas script from my RamanaSoft internship: data-quality checks, summaries, feature engineering, returns matching, and exported CSV reports and charts.',
    demo: 'demos/pandas-analysis.html',
    gh: 'Pandas-Analysis-Project',
  },
  {
    badge: 'Internship work sample',
    title: 'NLP sentiment analysis · live model',
    text: 'Reusable NLP package from my RamanaSoft internship: text cleaning, TF-IDF features and four classifiers, with 24 tests. Best model reaches 87.1% ± 1.4 cross-validated accuracy on 2,000 public movie reviews (50% baseline). The demo runs the trained model in your browser.',
    demo: 'demos/nlp-sentiment.html',
    gh: 'NLP-Text-Processing-and-Sentiment-Analysis',
  },
];

export const SKILLS = [
  { name: 'GenAI & LLM apps', blurb: 'Used in production and in my own projects', items: ['OpenAI · Groq-hosted Llama · Claude APIs', 'LangChain · LCEL · LlamaIndex', 'Pydantic structured output · schema validation', 'Multi-provider routing · rubric-based LLM grading', 'Whisper speech-to-text · FFmpeg audio pipelines'] },
  { name: 'RAG & retrieval', blurb: 'Retrieval I built and measured', items: ['FAISS · ChromaDB', 'Hybrid search: BM25 + dense + rank fusion', 'Chunking · embeddings · cited answers', 'Retrieval evaluation: hit-rate@k · MRR@k', 'Guarded text-to-SQL (validator + read-only)'] },
  { name: 'Python backend', blurb: 'APIs, real-time and background work', items: ['Python · Django · Django REST · FastAPI', 'Django Channels · WebSockets · Redis', 'Celery background jobs', 'REST design · JWT · role-based access', 'Pydantic · pytest · Ruff'] },
  { name: 'Computer vision & OCR', blurb: 'Faces, documents and live monitoring', items: ['InsightFace · ONNX Runtime · face embeddings', 'MediaPipe · OpenCV', 'Tesseract · pdfplumber · EasyOCR', 'Fuzzy matching · checksum validation'] },
  { name: 'Data & ML', blurb: 'Analysis and classical ML with measured results', items: ['Pandas · NumPy · Matplotlib · Seaborn', 'scikit-learn · TF-IDF · NLTK', 'Cross-validation · baselines · error analysis', 'EDA · data-quality checks · CSV reporting'] },
  { name: 'Data stores & cloud', blurb: 'Where data lives and how it ships', items: ['MySQL · PostgreSQL · MongoDB · Redis', 'AWS S3 · SES · Lambda', 'Docker', 'GitHub Actions CI'] },
  { name: 'Also familiar with', blurb: 'Learned or used lightly. Ask me before assuming depth', items: ['Qdrant', 'PyTorch · Keras · XGBoost · LSTM / GRU', 'ArcFace', 'Nginx · Jenkins', 'OAuth 2.0 integrations'] },
];
