import { useCallback, useEffect, useState } from 'react';
import { marquee } from './data/icerik.js';
import { Cursor, Loader, Marquee, Nav } from './components/Basics.jsx';
import Hero from './components/Hero.jsx';
import { About, Experience } from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Areas from './components/Areas.jsx';
import Projects from './components/Projects.jsx';
import { Contact, Footer } from './components/Contact.jsx';
import { reducedMotion } from './hooks.js';

export default function App() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  // Paralaks için kaydırma konumunu CSS değişkenine yaz
  useEffect(() => {
    if (reducedMotion()) return;
    let raf;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => document.documentElement.style.setProperty('--sy', String(scrollY))); };
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  return (
    <>
      {!ready && <Loader onDone={done} />}
      <Cursor />
      <a className="skip" href="#hakkimda">İçeriğe geç</a>
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee items={marquee} />
        <About />
        <Experience />
        <Marquee items={marquee} reverse />
        <Skills />
        <Areas />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
