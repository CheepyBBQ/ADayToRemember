import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Loader from './components/Loader.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Nav from './components/Nav.jsx';
import MusicToggle from './components/MusicToggle.jsx';
import Hero from './components/Hero.jsx';
import Synopsis from './components/Synopsis.jsx';
import About from './components/About.jsx';
import Characters from './components/Characters.jsx';
import Locations from './components/Locations.jsx';
import Story from './components/Story.jsx';
import Tutorial from './components/Tutorial.jsx';
import Mechanics from './components/Mechanics.jsx';
import Download from './components/Download.jsx';
import Faq from './components/Faq.jsx';
import Credits from './components/Credits.jsx';
import { Reveal } from './components/motion.jsx';

export default function App() {
  const [ready, setReady] = useState(false);
  return (
    // reducedMotion="user": every animation is toned down for visitors who ask their OS for less motion
    <MotionConfig reducedMotion="user">
      <Loader onLeave={() => setReady(true)} />
      <ScrollProgress />
      <MusicToggle />
      <Nav ready={ready} />
      <Hero ready={ready} />
      <main>
        <Synopsis />
        <About />
        <Characters />
        <Locations />
        <Story />
        <Tutorial />
        <Mechanics />
        <Download />
        <Faq />
        <Credits />
      </main>
      <footer className="site-footer">
        <Reveal className="container footer-inner">
          <span className="brand" style={{ fontSize: '1.2rem' }}>A Day to Remember</span>
          <span className="footer-note">A journal kept by someone who's living the same morning more carefully than the last one.</span>
        </Reveal>
      </footer>
    </MotionConfig>
  );
}
