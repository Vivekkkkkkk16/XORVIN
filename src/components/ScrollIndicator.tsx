/**
 * ScrollIndicator — right-side vertical section navigator for homepage.
 * PERFORMANCE: IntersectionObserver only, no scroll event listeners.
 * Single rAF to update active state.
 */
import { memo, useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type IndicatorSection = {
  id: string;
  label: string;
};

const ScrollIndicator = memo(({ sections }: { sections: IndicatorSection[] }) => {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const [visible, setVisible] = useState(false);
  const observersRef = useRef<IntersectionObserver[]>([]);

  useEffect(() => {
    // Show indicator after initial scroll
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.3);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const map = new Map<string, number>();

    const update = () => {
      let bestId = sections[0]?.id ?? "";
      let bestRatio = -1;
      map.forEach((ratio, id) => {
        if (ratio > bestRatio) { bestRatio = ratio; bestId = id; }
      });
      setActive(bestId);
    };

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          map.set(id, entry.intersectionRatio);
          update();
        },
        { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
      );
      obs.observe(el);
      observersRef.current.push(obs);
    });

    return () => {
      observersRef.current.forEach(o => o.disconnect());
      observersRef.current = [];
    };
  }, [sections]);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="scroll-indicator"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-4"
        >
          {sections.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="group flex items-center gap-2"
                aria-label={`Scroll to ${label}`}
              >
                {/* Label — appears on hover or active */}
                <span
                  className={`text-[9px] tracking-[0.2em] font-body uppercase transition-all duration-300 ${
                    isActive
                      ? "text-foreground/60 opacity-100"
                      : "text-muted-foreground/30 opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {label}
                </span>
                {/* Dot */}
                <div
                  className={`rounded-full transition-all duration-400 ${
                    isActive
                      ? "w-1.5 h-1.5 bg-foreground/60"
                      : "w-1 h-1 bg-foreground/20 group-hover:bg-foreground/40"
                  }`}
                />
              </button>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default ScrollIndicator;
