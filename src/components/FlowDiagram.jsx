import { useState } from 'react';

/** Interactive high-level flow: select a stage to read what it does. */
export default function FlowDiagram({ stages, note }) {
  const [sel, setSel] = useState(0);
  const s = stages[sel];
  return (
    <div className="flow">
      <ol className="flow-track" role="tablist" aria-label="Architecture stages">
        {stages.map((st, i) => (
          <li key={st.label} className="flow-step">
            <button
              type="button"
              role="tab"
              aria-selected={sel === i}
              aria-controls="flow-detail"
              className={`flow-node ${sel === i ? 'on' : ''}`}
              onClick={() => setSel(i)}
            >
              <span className="flow-idx">{String(i + 1).padStart(2, '0')}</span>
              <b>{st.label}</b>
              <small>{st.tech}</small>
            </button>
            {i < stages.length - 1 && <span className="flow-arrow" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="flow-detail" id="flow-detail" role="tabpanel" aria-live="polite">
        <span className="eyebrow">{String(sel + 1).padStart(2, '0')} · {s.tech}</span>
        <h4>{s.label}</h4>
        <p>{s.detail}</p>
      </div>
      {note && <p className="flow-note">{note}</p>}
    </div>
  );
}
