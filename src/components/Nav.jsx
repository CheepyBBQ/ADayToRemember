import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE } from './motion.jsx';

const LINKS = [
  ['synopsis', 'Synopsis'], ['about', 'About'], ['characters', 'Characters'], ['locations', 'Locations'],
  ['story', 'Story'], ['tutorial', 'Tutorial'], ['mechanics', 'Mechanics'], ['faq', 'FAQ'], ['credits', 'Credits'],
];

function useIsMobile(q = '(max-width:860px)') {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [q]);
  return m;
}

export default function Nav({ ready }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const mobile = useIsMobile();

  // scroll-spy
  useEffect(() => {
    const secs = [...document.querySelectorAll('section[id]')];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => { if (!mobile) setOpen(false); }, [mobile]);

  const links = (
    <>
      {LINKS.map(([id, label]) => (
        <li key={id}>
          <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
            {label}
            {active === id && !mobile && <motion.span layoutId="nav-underline" className="nav-underline" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          </a>
        </li>
      ))}
      <li>
        <a href="#download" style={{ color: '#c8860a' }} className={active === 'download' ? 'active' : ''} onClick={() => setOpen(false)}>Download</a>
      </li>
    </>
  );

  return (
    <motion.nav
      className="nav"
      initial={{ y: -70, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
    >
      <div className="nav-inner">
        <a href="#top" className="brand">A Day to Remember</a>
        <button className="navtoggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><line x1="2" y1="4.5" x2="16" y2="4.5" /><line x1="2" y1="9" x2="16" y2="9" /><line x1="2" y1="13.5" x2="16" y2="13.5" /></svg>
        </button>

        {mobile ? (
          <AnimatePresence>
            {open && (
              <motion.ul
                key="m"
                className="navlinks open"
                id="navLinks"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                {links}
              </motion.ul>
            )}
          </AnimatePresence>
        ) : (
          <ul className="navlinks" id="navLinks">{links}</ul>
        )}
      </div>
    </motion.nav>
  );
}
