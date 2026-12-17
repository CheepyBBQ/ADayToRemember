import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import musicSrc from '../assets/theme-music.mp3';

/** Background music. Starts muted-autoplay, unmutes on the first click anywhere (browser autoplay rules). */
export default function MusicToggle() {
  const audio = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const a = audio.current;
    a.volume = 0.5;
    a.muted = true;
    a.play().catch(() => {});
    const unmute = () => {
      a.muted = false;
      a.play().then(() => { setOn(true); document.removeEventListener('click', unmute); }).catch(() => {});
    };
    document.addEventListener('click', unmute);
    return () => document.removeEventListener('click', unmute);
  }, []);

  const toggle = () => {
    const a = audio.current;
    if (a.paused || a.muted) { a.muted = false; a.play(); setOn(true); }
    else { a.pause(); setOn(false); }
  };

  return (
    <>
      <audio ref={audio} loop src={musicSrc} />
      <motion.button
        id="music-toggle"
        className="btn btn-secondary"
        onClick={toggle}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-pressed={on}
      >
        <span className="eq" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <motion.i
              key={i}
              animate={on ? { scaleY: [0.25, 1, 0.4, 0.85, 0.25] } : { scaleY: 0.25 }}
              transition={on ? { duration: 0.9 + i * 0.13, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 } : { duration: 0.3 }}
            />
          ))}
        </span>
        Music: {on ? 'ON' : 'OFF'}
      </motion.button>
    </>
  );
}
