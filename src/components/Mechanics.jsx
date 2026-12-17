import { motion } from 'framer-motion';
import { MECHANICS } from '../data/gameData.js';
import IMAGES from '../images.js';
import { Html, Stagger, Item, Reveal, SectionHeader } from './motion.jsx';

export default function Mechanics() {
  const withImg = MECHANICS.filter((m) => m.img);
  const rest = MECHANICS.filter((m) => !m.img);
  return (
    <section id="mechanics">
      <div className="container">
        <SectionHeader eyebrow="Chapter Seven" title="Game mechanics" lede="The systems underneath the story, shown as they actually look in-game." />

        <Stagger className="mech-showcase" stagger={0.12}>
          {withImg.map((m) => (
            <Item className="mech-shot-card-wrap" key={m.t}>
              <motion.div className="mech-shot-card" initial="rest" whileHover="hover" animate="rest" variants={{ rest: { y: 0 }, hover: { y: -6 } }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
                <div className="art mech-shot">
                  <motion.img src={IMAGES[m.img]} alt={`${m.t.replace(/&amp;/g, '&')} — in-game screenshot`} variants={{ rest: { scale: 1 }, hover: { scale: 1.07 } }} transition={{ duration: 0.7, ease: 'easeOut' }} />
                  <span className="mech-shot-tag">Actual gameplay</span>
                </div>
                <div className="mech-shot-body"><h3><Html html={m.t} /></h3><Html as="p" html={m.d} /></div>
              </motion.div>
            </Item>
          ))}
        </Stagger>

        {rest.length > 0 && <Reveal className="mech-more-label">Also in the game</Reveal>}
        <Stagger className="mech-more" stagger={0.08}>
          {rest.map((m) => (
            <Item key={m.t}>
              <motion.div className="mech-more-card" whileHover={{ y: -4, borderColor: 'rgba(200,134,10,0.5)' }}>
                <h3><Html html={m.t} /></h3><Html as="p" html={m.d} />
              </motion.div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
