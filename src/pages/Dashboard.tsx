/**
 * Dashboard — Role-based member area
 *
 * PERFORMANCE CONTRACTS:
 * - RevealBlock (IntersectionObserver) for all entry reveals
 * - Progress bars: CSS width transitions, no rAF
 * - Memoized sub-components — stable props
 * - Auth gate: redirects to login if unauthenticated
 */
import { PageShell, RevealBlock } from "@/components/MotionKit";
import Navigation from "@/components/Navigation";
import { memo, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

// ── SHARED ──────────────────────────────────────────────────────

const stats = [
  { label: "Active Students",  value: "2,418", change: "+12%" },
  { label: "Schools Enrolled", value: "84",    change: "+3"   },
  { label: "Kits Shipped",     value: "6,720", change: "+240" },
  { label: "Countries",        value: "34",    change: "stable" },
];

const recentActivity = [
  { event: "New school enrollment", detail: "Westfield Academy, NY",        time: "2h ago"    },
  { event: "Order fulfilled",       detail: "Robotics Kit Pro × 12",        time: "4h ago"    },
  { event: "Student milestone",     detail: "500th project submitted",       time: "Yesterday" },
  { event: "Curriculum update",     detail: "AI Vision module v2.3",         time: "2 days ago"},
  { event: "Partnership signed",    detail: "TechReach Foundation",          time: "3 days ago"},
];

const StatsGrid = memo(() => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/20">
    {stats.map((stat, i) => (
      <RevealBlock key={stat.label} delay={i * 0.08}>
        <div className="group p-5 md:p-10 hover:bg-foreground/[0.02] transition-colors duration-400">
          <p className="font-display text-3xl md:text-4xl tracking-[-0.03em] text-foreground/90">{stat.value}</p>
          <p className="mt-1 text-[10px] tracking-[0.25em] text-muted-foreground/50 font-body uppercase">{stat.label}</p>
          <p className="mt-3 text-[10px] tracking-[0.15em] text-foreground/30 font-body">{stat.change}</p>
        </div>
      </RevealBlock>
    ))}
  </div>
));

const ActivityList = memo(() => (
  <div className="space-y-px">
    {recentActivity.map((item, i) => (
      <RevealBlock key={item.event + i} delay={i * 0.06}>
        <div className="group flex items-center justify-between py-5 border-b border-border/20 hover:bg-foreground/[0.02] transition-colors duration-300 px-2 -mx-2">
          <div className="flex items-center gap-6">
            <div className="w-1.5 h-1.5 rounded-full bg-foreground/20 group-hover:bg-foreground/50 transition-colors duration-300" />
            <div>
              <p className="text-sm font-body text-foreground/75 group-hover:text-foreground/90 transition-colors duration-300">{item.event}</p>
              <p className="text-xs text-muted-foreground/40 font-body mt-0.5">{item.detail}</p>
            </div>
          </div>
          <span className="text-[10px] tracking-[0.15em] text-muted-foreground/30 font-body uppercase flex-shrink-0">{item.time}</span>
        </div>
      </RevealBlock>
    ))}
  </div>
));

// ── STUDENT DASHBOARD ───────────────────────────────────────────

const studentModules = [
  { name: "Intro to Electronics",   progress: 100, status: "Complete"    },
  { name: "Arduino Programming",    progress: 72,  status: "In Progress" },
  { name: "Servo Motors & Linkages",progress: 40,  status: "In Progress" },
  { name: "Sensor Integration",     progress: 0,   status: "Locked"      },
  { name: "Autonomous Navigation",  progress: 0,   status: "Locked"      },
];

const enrolledKits = [
  { name: "Starter Bot Kit",    type: "Robotics",     badge: "Active"    },
  { name: "Sensor Bundle 32",   type: "Electronics",  badge: "Delivered" },
];

const ProgressBar = memo(({ value }: { value: number }) => (
  <div className="h-px w-full bg-border/40 mt-2 overflow-hidden">
    <div
      className="h-full bg-foreground/30 transition-all duration-700"
      style={{ width: `${value}%` }}
    />
  </div>
));

const StudentDashboard = memo(({ name }: { name: string }) => (
  <>
    {/* Header */}
    <section className="min-h-[40vh] flex flex-col items-center justify-center px-4 sm:px-8 pt-20">
      <div className="text-center">
        <RevealBlock>
          <p className="text-xs tracking-[0.3em] text-muted-foreground font-body uppercase mb-4">Student Portal</p>
          <h1 className="font-display text-[clamp(2rem,6vw,5rem)] leading-[0.9] tracking-[-0.04em] text-gradient">
            {name}
          </h1>
        </RevealBlock>
        <RevealBlock delay={0.15}>
          <div className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-foreground/30 to-transparent" />
          <p className="mt-6 text-sm tracking-[0.1em] text-muted-foreground font-body">
            Your learning journey, tracked.
          </p>
        </RevealBlock>
      </div>
    </section>

    {/* Overall progress */}
    <section className="px-4 sm:px-8 md:px-16 py-12 max-w-5xl mx-auto">
      <RevealBlock>
        <div className="p-8 border border-border/30">
          <div className="flex items-center justify-between mb-6">
            <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase">Overall Progress</p>
            <span className="font-mono text-2xl text-foreground/70 tracking-[-0.03em]">42%</span>
          </div>
          <div className="h-px w-full bg-border/30 overflow-hidden">
            <div className="h-full bg-foreground/25 transition-all duration-1000" style={{ width: "42%" }} />
          </div>
          <p className="mt-4 text-xs font-body text-muted-foreground/40">2 of 5 modules complete</p>
        </div>
      </RevealBlock>
    </section>

    {/* Enrolled kits */}
    <section className="px-4 sm:px-8 md:px-16 pb-8 max-w-5xl mx-auto">
      <RevealBlock>
        <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-6">Enrolled Kits</p>
      </RevealBlock>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border/20">
        {enrolledKits.map((kit, i) => (
          <RevealBlock key={kit.name} delay={i * 0.08}>
            <div className="p-6 group hover:bg-foreground/[0.02] transition-colors duration-300">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-body text-sm text-foreground/80">{kit.name}</h4>
                <span className={`text-[8px] tracking-[0.25em] px-2 py-0.5 border font-body uppercase ${kit.badge === "Active" ? "diff-beginner" : "text-foreground/30 border-foreground/15"}`}>
                  {kit.badge}
                </span>
              </div>
              <p className="text-xs text-muted-foreground/40 font-body">{kit.type}</p>
            </div>
          </RevealBlock>
        ))}
      </div>
    </section>

    {/* Learning modules */}
    <section className="px-4 sm:px-8 md:px-16 py-12 max-w-5xl mx-auto">
      <RevealBlock>
        <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-8">Learning Modules</p>
      </RevealBlock>
      <div className="space-y-px">
        {studentModules.map((mod, i) => (
          <RevealBlock key={mod.name} delay={i * 0.06}>
            <div className={`group py-5 border-b border-border/20 px-2 -mx-2 transition-colors duration-300 ${mod.status !== "Locked" ? "hover:bg-foreground/[0.02]" : "opacity-40"}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-body ${mod.status !== "Locked" ? "text-foreground/80" : "text-foreground/30"}`}>{mod.name}</p>
                  <p className="text-[10px] tracking-[0.15em] font-body uppercase text-muted-foreground/30 mt-0.5">{mod.status}</p>
                </div>
                <span className="font-mono text-xs text-foreground/30">{mod.progress}%</span>
              </div>
              {mod.status !== "Locked" && <ProgressBar value={mod.progress} />}
            </div>
          </RevealBlock>
        ))}
      </div>
    </section>
  </>
));

// ── SCHOOL DASHBOARD ────────────────────────────────────────────

const schoolStudents = [
  { name: "Aryan Mehta",   grade: "Class 11", kit: "Arm Builder Pro",    progress: 68, status: "Active"   },
  { name: "Priya Nair",    grade: "Class 12", kit: "AI Vision Starter",  progress: 91, status: "Active"   },
  { name: "Rahul Singh",   grade: "Class 10", kit: "Starter Bot Kit",    progress: 34, status: "Active"   },
  { name: "Meera Iyer",    grade: "Class 9",  kit: "Code & Circuit Set", progress: 12, status: "New"      },
  { name: "Karan Patel",   grade: "Class 11", kit: "Physics Explorer",   progress: 55, status: "Active"   },
];

const labDetails = [
  { label: "Lab Type",       value: "Atal Tinkering Lab (ATL)" },
  { label: "Setup Status",   value: "Fully Operational"        },
  { label: "Kits Installed", value: "24 units"                 },
  { label: "Plan",           value: "School Pro — Annual"      },
  { label: "NEP Alignment",  value: "Grades 6–12 Certified"    },
  { label: "Renewal",        value: "March 2027"               },
];

const SchoolDashboard = memo(({ name }: { name: string }) => (
  <>
    {/* Header */}
    <section className="min-h-[40vh] flex flex-col items-center justify-center px-4 sm:px-8 pt-20">
      <div className="text-center">
        <RevealBlock>
          <p className="text-xs tracking-[0.3em] text-muted-foreground font-body uppercase mb-4">School Portal</p>
          <h1 className="font-display text-[clamp(2rem,6vw,5rem)] leading-[0.9] tracking-[-0.04em] text-gradient">
            {name}
          </h1>
        </RevealBlock>
        <RevealBlock delay={0.15}>
          <div className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-foreground/30 to-transparent" />
          <p className="mt-6 text-sm tracking-[0.1em] text-muted-foreground font-body">
            Platform overview and student tracking.
          </p>
        </RevealBlock>
      </div>
    </section>

    {/* Platform stats */}
    <section className="px-4 sm:px-8 md:px-16 pb-16 max-w-5xl mx-auto">
      <StatsGrid />
    </section>

    {/* Lab setup */}
    <section className="px-4 sm:px-8 md:px-16 py-12 max-w-5xl mx-auto">
      <RevealBlock>
        <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-6">Lab Setup</p>
      </RevealBlock>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/20">
        {labDetails.map((item, i) => (
          <RevealBlock key={item.label} delay={i * 0.06}>
            <div className="p-6 hover:bg-foreground/[0.02] transition-colors duration-300">
              <p className="text-[10px] tracking-[0.2em] font-body uppercase text-muted-foreground/35 mb-2">{item.label}</p>
              <p className="text-sm font-body text-foreground/80">{item.value}</p>
            </div>
          </RevealBlock>
        ))}
      </div>
    </section>

    {/* Student tracking */}
    <section className="px-4 sm:px-8 md:px-16 py-12 max-w-5xl mx-auto">
      <RevealBlock>
        <div className="flex items-center justify-between mb-8">
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase">Student Tracking</p>
          <span className="text-[10px] tracking-[0.15em] text-muted-foreground/30 font-body">{schoolStudents.length} enrolled</span>
        </div>
      </RevealBlock>
      <div className="space-y-px">
        {schoolStudents.map((s, i) => (
          <RevealBlock key={s.name} delay={i * 0.06}>
            <div className="group flex items-center gap-6 py-5 border-b border-border/20 hover:bg-foreground/[0.02] transition-colors duration-300 px-2 -mx-2">
              <div className="w-1.5 h-1.5 rounded-full bg-foreground/20 group-hover:bg-foreground/50 transition-colors flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <p className="text-sm font-body text-foreground/75">{s.name}</p>
                  <span className={`text-[8px] tracking-[0.2em] px-1.5 py-0.5 border font-body uppercase flex-shrink-0 ${s.status === "Active" ? "diff-beginner" : "text-foreground/30 border-foreground/15"}`}>{s.status}</span>
                </div>
                <p className="text-[10px] text-muted-foreground/35 font-body">{s.grade} · {s.kit}</p>
                <ProgressBar value={s.progress} />
              </div>
              <span className="font-mono text-xs text-foreground/30 flex-shrink-0">{s.progress}%</span>
            </div>
          </RevealBlock>
        ))}
      </div>
    </section>

    {/* Recent activity */}
    <div className="flex items-center justify-center py-2 px-4 sm:px-8">
      <div className="h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-border/40 to-transparent" />
    </div>
    <section className="px-4 sm:px-8 md:px-16 py-16 max-w-5xl mx-auto">
      <RevealBlock>
        <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-8">Recent Activity</p>
      </RevealBlock>
      <ActivityList />
    </section>
  </>
));

// ── GATE ──────────────────────────────────────────────────────────

const Dashboard = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  return (
    <PageShell minHeight="200vh">
      <Navigation />

      

      {user.role === "student" ? (
        <StudentDashboard name={user.name} />
      ) : (
        <SchoolDashboard name={user.name} />
      )}
<div className="px-4 sm:px-8 md:px-16 py-10 max-w-5xl mx-auto flex justify-end">
  <button
    onClick={() => { logout(); navigate("/"); }}
    className="text-[10px] tracking-[0.2em] font-body uppercase text-muted-foreground/40 hover:text-foreground/70 transition-colors duration-200"
  >
    Sign out
  </button>
</div>
      <footer className="py-16 px-4 sm:px-8 md:px-16 flex items-center justify-between border-t border-border/50">
        <span className="text-xs tracking-[0.2em] text-muted-foreground/60 font-body">© 2026 XORVIN</span>
        <Link to="/" className="text-xs tracking-[0.2em] text-muted-foreground/60 font-body hover:text-muted-foreground/80 transition-colors">Home</Link>
      </footer>
    </PageShell>
  );
};

export default Dashboard;
