import { useEffect, useRef, useState } from 'react';

/**
 * Loading screen: a handwritten title is underlined while the page and fonts load,
 * then two panes part like eyelids. Same timings as the original page.
 * `onLeave` fires as the panes start to open so the hero can begin animating underneath.
 */
export default function Loader({ onLeave }) {
  const ref = useRef(null);
  const [inked, setInked] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const MIN_VISIBLE_MS = reduce ? 700 : 1400;
    const FONT_WAIT_MS = 1000;
    const PAGE_FONT_MS = 2500;
    const MAX_WAIT_MS = 10000;
    const LEAVE_MS = reduce ? 350 : 1250;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const fonts = document.fonts;
    let cancelled = false;

    const loaderFonts = fonts
      ? Promise.all([fonts.load('600 4rem Caveat', 'A Day to Remember'), fonts.load('500 1rem Inter', 'Looping')]).catch(() => {})
      : Promise.resolve();
    const inkedP = Promise.race([loaderFonts, wait(FONT_WAIT_MS)]).then(() => !cancelled && setInked(true));
    const pageLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener('load', r, { once: true }));
    const pageReady = pageLoaded.then(() => (fonts ? Promise.race([fonts.ready, wait(PAGE_FONT_MS)]) : null));
    const shownLongEnough = inkedP.then(() => wait(MIN_VISIBLE_MS));

    let done = false;
    const leave = () => {
      if (done || cancelled) return;
      done = true;
      setLeaving(true);
      root.classList.remove('is-loading');
      onLeave?.();
      setTimeout(() => setGone(true), LEAVE_MS);
    };
    Promise.race([Promise.all([pageReady, shownLongEnough]), wait(MAX_WAIT_MS)]).then(leave, leave);
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  return (
    <div ref={ref} className={`loader${inked ? ' is-inked' : ''}${leaving ? ' is-leaving' : ''}`} id="loader" role="status">
      <div className="loader-pane loader-pane--top" aria-hidden="true" />
      <div className="loader-pane loader-pane--bottom" aria-hidden="true" />
      <div className="loader-light" aria-hidden="true" />
      <div className="loader-content">
        <span className="loader-sr">Loading A Day to Remember</span>
        <div className="loader-date" aria-hidden="true">
          A Day to Remember
          <span className="loader-stroke">
            <svg viewBox="0 0 240 24" focusable="false"><path d="M6 15 C 44 8, 86 19, 128 12 S 196 9, 234 13" /></svg>
          </span>
        </div>
        <div className="loader-caption" aria-hidden="true">Looping&hellip;</div>
      </div>
    </div>
  );
}
