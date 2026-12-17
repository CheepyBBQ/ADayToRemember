import { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CHARACTERS } from '../data/gameData.js';
import IMAGES from '../images.js';
import { Html, Collapse, SectionHeader, EASE } from './motion.jsx';

const AUTOPLAY_MS = 6500;

const slideV = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.7, ease: 'easeOut', when: 'beforeChildren' } },
  exit: { opacity: 0, transition: { duration: 0.5 } },
};
const spriteV = {
  enter: (d) => ({ opacity: 0, x: d * 90, scale: 0.96 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { type: 'spring', stiffness: 120, damping: 20, delay: 0.1 } },
  exit: (d) => ({ opacity: 0, x: d * -60, transition: { duration: 0.4 } }),
};
const infoV = {
  enter: {},
  center: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
  exit: {},
};
const lineV = {
  enter: { opacity: 0, y: 16 },
  center: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

function Slide({ c, dir }) {
  const [open, setOpen] = useState(false);
  const infoRef = useRef(null);
  const btnRef = useRef(null);
  const reduce = useReducedMotion();

  // After the bio opens, scroll the info column so the button sits at the top (as before).
  const reveal = () => {
    const info = infoRef.current, btn = btnRef.current;
    if (!info || !btn) return;
    const delta = btn.getBoundingClientRect().top - info.getBoundingClientRect().top;
    info.scrollTo({ top: info.scrollTop + delta - 8, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <motion.div className="cc-slide" variants={slideV} initial="enter" animate="center" exit="exit" custom={dir} aria-label={c.name}>
      <div className="cc-bg">
        <motion.img
          src={IMAGES[c.bg]}
          alt=""
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: 'easeOut' }}
        />
      </div>
      <div className="cc-scrim" />
      <div className="cc-sprite-wrap">
        <motion.div className="cc-sprite" variants={spriteV} custom={dir}>
          <motion.img
            src={IMAGES[c.id]}
            alt={c.name}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
        </motion.div>
      </div>
      <div className="cc-content">
        <motion.div className="cc-info" ref={infoRef} variants={infoV}>
          <motion.span className="cc-role" variants={lineV}><Html html={c.role} /></motion.span>
          <motion.h3 className="cc-name" variants={lineV}>{c.name}</motion.h3>
          <motion.p className="cc-intro" variants={lineV}>{c.intro}</motion.p>
          <motion.ul className="cc-facts" variants={infoV}>
            {c.facts.map((f) => (
              <motion.li key={f[0]} variants={lineV}><b>{f[0]}:</b> {f[1]}</motion.li>
            ))}
          </motion.ul>
          <motion.div variants={lineV}>
            <button ref={btnRef} className="cc-more-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <span className="label">{open ? 'Hide full bio' : 'Read full bio'}</span>
              <motion.span className="arrow" animate={{ rotate: open ? 90 : 0 }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.5 L9 6 L3 10.5 Z" /></svg>
              </motion.span>
            </button>
          </motion.div>
          <Collapse open={open} className="cc-more" onOpened={reveal}>
            <div className="char-copy">
              <h4>Background</h4><Html as="p" html={c.background} />
              {c.personality && (<><h4>Personality</h4><Html as="p" html={c.personality} /></>)}
              {c.developmentSpoiler && (
                <div className="char-spoiler"><span className="spoiler-tag">Spoilers</span><Html as="p" html={c.developmentSpoiler} /></div>
              )}
            </div>
          </Collapse>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Characters() {
  const [[index, dir], setPage] = useState([0, 1]);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  const n = CHARACTERS.length;

  const go = useCallback((to, d) => setPage(([i]) => [(to + n) % n, d ?? (to > i ? 1 : -1)]), [n]);
  const next = useCallback(() => setPage(([i]) => [(i + 1) % n, 1]), [n]);
  const prev = useCallback(() => setPage(([i]) => [(i - 1 + n) % n, -1]), [n]);

  const playing = !userPaused && !hover && !reduce;
  const c = CHARACTERS[index];

  return (
    <section id="characters">
      <div className="container">
        <SectionHeader eyebrow="Chapter Three" title="Characters" lede="The people Carlos already knows — and is only starting to actually see." />

        <motion.div
          className="char-carousel"
          id="charCarousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Characters"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASE }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          onKeyDown={(e) => { if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); }}
        >
          <div className="cc-viewport">
            <motion.div
              className="cc-drag"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                if (info.offset.x < -80 || info.velocity.x < -500) next();
                else if (info.offset.x > 80 || info.velocity.x > 500) prev();
              }}
            >
              <AnimatePresence initial={false} custom={dir}>
                <Slide key={c.id} c={c} dir={dir} />
              </AnimatePresence>
            </motion.div>

            {/* autoplay progress */}
            <div className="cc-progress" aria-hidden="true">
              {playing ? (
                <motion.div
                  key={`p-${index}`}
                  className="cc-progress-bar"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                  onAnimationComplete={next}
                />
              ) : (
                <div className="cc-progress-bar" style={{ transform: 'scaleX(0)' }} />
              )}
            </div>
          </div>

          <div className="cc-controls">
            <motion.button className="cc-arrow" aria-label="Previous character" onClick={prev} whileHover={{ x: -2 }} whileTap={{ scale: 0.9 }}>
              <svg width="16" height="16" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7.5 1.5 2 6l5.5 4.5" /></svg>
            </motion.button>
            <div className="cc-dots">
              {CHARACTERS.map((ch, i) => (
                <button key={ch.id} className={`cc-dot${i === index ? ' active' : ''}`} aria-label={ch.name} aria-current={i === index} onClick={() => go(i)} />
              ))}
            </div>
            <motion.button className="cc-arrow" aria-label="Next character" onClick={next} whileHover={{ x: 2 }} whileTap={{ scale: 0.9 }}>
              <svg width="16" height="16" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 1.5 10 6l-5.5 4.5" /></svg>
            </motion.button>
            <button
              className={`cc-playpause${!userPaused && !reduce ? ' playing' : ''}`}
              aria-label={userPaused || reduce ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
              onClick={() => setUserPaused((p) => !p)}
            >
              <span className="icon-pause"><svg width="14" height="14" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" /><rect x="7.4" y="1.5" width="2.6" height="9" /></svg></span>
              <span className="icon-play"><svg width="14" height="14" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.5 L10 6 L3 10.5 Z" /></svg></span>
            </button>
          </div>
          <span className="cc-sr-only" aria-live="polite">{c.name}, {c.role.replace(/&middot;/g, '—')}</span>
        </motion.div>
      </div>
    </section>
  );
}
