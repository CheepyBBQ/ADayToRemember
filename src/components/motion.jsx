import { motion, AnimatePresence } from 'framer-motion';

export const EASE = [0.22, 0.9, 0.32, 1];

/** Raw HTML string from the content files (the site's own copy, with &middot; etc.). */
export const Html = ({ as: Tag = 'span', html, ...rest }) => (
  <Tag dangerouslySetInnerHTML={{ __html: html }} {...rest} />
);

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, as = 'div', className, ...rest }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

const container = (stagger, delayChildren) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});
export const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Children wrapped in <Item> animate in one after another. */
export function Stagger({ children, stagger = 0.09, delay = 0, as = 'div', className, ...rest }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
export function Item({ children, as = 'div', className, variants = itemVariants, ...rest }) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={variants} {...rest}>
      {children}
    </Comp>
  );
}

/** Smooth height-auto expand/collapse (spoilers, FAQ, bios). */
export function Collapse({ open, children, className, id, onOpened }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="collapse"
          id={id}
          className={className}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ overflow: 'hidden' }}
          onAnimationComplete={(def) => def?.height === 'auto' && onOpened?.()}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Words slide up out of a mask. Keeps the real text for screen readers. */
export function SplitWords({ text, className, as = 'span', delay = 0, stagger = 0.06, inView = true, animate }) {
  const Comp = motion[as];
  const words = text.split(' ');
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px' } }
    : { initial: 'hidden', animate: animate ? 'show' : 'hidden' };
  return (
    <Comp
      className={className}
      aria-label={text}
      variants={container(stagger, delay)}
      {...trigger}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.12em', marginBottom: '-0.12em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.8, ease: EASE } } }}
          >
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}

export function SectionHeader({ eyebrow, title, lede }) {
  return (
    <>
      <Reveal className="eyebrow-page" y={12}>
        <span className="eyebrow-line" aria-hidden="true" />
        {eyebrow}
      </Reveal>
      <SplitWords as="h2" className="section-title" text={title} />
      {lede && <Reveal as="p" className="section-lede" delay={0.15}>{lede}</Reveal>}
    </>
  );
}
