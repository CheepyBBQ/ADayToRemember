import { useState } from 'react';
import { motion } from 'framer-motion';
import { Html, Reveal, Stagger, Item, Collapse, SectionHeader, EASE } from './motion.jsx';
import copy from '../data/copy.json';

export function SpoilerToggle({ id, label, children, tag = 'Full spoilers' }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal className="spoiler-toggle">
      <button className="spoiler-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <motion.span className="arrow" animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.25 }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.5 L9 6 L3 10.5 Z" /></svg>
        </motion.span>{' '}
        <Html html={label} />
      </button>
      <Collapse id={id} open={open} className="spoiler-body-inner">
        <div className="spoiler-content">
          <span className="spoiler-tag">{tag}</span>
          {children}
        </div>
      </Collapse>
    </Reveal>
  );
}

export default function Synopsis() {
  return (
    <section id="synopsis">
      <div className="container">
        <SectionHeader eyebrow="Chapter One" title="The synopsis" lede="No major spoilers below — this is what you'd know going in." />

        <div className="synopsis-grid">
          <Stagger as="dl" className="synopsis-qa" stagger={0.1}>
            {copy.synopsisQA.map(([q, a]) => (
              <Item key={q}>
                <dt><Html html={q} /></dt>
                <dd><Html html={a} /></dd>
              </Item>
            ))}
          </Stagger>

          <motion.div
            className="journal-card"
            initial={{ opacity: 0, y: 40, rotate: 2.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: EASE }}
            whileHover={{ rotate: -0.6, y: -4 }}
          >
            <h3>From Carlos's journal</h3>
            {copy.journal.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, delay: 0.5 + i * 0.35 }}
                dangerouslySetInnerHTML={{ __html: p }}
              />
            ))}
          </motion.div>
        </div>

        <SpoilerToggle id="synopsisSpoilerBody" label="I've finished the game — show me the deeper synopsis">
          {copy.synopsisSpoiler.map((p, i) => <Html as="p" key={i} html={p} />)}
        </SpoilerToggle>
      </div>
    </section>
  );
}
