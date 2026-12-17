import { useEffect, useRef, useState } from 'react';
import { ROLES, STATS, PHOTO, LINKS } from '../data';
import useReducedMotion from '../hooks/useReducedMotion';

function useTypewriter(words, reduced) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduced) { setText(words[0]); return undefined; }
    let word = 0, char = 0, forward = true, timer;
    const tick = () => {
      const current = words[word];
      char += forward ? 1 : -1;
      setText(current.slice(0, char));
      let delay = forward ? 58 : 28;
      if (forward && char === current.length) { forward = false; delay = 1250; }
      else if (!forward && char === 0) { forward = true; word = (word + 1) % words.length; }
      timer = setTimeout(tick, delay);
    };
    tick();
    return () => clearTimeout(timer);
  }, [reduced, words]);
  return text;
}

export default function Hero({ onVoiceClick }) {
  const reduced = useReducedMotion();
  const role = useTypewriter(ROLES, reduced);
  const hero = useRef(null), canvas = useRef(null);
  useEffect(() => {
    const cv = canvas.current, el = hero.current;
    if (!cv || !el) return undefined;
    const ctx = cv.getContext('2d'); let width = 0, height = 0, frame = 0, visible = true;
    const resize = () => { const dpr = window.devicePixelRatio || 1; width = cv.width = el.clientWidth * dpr; height = cv.height = el.clientHeight * dpr; };
    const draw = (time) => {
      ctx.clearRect(0, 0, width, height); const horizon = height * .56, dpr = window.devicePixelRatio || 1;
      ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = dpr;
      for (let i = -13; i <= 13; i++) { ctx.globalAlpha = .12; ctx.beginPath(); ctx.moveTo(width / 2, horizon); ctx.lineTo(width / 2 + i * width * .31, height); ctx.stroke(); }
      for (let i = 0; i < 13; i++) { const z = ((i + time * .00025) % 13) / 13; const y = horizon + (height - horizon) * z * z; ctx.globalAlpha = .04 + z * .2; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke(); }
      ctx.globalAlpha = 1;
    };
    const loop = (time) => { if (visible && !reduced) draw(time); frame = requestAnimationFrame(loop); };
    resize(); window.addEventListener('resize', resize);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }); observer.observe(el);
    if (reduced) draw(0); else frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); observer.disconnect(); };
  }, [reduced]);

  return (
    <header id="home" className="hero" ref={hero}>
      <canvas ref={canvas} className="fx" aria-hidden="true" />
      <div className="hero-content">
        <span className="availability"><i /> Open to work · AI Engineer · GenAI Developer · Backend Developer</span>
        <p className="hero-kicker">Hello, I'm</p>
        <h1>Sameena <span>Sulthana.</span></h1>
        <p className="type-line">I build <b>{role}</b><i aria-hidden="true" /></p>
        <p className="hero-lead">AI engineer with nearly 2 years of hands-on experience (full-time role plus internship) shipping LLM workflows, OCR and face-verification pipelines, and real-time Python backends. I build AI features that are tested, measured and honest about their limits.</p>
        <div className="hero-actions">
          <a className="btn" href="#projects">See my projects <span>↗</span></a>
          <a className="btn secondary" href={LINKS.resume} download>Download résumé ↓</a>
          <button className="text-action" type="button" onClick={onVoiceClick}>Ask portfolio guide ↗</button>
        </div>
        <div className="hero-social"><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={LINKS.email}>Email ↗</a></div>
      </div>
      <div className="hero-visual"><div className="portrait-frame"><img src={PHOTO} alt="Portrait of Sameena Sulthana" fetchPriority="high" /></div><div className="visual-caption"><span>BASED IN</span><strong>Hyderabad, India</strong></div><div className="visual-index">AI / PYTHON / BUILD</div></div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" />{STATS.map((stat) => <div className="hero-stat" key={stat.label}><strong>{stat.val}</strong><span>{stat.label}</span></div>)}</div>
    </header>
  );
}
