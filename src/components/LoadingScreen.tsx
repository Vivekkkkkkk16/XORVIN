/**
 * XORVIN Landing Loader
 * Minimal full-screen loader for initial route load only.
 * Fades in then fades out — does not block rendering longer than necessary.
 */
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, memo } from "react";

const LOADER_DURATION = 1600; // ms before fading out

const LoadingScreen = memo(() => {
  const [visible, setVisible] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), LOADER_DURATION);
    const cleanTimer = setTimeout(() => setDone(true), LOADER_DURATION + 700);
    return () => { clearTimeout(timer); clearTimeout(cleanTimer); };
  }, []);

  if (done) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, exit: { duration: 0.6 } } as any}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
          style={{ background: "rgb(8,8,14)" }}
        >
          {/* Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <span
              className="text-foreground tracking-[0.35em] text-sm font-light uppercase"
              style={{ fontFamily: "var(--font-body)", letterSpacing: "0.35em" }}
            >
              XORVIN
            </span>

            {/* Progress bar */}
            <div className="w-24 h-px bg-foreground/10 overflow-hidden">
              <motion.div
                className="h-full bg-foreground/40"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "left" }}
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-[10px] tracking-[0.3em] text-foreground/30 uppercase"
              style={{ fontFamily: "var(--font-mono, monospace)" }}
            >
              Initializing
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default LoadingScreen;
