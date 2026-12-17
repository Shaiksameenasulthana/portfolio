import { useEffect, useState } from 'react';
import { ThemeProvider } from '@mui/material';
import theme from './theme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import VoiceAssistantModal from './components/VoiceAssistantModal';
import Hero from './pages/Hero';
import ProofStrip from './components/ProofStrip';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Experience from './pages/Experience';
import About from './pages/About';
import Contact from './pages/Contact';
import CaseStudy from './pages/CaseStudy';
import useHashRoute from './hooks/useHashRoute';

export default function App() {
  const [voiceOpen, setVoiceOpen] = useState(false);
  const openVoice = () => setVoiceOpen(true);
  const route = useHashRoute();

  // Case-study pages open at the top; returning home scrolls to the requested section.
  useEffect(() => {
    if (route.page === 'case') { window.scrollTo(0, 0); return; }
    if (route.anchor) requestAnimationFrame(() => document.getElementById(route.anchor)?.scrollIntoView());
  }, [route.page, route.slug, route.anchor]);

  return (
    <ThemeProvider theme={theme}>
      <Navbar onVoiceClick={openVoice} />
      <main>
        {route.page === 'case' ? <CaseStudy slug={route.slug} /> : (
          <>
            <Hero onVoiceClick={openVoice} />
            <ProofStrip />
            <Projects />
            <Skills />
            <Experience />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <VoiceAssistantModal open={voiceOpen} onClose={() => setVoiceOpen(false)} />
    </ThemeProvider>
  );
}
