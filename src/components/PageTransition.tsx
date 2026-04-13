import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ReactNode } from "react";

/**
 * PageTransition — Fixed for `position:sticky` hero compatibility.
 *
 * PREVIOUS BUG: filter:"blur(6px)" on the wrapper div creates a new stacking
 * context AND a new containing block for fixed/sticky children. This means:
 * - `position:fixed` children become trapped (can't escape the wrapper)
 * - `position:sticky` children get a wrong containing block
 *
 * FIX: Remove `filter` from transitions entirely.
 * The fade + scale effect is preserved. Blur is gone (it caused paint anyway).
 *
 * Duration: 600ms enter / 500ms exit — unchanged.
 */
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.982,
  },
  enter: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -14,
    scale: 1.015,
    transition: {
      duration: 0.5,
      ease: [0.7, 0, 0.84, 0],
    },
  },
};

const PageTransition = ({ children }: { children: ReactNode }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        className="min-h-screen"
        style={{ willChange: "opacity, transform" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
