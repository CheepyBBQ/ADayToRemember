import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal, EASE } from './motion.jsx';

const REPO = 'CheepyBBQ/ADayToRemember';
const FALLBACK = `https://github.com/${REPO}/releases/latest`;

export default function Download() {
  const [links, setLinks] = useState({ win: FALLBACK, apk: FALLBACK });

  // Point the buttons at the newest release assets; keep the releases page if the API call fails.
  useEffect(() => {
    fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
      .then((r) => r.json())
      .then((rel) => {
        if (!rel.assets) return;
        const win = rel.assets.find((a) => a.name.endsWith('-pc.zip'));
        const apk = rel.assets.find((a) => a.name.endsWith('.apk'));
        setLinks((l) => ({ win: win?.browser_download_url ?? l.win, apk: apk?.browser_download_url ?? l.apk }));
      })
      .catch(() => {});
  }, []);

  const btn = { whileHover: { y: -3, scale: 1.03 }, whileTap: { scale: 0.97 } };
  return (
    <section id="download" className="download-area">
      <div className="container">
        <Reveal as="h2">Download Project</Reveal>
        <Reveal as="p" className="download-sub" delay={0.1}>Get the latest files or executable for the project below.</Reveal>
        <motion.div
          className="download-buttons"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        >
          <motion.a id="win-download" href={links.win} className="btn btn-primary" download {...btn}>Download Windows (.zip)</motion.a>
          <motion.a id="apk-download" href={links.apk} className="btn btn-primary" download {...btn}>Download Android (APK)</motion.a>
        </motion.div>
      </div>
    </section>
  );
}
