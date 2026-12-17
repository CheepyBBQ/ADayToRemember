import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Html, Reveal, SectionHeader } from './motion.jsx';
import { SpoilerToggle } from './Synopsis.jsx';
import copy from '../data/copy.json';

export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section id="story" ref={ref}>
      <motion.div className="story-bg" style={{ y }} aria-hidden="true" />
      <div className="container">
        <SectionHeader eyebrow="Chapter Five" title="Story & world" lede="What's true about this world, laid out plainly. Deeper lore is marked and hidden by default." />
        {copy.storyBlocks.map((b) => (
          <Reveal className="story-block" key={b.h}>
            <h3>{b.h}</h3>
            {b.p.map((p, i) => <Html as="p" key={i} html={p} />)}
          </Reveal>
        ))}
        <SpoilerToggle id="storySpoilerBody" label="Show full lore &amp; ending details">
          {copy.storySpoiler.map((p, i) => <Html as="p" key={i} html={p} />)}
        </SpoilerToggle>
      </div>
    </section>
  );
}
