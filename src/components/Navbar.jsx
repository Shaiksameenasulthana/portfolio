import { useEffect, useState } from 'react';
import { PHOTO } from '../data';
const NAV_LINKS = [['Work', 'projects'], ['Skills', 'skills'], ['Experience', 'experience'], ['About', 'about'], ['Contact', 'contact']];
export default function Navbar({ onVoiceClick }) {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false), [active, setActive] = useState('');
  useEffect(() => {
    const onScroll = () => { setSolid(window.scrollY > 24); let current = ''; for (const [, id] of NAV_LINKS) { const node = document.getElementById(id); if (node && node.getBoundingClientRect().top <= 150) current = id; } setActive(current); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <nav className={`nav ${solid || open ? 'solid' : ''}`} aria-label="Primary navigation">
    <a className="brand" href="#home" onClick={() => setOpen(false)}><img src={PHOTO} alt="" /><span>sameena<span className="brand-dot">.</span></span></a>
    <div className={`nav-links ${open ? 'open' : ''}`}>{NAV_LINKS.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>)}<button className="nav-cta" type="button" onClick={() => { setOpen(false); onVoiceClick(); }}>Portfolio guide ↗</button></div>
    <button className="burger" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
  </nav>;
}
