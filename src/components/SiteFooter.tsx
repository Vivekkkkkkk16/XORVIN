/**
 * SiteFooter — MOBILE FIXES:
 * - px-8 → px-4 sm:px-8 md:px-16
 * - Contact section: left-align on mobile, right-align on md+
 * - Nav links: wrap properly on mobile
 */
import { memo } from "react";
import { Link } from "react-router-dom";

const links = [
  { label: "Home",     path: "/" },
  { label: "Schools",  path: "/schools" },
  { label: "Students", path: "/students" },
  { label: "Store",    path: "/store" },
];

const SiteFooter = memo(() => (
  <footer className="relative z-10 border-t border-border/30 mt-12 md:mt-20">
    <div className="px-4 sm:px-8 md:px-16 py-10 md:py-12 max-w-5xl mx-auto">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        {/* Brand */}
        <div>
          <p className="font-body text-sm font-semibold tracking-[0.3em] text-foreground/60">
            XORVIN
          </p>
          <p className="mt-1 text-[10px] tracking-[0.2em] text-muted-foreground/40 font-body">
            Shaping tomorrow's engineers.
          </p>
        </div>

        {/* Quick links */}
        <nav className="flex items-center flex-wrap gap-x-6 gap-y-3">
          {links.map(l => (
            <Link
              key={l.path}
              to={l.path}
              className="text-[10px] tracking-[0.2em] font-body uppercase text-muted-foreground/40 hover:text-foreground/60 transition-colors duration-300"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Contact */}
        <div className="md:text-right">
          <p className="text-[10px] tracking-[0.15em] text-muted-foreground/30 font-body">
            hello@xorvin.in
          </p>
          <p className="mt-0.5 text-[10px] tracking-[0.15em] text-muted-foreground/30 font-body">
            NEP 2020 Aligned
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-8 pt-6 border-t border-border/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span className="text-[9px] tracking-[0.2em] text-muted-foreground/25 font-body">
          © 2026 XORVIN. All rights reserved.
        </span>
        <span className="text-[9px] tracking-[0.2em] text-muted-foreground/25 font-body">
          India's Future Engineers.
        </span>
      </div>
    </div>
  </footer>
));

export default SiteFooter;
