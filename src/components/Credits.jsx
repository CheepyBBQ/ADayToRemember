import { motion } from 'framer-motion';
import { Reveal, Stagger, Item, SectionHeader } from './motion.jsx';

const TEAM = ['Gericheral T. De Guzman', 'Kirt P. Abueme', 'Prince Cyruz N. Andrada', 'John Paul Benedict S. Arena', 'RB L. Dela Cruz'];

const Card = ({ role, children }) => (
  <Item>
    <motion.div className="credit-card" whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
      <span className="credit-role">{role}</span>
      <ul className="credit-team">{children}</ul>
    </motion.div>
  </Item>
);

export default function Credits() {
  return (
    <section id="credits">
      <div className="container">
        <SectionHeader eyebrow="Final Page" title="Credits" lede="A Day to Remember is a thesis project built by five computer science students." />
        <Reveal className="credits-studio">
          <span className="credit-role">Studio</span>
          <span className="credit-studio-name">D.RAMMERS</span>
        </Reveal>
        <Stagger className="credits-grid" stagger={0.12}>
          <Card role="Development Team">{TEAM.map((n) => <li key={n}>{n}</li>)}</Card>
          <Card role="Thesis Adviser"><li>Prof. Lindy A. Alejandro, MIT</li></Card>
          <Card role="Institution"><li>University of Rizal System — Morong Campus</li><li>College of Science</li></Card>
        </Stagger>
        <Reveal as="p" className="credits-footnote">Built in Ren'Py as a Bachelor of Science in Computer Science thesis, 2025–2026.</Reveal>
      </div>
    </section>
  );
}
