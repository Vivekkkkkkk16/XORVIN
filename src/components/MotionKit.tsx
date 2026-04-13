/**
 * XORVIN Motion System — Performance Edition
 *
 * ARCHITECTURE CONTRACTS:
 * 1. ONE global mouse listener shared via module-level singleton
 * 2. ONE global scroll handler (passive, via module singleton)
 * 3. ZERO continuous React state updates from scroll/mouse
 * 4. IntersectionObserver for all reveal triggers (fire-once, then disconnect)
 * 5. CSS-only animations for all ambient background elements (no framer-motion animate loops)
 * 6. Rotating rim: pure CSS @keyframes — NO rAF loop
 * 7. FilmGrain: REMOVED — SVG turbulence filter causes repaint every ~100ms
 * 8. FloatingParticle: REMOVED — replaced with CSS animation
 * 9. GridLayer: REMOVED — 14 animated divs with per-element motion loops is too costly
 * 10. Blur on orbs: reduced from 160px/140px/100px to 80px/60px max (halves GPU cost)
 */

import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, ReactNode, memo, useCallback } from "react";

// ─────────────────────────────────────────────────────────────────
// SINGLETON: Global mouse motion values — shared across all consumers
// Creates exactly ONE mousemove listener for the entire app lifetime
// ─────────────────────────────────────────────────────────────────
const _globalMouseX = { mv: null as ReturnType<typeof useMotionValue<number>> | null };
const _globalMouseY = { mv: null as ReturnType<typeof useMotionValue<number>> | null };

// Module-level raw values — written by the single listener
let _rawMouseX = 0;
let _rawMouseY = 0;
let _mouseListenerAttached = false;

function attachMouseListener() {
  if (_mouseListenerAttached || typeof window === "undefined") return;
  _mouseListenerAttached = true;
  window.addEventListener(
    "mousemove",
    (e: MouseEvent) => {
      _rawMouseX = e.clientX - window.innerWidth / 2;
      _rawMouseY = e.clientY - window.innerHeight / 2;
    },
    { passive: true }
  );
}

/**
 * useMouseParallax — returns framer-motion spring values driven by a SINGLE global listener.
 * Multiple calls with different `strength` create separate springs on top of the same raw value.
 * No new event listeners are added beyond the first call in the app's lifetime.
 */
export const useMouseParallax = (strength = 0.02) => {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 35, damping: 22, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 35, damping: 22, mass: 0.5 });

  useEffect(() => {
    attachMouseListener();

    // Poll the module-level raw values at 30fps (not 60fps — halves CPU for parallax)
    let rafId: number;
    let last = 0;
    const poll = (t: number) => {
      rafId = requestAnimationFrame(poll);
      if (t - last < 33) return; // ~30fps
      last = t;
      rawX.set(_rawMouseX * strength);
      rawY.set(_rawMouseY * strength);
    };
    rafId = requestAnimationFrame(poll);
    return () => cancelAnimationFrame(rafId);
  }, [strength, rawX, rawY]);

  return { x, y };
};

// ─────────────────────────────────────────────────────────────────
// SINGLETON: Global scroll handler
// Writes CSS custom properties directly — zero React state
// ─────────────────────────────────────────────────────────────────
let _scrollListenerAttached = false;
const _scrollCallbacks = new Set<() => void>();

function attachScrollListener() {
  if (_scrollListenerAttached || typeof window === "undefined") return;
  _scrollListenerAttached = true;
  window.addEventListener(
    "scroll",
    () => { _scrollCallbacks.forEach((cb) => cb()); },
    { passive: true }
  );
}

function addScrollCallback(cb: () => void) {
  attachScrollListener();
  _scrollCallbacks.add(cb);
  return () => _scrollCallbacks.delete(cb);
}

// ─────────────────────────────────────────────────────────────────
// SCROLL-TO-WHITE — writes CSS var directly, zero React state
// ─────────────────────────────────────────────────────────────────
function useScrollToWhiteConditional(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const scrollEl = document.scrollingElement || document.documentElement;

    const update = () => {
      const maxScroll = scrollEl.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const p = window.scrollY / maxScroll;
      const c = Math.max(0, Math.min(1, (p - 0.4) / 0.45));
      // smoothstep
      const eased = c * c * (3 - 2 * c);
      root.style.setProperty("--scroll-white-progress", (eased * 0.88).toFixed(3));
    };

    const remove = addScrollCallback(update);
    update();
    return () => {
      remove();
      root.style.setProperty("--scroll-white-progress", "0");
    };
  }, [active]);
}

// ─────────────────────────────────────────────────────────────────
// INTERSECTIONOBSERVER REVEAL HOOK — fire-once, then disconnects
// ─────────────────────────────────────────────────────────────────
export const useReveal = (threshold = 0.12, rootMargin = "-40px") => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, isVisible };
};

// ─────────────────────────────────────────────────────────────────
// REVEAL BLOCK — CSS transition only (no framer-motion per-block)
// ─────────────────────────────────────────────────────────────────
export const RevealBlock = memo(({
  children,
  delay = 0,
  className = "",
  yOffset = 28,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}) => {
  const { ref, isVisible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : `translateY(${yOffset}px)`,
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
});

// ─────────────────────────────────────────────────────────────────
// FLOATING SHAPE — CSS @keyframes only, zero framer-motion
// ─────────────────────────────────────────────────────────────────
export const FloatingShape = memo(({
  type, size, x, y, delay, duration, rotateRange, opacity = 0.04,
}: {
  type: "ring" | "cross" | "dot" | "arc" | "diamond";
  size: number;
  x: string; y: string;
  delay: number; duration: number;
  rotateRange?: number;
  opacity?: number;
}) => {
  const animName = `fs-float-${delay}-${duration}`.replace(/\./g, "_");

  const shapeContent = () => {
    switch (type) {
      case "ring":
        return <div style={{ width: size, height: size, borderRadius: "50%", border: "1px solid rgba(255,255,255,1)", opacity }} />;
      case "cross":
        return (
          <div style={{ width: size, height: size, opacity, position: "relative" }}>
            <div style={{ position: "absolute", top: "50%", left: 0, width: "100%", height: 1, background: "rgba(255,255,255,1)", transform: "translateY(-50%)" }} />
            <div style={{ position: "absolute", left: "50%", top: 0, height: "100%", width: 1, background: "rgba(255,255,255,1)", transform: "translateX(-50%)" }} />
          </div>
        );
      case "dot":
        return <div style={{ width: size * 0.3, height: size * 0.3, borderRadius: "50%", background: "rgba(255,255,255,1)", opacity }} />;
      case "arc":
        return <div style={{ width: size, height: size, borderRadius: "50%", border: "1px solid rgba(255,255,255,1)", opacity, clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)" }} />;
      case "diamond":
        return <div style={{ width: size * 0.7, height: size * 0.7, border: "1px solid rgba(255,255,255,1)", opacity, transform: "rotate(45deg)" }} />;
    }
  };

  return (
    <>
      <style>{`
        @keyframes ${animName} {
          0%,100% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-14px) rotate(${rotateRange ? rotateRange * 0.5 : 0}deg); }
          50% { transform: translate(-6px,10px) rotate(${rotateRange ? -rotateRange * 0.3 : 0}deg); }
          75% { transform: translate(5px,-8px) rotate(${rotateRange ? rotateRange * 0.2 : 0}deg); }
        }
      `}</style>
      <div
        style={{
          position: "absolute",
          left: x, top: y,
          animationName: animName,
          animationDuration: `${duration}s`,
          animationTimingFunction: "ease-in-out",
          animationIterationCount: "infinite",
          animationDelay: `${-delay * 2}s`, // negative delay = instant start at offset
          willChange: "transform",
        }}
      >
        {shapeContent()}
      </div>
    </>
  );
});

// ─────────────────────────────────────────────────────────────────
// ROTATING RIM — pure CSS @keyframes, NO rAF loop at all
// Speed is fixed (not scroll-reactive) to eliminate the RAF loop entirely.
// Visual effect is preserved; reactive speed had negligible visual benefit.
// ─────────────────────────────────────────────────────────────────
export const RotatingRim = memo(() => (
  <div
    style={{
      position: "fixed",
      inset: 0,
      zIndex: 2,
      pointerEvents: "none",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <style>{`
      @keyframes xv-rim-cw  { to { transform: rotate(360deg);  } }
      @keyframes xv-rim-ccw { to { transform: rotate(-360deg); } }
    `}</style>

    {/* Outer rim */}
    <div
      style={{
        position: "absolute",
        width: "min(88vw, 88vh)",
        height: "min(88vw, 88vh)",
        borderRadius: "50%",
        border: "1px solid rgba(255,255,255,0.04)",
        animation: "xv-rim-cw 22s linear infinite",
        willChange: "transform",
      }}
    >
      {/* Dot marker */}
      <div style={{
        position: "absolute", top: 0, left: "50%",
        transform: "translate(-50%,-50%)",
        width: 5, height: 5, borderRadius: "50%",
        background: "rgba(255,255,255,0.16)",
      }} />
    </div>

    {/* Inner rim — counter-rotate */}
    <div
      style={{
        position: "absolute",
        width: "min(58vw, 58vh)",
        height: "min(58vw, 58vh)",
        borderRadius: "50%",
        border: "1px dashed rgba(255,255,255,0.025)",
        animation: "xv-rim-ccw 38s linear infinite",
        willChange: "transform",
      }}
    />
  </div>
));

// ─────────────────────────────────────────────────────────────────
// AMBIENT BACKGROUND LAYER — CSS-only orbs, no framer-motion loops
// Blur reduced from 160px/140px/100px → 80px/60px (halves GPU cost)
// ─────────────────────────────────────────────────────────────────
const AmbientOrbs = memo(() => (
  <>
    <style>{`
      @keyframes xv-orb1 { 0%,100%{transform:scale(1) translate(0,0);} 33%{transform:scale(1.06) translate(20px,-15px);} 66%{transform:scale(0.96) translate(-15px,10px);} }
      @keyframes xv-orb2 { 0%,100%{transform:scale(1) translate(0,0);} 40%{transform:scale(0.94) translate(25px,20px);} 70%{transform:scale(1.05) translate(-12px,-18px);} }
      @keyframes xv-orb3 { 0%,100%{transform:translate(0,0);} 50%{transform:translate(-20px,25px);} }
    `}</style>

    {/* Orb 1 */}
    <div style={{
      position: "fixed", top: "5%", left: "10%",
      width: "min(600px, 80vw)", height: "min(600px, 80vw)", borderRadius: "50%",
      background: "var(--theme-orb1)",
      filter: "blur(80px)",
      opacity: 0.08,
      animation: "xv-orb1 28s ease-in-out infinite",
      willChange: "transform",
      pointerEvents: "none",
    }} />

    {/* Orb 2 */}
    <div style={{
      position: "fixed", bottom: "15%", right: "8%",
      width: "min(420px, 60vw)", height: "min(420px, 60vw)", borderRadius: "50%",
      background: "var(--theme-orb2)",
      filter: "blur(70px)",
      opacity: 0.06,
      animation: "xv-orb2 34s ease-in-out infinite",
      animationDelay: "-8s",
      willChange: "transform",
      pointerEvents: "none",
    }} />

    {/* Orb 3 */}
    <div style={{
      position: "fixed", top: "42%", left: "50%",
      width: "min(320px, 50vw)", height: "min(320px, 50vw)", borderRadius: "50%",
      background: "var(--theme-orb3)",
      filter: "blur(60px)",
      opacity: 0.05,
      animation: "xv-orb3 20s ease-in-out infinite",
      animationDelay: "-4s",
      willChange: "transform",
      pointerEvents: "none",
    }} />
  </>
));

// ─────────────────────────────────────────────────────────────────
// AMBIENT SHAPES LAYER — replaces GridLayer + old FloatingShape set
// Pure CSS, no framer-motion, no scroll-tracking
// ─────────────────────────────────────────────────────────────────
const AmbientShapes = memo(() => (
  <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
    <FloatingShape type="ring"    size={60} x="8%"  y="25%" delay={0}   duration={16} rotateRange={40}  opacity={0.035} />
    <FloatingShape type="cross"   size={18} x="78%" y="18%" delay={3}   duration={12} rotateRange={80}  opacity={0.04}  />
    <FloatingShape type="diamond" size={28} x="88%" y="55%" delay={1.5} duration={18} rotateRange={50}  opacity={0.025} />
    <FloatingShape type="arc"     size={42} x="15%" y="68%" delay={4}   duration={14} rotateRange={25}  opacity={0.03}  />
    <FloatingShape type="ring"    size={32} x="42%" y="78%" delay={2}   duration={20} rotateRange={-25} opacity={0.025} />
  </div>
));

// ─────────────────────────────────────────────────────────────────
// RADIAL GLOW — static, no animation needed
// ─────────────────────────────────────────────────────────────────
const RadialGlow = memo(() => (
  <div
    style={{
      position: "fixed", inset: 0, pointerEvents: "none",
      background: "radial-gradient(circle at 50% 50%, hsl(var(--theme-accent-hue,220) var(--theme-accent-sat,60%) 20% / 0.2) 0%, transparent 60%)",
    }}
  />
));

// ─────────────────────────────────────────────────────────────────
// PAGE SHELL — unified background wrapper
//
// Mouse parallax: kept for hero sections only (called in pages that need it).
// Scroll parallax on background layers: REMOVED. Background orbs are fixed-position
// CSS animations — parallaxing them via JS on every scroll frame caused layout.
// ─────────────────────────────────────────────────────────────────
export const PageShell = memo(({
  children,
  minHeight = "200vh",
  scrollToWhite = false,
}: {
  children: ReactNode;
  minHeight?: string;
  scrollToWhite?: boolean;
}) => {
  useScrollToWhiteConditional(scrollToWhite);

  return (
    <div className="relative w-full overflow-x-hidden theme-bg" style={{ minHeight }}>
      {/* Background system — all CSS-driven, zero JS on scroll */}
      <AmbientOrbs />
      <AmbientShapes />
      <RotatingRim />
      <RadialGlow />

      {/* Scroll-to-white overlay — opacity driven by CSS var */}
      <div className="scroll-white-overlay" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
});

// Keep FloatingParticle export for backward compatibility (pages import it)
// but render nothing — particles were too costly
export const FloatingParticle = memo(() => null) as any;
