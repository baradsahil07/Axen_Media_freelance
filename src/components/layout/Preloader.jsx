import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Preloader({ onComplete }) {
  const [showPreloader, setShowPreloader] = useState(false);
  const [wipePhase, setWipePhase] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const seen = sessionStorage.getItem('axen_intro_seen');
    if (seen || prefersReduced) {
      if (onComplete) onComplete();
      return;
    }

    setShowPreloader(true);

    const wipeTimer = setTimeout(() => setWipePhase(true), 1100);

    const endTimer = setTimeout(() => {
      sessionStorage.setItem('axen_intro_seen', 'true');
      setShowPreloader(false);
      window.dispatchEvent(new CustomEvent('preloaderComplete'));
      if (onComplete) onComplete();
    }, 1900);

    return () => {
      clearTimeout(wipeTimer);
      clearTimeout(endTimer);
    };
  }, [onComplete, prefersReduced]);

  if (!showPreloader) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-auto"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Yellow backdrop */}
        <div className="absolute inset-0 bg-[#FFE11A] flex flex-col items-center justify-center">
          {/* Optional background image layer (put the file in public/) */}
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{ backgroundImage: "url('/bg.png')" }}
          />

          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [0.7, 1.05, 1], opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <motion.img
              src="/favicon.svg"
              alt="Axen Media"
              width={50}
              height={73}
              draggable={false}
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="w-[50px] h-[73px] object-contain select-none drop-shadow-sm"
            />
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-4 font-extrabold tracking-widest text-xs uppercase text-[#111111]"
            >
              Axen Media
            </motion.span>
          </motion.div>
        </div>

        {/* Wipe: dark so it's visible against the yellow */}
        {wipePhase && (
          <motion.div
            className="absolute inset-0 bg-[#111111] z-20 origin-bottom"
            initial={{ y: '100%' }}
            animate={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export default Preloader;
