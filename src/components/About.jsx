import { motion } from 'framer-motion';
import { Html, Reveal, Stagger, Item, SectionHeader, EASE } from './motion.jsx';
import copy from '../data/copy.json';

const pop = { hidden: { opacity: 0, scale: 0.85, y: 10 }, show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 20 } } };

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHeader eyebrow="Chapter Two" title="About the game" lede="The facts, for anyone who wants them before they start." />

        <Stagger className="about-pills" stagger={0.07}>
          {copy.aboutPills.map(([lbl, val]) => (
            <Item as="span" key={lbl} variants={pop} whileHover={{ y: -3, scale: 1.03 }}>
              <span className="lbl">{lbl}</span> {val}
            </Item>
          ))}
        </Stagger>

        <Stagger as="dl" className="about-list" stagger={0.1}>
          {copy.aboutRows.map(([dt, dd]) => (
            <Item className="about-row" key={dt}>
              <dt>{dt}</dt>
              <dd><Html html={dd} /></dd>
            </Item>
          ))}
        </Stagger>

        <motion.div
          className="about-themes"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <h3>Themes this game sits with</h3>
          <Stagger className="theme-tags" stagger={0.06} delay={0.3}>
            {copy.themes.map((t) => (
              <Item as="span" key={t} variants={pop} whileHover={{ y: -3, backgroundColor: 'rgba(200,134,10,0.25)' }}>{t}</Item>
            ))}
          </Stagger>
          <Reveal as="p" className="about-note" delay={0.4}><Html html={copy.aboutNote} /></Reveal>
        </motion.div>
      </div>
    </section>
  );
}
