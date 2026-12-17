import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOCATIONS } from '../data/gameData.js';
import IMAGES from '../images.js';
import { Html, SectionHeader, EASE } from './motion.jsx';

const shade = 'linear-gradient(180deg, rgba(12,11,10,0.5) 0%, rgba(12,11,10,0.74) 55%, rgba(12,11,10,0.95) 100%)';

const panel = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
  out: { opacity: 0, y: -10, transition: { duration: 0.18 } },
};
const line = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } };

export default function Locations() {
  const [i, setI] = useState(0);
  const l = LOCATIONS[i];

  return (
    <section id="locations">
      {/* cross-fading, slowly drifting backdrop */}
      <AnimatePresence initial={false}>
        <motion.div
          key={l.id}
          className="loc-bg"
          style={{ backgroundImage: `${shade}, url("${IMAGES[l.id]}")` }}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 9, ease: 'easeOut' } }}
          aria-hidden="true"
        />
      </AnimatePresence>

      <div className="container">
        <SectionHeader eyebrow="Chapter Four" title="Locations" lede="The same handful of places, morning after morning. Click a place to read about it." />

        <div className="loc-tabs" role="tablist" aria-label="Locations">
          {LOCATIONS.map((loc, idx) => (
            <button key={loc.id} role="tab" aria-selected={idx === i} className={`loc-tab${idx === i ? ' active' : ''}`} onClick={() => setI(idx)}>
              {idx === i && <motion.span layoutId="loc-pill" className="loc-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="loc-tab-label">{loc.name}</span>
            </button>
          ))}
        </div>

        <div className="loc-panel" role="tabpanel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={l.id} className="loc-copy" variants={panel} initial="hidden" animate="show" exit="out">
              <motion.span className="loc-sub" variants={line}>{l.tag}</motion.span>
              <motion.h3 variants={line}>{l.name}</motion.h3>
              <motion.p variants={line}><Html html={l.description} /></motion.p>
              <motion.h4 variants={line}>Atmosphere</motion.h4><motion.p variants={line}><Html html={l.atmosphere} /></motion.p>
              <motion.h4 variants={line}>What happens here</motion.h4><motion.p variants={line}><Html html={l.events} /></motion.p>
              <motion.h4 variants={line}>Characters found here</motion.h4>
              <motion.div className="loc-tag-row" variants={panel}>
                {l.characters.map((c) => <motion.span key={c} variants={line}>{c}</motion.span>)}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
