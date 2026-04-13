/**
 * ThemeContext — Route-based color theming.
 *
 * PERFORMANCE CONTRACT:
 * - On route change: runs ONE rAF loop for 750ms, writing CSS vars directly to :root
 * - ZERO React state updates during animation (no setInterpolated)
 * - Context value is STABLE (never changes after mount) — consumers never re-render from context
 * - All visual changes happen via CSS custom properties only
 */
import { createContext, useContext, useEffect, useRef, ReactNode } from "react";
import { useLocation } from "react-router-dom";

export type RouteTheme = {
  id: string;
  orb1Hue: number; orb1Sat: number; orb1Lit: number;
  orb2Hue: number; orb2Sat: number; orb2Lit: number;
  orb3Hue: number; orb3Sat: number; orb3Lit: number;
  bgR: number; bgG: number; bgB: number;
  accentHue: number; accentSat: number;
};

export const ROUTE_THEMES: Record<string, RouteTheme> = {
  "/": {
    id: "home",
    orb1Hue: 225, orb1Sat: 70, orb1Lit: 38,
    orb2Hue: 260, orb2Sat: 50, orb2Lit: 32,
    orb3Hue: 200, orb3Sat: 60, orb3Lit: 28,
    bgR: 8, bgG: 8, bgB: 14,
    accentHue: 225, accentSat: 60,
  },
  "/schools": {
    id: "schools",
    orb1Hue: 210, orb1Sat: 80, orb1Lit: 35,
    orb2Hue: 195, orb2Sat: 65, orb2Lit: 28,
    orb3Hue: 230, orb3Sat: 55, orb3Lit: 30,
    bgR: 6, bgG: 10, bgB: 16,
    accentHue: 210, accentSat: 75,
  },
  "/students": {
    id: "students",
    orb1Hue: 165, orb1Sat: 60, orb1Lit: 30,
    orb2Hue: 140, orb2Sat: 50, orb2Lit: 25,
    orb3Hue: 190, orb3Sat: 55, orb3Lit: 28,
    bgR: 7, bgG: 12, bgB: 10,
    accentHue: 155, accentSat: 55,
  },
  "/store": {
    id: "store",
    orb1Hue: 35, orb1Sat: 60, orb1Lit: 32,
    orb2Hue: 20, orb2Sat: 50, orb2Lit: 28,
    orb3Hue: 50, orb3Sat: 45, orb3Lit: 26,
    bgR: 12, bgG: 10, bgB: 8,
    accentHue: 35, accentSat: 55,
  },
  "/dashboard": {
    id: "dashboard",
    orb1Hue: 240, orb1Sat: 30, orb1Lit: 25,
    orb2Hue: 220, orb2Sat: 20, orb2Lit: 22,
    orb3Hue: 250, orb3Sat: 25, orb3Lit: 20,
    bgR: 9, bgG: 9, bgB: 11,
    accentHue: 240, accentSat: 35,
  },
  "/login": {
    id: "login",
    orb1Hue: 240, orb1Sat: 30, orb1Lit: 25,
    orb2Hue: 220, orb2Sat: 20, orb2Lit: 22,
    orb3Hue: 250, orb3Sat: 25, orb3Lit: 20,
    bgR: 9, bgG: 9, bgB: 11,
    accentHue: 240, accentSat: 35,
  },
};

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

// Apply theme values directly to CSS vars — no React state involved
function applyThemeToCSSVars(t: RouteTheme) {
  const root = document.documentElement;
  root.style.setProperty("--theme-bg-r", String(Math.round(t.bgR)));
  root.style.setProperty("--theme-bg-g", String(Math.round(t.bgG)));
  root.style.setProperty("--theme-bg-b", String(Math.round(t.bgB)));
  root.style.setProperty("--theme-orb1", `hsl(${t.orb1Hue.toFixed(1)} ${t.orb1Sat.toFixed(1)}% ${t.orb1Lit.toFixed(1)}%)`);
  root.style.setProperty("--theme-orb2", `hsl(${t.orb2Hue.toFixed(1)} ${t.orb2Sat.toFixed(1)}% ${t.orb2Lit.toFixed(1)}%)`);
  root.style.setProperty("--theme-orb3", `hsl(${t.orb3Hue.toFixed(1)} ${t.orb3Sat.toFixed(1)}% ${t.orb3Lit.toFixed(1)}%)`);
  root.style.setProperty("--theme-accent-hue", t.accentHue.toFixed(1));
  root.style.setProperty("--theme-accent-sat", `${t.accentSat.toFixed(1)}%`);
}

// STABLE context — value never changes, so consumers never re-render
interface ThemeContextValue { getTheme: () => RouteTheme; }
const ThemeContext = createContext<ThemeContextValue>({ getTheme: () => ROUTE_THEMES["/"] });
export const useTheme = () => useContext(ThemeContext);

const TRANSITION_DURATION = 750;

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const fromRef = useRef<RouteTheme>(ROUTE_THEMES["/"]);
  const currentRef = useRef<RouteTheme>(ROUTE_THEMES["/"]);
  const rafRef = useRef<number>(0);

  // STABLE context value — never causes re-renders
  const ctxValue = useRef<ThemeContextValue>({ getTheme: () => currentRef.current });

  useEffect(() => {
    const target = ROUTE_THEMES[location.pathname] ?? ROUTE_THEMES["/"];
    if (target.id === currentRef.current.id) return;

    const from = { ...currentRef.current };
    const startTime = performance.now();

    cancelAnimationFrame(rafRef.current);

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(elapsed / TRANSITION_DURATION, 1);
      // smooth ease-in-out
      const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

      const blended: RouteTheme = {
        id: target.id,
        orb1Hue: lerp(from.orb1Hue, target.orb1Hue, t),
        orb1Sat: lerp(from.orb1Sat, target.orb1Sat, t),
        orb1Lit: lerp(from.orb1Lit, target.orb1Lit, t),
        orb2Hue: lerp(from.orb2Hue, target.orb2Hue, t),
        orb2Sat: lerp(from.orb2Sat, target.orb2Sat, t),
        orb2Lit: lerp(from.orb2Lit, target.orb2Lit, t),
        orb3Hue: lerp(from.orb3Hue, target.orb3Hue, t),
        orb3Sat: lerp(from.orb3Sat, target.orb3Sat, t),
        orb3Lit: lerp(from.orb3Lit, target.orb3Lit, t),
        bgR: lerp(from.bgR, target.bgR, t),
        bgG: lerp(from.bgG, target.bgG, t),
        bgB: lerp(from.bgB, target.bgB, t),
        accentHue: lerp(from.accentHue, target.accentHue, t),
        accentSat: lerp(from.accentSat, target.accentSat, t),
      };

      // Write directly to DOM — zero React state updates
      applyThemeToCSSVars(blended);
      currentRef.current = blended;

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [location.pathname]);

  return (
    <ThemeContext.Provider value={ctxValue.current}>
      {children}
    </ThemeContext.Provider>
  );
};
