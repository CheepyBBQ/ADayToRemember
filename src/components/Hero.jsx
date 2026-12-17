import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroImg from '../assets/hero.webp';
import { EASE } from './motion.jsx';
import copy from '../data/copy.json';

function Letters({ text, delay, className }) {
  return (
    <span className={className} aria-hidden="true" style={{ display: 'inline-block' }}>
      {text.split('').map((ch, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.1em', marginBottom: '-0.1em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            variants={{ hidden: { y: '115%', rotate: 6 }, show: { y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE, delay: delay + i * 0.04 } } }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const state = ready ? 'show' : 'hidden';

  return (
    <header className="hero" id="top" ref={ref}>
      <motion.div className="hero-bg" style={{ backgroundImage: `url(${heroImg})`, y: bgY, scale: bgScale }} aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <motion.div className="container hero-inner" style={{ opacity: fade, y: lift }}>
        <motion.div className="hero-kicker" initial={{ opacity: 0, x: -20 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}>
          a visual novel about the day that never ends.
        </motion.div>

        <motion.h1 aria-label="A Day to Remember" initial="hidden" animate={state} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.02 } } }}>
          <Letters text="A Day" delay={0.25} />
          <br />
          <Letters text="to " delay={0.5} />
          <em><Letters text="Remember" delay={0.62} /></em>
        </motion.h1>

        <motion.p className="hero-tagline" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: EASE, delay: 1.2 }} dangerouslySetInnerHTML={{ __html: copy.heroTagline }} />

        <motion.div className="hero-actions" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: EASE, delay: 1.4 }}>
          <motion.a href="#download" className="btn btn-primary" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>Download</motion.a>
          <motion.a href="#synopsis" className="btn btn-ghost" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>Read the synopsis</motion.a>
          <motion.a href="#tutorial" className="btn btn-ghost" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>How to play</motion.a>
        </motion.div>

        <motion.div
          className="hero-meta"
          initial="hidden"
          animate={state}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.6 } } }}
        >
          {[
            ['Genre', 'Psychological visual novel'],
            ['Engine', "Ren'Py"],
            ['Platforms', 'Windows · Android'],
            ['Structure', 'One repeating day, five paths'],
          ].map(([k, v]) => (
            <motion.div key={k} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}>
              <span className="k">{k}</span><span className="v">{v}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="hero-disclaimer" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 2.1, duration: 0.8 }}>
          <span className="v">DISCLAIMER:</span><br />
          <span className="k">Generative AI tools were utilized in the creation of certain visual and audio assets within this game. This will be changed as we update the game</span>
        </motion.div>

        <motion.a href="#synopsis" className="scroll-cue" aria-label="Scroll to synopsis" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 2.4 }}>
          <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
        </motion.a>
      </motion.div>
    </header>
  );
}
