import { useState, useRef, useEffect } from 'react';
import { Box, Typography, IconButton, TextField, Dialog, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import StopCircleIcon from '@mui/icons-material/StopCircle';

// ─── Color & Font tokens (matching portfolio design system) ───
const C = {
  bg: '#0d1220', paper: '#111827', surface: '#1a2332',
  border: 'rgba(105,169,255,0.15)', border2: 'rgba(105,169,255,0.25)',
  text: '#e2e8f0', text2: '#cbd5e1', textMuted: '#94a3b8', textDim: '#64748b',
  accent: '#69a9ff', cyan: '#8bc2ff', violet: '#a78bfa', amber: '#fbbf24',
  accentDark: '#3988f5',
  grad: 'linear-gradient(135deg,#3988f5 0%,#2563eb 55%,#647eea 100%)',
};
const FONT_DISPLAY = "'Space Grotesk', sans-serif";
const FONT_BODY = "'Inter', system-ui, sans-serif";
const FONT_MONO = "'JetBrains Mono', monospace";

// ─── Resume Knowledge Base (kept in sync with the portfolio sections) ──────
const KB = {
  name: 'Shaik Sameena Sulthana',
  title: 'AI Developer',
  email: 'sameenasulthanashaik1234@gmail.com',
  phone: '+91 9618879385',
  github: 'https://github.com/Shaiksameenasulthana',
  linkedin: 'https://linkedin.com/in/shaik-sameena-sulthana',
  location: 'Hyderabad, India',
  summary: 'AI Developer with professional experience building AI-powered training and assessment workflows, study-material generation, computer-vision systems, document OCR and Python backend services.',
  goal: 'To become a highly skilled AI Engineer designing next-generation intelligent systems that combine automation, reasoning, and real-time decision-making using LLMs and multimodal AI.',
  availability: 'Sameena is open to new roles: AI Engineer, LLM Engineer or ML Engineer, full-time or contract, remote or Hyderabad-based.',

  skills: {
    'Programming': ['Python', 'JavaScript', 'SQL'],
    'Data Analysis': ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Excel / CSV reporting'],
    'Generative AI & LLMs': ['LLMs', 'RAG', 'LangChain', 'Prompt Engineering', 'Embeddings', 'Vector Search', 'Multimodal AI', 'AI Agents'],
    'LLM APIs & Models': ['OpenAI (o4-mini, GPT-4.1-mini)', 'Groq (Llama-3.3-70B)'],
    'ML / Deep Learning': ['Scikit-learn', 'PyTorch', 'TensorFlow', 'NLP'],
    'Vision & Document AI': ['OpenCV', 'YOLO', 'MediaPipe', 'InsightFace', 'ArcFace', 'Face Embeddings', 'Head-Pose Estimation', 'OCR'],
    'Backend & APIs': ['FastAPI', 'Django', 'REST', 'WebSockets', 'OAuth 2.0', 'JWT'],
    'Databases & Storage': ['MongoDB', 'MySQL', 'Redis', 'ChromaDB', 'FAISS', 'Qdrant', 'AWS S3', 'SQLite'],
    'Cloud & DevOps': ['AWS EC2', 'Jenkins', 'Linux', 'Nginx', 'ONNX Runtime (GPU)', 'Celery'],
    'Tools': ['Git', 'GitHub', 'GitHub Actions', 'pytest', 'Ruff', 'Streamlit', 'Postman', 'VS Code'],
  },

  experience: [
    {
      role: 'AI Developer (Full-Time)',
      company: 'Lanciere Technologies',
      period: 'Feb 2025 – Sep 2026',
      highlights: [
        'Contributed to AI-driven training, assessment, and interview workflows with transcript processing, question generation, mock tests, rubric-based evaluation and multi-model routing across OpenAI and Groq',
        'Contributed to an AI study-material generation application with mind maps, flow charts, flashcards, PDF/DOCX export and OAuth 2.0 sign-in',
        'Implemented face authentication and continuous participant monitoring for meeting platforms using InsightFace and MediaPipe',
        'Built OCR and rule-based document-verification pipelines for employee onboarding and BGV',
        'Developed REST and WebSocket services with Redis-backed real-time communication',
        'Deployed services using Jenkins, Nginx, Redis, and AWS S3 with end-to-end QA validation',
      ],
    },
    {
      role: 'AI & Data Science Intern',
      company: 'RamanaSoft',
      period: 'Nov 2024 – Jan 2025',
      highlights: [
        'Built a reusable NLP sentiment-analysis package (text cleaning, TF-IDF, four classifiers, 24 tests) reaching 87.1% ± 1.4 cross-validated accuracy on 2,000 public movie reviews versus a 50% baseline',
        'Worked with a retrieval-augmented document question-answering workflow using LangChain, OpenAI embeddings and ChromaDB',
        'Explored data preprocessing and model-development workflows using Pandas, NumPy and Scikit-learn',
        'Built a resume-screening RAG tool (Resume RAG Intelligence) with LlamaIndex, OpenAI embeddings and an in-memory vector index: natural-language questions over PDF / DOCX / TXT resumes, 17 HR screening prompts, a command-line workflow and a Flask API',
        'Completed two data-analysis exercises on the Global Superstore sample dataset (51,290 order rows): an exploratory analysis (category / market / sub-category performance, monthly trends, shipping, returns, discount vs profit, seven charts) and a modular Pandas script (data-quality checks, feature engineering, CSV reports and charts)',
      ],
    },
  ],

  // Professional case studies + selected GenAI repositories (same as the Projects section)
  projects: [
    { title: 'AI Lecture-to-Notes Platform', desc: 'Team product that turns recorded lectures and meetings into structured notes, mind maps, flashcards and quizzes through a speech-to-text and LLM pipeline. Sameena worked on the backend.', tech: 'FastAPI, Celery, AWS S3, Whisper, Claude', keys: /lecture|notes|study.?material|flashcard|mind.?map|whisper/ },
    { title: 'AI Training & Assessment Workflows', desc: 'LLM rubric-based task evaluation, class-recording summarisation, question generation and mock tests with multi-provider routing across OpenAI and Groq.', tech: 'Python, Django, OpenAI, Groq', keys: /training|assessment|rubric|mock.?test|evaluation|question generation|proctor/ },
    { title: 'Meeting Face Authentication & Monitoring', desc: 'One-to-one face verification and continuous attendance monitoring for online meetings.', tech: 'Python, Django, InsightFace, MediaPipe', keys: /face|attendance|authentication|meeting|insightface|mediapipe/ },
    { title: 'Employee Onboarding & Document OCR', desc: 'OCR document-verification module: text extraction, per-document field extraction and tolerant comparison with onboarding-form data, with HR reporting.', tech: 'Python, Django REST, Tesseract, AWS S3', keys: /ocr|onboarding|document verification|bgv/ },
    { title: 'Real-time Employee Tracking', desc: 'Backend and live-dashboard layer for employee check-ins using Django Channels, WebSockets and Redis, plus the agent / extension protocol.', tech: 'Django Channels, WebSockets, Redis, REST', keys: /tracking|real.?time|websocket|channels|redis|check.?in/ },
    { title: 'RAG Document Question Answering', desc: 'Internship project: retrieval-augmented question answering over documents with LangChain, OpenAI embeddings and ChromaDB.', tech: 'LangChain, OpenAI Embeddings, ChromaDB', keys: /\brag\b|retrieval|chroma|document question/ },
    { title: 'LangChain RAG Studio', desc: 'RamanaSoft internship project (open source): a tested Python package with hybrid-search document Q&A (FAISS + BM25 + reciprocal-rank fusion, cited answers), text-to-SQL behind a safety validator and read-only connection, resume matching for human reviewers and a retrieval-evaluation harness (hit-rate@k, MRR@k). Runs offline with no API key or with OpenAI. 36 test functions, Ruff and GitHub Actions CI. An interactive browser demo and a case study are on the portfolio.', tech: 'LangChain, FAISS, BM25, Pydantic, SQLAlchemy, Streamlit, pytest', keys: /rag studio|studio|sql|text.?to|schema|database|hybrid|bm25|faiss|guard|safety|retrieval evaluation|hit.?rate|mrr/ },
    { title: 'NLP — Text Processing & Sentiment Analysis', desc: 'Internship project: reusable NLP package with text cleaning, TF-IDF features and four classifiers (24 tests). Best model: Linear SVM with word pairs, 87.1% ± 1.4 cross-validated accuracy on 2,000 public movie reviews against a 50% baseline; the portfolio demo runs the trained model in the browser.', tech: 'Python, NLTK, scikit-learn, TF-IDF', keys: /nlp|sentiment|tf.?idf|nltk|text processing/ },
  ],

  education: 'B.Tech in Computer Science & Engineering from Anurag Engineering College, Ananthagiri (CGPA 8.6/10), 2020–2024.',
};

// ─── Smart Response Engine ──────────────────────────────────────────────────
const STOP = new Set(['what','which','who','how','where','when','is','are','was','were','the','a','an','in','on','at','to','for','of','with','and','or','my','her','his','your','me','she','he','it','they','them','their','do','does','did','can','could','will','would','should','have','has','had','been','be','am','about','tell','give','show','provide','list','get','know','please','also','some','any','all','related','from','this','that','these','those','not','but','if','then','so','just','like','more','most','very','much','only','up','out','sameena','shaik','sulthana','many']);
function kw(q) { return q.toLowerCase().replace(/[^a-z0-9\s+#-]/g,'').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)); }
const fmtProject = (p, i) => `${i !== undefined ? `${i + 1}. ` : ''}${p.title}\n${p.desc}\nTech: ${p.tech}`;
const fmtJob = (e) => `${e.role} at ${e.company} (${e.period})\n${e.highlights.map(h => '- ' + h).join('\n')}`;
const FALLBACK = `I'm not sure about that. You can ask me about:\n- Skills & tech stack\n- Projects\n- Work experience\n- Education\n- Availability\n- Contact info\n- Strengths & specializations`;

function respond(query) {
  const q = query.toLowerCase().trim();
  const keys = kw(query);
  const has = (re) => re.test(q);

  // Greetings / thanks / bye
  if (has(/^(hi|hello|hey|hii+|howdy|yo|sup)\b/) && q.length < 30)
    return `Hello! I'm Sameena's AI assistant. Ask me about her skills, projects, experience, education, or how to get in touch!`;
  if (has(/^(thank|thanks|thx|ty)\b/)) return `You're welcome! Feel free to ask anything else.`;
  if (has(/^(bye|goodbye|see you)\b/)) return `Thanks for visiting! Feel free to come back anytime.`;

  // Availability / hiring status
  if (has(/open to|available|availability|looking for|seeking|notice period|full.?time|contract|freelance|remote|relocat/))
    return KB.availability;

  // Contact
  if (has(/contact|reach|e-?mail|phone|number|call|whatsapp|connect|hire|get.?in.?touch|linkedin|github/))
    return `You can reach Sameena at:\n\nEmail: ${KB.email}\nPhone: ${KB.phone}\nGitHub: ${KB.github}\nLinkedIn: ${KB.linkedin}\nLocation: ${KB.location}`;

  // Resume / CV
  if (has(/resume|cv|résumé/) && !has(/screen|assistant|rag/))
    return `You can download Sameena's résumé with the "Download Résumé" button at the top of the page.`;

  // Education
  if (has(/educat|college|universit|degree|b\.?tech|academic|cgpa|graduat|qualification/))
    return `Education: ${KB.education}`;

  // Specific employers / roles (before generic experience)
  if (has(/lanciere/)) return fmtJob(KB.experience[0]);
  if (has(/ramana/)) return fmtJob(KB.experience[1]);
  if (has(/intern/)) return fmtJob(KB.experience[1]);

  // Experience (checked BEFORE projects so "work experience" is not treated as a project query)
  if (has(/experience|work history|worked|job|career|employ|compan|professional|current|present|latest|recent|role|position|years/)) {
    if (has(/current|now|present|latest|recent|role|position/))
      return `Most recent role:\n${fmtJob(KB.experience[0])}\n\n${KB.availability}`;
    return `Professional experience and internship details:\n\n${KB.experience.map(fmtJob).join('\n\n')}`;
  }

  // Strengths
  if (has(/strength|strong|good at|best at|speciali|expert/))
    return `Key strengths:\n- End-to-end AI pipeline design\n- LLM-powered RAG applications (LangChain)\n- Real-time computer vision (InsightFace, ONNX Runtime)\n- Multi-model routing (OpenAI + Groq)\n- FastAPI & Django backends\n- OCR & document verification`;

  // Internship work sample: Resume RAG Intelligence
  if (has(/resume.?(rag|screen|intelligence|assistant)|screening|llamaindex|llama.?index/))
    return `Resume RAG Intelligence is a resume-screening tool Sameena built during her AI & Data Science internship at RamanaSoft.\n\n- Reads PDF, DOCX and TXT resumes with LlamaIndex and embeds them with OpenAI embeddings into an in-memory vector index\n- Answers plain-English questions such as "Which candidates have Python skills?" by retrieving the 100 most relevant chunks and generating an answer with an OpenAI model (gpt-4o-mini by default)\n- Includes 17 HR screening prompts (skills, colleges, role suitability, data-science fit, interview questions) and a command-line workflow\n- Exposes a Flask API for health checks, resume upload and queries\n- Keeps the API key and resumes out of git; answers should be reviewed by a person\n\nTech: Python, LlamaIndex, OpenAI, Flask\nA work sample page is linked from the internship entry in the Experience section and at the start of the Projects section.`;

  // Internship data-analysis work (Pandas on Global Superstore)
  if (has(/pandas|dataframe|data.?analy|global superstore|superstore|\beda\b|exploratory|seaborn|matplotlib/))
    return `During her AI & Data Science internship at RamanaSoft, Sameena completed two data-analysis exercises on the Global Superstore sample dataset (51,290 order rows).\n\n1. Exploratory analysis: data quality, category / sub-category / market performance, monthly trends, shipping modes, returns, discount vs profit (correlation -0.316) and a correlation heatmap, shown in seven charts\n2. Pandas script: Orders and Returns loading with validation, summaries by category, market, region and segment, pd.cut feature engineering, filtering, and exported CSV reports and charts\n\nTech: Python, Pandas, NumPy, Matplotlib, Seaborn\nBoth have work sample pages, linked from the internship entry in the Experience section and at the start of the Projects section.`;

  // Specific projects by topic
  const specific = KB.projects.filter(p => p.keys.test(q));
  if (specific.length && !has(/skill|stack|technolog/))
    return specific.map(p => fmtProject(p)).join('\n\n');

  // Projects (list / count / best)
  if (has(/project|portfolio|demo|github repo|repos?\b|built|build|made|created/)) {
    if (has(/how many|count|total|number/))
      return `Sameena's portfolio showcases ${KB.projects.length} projects: five professional projects from Lanciere Technologies, the LangChain RAG Studio internship project from RamanaSoft and selected internship data work samples.`;
    if (has(/best|top|favou?rite|highlight|flagship|main|featured/))
      return `Featured projects:\n\n${KB.projects.slice(0, 3).map((p, i) => fmtProject(p, i)).join('\n\n')}`;
    return `All ${KB.projects.length} projects:\n\n${KB.projects.map((p, i) => `${i + 1}. ${p.title} — ${p.desc.split(':')[0].split('.')[0]}.`).join('\n')}`;
  }

  // Skills / technologies (also answers "does she know X")
  if (has(/skill|technolog|proficien|expertise|capable|stack|tools|know|familiar|language|framework|library|use\b/)) {
    const matched = Object.entries(KB.skills).filter(([cat, items]) =>
      keys.some(k => k.length > 2 && (cat.toLowerCase().includes(k) || items.some(i => i.toLowerCase().includes(k)))));
    if (matched.length > 0 && matched.length < Object.keys(KB.skills).length)
      return matched.map(([cat, items]) => `${cat}:\n${items.join(', ')}`).join('\n\n');
    if (has(/know|familiar|use\b/) && keys.length)
      return `I don't see that listed in Sameena's skills. Here's her full tech stack:\n\n${Object.entries(KB.skills).map(([cat, items]) => `${cat}:\n${items.join(', ')}`).join('\n\n')}`;
    return Object.entries(KB.skills).map(([cat, items]) => `${cat}:\n${items.join(', ')}`).join('\n\n');
  }

  // About / who
  if (has(/who|about|introduce|overview|describe|summary|yourself/))
    return `${KB.name} is an ${KB.title} based in ${KB.location}.\n\n${KB.summary}\n\nGoal: ${KB.goal}`;

  // Topic shortcuts that don't match the buckets above
  if (has(/rag|langchain|llm|openai|groq/))
    return `Sameena builds LLM applications with LangChain, RAG pipelines (ChromaDB, FAISS, Qdrant) and multi-model routing across OpenAI and Groq.\n\n${fmtProject(KB.projects[6])}\n\n${fmtProject(KB.projects[5])}`;
  if (has(/attendance|webcam|face|camera|vision|ocr|yolo/))
    return `At Lanciere Technologies Sameena worked on face verification and AI attendance modules for a meeting platform, using InsightFace for identity checks and MediaPipe for in-session monitoring. She also worked on OCR and rule-based document verification for employee onboarding.`;

  // Fuzzy fallback across everything
  const corpus = [
    ...KB.projects.map(p => ({ text: `${p.title} ${p.desc} ${p.tech}`, label: `Project: ${p.title} — ${p.desc.split(':')[0].split('.')[0]}.` })),
    ...KB.experience.map(e => ({ text: `${e.role} ${e.company} ${e.highlights.join(' ')}`, label: `${e.role} at ${e.company} (${e.period})` })),
    ...Object.entries(KB.skills).map(([cat, items]) => ({ text: `${cat} ${items.join(' ')}`, label: `${cat}: ${items.slice(0, 5).join(', ')}` })),
  ];
  const scored = corpus
    .map(item => ({ ...item, score: keys.filter(k => k.length > 2 && item.text.toLowerCase().includes(k)).length }))
    .filter(i => i.score > 0).sort((a, b) => b.score - a.score);
  if (scored.length) return `Here's what I found:\n\n${scored.slice(0, 3).map(s => s.label).join('\n\n')}`;

  return FALLBACK;
}

// ─── Slide Transition ───────────────────────────────────────────────────────
const SlideUp = (props) => <Slide direction="up" {...props} />;

// ─── Voice helpers ──────────────────────────────────────────────────────────
const GREETING = {
  from: 'bot',
  text: `Hi! I'm Sameena's portfolio guide.\n\nI can answer questions using the portfolio information built into this page. Tap the mic to speak, or type your question below.`,
};

// Make a reply sound natural when read aloud
const cleanForSpeech = (text) =>
  text
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, 'the address shown on screen')
    .replace(/\+?\d[\d\s-]{8,}\d/g, 'the number shown on screen')
    .replace(/^\s*[-•]\s*/gm, '')
    .replace(/[*_#`|]/g, ' ')
    .replace(/\s[—–]\s/g, ', ')
    .replace(/\n+/g, '. ')
    .replace(/\s{2,}/g, ' ')
    .replace(/([:.!?])\s*\./g, '$1')
    .trim();

// Chrome stops long utterances after ~15s, so speak in short chunks
const chunkText = (text, max = 180) => {
  const sentences = text.match(/[^.!?]+[.!?]*\s*/g) || [text];
  const chunks = [];
  let cur = '';
  for (const s of sentences) {
    if ((cur + s).length > max && cur) { chunks.push(cur.trim()); cur = s; }
    else cur += s;
  }
  if (cur.trim()) chunks.push(cur.trim());
  return chunks;
};

// Speak only the first part of long answers so the reply starts and ends quickly
const shortenForSpeech = (text, max = 260) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastStop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  const base = lastStop > 80 ? cut.slice(0, lastStop + 1) : cut;
  return `${base} The full details are on screen.`;
};

// ─── Voice Assistant Modal ──────────────────────────────────────────────────
export default function VoiceAssistantModal({ open, onClose }) {
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [synthSupported, setSynthSupported] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const voicesRef = useRef([]);
  const voiceEnabledRef = useRef(true);
  const handsFreeRef = useRef(false);   // true while in continuous voice conversation
  const openRef = useRef(open);
  const thinkingRef = useRef(false);
  const speakTokenRef = useRef(0);
  const noSpeechRef = useRef(0);
  const replyTimerRef = useRef(null);
  const sendRef = useRef(null);
  const startRef = useRef(null);

  openRef.current = open;

  useEffect(() => { voiceEnabledRef.current = voiceEnabled; }, [voiceEnabled]);

  // Feature detection + load voices (Chrome loads them asynchronously)
  useEffect(() => {
    setSpeechSupported(!!(window.SpeechRecognition || window.webkitSpeechRecognition));
    if (!('speechSynthesis' in window)) return;
    setSynthSupported(true);
    const loadVoices = () => { voicesRef.current = window.speechSynthesis.getVoices(); };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const notify = (text) => setMessages(prev => [...prev, { from: 'bot', text }]);

  // ─── Output: speech synthesis ───
  const stopSpeaking = () => {
    speakTokenRef.current += 1; // invalidates callbacks of the old utterance
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const pickVoice = () => {
    const all = voicesRef.current.length ? voicesRef.current : window.speechSynthesis.getVoices();
    const en = all.filter(x => x.lang.startsWith('en'));
    // Prefer on-device voices: online voices add a network delay before speaking
    const local = en.filter(x => x.localService);
    const pool = local.length ? local : en;
    return (
      pool.find(x => x.lang === 'en-IN') ||
      pool.find(x => /Zira|Aria|Jenny|Samantha|Female/i.test(x.name)) ||
      pool.find(x => x.lang === 'en-US') ||
      pool[0] ||
      null
    );
  };

  const speak = (text, onDone) => {
    const clean = shortenForSpeech(cleanForSpeech(text));
    if (!clean || !('speechSynthesis' in window)) { onDone(); return; }
    const synth = window.speechSynthesis;
    synth.cancel();
    const token = ++speakTokenRef.current;
    const chunks = chunkText(clean);
    const voice = pickVoice();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setIsSpeaking(false);
      onDone();
    };
    setIsSpeaking(true);
    // small delay: speak() right after cancel() is dropped by Chrome sometimes
    setTimeout(() => {
      if (token !== speakTokenRef.current) return;
      chunks.forEach((chunk, idx) => {
        const u = new SpeechSynthesisUtterance(chunk);
        u.lang = voice?.lang || 'en-IN';
        if (voice) u.voice = voice;
        u.rate = 1; u.pitch = 1; u.volume = 1;
        u.onend = () => {
          if (token !== speakTokenRef.current) return;
          if (idx === chunks.length - 1) finish();
        };
        u.onerror = () => {
          if (token !== speakTokenRef.current) return;
          synth.cancel();
          finish();
        };
        synth.speak(u);
      });
    }, 40);
  };

  // After the bot finishes, listen again if the user is in voice-conversation mode
  const afterReply = () => {
    if (handsFreeRef.current && openRef.current) {
      setTimeout(() => {
        if (handsFreeRef.current && openRef.current) startRef.current?.();
      }, 150);
    }
  };

  // ─── Core: send + answer ───
  const sendMessage = (text) => {
    const trimmed = (text || '').trim();
    if (!trimmed || thinkingRef.current) return;
    stopSpeaking();
    stopListening();
    setMessages(prev => [...prev, { from: 'user', text: trimmed }]);
    setInput('');
    setIsTyping(true);
    thinkingRef.current = true;
    replyTimerRef.current = setTimeout(() => {
      const reply = respond(trimmed);
      thinkingRef.current = false;
      setIsTyping(false);
      setMessages(prev => [...prev, { from: 'bot', text: reply }]);
      if (voiceEnabledRef.current && 'speechSynthesis' in window) speak(reply, afterReply);
      else afterReply();
    }, 60);
  };

  // ─── Input: speech recognition ───
  function stopListening() {
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    if (rec) {
      rec.onend = null; rec.onerror = null; rec.onresult = null;
      try { rec.abort(); } catch { /* already stopped */ }
    }
    setListening(false);
  }

  const startListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      notify('Voice input is not supported in this browser. Please use Chrome, Edge or Safari, or type your question.');
      return;
    }
    if (thinkingRef.current) return;
    stopSpeaking();
    stopListening();

    const rec = new SR();            // fresh instance every time = more reliable
    rec.lang = 'en-IN';
    rec.continuous = false;
    rec.interimResults = true;       // show words live while speaking
    rec.maxAlternatives = 1;

    let finalText = '';
    let interimText = '';

    rec.onstart = () => setListening(true);

    let silenceTimer = null;
    let sent = false;

    // Send once, as soon as we have words (never twice)
    const submit = () => {
      if (sent) return;
      const said = (finalText || interimText).trim();
      if (!said) return;
      sent = true;
      clearTimeout(silenceTimer);
      noSpeechRef.current = 0;
      sendRef.current?.(said);
    };

    rec.onresult = (e) => {
      const results = Array.from(e.results);
      const heard = results.map(r => r[0].transcript).join(' ').trim();
      finalText = results.every(r => r.isFinal) ? heard : '';
      interimText = finalText ? '' : heard;
      setInput(heard);
      clearTimeout(silenceTimer);
      if (finalText) submit();                       // final result: answer immediately
      else silenceTimer = setTimeout(submit, 800);   // short pause: don't wait for the browser's slow end-of-speech
    };

    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        handsFreeRef.current = false;
        notify('Microphone access is blocked. Click the lock icon in the address bar, allow the microphone, then reload the page. (Voice also needs https or localhost.)');
      } else if (e.error === 'audio-capture') {
        handsFreeRef.current = false;
        notify('No microphone was found. Please connect one and try again.');
      } else if (e.error === 'network') {
        handsFreeRef.current = false;
        notify('Speech recognition needs an internet connection. Please check your network.');
      }
      // 'no-speech' and 'aborted' are handled in onend
    };

    rec.onend = () => {
      clearTimeout(silenceTimer);
      if (recognitionRef.current === rec) recognitionRef.current = null;
      setListening(false);
      if (sent) return;
      const said = (finalText || interimText).trim();
      if (said) {
        submit();
      } else if (handsFreeRef.current && openRef.current) {
        noSpeechRef.current += 1;
        if (noSpeechRef.current >= 3) {
          handsFreeRef.current = false;
          notify("I didn't hear anything, so I stopped listening. Tap the mic to talk again.");
        } else {
          setTimeout(() => {
            if (handsFreeRef.current && openRef.current) startRef.current?.();
          }, 300);
        }
      }
    };

    recognitionRef.current = rec;
    try {
      rec.start();
    } catch {
      recognitionRef.current = null;
      handsFreeRef.current = false;
      notify('Could not start the microphone. Please try again.');
    }
  };

  // Always point the refs at the latest functions (fixes the stale-closure bug)
  sendRef.current = sendMessage;
  startRef.current = startListening;

  // Reset on open; fully stop mic + speech on close
  useEffect(() => {
    if (open) {
      setMessages([GREETING]);
      setInput('');
      setTimeout(() => inputRef.current?.focus(), 300);
    } else {
      handsFreeRef.current = false;
      clearTimeout(replyTimerRef.current);
      thinkingRef.current = false;
      setIsTyping(false);
      stopListening();
      stopSpeaking();
    }
  }, [open]);

  // Cleanup on unmount
  useEffect(() => () => {
    handsFreeRef.current = false;
    clearTimeout(replyTimerRef.current);
    try { recognitionRef.current?.abort(); } catch { /* ignore */ }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  // Mic button: first tap starts a voice conversation, second tap ends it
  const toggleMic = () => {
    if (!speechSupported) return;
    if (listening || handsFreeRef.current) {
      handsFreeRef.current = false;
      stopListening();
      stopSpeaking();
      return;
    }
    handsFreeRef.current = true;
    noSpeechRef.current = 0;
    startListening();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const quickQuestions = [
    'What are your skills?',
    'Tell me about your projects',
    'Work experience?',
    'Best projects?',
    'Are you open to work?',
    'Contact info',
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      TransitionComponent={SlideUp}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: C.bg,
          backgroundImage: `radial-gradient(600px 400px at 50% 0%, rgba(5,150,105,.08), transparent 70%)`,
          borderRadius: { xs: '20px 20px 0 0', sm: '20px' },
          border: `1px solid ${C.border}`,
          overflow: 'hidden',
          maxHeight: { xs: '92vh', sm: '80vh' },
          height: { xs: '92vh', sm: 600 },
          m: { xs: '8vh 0 0', sm: 2 },
          position: { xs: 'fixed', sm: 'relative' },
          bottom: { xs: 0, sm: 'auto' },
        },
      }}
    >
      {/* Header */}
      <Box sx={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        px: 2.5, py: 2,
        borderBottom: `1px solid ${C.border}`,
        background: `linear-gradient(180deg, rgba(5,150,105,.06), transparent)`,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{
            width: 40, height: 40, borderRadius: '12px',
            background: C.grad,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(5,150,105,.3)',
          }}>
            <GraphicEqIcon sx={{ color: '#fff', fontSize: 22 }} />
          </Box>
          <Box>
            <Typography sx={{
              fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 15, color: C.text,
              letterSpacing: '-0.01em',
            }}>
              Portfolio Guide
            </Typography>
            <Typography sx={{
              fontFamily: FONT_MONO, fontSize: 11, color: C.accent, letterSpacing: 0.5,
            }}>
              {isSpeaking ? '🔊 Speaking...' : listening ? '● Listening...' : '● Ask me anything'}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          {/* Voice toggle button */}
          {synthSupported && (
            <IconButton
              onClick={() => {
                if (isSpeaking) stopSpeaking();
                setVoiceEnabled(prev => !prev);
              }}
              title={voiceEnabled ? 'Mute voice responses' : 'Enable voice responses'}
              sx={{
                color: voiceEnabled ? C.accent : C.textDim,
                '&:hover': { color: C.text, bgcolor: 'rgba(255,255,255,.05)' },
              }}
            >
              {voiceEnabled ? <VolumeUpIcon /> : <VolumeOffIcon />}
            </IconButton>
          )}
          <IconButton onClick={onClose} sx={{ color: C.textDim, '&:hover': { color: C.text, bgcolor: 'rgba(255,255,255,.05)' } }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Messages area */}
      <Box sx={{
        flex: 1, overflowY: 'auto', px: 2.5, py: 2,
        display: 'flex', flexDirection: 'column', gap: 1.5,
        '&::-webkit-scrollbar': { width: 4 },
        '&::-webkit-scrollbar-track': { background: 'transparent' },
        '&::-webkit-scrollbar-thumb': { background: 'rgba(5,150,105,0.2)', borderRadius: 2 },
      }}>
        {messages.map((msg, i) => (
          <Box key={i} sx={{
            display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
            gap: 1, animation: 'vaFadeIn 0.3s ease-out',
          }}>
            {msg.from === 'bot' && (
              <Box sx={{
                width: 28, height: 28, borderRadius: '8px', flexShrink: 0, mt: 0.3,
                background: C.grad,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <SmartToyIcon sx={{ color: '#fff', fontSize: 16 }} />
              </Box>
            )}
            <Box sx={{
              maxWidth: '82%', px: 2, py: 1.5,
              borderRadius: msg.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              background: msg.from === 'user'
                ? C.grad
                : C.surface,
              border: msg.from === 'user' ? 'none' : `1px solid ${C.border}`,
              color: C.text,
              fontFamily: FONT_BODY, fontSize: 13.5, lineHeight: 1.65,
              whiteSpace: 'pre-wrap', wordBreak: 'break-word',
            }}>
              {msg.text}
            </Box>
            {msg.from === 'user' && (
              <Box sx={{
                width: 28, height: 28, borderRadius: '8px', flexShrink: 0, mt: 0.3,
                bgcolor: 'rgba(5,150,105,.12)', border: `1px solid ${C.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <PersonIcon sx={{ color: C.accent, fontSize: 16 }} />
              </Box>
            )}
          </Box>
        ))}
        {isTyping && (
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Box sx={{
              width: 28, height: 28, borderRadius: '8px',
              background: C.grad,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <SmartToyIcon sx={{ color: '#fff', fontSize: 16 }} />
            </Box>
            <Box sx={{
              px: 2, py: 1.5, borderRadius: '16px 16px 16px 4px',
              bgcolor: C.surface, border: `1px solid ${C.border}`,
              display: 'flex', gap: 0.5, alignItems: 'center',
            }}>
              {[0, 1, 2].map(d => (
                <Box key={d} sx={{
                  width: 7, height: 7, borderRadius: '50%', bgcolor: C.accent,
                  animation: 'vaTyping 1.4s infinite ease-in-out',
                  animationDelay: `${d * 0.2}s`,
                }} />
              ))}
            </Box>
          </Box>
        )}
        <div ref={messagesEndRef} />
      </Box>

      {/* Quick actions (only shown at start) */}
      {messages.length <= 2 && (
        <Box sx={{
          px: 2.5, pb: 1, display: 'flex', flexWrap: 'wrap', gap: 0.75,
        }}>
          {quickQuestions.map(q => (
            <Box key={q} onClick={() => sendMessage(q)} sx={{
              px: 1.5, py: 0.6, borderRadius: '100px',
              fontFamily: FONT_MONO, fontSize: 11, fontWeight: 500,
              color: C.accent, bgcolor: 'rgba(5,150,105,.08)',
              border: `1px solid ${C.border}`,
              cursor: 'pointer', transition: 'all 0.2s',
              '&:hover': { bgcolor: 'rgba(5,150,105,.15)', borderColor: C.border2 },
            }}>
              {q}
            </Box>
          ))}
        </Box>
      )}

      {/* Input area */}
      <Box sx={{
        px: 2, py: 1.5,
        borderTop: `1px solid ${C.border}`,
        display: 'flex', gap: 1, alignItems: 'center',
        background: 'rgba(5,150,105,.02)',
      }}>
        {speechSupported && (
          <IconButton onClick={toggleMic} sx={{
            width: 42, height: 42,
            bgcolor: listening ? 'rgba(239,68,68,.15)' : 'rgba(5,150,105,.1)',
            border: `1px solid ${listening ? 'rgba(239,68,68,.3)' : C.border}`,
            color: listening ? '#ef4444' : C.accent,
            borderRadius: '12px',
            transition: 'all 0.2s',
            animation: listening ? 'vaPulse 1.5s infinite' : 'none',
            '&:hover': {
              bgcolor: listening ? 'rgba(239,68,68,.2)' : 'rgba(5,150,105,.18)',
            },
          }}>
            {listening ? <MicOffIcon fontSize="small" /> : <MicIcon fontSize="small" />}
          </IconButton>
        )}
        {/* Stop speaking button */}
        {isSpeaking && (
          <IconButton onClick={stopSpeaking} sx={{
            width: 42, height: 42,
            bgcolor: 'rgba(239,68,68,.12)',
            border: '1px solid rgba(239,68,68,.25)',
            color: '#ef4444',
            borderRadius: '12px',
            animation: 'vaPulse 1.5s infinite',
          }}>
            <StopCircleIcon fontSize="small" />
          </IconButton>
        )}
        <TextField
          fullWidth size="small" placeholder={listening ? 'Listening...' : isSpeaking ? 'Speaking...' : 'Type your question...'}
          value={input} inputRef={inputRef}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px', bgcolor: C.surface, color: C.text,
              fontFamily: FONT_BODY, fontSize: 13.5,
              '& fieldset': { borderColor: C.border },
              '&:hover fieldset': { borderColor: C.border2 },
              '&.Mui-focused fieldset': { borderColor: C.accent },
            },
            '& .MuiOutlinedInput-input::placeholder': { color: C.textDim, opacity: 1 },
          }}
        />
        <IconButton
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isTyping}
          sx={{
            width: 42, height: 42, borderRadius: '12px',
            background: input.trim() ? C.grad : 'rgba(5,150,105,.08)',
            color: input.trim() ? '#fff' : C.textDim,
            transition: 'all 0.2s',
            '&:hover': { opacity: 0.9 },
            '&.Mui-disabled': { color: C.textDim, background: 'rgba(5,150,105,.05)' },
          }}
        >
          <SendIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Animations */}
      <style>{`
        @keyframes vaFadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes vaTyping { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; } 40% { transform: scale(1); opacity: 1; } }
        @keyframes vaPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(239,68,68,.3); } 50% { box-shadow: 0 0 0 8px rgba(239,68,68,0); } }
      `}</style>
    </Dialog>
  );
}