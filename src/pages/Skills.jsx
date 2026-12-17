import { useState } from 'react';
import { SKILLS } from '../data';

export default function Skills() {
  const [open, setOpen] = useState(null);
  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head"><span className="eyebrow">Toolkit</span><h2>What I use, <em>and where.</em></h2>
        <p className="sub">Grouped by what I have actually shipped or measured. The last card is the lighter-touch list.</p></div>
        <div className="skills">
          {SKILLS.map((s) => (
            <button key={s.name} type="button" className={`flip ${open === s.name ? 'o' : ''}`} onClick={() => setOpen(open === s.name ? null : s.name)}>
              <div className="f"><b>{s.name}</b><span>{s.blurb}</span></div>
              <div className="k">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
