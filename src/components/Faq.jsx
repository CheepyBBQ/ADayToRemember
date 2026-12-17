import { useState } from 'react';
import { motion } from 'framer-motion';
import { FAQ } from '../data/gameData.js';
import { Html, Collapse, Stagger, Item, SectionHeader } from './motion.jsx';

export default function Faq() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq">
      <div className="container">
        <SectionHeader eyebrow="Chapter Eight" title="Frequently asked" />
        <Stagger className="faq-list" stagger={0.06}>
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <Item className={`faq-item${isOpen ? ' open' : ''}`} key={f.q}>
                <button className="faq-q" aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{f.q}</span>
                  <motion.span className="plus" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>+</motion.span>
                </button>
                <Collapse id={`faq-a-${i}`} open={isOpen} className="faq-a-inner">
                  <Html as="p" html={f.a} />
                </Collapse>
              </Item>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
