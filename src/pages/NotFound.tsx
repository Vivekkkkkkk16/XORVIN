import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <h1 className="mb-4 font-display text-[clamp(4rem,15vw,8rem)] font-800 leading-none tracking-[-0.04em] text-gradient">
          404
        </h1>
        <p className="mb-8 text-sm tracking-[0.2em] text-muted-foreground font-body uppercase">
          Page not found
        </p>
        <Link
          to="/"
          className="line-reveal text-xs tracking-[0.2em] text-muted-foreground font-body uppercase transition-colors duration-300 hover:text-foreground"
        >
          Return Home
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
