const PROOF = [
  { val: '5', label: 'Lanciere projects', note: 'OCR, tracking, face verification, assessment, lecture notes' },
  { val: '87.1%', label: 'NLP accuracy ± 1.4', note: 'Cross-validated, against a 50% baseline' },
  { val: '36', label: 'Tests + CI', note: 'LangChain RAG Studio, Python 3.10 and 3.12' },
  { val: '10', label: 'Browser demos', note: 'Open them, no sign-up and no API key' },
];
export default function ProofStrip() {
  return (
    <div className="proof" aria-label="Highlights">
      <div className="wrap proof-grid">
        {PROOF.map((p) => <div className="proof-item" key={p.label}><strong>{p.val}</strong><b>{p.label}</b><span>{p.note}</span></div>)}
      </div>
    </div>
  );
}
