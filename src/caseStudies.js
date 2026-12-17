/*
 * Professional project case studies.
 *
 * CONTENT RULES (keep these when editing):
 *  - Only claim what is supported by your own records (résumé, task notes, commits).
 *  - `contributions` = what YOU did. Everything else describes the team system.
 *  - No company source code, internal URLs, prompts, schemas, metrics or screenshots.
 *  - Sections with no verified content are simply omitted from the page
 *    (challenges, outcomes, etc.) instead of being filled with guesses.
 *  - Architecture diagrams are generic, redrawn high-level views.
 *
 * Each `architecture` entry renders as an interactive flow diagram:
 *   { label, tech, detail }  — tech is a short caption, detail shows on select.
 */

export const CASE_STUDIES = [
  {
    slug: 'onboarding-document-ocr',
    lead: true,
    title: 'Employee Onboarding & Document OCR',
    type: 'Professional experience · One module of a team portal',
    company: 'Lanciere Technologies',
    role: 'AI Developer — OCR document-verification module',
    domain: 'HR-Tech · Document AI',
    category: 'OCR & document verification',
    summary:
      'A module inside an internal employee portal that reads documents uploaded during onboarding, extracts key fields with OCR, compares them with what the candidate typed in the onboarding form, and stores the result for HR and background verification (BGV).',
    cardStack: ['Python', 'Django REST', 'OCR', 'AWS S3'],
    ownership: 'The portal is a team product. I worked on this OCR verification module. Other portal modules (forms, offers, payroll, chat and so on) are my colleagues’ work.',
    problem: [
      'HR compared several identity, education and employment documents per candidate with the onboarding form by eye, which is slow and easy to get wrong.',
      'OCR output is noisy and formats differ, so plain equality checks would wrongly flag honest candidates.',
    ],
    solution: [
      'Each upload is stored in private cloud storage and verified automatically: read the text, extract the fields that matter for that document type, compare them with the form, and save a per-field result.',
      'Comparison tolerates case, date formats, number formats and common OCR character confusions, but still surfaces genuinely different values.',
      'Results go to HR and BGV, who make the final decision. The candidate only sees that the upload was received.',
    ],
    stack: [
      ['Language & backend', ['Python', 'Django', 'Django REST Framework']],
      ['Document reading', ['pdfplumber', 'pdf2image / pypdfium2', 'Tesseract OCR']],
      ['Matching', ['Regular expressions', 'Fuzzy string matching', 'Checksum validation']],
      ['Cloud', ['AWS S3', 'AWS SES']],
    ],
    stackNote: 'No LLM, vector database or model training is involved. OCR engines are pre-built; the work is the pipeline around them. An earlier iteration also used EasyOCR, and a later deployment moved to Tesseract to fit serverless size limits.',
    architecture: [
      { label: 'Upload', tech: 'Onboarding page', detail: 'The candidate uploads a document and tags its type. Verification must never block this step.' },
      { label: 'Private storage', tech: 'AWS S3', detail: 'The file is stored privately. A temporary local copy is streamed in chunks for OCR and always deleted afterwards.' },
      { label: 'Text reading', tech: 'pdfplumber · Tesseract', detail: 'Digital PDFs are read directly. Scanned PDFs and images are preprocessed and OCR’d, with several preprocessing strategies tried and the best result kept.' },
      { label: 'Field extraction', tech: 'Per-document rules', detail: 'One extractor per document type finds the fields that matter, such as name, ID number, date of birth, roll number and marks.' },
      { label: 'Comparison', tech: 'Normalise · fuzzy match', detail: 'Extracted values are compared with the candidate’s form values, using tolerant rules per field type.' },
      { label: 'Result & HR report', tech: 'Django · SES', detail: 'A per-document result and an employee-level report are stored. HR is notified, and the candidate is not shown the detail.' },
    ],
    archNote: 'Independently redrawn high-level view using generic components.',
    workflow: [
      'The candidate uploads a document from the onboarding page and the file is saved to private storage.',
      'Verification starts for that one document, wrapped in error handling so a failure never fails the upload.',
      'The file is copied to a temporary path in chunks, so a large scan does not exhaust memory, and the copy is removed afterwards.',
      'Digital PDFs are read from their text layer. Scanned PDFs (limited number of pages) and images are preprocessed and read with OCR.',
      'The extractor for that document type pulls out its key fields. Ambiguous fields are only accepted with strong evidence, and a missing value is preferred to a guessed one.',
      'The candidate’s form values, or saved draft values, are loaded as the comparison reference.',
      'Each field is compared and labelled match, close match, mismatch or not found.',
      'The document gets an overall status and an employee-level report is updated.',
      'HR is notified of mismatches, or once when everything verifies. HR and BGV then verify, reject or request a re-upload.',
    ],
    contributions: {
      intro: 'My contribution on this module:',
      items: [
        'Designed and built the verification engine: file retrieval, text extraction with fallbacks, and per-document field extractors.',
        'Built the comparison layer that handles case, dates, numbers, ID look-alike characters, grade-versus-percentage and fuzzy names.',
        'Persisted per-field results as an audit trail and rolled them up into an employee-level report for HR.',
        'Added HR notification emails for mismatches and for fully verified candidates, with a guard against repeat emails.',
        'Made the flow fail-safe: OCR errors are recorded for manual review and never block the candidate’s upload.',
      ],
    },
    implementationTitle: 'Technical implementation',
    implementation: [
      ['Validate IDs, don’t just match shapes', 'A 12-digit number is accepted as an identity number only if it passes the scheme’s checksum, which avoids picking phone or reference numbers.'],
      ['Precision over recall', 'A date of birth is accepted only next to a label. A missing field is safer than a wrong one.'],
      ['Position-aware OCR repair', 'Look-alike characters (such as O and 0) are corrected only where the expected character type is known.'],
      ['Layered comparison', 'Exact, then normalised IDs, dates, numbers and grades, then fuzzy text, with a second chance for names. Honest OCR noise should not look like fraud.'],
      ['Silent mode', 'Detailed results go to HR and BGV, not the candidate. This avoids alarming honest candidates and avoids tipping off a bad actor.'],
      ['Audit trail', 'Every comparison is stored, so HR can see exactly why a document was flagged.'],
    ],
    challenges: [
      ['Noisy scans and photos', 'Faded or badly photographed documents defeated a single OCR setting. Running several preprocessing strategies and keeping the best text made reading more robust without per-candidate tuning.'],
      ['Honest candidates vs. strict matching', 'Exact matching flagged harmless differences. I layered normalisation and fuzzy matching while keeping real differences visible.'],
      ['Large files on constrained infrastructure', 'Chunked streaming, page limits and guaranteed cleanup keep memory and disk use bounded.'],
    ],
    learnings: [
      'Turning unstructured documents into validated, structured data.',
      'Designing for failure: OCR is never allowed to break the user’s flow.',
      'Being precise about limits. OCR agreement with a form is not proof a document is genuine, so HR makes the final decision.',
    ],
    demo: {
      href: 'demos/document-ocr-verification.html',
      label: 'Open independent pipeline demo',
      note: 'My own recreation with a fictional person and invented, noisy sample text. Extraction and comparison rules run live in the browser: checksum-validated ID, look-alike character repair, date and grade normalisation, fuzzy names, and the candidate-versus-HR views. No real OCR, file upload, company code, rules, thresholds or data.',
    },
    confidentiality: 'This page is redrawn at a high level. It contains no real documents, personal data, field rules, thresholds, schemas, endpoints, screenshots or source code. I have not published accuracy figures because I do not have a measured evaluation to cite.',
  },

  {
    slug: 'realtime-employee-tracking',
    title: 'Real-time Employee Tracking',
    type: 'Professional experience · One module of a team portal',
    company: 'Lanciere Technologies',
    role: 'AI Developer — tracking backend and live-status module',
    domain: 'Workforce management',
    category: 'Real-time backend',
    summary:
      'A module that gives admins a live view of check-ins on company laptops. A desktop agent, a browser extension and the web app send data to a Django backend, which pushes live status to an admin dashboard over WebSockets.',
    cardStack: ['Django Channels', 'WebSockets', 'Redis', 'REST APIs'],
    ownership: 'The portal is a team product. I worked on the tracking module’s backend and the client-to-server protocol. Other portal modules are my colleagues’ work.',
    problem: [
      'With remote and hybrid staff, there was no reliable way to see who was checked in, which laptop they used, or whether the data was live.',
      'Manual status updates are forgotten, laptops are shared, and sessions are left open after a crash or a missed check-out.',
    ],
    solution: [
      'Before check-in, a setup page confirms the desktop agent and browser extension are both running on this computer.',
      'The agent identifies the laptop and sends activity and heartbeats. The extension sends browser activity. The web app sends check-in, check-out and periodic location.',
      'The backend stores each source in its own table and broadcasts changes so the admin dashboard updates instantly.',
      'Scheduled jobs and defensive check-in logic repair sessions left open, so reports stay correct.',
    ],
    stack: [
      ['Backend', ['Python', 'Django', 'Django REST Framework', 'Django Channels']],
      ['Real-time', ['WebSockets', 'Redis channel layer']],
      ['Clients', ['Desktop agent', 'Chrome extension', 'React web app']],
      ['Data & services', ['MySQL / PostgreSQL', 'OpenStreetMap geocoding', 'AWS Lambda']],
    ],
    stackNote: 'Role clarity: my hands-on work was the backend, real-time layer and the protocol the clients use. The client tools are described here so the system makes sense end to end.',
    architecture: [
      { label: 'Desktop agent', tech: 'Local program', detail: 'Runs on the laptop. Identifies the machine, samples what the employee is doing, and sends batches and heartbeats over HTTPS.' },
      { label: 'Browser extension', tech: 'Chrome', detail: 'Reports active site, background tabs and tab switches. Sites are categorised, and some can be flagged by admin rules.' },
      { label: 'Web app', tech: 'React', detail: 'Setup check, check-in and check-out, periodic location, and the admin live dashboard.' },
      { label: 'REST API', tech: 'Django REST', detail: 'Validates each request and writes to the matching table. Each write also publishes a change event.' },
      { label: 'Channel layer', tech: 'Redis', detail: 'Fans events out to every connected admin dashboard.' },
      { label: 'Live dashboard', tech: 'WebSocket', detail: 'The server pushes updates. The dashboard re-renders without polling. WebSockets are used only in this last hop; clients send data over HTTPS.' },
      { label: 'Scheduled jobs', tech: 'Cleanup · summaries', detail: 'Close forgotten sessions, mark silent agents offline, build daily summaries and archive old raw logs.' },
    ],
    archNote: 'Independently redrawn high-level view using generic components. Select a stage for details.',
    workflow: [
      'The employee signs in and lands on the setup page, which checks that the agent and extension are both alive on this computer.',
      'The agent derives a stable hardware fingerprint and asks the server which laptop this is. Known laptops are recognised, changed hardware falls back to another identifier, and unknown laptops are registered automatically for an admin to name later.',
      'On check-in, the server first closes the employee’s and the laptop’s stale sessions from earlier days, then refuses only a genuine same-day conflict on that laptop.',
      'A session is created with the time and location, and the attendance record is kept in step.',
      'During the day the agent sends batched activity and heartbeats, the extension sends browser activity, and the web app sends periodic location.',
      'Every write is broadcast, and the admin dashboard shows ONLINE, IDLE or OFFLINE live.',
      'If heartbeats stop, a job marks the agent offline. When they resume, status recovers automatically.',
      'On check-out the server totals active and idle time. If the employee forgets, jobs and the next check-in clean up, and a daily summary is stored for fast history views.',
    ],
    contributions: {
      intro: 'My contribution on this module:',
      items: [
        'Built the backend tracking APIs for setup, sessions, activity, browser and location ingestion, heartbeats and admin reads.',
        'Built the Django Channels consumer and Redis-backed broadcast that power the live dashboard.',
        'Implemented hardware-fingerprint machine identity with fallback and automatic registration.',
        'Implemented session rules: stale-session cleanup, same-day conflict detection and safe re-check-in.',
        'Implemented reverse geocoding of locations and the scheduled jobs for auto-checkout, offline detection, summaries and archiving.',
        'Worked on the protocol between the agent, extension and server.',
      ],
    },
    implementation: [
      ['Why both tools are required', 'The agent is the only source of laptop identity and app or idle activity. The extension is the only source of website activity, because a desktop program cannot reliably see inside browser tabs. Each fills a gap the other cannot.'],
      ['What happens if the agent is missing', 'No laptop identity, no app or idle data and no heartbeat. The setup page cannot confirm it and check-in is held back.'],
      ['What happens if the extension is missing', 'Browser activity would be invisible, leaving an incomplete picture. Setup holds check-in until it is installed.'],
      ['Detecting the extension honestly', 'The page sends a ping message and only a live extension can answer. Reading stored extension data would give a false “installed” after removal.'],
      ['Machine is not the employee', 'A laptop is its own record and a person is linked to it only through a day’s session. This supports shared laptops while still blocking two people being active on one at once.'],
      ['Three layers of session repair', 'A nightly sweep, an hourly safety net and a repeat at the next check-in mean a missed job never leaves bad data.'],
      ['Fast live and history views', 'WebSocket pushes replace polling, and a precomputed daily summary replaces scanning huge raw logs.'],
    ],
    challenges: [
      ['Forgotten check-outs blocking the next person', 'Stale sessions are closed at the end of their own day before any conflict check, so only real same-day conflicts are reported.'],
      ['Duplicate sessions from several browser tabs', 'A repeat check-in returns the existing session instead of creating another.'],
      ['Hardware changes breaking laptop identity', 'A fallback lookup recovers the laptop and refreshes its stored fingerprint.'],
      ['Live data without heavy polling', 'Every write is broadcast over a Redis-backed channel layer to WebSocket clients.'],
    ],
    learnings: [
      'Designing presence and heartbeat-based status over persistent connections.',
      'Designing for failure: crashes, forgotten actions and races are normal, so cleanup must be layered.',
      'High-volume log design: batching, indexing, summaries and retention.',
    ],
    demo: {
      href: 'demos/employee-tracking-pipeline.html',
      label: 'Open independent pipeline demo',
      note: 'My own recreation with a fictional employee, laptop and sites. Toggle the agent and extension, check in, and trigger a forgotten check-out, a shared laptop or a crashed agent. No company code, endpoints, data or thresholds are used, and nothing leaves your browser.',
    },
    confidentiality: 'This page is redrawn at a high level. It contains no company source code, endpoints, ports, schemas, schedules, thresholds, employee data or screenshots. Monitoring runs on company-managed laptops with a visible setup step. Any reuse of this description should be approved by the employer.',
  },

  {
    slug: 'meeting-face-authentication',
    title: 'Meeting Face Authentication & Monitoring',
    type: 'Professional experience · Team platform',
    company: 'Lanciere Technologies',
    role: 'AI Developer — face verification and attendance modules',
    domain: 'Video meetings · Computer vision',
    category: 'Face verification & participant monitoring',
    summary:
      'Two connected services for online interviews and assessments. One checks that the person on camera is the person who registered. The other keeps watching after they join, so identity is not just a one-time check at the door.',
    cardStack: ['Python', 'Django', 'InsightFace', 'MediaPipe'],
    ownership:
      'Part of a larger team platform. I worked on face verification and attendance only. The meeting engine, recording, whiteboard and chat are other people’s work, and they appear below only for context.',
    problem: [
      'An online interview or assessment only means something if the right person is in front of the camera, and a check at the start says nothing about the rest of the session.',
      'Organisers also need to know whether a participant stayed in the session, without someone watching every video tile.',
    ],
    solution: [
      'Face verification: users enrol with a photo. When they join, a live camera frame is compared with their stored face embedding to confirm it is the same person. It is a one-to-one check, not a search through every user.',
      'Attendance monitoring: during the session, camera frames are analysed for presence and a few simple behaviours, and the results update each participant’s attendance status.',
      'The two are separate services on purpose. Verification answers “is this the registered person?”. Attendance answers “is the participant still present and following the session rules?”, and it asks verification for identity instead of matching faces itself.',
    ],
    stack: [
      ['Language & backend', ['Python', 'Django']],
      ['Face verification', ['InsightFace (buffalo_l)', 'ONNX Runtime', 'Face embeddings']],
      ['Behaviour analysis', ['MediaPipe', 'OpenCV']],
      ['Data & storage', ['MongoDB', 'MySQL', 'AWS S3']],
      ['Deployment', ['Docker']],
    ],
    stackNote: 'Platform stack as documented. Meeting, recording and whiteboard services belong to the wider team.',
    architecture: [
      { label: 'Participant camera', tech: 'Browser · frames', detail: 'Camera frames are sent from the participant’s browser while they are in the session.' },
      { label: 'Meeting service', tech: 'Django', detail: 'Handles join and leave. When someone joins or leaves, it tells the attendance service to start or stop tracking them.' },
      { label: 'Attendance service', tech: 'MediaPipe · OpenCV', detail: 'Decodes each frame and extracts face, face-mesh, pose and hand landmarks. Application rules turn those into events such as no face, more than one face or eyes closed.' },
      { label: 'Face verification', tech: 'InsightFace · ONNX', detail: 'Detects the face, creates a 512-number embedding and compares it with the registered one using cosine distance.' },
      { label: 'Data stores', tech: 'MongoDB · MySQL · S3', detail: 'Embeddings and verification records live in a document database, attendance sessions in a relational one, and enrolment photos in object storage.' },
    ],
    archNote: 'Independently redrawn high-level view using generic components. Select a stage for details.',
    workflow: [
      'Registration: the user submits their details and a photo, and the photo is checked to contain exactly one clear face.',
      'The original photo goes to object storage, and the face model creates a 512-number embedding that is stored against the user’s ID.',
      'On joining, the client sends a live camera frame and the user ID to the verification service.',
      'The service loads that user’s registered embedding, creates one from the live frame and measures the cosine distance between them.',
      'The distance is compared with a configurable threshold. The decision is logged, and the participant is admitted or asked to try again.',
      'The meeting service starts an attendance session for the participant.',
      'During the session, frames are analysed. The first few clear frames set a baseline for the participant’s normal position.',
      'Each frame is checked for presence, number of faces, eye openness, head direction, hand position, posture and movement over time.',
      'Identity is re-checked through the verification service now and then, rate-limited so it does not run on every frame.',
      'Events update warnings and the attendance status. Breaks pause monitoring, and resuming needs a camera check. When the participant leaves, the session is saved.',
    ],
    contributions: {
      intro: 'I worked on two modules of this platform, face verification and AI attendance:',
      items: [
        'Face verification: photo validation and the embedding flow, live-frame one-to-one verification against the stored embedding, similarity comparison with threshold-based decisions, and verification session and log handling.',
        'Attendance: session handling, camera-frame processing with MediaPipe-based checks, and the integration that asks the verification service for identity.',
        'Warning and detection counters, break and resume handling, and the attendance status returned to the client.',
      ],
    },
    implementation: [
      ['Embeddings, not pixels', 'Photos are never compared pixel by pixel. The model turns a face into 512 numbers and verification compares two of those vectors. Embeddings are biometric data, so they are stored separately from ordinary account data.'],
      ['One-to-one, not one-to-many', 'The client says who it claims to be, so the service fetches that one stored embedding. This is verification rather than identification, and it is simpler to reason about than searching all users.'],
      ['Landmarks in, rules out', 'MediaPipe only supplies landmarks. Whether a pattern counts as an event is decided by the application’s own rules and time windows, so those rules can be tuned without touching the model.'],
      ['Eye openness as a ratio', 'Eye closure uses the eye aspect ratio, a ratio of landmark distances that stays comparable across faces and camera distances. The demo lets you move it yourself.'],
      ['Warnings before consequences', 'Early events only warn the participant. Later ones change the session status. The output is a flag for the organiser to review, not a verdict on attention.'],
      ['Separate responsibilities', 'Verification and attendance are separate services, so identity logic can change without touching session rules, and the other way round.'],
      ['Limits I am upfront about', 'These checks are heuristics. Lighting, camera angle and accessibility needs all affect them. I do not describe them as anti-spoofing: detecting a printed photo or replayed video would need separate liveness detection.'],
    ],
    learnings: [
      'Splitting identity checks from behaviour monitoring, and why each needs its own service and data.',
      'Turning raw landmark output into rules that depend on time as well as on a single frame.',
      'Being precise about what a computer-vision check can and cannot prove.',
    ],
    demo: {
      href: 'demos/meeting-face-auth-demo.html',
      label: 'Open independent demo',
      note: 'Written from scratch with synthetic numbers. It compares two embeddings, computes an eye aspect ratio from landmarks and shows an event-to-warning ladder. No camera, company code, data or production settings are used, and its thresholds are illustrative.',
    },
    confidentiality:
      'This page is redrawn at a high level. It contains no company source code, endpoints, thresholds, penalty rules, schemas, participant images, face data, meeting data or screenshots.',
  },

  {
    slug: 'ai-training-assessment',
    title: 'AI Training & Assessment Workflows',
    // Internal product name is withheld on purpose (same policy as the flagship). Do not add it without employer approval.
    productName: null,
    type: 'Professional experience · Team platform',
    company: 'Lanciere Technologies',
    role: 'AI Developer',
    domain: 'EdTech · HR-Tech · Generative AI',
    category: 'LLM workflow automation & proctored assessment',
    summary:
      'Part of a team-built training and placement platform for training institutes. LLMs grade task write-ups against a rubric and turn class recordings into transcripts and notes, while mock tests, AI mock interviews and daily standups run under camera, voice and browser monitoring, with results rolled up per student.',
    cardStack: ['Python', 'Django', 'OpenAI', 'Groq'],
    ownership:
      'Team platform. The architecture below is redrawn from project documentation and describes the whole system. My documented contribution is listed separately and is not a claim of building the platform. The mock-test engine, AI interviewer, standup evaluator, code runner and chatbot are separate services, described here only through the interfaces the platform uses.',
    problem: [
      'Trainers cannot grade hundreds of task write-ups by hand with consistent standards, and LLM output can vary from run to run.',
      'Remote assessments are easy to game: a wrong file gets uploaded, or the wrong person sits at the camera.',
      'Long class recordings are hard to revise from, and a learner’s progress is spread across tasks, tests, interviews and standups.',
    ],
    solution: [
      'Task write-ups are graded in the background against a fixed seven-criterion rubric, with written feedback and a retry path. Identical content gets an identical result.',
      'Class recordings are transcribed and turned into summaries, subtitles and a mind map.',
      'Mock tests, AI mock interviews and daily standups run with identity checks and camera, voice and browser monitoring.',
      'Results from every workflow are combined into per-student views for students, trainers and mentors. Tasks are routed to different LLM providers depending on the job.',
    ],
    stack: [
      ['Language & backend', ['Python', 'Django']],
      ['LLMs & speech', ['OpenAI (GPT-4o, o4-mini, GPT-4.1-mini)', 'Whisper speech-to-text', 'Groq-hosted Llama 3.3 70B']],
      ['Grounding', ['Tavily web search for topic context']],
      ['Identity & monitoring', ['InsightFace face embeddings', 'SpeechBrain voice embeddings', 'TensorFlow.js in-browser proctoring']],
      ['Frontend', ['React', 'Vite', 'Material UI']],
      ['Data & media', ['MySQL', 'MongoDB', 'AWS S3', 'FFmpeg']],
    ],
    stackNote: 'Platform stack as documented across its services. Model choice differs by task. Only the items under My contribution are claims about my own work.',
    architecture: [
      { label: 'Web client', tech: 'React · Vite · MUI', detail: 'Role-based dashboards for students, trainers and mentors: task upload, tests, interviews, standups and results. The proctoring models run in the browser, so camera frames are analysed on the student’s own machine.' },
      { label: 'Core API', tech: 'Django', detail: 'Handles sign-in, submissions, notifications and results. Slow AI work is started as a background job and the request returns immediately.' },
      { label: 'Data stores', tech: 'MySQL · MongoDB · S3', detail: 'Relational records in MySQL, flexible documents and AI outputs in MongoDB, large files and reports in S3, shared through time-limited links. A listener updates one per-student results table when new results are saved.' },
      { label: 'Task evaluation', tech: 'LLM · rubric', detail: 'Reads the document, fingerprints it, reuses a cached result for identical content, rejects wrong documents, adds topic context and asks the model to score each rubric criterion. The application calculates the final result.' },
      { label: 'Recording pipeline', tech: 'FFmpeg · Whisper · LLM', detail: 'Compresses the recording, splits the audio into chunks, transcribes them, builds subtitles and asks an LLM for structured notes and a mind map.' },
      { label: 'Identity & proctoring', tech: 'InsightFace · SpeechBrain · TF.js', detail: 'Face and voice are compared as embeddings. A browser worker watches camera frames and browser behaviour, and warnings escalate before a session is ended.' },
      { label: 'Assessment services', tech: 'Separate services', detail: 'The mock-test engine, AI interviewer, standup evaluator, code runner and chatbot run as separate services that the platform calls through APIs.' },
    ],
    archNote: 'Independently redrawn high-level view using generic components. Select a stage for details.',
    workflow: [
      'An organisation sets up courses and batches. Trainers, mentors and students register, verify themselves and are approved.',
      'Trainers schedule sessions, share course documents and create tasks. After a class, the recording is uploaded.',
      'The recording is compressed and its audio split into chunks, then transcribed. An LLM writes notes, and subtitles and a mind map are stored.',
      'A student uploads a task write-up. The file is stored, the submission is saved as pending and an evaluation job starts. The student gets an immediate reply.',
      'The job reads the document text and fingerprints it. If identical content was graded before, the saved result is reused.',
      'A relevance guard rejects empty or wrong documents, such as a résumé, before any model call.',
      'Topic context is fetched (cached per topic) and the model scores each rubric criterion with fixed settings and a structured reply.',
      'The application calculates the weighted score, rating and pass outcome and saves the feedback. The client polls for status, and a failed run can be retried.',
      'For a mock test, interview or standup, the student passes system and identity checks and gives consent, then takes a timed session that is monitored throughout. Progress is saved periodically.',
      'Results are saved and rolled up, so students see their progress and trainers and mentors see reports for their own batches.',
    ],
    contributions: {
      intro: 'My documented work on these workflows covered:',
      items: [
        'Contributed to transcript processing and class-summarisation workflows.',
        'Contributed to LLM-based question generation and mock-test creation.',
        'Contributed to rubric-based candidate evaluation.',
        'Integrated multiple LLM providers, including OpenAI models and Groq-hosted Llama models, for different application tasks.',
      ],
    },
    implementationTitle: 'Platform engineering highlights',
    implementationNote: 'Design decisions from the platform documentation, included for system context. They describe the team’s system, not only my own work.',
    implementation: [
      ['Consistent AI grading', 'Fixed model settings, a normalised-content fingerprint and a result cache mean identical content gets an identical score. Topic context is cached too, so students on the same topic are judged against the same background.'],
      ['The model scores, the code decides', 'The LLM returns a score per criterion. The application calculates the weighted total, rating and pass outcome itself, so the arithmetic is repeatable and auditable. When a task has no code, that criterion’s weight moves to the steps criterion.'],
      ['A guard before the model', 'A relevance check rejects empty or wrong documents before any model call. This saves cost and stops an unrelated file from earning marks.'],
      ['Never block the user', 'Evaluation and recording processing run in the background and the client polls for status. A failed run is recorded so it can be retried, and a rule-based fallback is labelled as such if the model is unavailable.'],
      ['Privacy by design', 'Extracted document text is used in memory and is not stored with the evaluation result.'],
      ['Chunked transcription', 'Long recordings are compressed and split to fit speech-to-text size limits, then each chunk’s timestamps are offset so subtitles line up.'],
      ['Identity as embeddings', 'Faces and voices are compared as numeric embeddings against a similarity threshold, never as raw media, before and during sessions.'],
      ['Three layers of monitoring', 'In-browser camera models in a web worker, browser-behaviour rules and server-side events. Early events warn the participant, and reaching the limit ends the session with the reason recorded.'],
      ['Resumable sessions', 'A test’s progress is saved periodically and restored after a refresh, so a connection problem does not cost the student the attempt.'],
      ['The right store for each job', 'Relational data in MySQL, flexible AI outputs in MongoDB and files in S3, with a listener that keeps a single per-student overall-results table up to date for fast dashboards.'],
      ['Limits I am upfront about', 'Browser-side proctoring can be bypassed by a determined user, so it flags rather than proves. LLM grading should support, not replace, trainer judgement.'],
    ],
    deepDives: [
      {
        title: 'Task evaluation, step by step',
        note: 'Redrawn from platform documentation. Rubric weights, thresholds and prompts are deliberately not published; the demo uses illustrative values.',
        steps: [
          ['1 · Upload checks', 'Required data is present, the student exists, the task belongs to a batch where the student is active, only one submission per task is allowed (edits go through resubmit), and the file is an allowed type under the size limit. The file is stored in object storage and a submission record is created as pending.'],
          ['2 · Background job', 'A worker thread starts per submission, so the upload returns immediately with an “evaluating” status. A guard skips the start if the latest evaluation is already completed or running, which prevents duplicate work.'],
          ['3 · Read the document', 'The file is downloaded into memory. Word files yield paragraphs and table text, with embedded pictures counted as screenshots. PDFs are read page by page with a backup parser. Word count, screenshot count and an approximate page count are derived. The text is never saved to the database.'],
          ['4 · Fingerprint and cache', 'Text is normalised (lower-case, symbols and extra spaces removed) and hashed. If a completed evaluation with the same fingerprint exists, its result is reused with a “cached” model label and no model call is made.'],
          ['5 · Relevance guard', 'Generic task names skip the check. Documents with too few words are rejected. Otherwise a model judges whether the document matches the task, and low-confidence or failed answers fall back to keyword rules: task-keyword overlap, résumé phrases, cover-letter or invoice phrases. Rejected documents are saved with score 0, a “not-related” rating and the reason, and nothing further runs.'],
          ['6 · Topic research', 'A web-search service supplies best practices, key concepts and expected tools for the topic. Results are cached per normalised topic in a size-capped cache so students on the same task are judged against the same background. If search is unavailable the evaluation continues without it.'],
          ['7 · Code applicability', 'If the code section says it is not applicable, that criterion is skipped and its weight moves to the steps criterion.'],
          ['8 · Rubric scoring', 'The model receives the task, counts, the start of the document, topic context, expected tools and the rubric, with fixed settings and a JSON-only reply. It returns a 0–100 score and feedback for each of seven criteria (title, objective, tools, steps with screenshots, code, explanation, conclusion), plus strengths, weaknesses and recommendations. Scores are clamped to range. If the model is unavailable, a simple rule-based scorer runs and the record is labelled as a fallback.'],
          ['9 · Weighted result', 'The application, not the model, computes the weighted total, rating and pass outcome. The steps criterion carries the largest share because it shows the work was done.'],
          ['10 · Feedback, save, retry', 'Missing feedback is generated from the scores, and a short executive summary is composed. One evaluation row is saved and the submission is marked evaluated. Any failure saves a failed record with the error so the student can retry. Progress (status, percentage and current step) is exposed so the screen can show where the job is.'],
          ['11 · Who sees what', 'Students see a score card and a per-criterion breakdown. Trainers and mentors see results for their own batches only, filtered by batch, session and task, and each view is logged.'],
        ],
      },
      {
        title: 'Mock test, step by step',
        note: 'The question-generation, grading, code-execution and PDF engine is a separate assessment service whose internals are not described here. This section covers the platform side: start, checks, exam screen, proctoring, auto-save, results and reporting.',
        steps: [
          ['1 · Start', 'The home page leads to a Start page that asks the service whether the student is a developer or non-developer (unknown students are treated as non-developer). Start creates a test on the service and returns a test ID, session ID, exam structure, time limit and the first question.'],
          ['2 · Exam structure', 'Developers take Aptitude, Theory (MCQ) and Coding. Non-developers take Aptitude and MCQ. The total time is the sum of the per-question limits.'],
          ['3 · Instructions and checks', 'The page checks internet, full-screen support, microphone and camera with friendly error messages, verifies the face against the registered photo (with retries, and a documented proceed-without-verification path when no face is registered or the verifier is unreachable), shows the rules and collects consent.'],
          ['4 · Taking the exam', 'Full screen opens, a live proctor camera box appears, and a saved in-progress session is restored if one exists. Questions arrive one at a time with a per-question timer and a total timer. Students submit, skip or go back to questions already seen. A timeout locks the question and moves on. A dialog marks each section change, and a final-submit dialog lists answered and unanswered questions.'],
          ['5 · Code editor', 'Coding questions use a built-in editor with several languages, run with custom or sample input, and run against test cases. Visible cases show full detail; hidden cases show only pass or fail. Long error output is turned into a short message.'],
          ['6 · Proctoring in three layers', 'Camera models in a background worker flag multiple faces, no face, head turned, phone, book and multiple persons. Browser rules count tab switches and blocked navigation and block risky keys. The service streams its own warnings, such as clipboard use, large paste, second monitor and focus loss. Early events warn, and reaching the limit ends the test with the reason recorded.'],
          ['7 · Auto-save and resume', 'A snapshot of the question, time left, answers and violation count is saved periodically and when the tab closes, and restored after a refresh. It is cleared on submission or termination.'],
          ['8 · Finish', 'A normal finish gets the result from the service. A terminated test is force-completed with the reason and warning count and returns the score so far.'],
          ['9 · Results and storage', 'The result page shows the overall percentage with a performance level, section cards, per-question details and a downloadable report. Results are stored in a document database, the PDF in object storage, and a change-stream listener rolls new results into the student’s overall-results table. Past results are read newest first, and report links are temporary pre-signed links valid for one hour.'],
          ['10 · Trainer and mentor reports', 'Trainers and mentors choose one of their own batches and see each student’s section and overall scores, with view and download. A batch-ownership check blocks other batches.'],
        ],
      },
    ],
    learnings: [
      'Choosing and routing between LLM providers by task.',
      'Designing prompts and structured outputs for repeatable generation and evaluation.',
      'How to make LLM features repeatable: fixed settings, caching, structured output and a clearly labelled fallback.',
      'How slow AI work is split from the request cycle with background jobs and status polling.',
      'Being precise about what verification and proctoring checks can and cannot prove.',
    ],
    demo: {
      href: 'demos/ai-training-assessment-pipeline.html',
      label: 'Open independent pipeline demo',
      note: 'My own recreation with fictional data, in three parts: the full task-evaluation pipeline (upload checks, background job, cache, relevance guard, topic research, weighted result, fallback, retry), a complete mock-test lifecycle (start, checks, timed exam with code editor, three proctoring layers, auto-save, results, storage and reports) and a data-location map. AI scores are pre-written sample output. No model, camera, company code, rubric, threshold or data is used.',
    },
    confidentiality:
      'This page is redrawn at a high level from project documentation. It contains no company source code, prompts, rubric weights, thresholds, exact model settings, schemas, endpoints, student or candidate data, screenshots or internal metrics, and the product name is withheld. I have not published accuracy or scale figures because I do not have measured numbers to cite. Any reuse should be approved by the employer.',
  },

  {
    slug: 'langchain-rag-studio',
    lead: true,
    title: 'LangChain RAG Studio',
    type: 'Internship project · Open source',
    company: 'RamanaSoft',
    role: 'AI & Data Science Intern — author, design to CI',
    domain: 'Generative AI · Retrieval · Developer tooling',
    category: 'RAG, guarded text-to-SQL and retrieval evaluation',
    summary:
      'A Python package that turns separate LangChain notebooks into one tested application: hybrid-search document Q&A with citations, text-to-SQL behind a safety validator, resume matching for human reviewers and a retrieval-evaluation harness. It runs in two modes, an offline demo that needs no API key and the original LangChain + OpenAI path.',
    cardStack: ['LangChain', 'FAISS', 'BM25', 'Pydantic', 'SQLAlchemy', 'Streamlit', 'pytest', 'GitHub Actions'],
    ownership:
      'Internship project at RamanaSoft: all design and code are mine, built on public tools. It started as the LangChain RAG notebooks I worked through during the internship (document Q&A, SQL Q&A and resume search) and I rebuilt them as one tested, reusable package, released under the MIT licence. It uses only synthetic or fictional data (a made-up handbook, six invented resumes and a seeded random database).',
    problem: [
      'Notebook-style RAG demos are hard to reuse: ingestion and querying are mixed together, nothing is tested and quality is judged by eye.',
      'Letting an LLM write SQL is risky. The original notebook ran a SQL chain through an unrestricted MySQL root account.',
      'Many demos stop working without a paid API key, so a reviewer cannot try them.',
      'Resume matching can quietly become automated hiring if scores are shown without context.',
    ],
    solution: [
      'Refactored the notebooks into a src-layout Python package with a command-line tool and two Streamlit apps.',
      'Built document Q&A on hybrid retrieval: dense FAISS search and BM25 keyword search fused with reciprocal-rank fusion, with an answer that must cite numbered passages or say it cannot find the answer.',
      'Put text-to-SQL behind structured output, a validator, a row limit and a read-only connection.',
      'Added an evaluation harness (hit-rate@k and MRR@k) and an offline mode so the whole interface can be tried with no key.',
    ],
    stack: [
      ['LLM framework', ['LangChain core', 'LCEL', 'Pydantic structured output']],
      ['Retrieval', ['FAISS', 'rank-bm25', 'Reciprocal-rank fusion', 'Recursive text splitter']],
      ['Data & SQL', ['SQLAlchemy', 'SQLite (read-only)', 'pypdf']],
      ['Interface', ['Streamlit', 'Command-line tool']],
      ['Quality', ['pytest', 'Ruff', 'GitHub Actions (Python 3.10 and 3.12)']],
    ],
    architecture: [
      { label: 'Load & chunk', tech: 'pypdf · text splitter', detail: 'Reads PDF, TXT and Markdown files, keeps source and page metadata, and splits text into 1,000-character chunks with 200 characters of overlap.' },
      { label: 'Embed & index', tech: 'Embeddings · FAISS', detail: 'Chunks are embedded and saved as a local FAISS index. Ingestion and querying are separate steps, so the index is built once and only loaded at question time.' },
      { label: 'Hybrid retrieve', tech: 'FAISS + BM25', detail: 'A semantic search and a keyword search each return ranked chunks. Keyword search catches exact terms such as limits or codes that embeddings can blur.' },
      { label: 'Fuse', tech: 'Reciprocal-rank fusion', detail: 'Each chunk scores the sum of 1 / (60 + rank) across both lists, so passages that rank well in either list rise to the top.' },
      { label: 'Grounded answer', tech: 'Prompt · chat model', detail: 'The model gets numbered passages and must answer only from them, citing [1], [2]. If the context lacks the answer it must reply that it could not find it in the provided documents.' },
      { label: 'Sources & eval', tech: 'Citations · hit-rate · MRR', detail: 'Answers return file name, page and snippet. A separate evaluation command measures whether the right passage is retrieved, without calling an LLM.' },
    ],
    archNote: 'Model-backed document Q&A path as implemented in the repository. The offline mode replaces embeddings and the model with keyword ranking and verbatim passages.',
    workflow: [
      'A user ingests a folder of PDF, TXT or Markdown files, or uploads files in the Streamlit app.',
      'Documents are chunked and indexed once. The index is saved to disk.',
      'A question runs through dense and BM25 retrieval, and the two rankings are fused.',
      'The top passages are numbered and passed to the model with a strict "answer only from context" prompt.',
      'The answer is returned with its sources: file, page and a snippet.',
      'The evaluation command re-runs a gold question set to check that a change to chunk size or retrieval did not make retrieval worse.',
    ],
    contributions: {
      intro: 'Everything in this project is my own work:',
      items: [
        'Designed the package structure and split each notebook into a reusable module: basics, document Q&A, SQL Q&A, resume search, evaluation and sample data.',
        'Implemented hybrid retrieval with BM25 and reciprocal-rank fusion, and a citation-first prompt with an explicit "not found" fallback.',
        'Wrote the SQL safety validator and the read-only execution path, with one retry that feeds a database error back to the model and no retry for unsafe SQL.',
        'Built an offline mode (extractive passages, five allow-listed SQL reports, keyword-overlap resume scores) so the app runs with no API key, and labelled it so it is never mistaken for an LLM.',
        'Wrote 36 pytest test functions that use fake LLM and embedding objects, a Ruff and GitHub Actions workflow, a preflight script, a CLI and the documentation.',
      ],
    },
    implementation: [
      ['Structured output, not text parsing', 'SQL and resume assessments are requested as Pydantic models (for example a bounded 0–100 fit score), so malformed model output fails validation instead of reaching the user.'],
      ['Defence in depth for SQL', 'The validator allows one SELECT or WITH statement, blanks string literals and strips comments before checking for write or DDL keywords, and enforces a row limit. SQLite is opened read-only. The README is explicit that this does not replace database permissions.'],
      ['Honest offline mode', 'The no-key path is deterministic and extractive. It returns passages copied from the source, says so, and does not imitate a model answer.'],
      ['Testable without paid calls', 'Tests inject fake language-model and embedding objects, so the retrieval, fusion, validation and CLI logic can be checked without network access.'],
      ['Human in the loop', 'Resume matching shows matched and missing terms, and the docs state that scores are decision support, not a hiring decision.'],
      ['Evaluation as a feature', 'Hit-rate@k and MRR@k over a labelled question set make retrieval changes measurable. It measures retrieval only, not answer faithfulness, and the README says so.'],
    ],
    challenges: [
      ['Generated SQL that hides a second statement', 'A naive keyword filter can be fooled by comments or string literals. The validator neutralises comments and literals first, so a harmless string such as \'drop table x\' passes while a real second statement is rejected. Tests cover these cases, and unsafe SQL is never retried.'],
      ['Making the project usable without a key', 'The original code needed an OpenAI key for every feature. I added a separate offline implementation instead of mocking responses, and kept the original model-backed modules unchanged.'],
      ['Citations that match what readers expect', 'PDF page metadata is zero-based. A helper converts it to one-based page numbers in the returned sources, and a test locks this in.'],
    ],
    outcomes: [
      'One installable package with a command-line tool (ingest, ask, sql, resumes, eval, init-db) and two Streamlit apps.',
      '36 test functions across four test files, and a CI workflow that lints, checks formatting and runs the tests on Python 3.10 and 3.12.',
      'A 10-question evaluation set. In the portfolio demo, the offline keyword baseline retrieves the expected passage for all 10 questions on a small fictional handbook. This checks the harness, not production quality; the hybrid retriever’s score needs an API key and has not been published.',
      'An interactive browser demo built from the project’s real data and a port of its ranking, report and SQL-validation logic.',
    ],
    learnings: [
      'Retrieval quality and answer quality are different things, and each needs its own measurement.',
      'Safety checks for LLM-written SQL should be layered: validation, read-only access and least-privilege database accounts.',
      'A demo that works without credentials is far easier for a reviewer to trust, as long as it is clearly labelled.',
    ],
    demo: {
      href: 'demos/langchain-rag-studio.html',
      label: 'Try the interactive demo',
      note: 'Runs the offline mode in your browser: document search, SQL reports, a live SQL-safety validator, resume matching and the evaluation harness, on synthetic data. The model-backed path is not running here because it needs an API key.',
    },
    confidentiality: 'Internship project published as open source (MIT). It uses only synthetic or fictional data and no employer data.',
  },

  {
    slug: 'lecture-to-notes-platform',
    title: 'AI Lecture-to-Notes Platform',
    // Internal product name. Leave null to keep it off the public site (default).
    // Set to 'Re-Snap' ONLY if the product is publicly launched AND your employer is fine with you naming it;
    // the title then becomes "Re-Snap — AI Lecture-to-Notes Platform".
    productName: null,
    flagship: true,
    type: 'Professional experience · Team product',
    company: 'Lanciere Technologies',
    role: 'AI Developer — backend',
    domain: 'EdTech · Generative AI',
    category: 'Speech-to-text + LLM content generation',
    summary:
      'A team-built platform that turns recorded lectures, training sessions and meetings into structured study material (long and short notes, mind maps, flowcharts, flashcards and quizzes) through a speech-to-text and LLM generation pipeline.',
    cardStack: ['FastAPI', 'Celery', 'AWS S3', 'Whisper', 'Claude'],
    ownership:
      'Team product. I worked on the backend. The architecture below describes the overall platform and is not a claim of building the whole system.',
    problem: [
      'Recorded lectures and meetings are long, so finding a definition, example or decision means replaying the recording.',
      'Manual note-taking is slow, and learners miss explanations while writing.',
      'Learners need different formats (detailed notes, quick revision notes, flashcards, quizzes or diagrams), and teams need summaries and action items rather than a raw transcript.',
    ],
    solution: [
      'Users upload a supported audio or video recording and choose an output format.',
      'The platform transcribes the speech, cleans the transcript and corrects course-specific terminology with a glossary.',
      'A language model generates the selected format as structured data. The data is validated, rendered to downloadable documents and delivered with live job progress.',
      'An existing transcript can be reused to generate another format without re-processing the audio.',
    ],
    stack: [
      ['Frontend', ['React', 'Vite', 'Material UI']],
      ['Backend & API', ['Python', 'FastAPI', 'Pydantic']],
      ['Background jobs', ['Celery', 'Redis']],
      ['Data & storage', ['MySQL', 'MongoDB', 'AWS S3']],
      ['Media & AI', ['FFmpeg', 'Whisper speech-to-text', 'Claude LLM']],
      ['Documents & diagrams', ['PDF rendering', 'python-docx', 'Mermaid', 'Graphviz']],
    ],
    stackNote: 'Team stack as documented for the platform. My own work was on the backend side.',
    architecture: [
      { label: 'Web client', tech: 'React · Vite · MUI', detail: 'Upload flow, output-format selection, job progress and downloads.' },
      { label: 'API layer', tech: 'FastAPI', detail: 'Handles sign-in and request validation, issues short-lived presigned upload URLs and creates processing jobs. Large files never pass through the API itself.' },
      { label: 'Object storage', tech: 'AWS S3', detail: 'The browser uploads recordings directly to S3. Transcripts and generated documents are stored here too.' },
      { label: 'Job queue', tech: 'Celery · Redis', detail: 'Long-running transcription and generation work runs in background workers, outside the request cycle.' },
      { label: 'Transcript worker', tech: 'FFmpeg · Whisper', detail: 'Extracts and normalises audio, splits long recordings into chunks and transcribes them. Then it cleans the text and applies glossary-based term correction.' },
      { label: 'Notes worker', tech: 'LLM · Pydantic', detail: 'Asks the language model for the selected format as structured JSON, then validates it against a schema before anything is rendered.' },
      { label: 'Rendering & delivery', tech: 'PDF · DOCX · SSE', detail: 'Renders PDF and DOCX documents and diagrams, stores them, updates job status, and reports progress to the client by SSE or polling.' },
    ],
    workflow: [
      'User signs in, picks a recording and chooses an output format.',
      'The API validates the request and returns a presigned upload URL.',
      'The browser uploads the recording straight to S3 and confirms completion.',
      'A transcript job is queued. The worker extracts audio with FFmpeg and splits long recordings into chunks.',
      'Chunks are transcribed with Whisper and reassembled in order.',
      'The transcript is cleaned (timestamps, fillers, repetition) and course-specific terms are corrected using a glossary.',
      'A notes job sends the clean transcript to the language model, asking for the selected format.',
      'The model output is parsed as JSON and validated against a schema, so malformed output is caught before rendering.',
      'PDF, DOCX and diagram files are rendered and stored, and the job status is updated.',
      'The client shows progress in real time and lists the result in Downloads.',
    ],
    implementation: [
      ['Direct-to-S3 uploads', 'The API authorises the upload and the browser sends the bytes to storage. This keeps large media off the API servers and avoids long-lived requests.'],
      ['Asynchronous pipeline', 'Transcription and generation run as Celery background jobs, so slow AI stages never block API responses.'],
      ['Structured LLM output', 'Generated content is parsed as JSON and validated with Pydantic before rendering. This gives the document renderers predictable input.'],
      ['Glossary correction, not RAG', 'Domain accuracy comes from transcript preprocessing and a course glossary. There are no embeddings or vector database, so the pipeline is not RAG.'],
      ['Transcript reuse', 'A finished transcript can feed another output format, skipping audio extraction and speech-to-text.'],
      ['Purpose-fit data stores', 'A relational database (MySQL) for structured account data, a document database (MongoDB) for flexible generated content, and object storage (S3) for media and files.'],
    ],
    learnings: [
      'Understanding how an asynchronous speech-to-text and LLM pipeline is split across API, queue, worker and storage layers.',
    ],
    demo: {
      href: 'demos/lecture-notes-pipeline.html',
      label: 'Open independent pipeline demo',
      note: 'An independent recreation I wrote from scratch, using a fictional lecture. Cleanup, glossary correction and validation run live in the browser. The AI output is a pre-written sample, and no company code, data or AI service is used.',
    },
    confidentiality:
      'This page is redrawn at a high level from project documentation. It contains no company source code, prompts, schemas, recordings, production data, screenshots or internal metrics, and the product name is withheld.',
  },
];

export const displayTitle = (c) => (c.productName ? `${c.productName} — ${c.title}` : c.title);

export const findCase = (slug) => CASE_STUDIES.find((c) => c.slug === slug);
