import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, memo, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Schools", path: "/schools" },
  { label: "Students", path: "/students" },
  { label: "Store", path: "/store" },
];

const Navigation = memo(() => {
  const location = useLocation();
  const bgRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated, logout } = useAuth();
  const { count, toggleCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const update = () => {
      const progress = Math.min(window.scrollY / (window.innerHeight * 0.05), 1);
      if (bgRef.current) bgRef.current.style.opacity = String(progress * 0.9);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  const toggleMobile = useCallback(() => setMobileOpen(o => !o), []);

  const allNavItems = [
    ...navItems,
    { label: isAuthenticated ? "Dashboard" : "Sign In", path: isAuthenticated ? "/dashboard" : "/login" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 md:px-16 py-5 md:py-6"
      >
        <div
          ref={bgRef}
          className="absolute inset-0 bg-background/80 backdrop-blur-md border-b border-border/50 pointer-events-none"
          style={{ opacity: 0 }}
        />

        {/* LOGO */}
        <Link
          to="/"
          className="relative text-sm font-semibold tracking-[0.3em] z-10"
        >
          XORVIN
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-xs uppercase tracking-[0.2em] ${
                location.pathname === item.path
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            to={isAuthenticated ? "/dashboard" : "/login"}
            className="text-xs uppercase tracking-[0.2em]"
          >
            {isAuthenticated ? "Dashboard" : "Sign In"}
          </Link>

         

          {/* CART */}
          <button onClick={toggleCart}>
            🛒 {count > 0 && count}
          </button>
        </div>

        {/* MOBILE */}
        <div className="flex md:hidden items-center gap-4 z-10">
          <button onClick={toggleCart}>
            🛒 {count > 0 && count}
          </button>

          <button onClick={toggleMobile}>
            ☰
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background flex flex-col pt-28 px-6 overflow-y-auto"
          >
            <nav className="flex flex-col items-center gap-8 w-full">
              {allNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-2xl"
                >
                  {item.label}
                </Link>
              ))}

              {/* ✅ LOGOUT MOBILE */}
              {isAuthenticated && (
                <button
                  onClick={logout}
                  className="text-xl mt-6 text-muted-foreground"
                >
                  Logout
                </button>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

export default Navigation;