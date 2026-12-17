import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { TUTORIAL } from '../data/gameData.js';
import { Html, SectionHeader, EASE } from './motion.jsx';

export default function Tutorial() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="tutorial">
      <div className="container">
        <SectionHeader eyebrow="Chapter Six" title="Gameplay tutorial" lede="Everything you need before your first loop." />
        <div className="tut-steps" ref={ref}>
          <div className="tut-rail" aria-hidden="true"><motion.div className="tut-rail-fill" style={{ scaleY }} /></div>
          {TUTORIAL.map((s, i) => (
            <motion.div
              className="tut-step"
              key={s.t}
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <motion.div
                className="tut-num"
                initial={{ scale: 0.4, rotate: -12, opacity: 0 }}
                whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ type: 'spring', stiffness: 240, damping: 14, delay: 0.15 }}
              >
                {String(i + 1).padStart(2, '0')}
              </motion.div>
              <div><h3>{s.t}</h3><Html as="p" html={s.d} /></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
