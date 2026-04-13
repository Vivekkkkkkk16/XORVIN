/**
 * Login — Clean auth UI with role selection
 *
 * PERFORMANCE CONTRACTS:
 * - No framer-motion beyond entry animation (one-time)
 * - CSS transitions for all interactive states
 * - No scroll listeners, no rAF loops
 */
import { useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth, UserRole } from "@/context/AuthContext";
import { PageShell } from "@/components/MotionKit";
import Navigation from "@/components/Navigation";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = useCallback(async () => {
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setError("");
    setLoading(true);
    const ok = await login(email, password, role);
    setLoading(false);
    if (ok) {
      navigate("/dashboard");
    } else {
      setError("Invalid credentials. Try student@xorvin.in / demo123 or school@xorvin.in / demo123");
    }
  }, [email, password, role, login, navigate]);

  const handleKey = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  }, [handleSubmit]);

  return (
    <PageShell minHeight="100vh">
      <Navigation />
      <div className="min-h-screen flex items-center justify-center px-4 sm:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm"
        >
          <p className="text-[10px] tracking-[0.35em] text-muted-foreground/40 font-body uppercase mb-8">Member Access</p>
          <h1 className="font-display text-3xl md:text-4xl tracking-[-0.02em] text-foreground/90 mb-10">Sign In</h1>

          {/* Role selector */}
          <div className="flex mb-8 border border-border/30">
            {(["student", "school"] as UserRole[]).map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-2.5 text-[10px] tracking-[0.2em] font-body uppercase transition-colors duration-200 ${
                  role === r ? "bg-foreground/10 text-foreground/90" : "text-muted-foreground/50 hover:text-muted-foreground"
                }`}
              >
                {r === "student" ? "Student" : "School"}
              </button>
            ))}
          </div>

          {/* Fields */}
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-[10px] tracking-[0.2em] font-body uppercase text-muted-foreground/40 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={handleKey}
                placeholder={role === "student" ? "student@xorvin.in" : "school@xorvin.in"}
                className="w-full bg-transparent border border-border/30 px-4 py-3 text-sm font-body text-foreground/80 placeholder:text-muted-foreground/25 outline-none focus:border-foreground/40 transition-colors duration-200"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] font-body uppercase text-muted-foreground/40 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={handleKey}
                placeholder="demo123"
                className="w-full bg-transparent border border-border/30 px-4 py-3 text-sm font-body text-foreground/80 placeholder:text-muted-foreground/25 outline-none focus:border-foreground/40 transition-colors duration-200"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-body text-red-400/70 mb-4 leading-relaxed">{error}</p>
          )}

          {/* Demo hint */}
          <p className="text-[10px] font-body text-muted-foreground/30 mb-6 leading-relaxed">
            Demo: use <span className="text-muted-foreground/50">student@xorvin.in</span> or <span className="text-muted-foreground/50">school@xorvin.in</span> with password <span className="text-muted-foreground/50">demo123</span>
          </p>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="group w-full flex items-center justify-between px-6 py-4 border border-foreground/25 hover:border-foreground/50 transition-all duration-300 disabled:opacity-50"
          >
            <span className="text-xs tracking-[0.2em] font-body uppercase text-foreground/80">
              {loading ? "Signing in..." : "Sign In"}
            </span>
            <div className="w-6 group-hover:w-10 h-px bg-foreground/30 transition-all duration-400" />
          </button>

          <div className="mt-8 pt-8 border-t border-border/20">
            <p className="text-xs font-body text-muted-foreground/40 text-center">
              Don't have an account?{" "}
              <Link to="/schools" className="text-foreground/50 hover:text-foreground/70 transition-colors duration-200">
                Contact us
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </PageShell>
  );
};

export default Login;
