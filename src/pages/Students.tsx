/**
 * Students — MOBILE FIXES:
 * - px-8 → px-4 sm:px-8 throughout
 * - StatsBar: 2-col grid on small mobile, 4-col on md+
 * - TracksGrid: 1-col mobile, 3-col md+
 * - Testimonials: reduced left offset, text size
 * - Hero: reduced min-height on mobile
 */
import { PageShell, RevealBlock, FloatingShape } from "@/components/MotionKit";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";
import { memo } from "react";

const testimonials = [
  { name: "Aryan Mehta", role: "Robotics Track, Class 11 — Delhi",     quote: "I built my first autonomous robot at 15. XORVIN made that possible."                        },
  { name: "Priya Nair",  role: "AI & IoT Track, Class 12 — Kochi",     quote: "The hands-on projects felt real. Not textbook exercises — actual engineering."             },
  { name: "Rahul Singh", role: "Atal Tinkering Lab, Class 10 — Jaipur", quote: "My school finally has a lab where I can prototype ideas, not just read about them."       },
];

const stats = [
  { number: "2,400+", label: "Active Students" },
  { number: "96%",    label: "Completion Rate" },
  { number: "34",     label: "States Reached"  },
  { number: "12",     label: "School Partners" },
];

const tracks = [
  { title: "Beginner",     age: "Ages 10–13", desc: "Intro to circuits, sensors, and basic programming with block-based coding."       },
  { title: "Intermediate", age: "Ages 13–16", desc: "Robotics fundamentals: motors, servos, Arduino, and structured projects."        },
  { title: "Advanced",     age: "Ages 16–18", desc: "Autonomous systems, ML on edge devices, IoT networks, and capstone builds."      },
];

const StatsBar = memo(() => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
    {stats.map((s, i) => (
      <RevealBlock key={s.label} delay={i * 0.08} className="text-center">
        <p className="font-display text-3xl md:text-4xl tracking-[-0.02em] text-foreground/90">{s.number}</p>
        <p className="mt-2 text-[10px] tracking-[0.2em] text-muted-foreground/60 font-body uppercase">{s.label}</p>
      </RevealBlock>
    ))}
  </div>
));

const TracksGrid = memo(() => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/20">
    {tracks.map((track, i) => (
      <RevealBlock key={track.title} delay={i * 0.1}>
        <div className="group p-6 md:p-10 hover:bg-foreground/[0.02] transition-colors duration-400">
          <span className="text-[10px] tracking-[0.3em] text-muted-foreground/30 font-body uppercase">{track.age}</span>
          <h3 className="font-display text-xl tracking-[-0.01em] text-foreground/85 mt-3">{track.title}</h3>
          <p className="mt-3 text-xs text-muted-foreground/60 font-body leading-relaxed">{track.desc}</p>
          <div className="mt-6 h-px w-0 group-hover:w-12 bg-foreground/20 transition-all duration-500" />
        </div>
      </RevealBlock>
    ))}
  </div>
));

const Students = () => (
  <PageShell minHeight="300vh">
    <Navigation />

    <section className="min-h-[60vh] md:min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 pt-20">
      <div className="text-center w-full max-w-2xl mx-auto">
        <RevealBlock>
          <p className="text-xs tracking-[0.3em] text-muted-foreground font-body uppercase mb-6">Community</p>
          <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-[0.9] tracking-[-0.02em] text-gradient">Students</h1>
        </RevealBlock>
        <RevealBlock delay={0.2}>
          <div className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-foreground/30 to-transparent" />
          <p className="mt-6 md:mt-8 text-sm tracking-[0.15em] text-muted-foreground font-body max-w-lg mx-auto leading-relaxed">
            Young engineers. Curious builders. Future innovators.
            Driven by hands-on learning that goes far beyond textbooks.
          </p>
        </RevealBlock>
      </div>
    </section>

    <section className="px-4 sm:px-8 md:px-16 pb-12 md:pb-24 max-w-4xl mx-auto">
      <StatsBar />
    </section>

    <section className="px-4 sm:px-8 md:px-16 pb-12 md:pb-24 max-w-5xl mx-auto">
      <RevealBlock>
        <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-8 md:mb-10">Learning Tracks</p>
      </RevealBlock>
      <TracksGrid />
    </section>

    <div className="flex items-center justify-center py-4">
      <div className="h-px w-[40%] bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
    </div>

    <section className="px-4 sm:px-8 md:px-16 py-12 md:py-24 max-w-3xl mx-auto">
      {testimonials.map((t, i) => (
        <RevealBlock key={t.name} delay={i * 0.12} className="mb-12 md:mb-20 last:mb-0 relative">
          <div className="absolute -left-2 top-0 pointer-events-none opacity-60">
            <FloatingShape type="dot" size={14} x="0" y="0" delay={i} duration={10} opacity={0.08} />
          </div>
          <blockquote className="font-display text-lg md:text-2xl leading-[1.4] tracking-[-0.005em] text-foreground/85">
            "{t.quote}"
          </blockquote>
          <div className="mt-5 md:mt-6 flex items-center gap-3">
            <div className="h-px w-6 bg-foreground/20 flex-shrink-0" />
            <p className="text-xs tracking-[0.15em] text-muted-foreground font-body">
              {t.name} <span className="text-muted-foreground/40">— {t.role}</span>
            </p>
          </div>
        </RevealBlock>
      ))}
    </section>

    <SiteFooter />
  </PageShell>
);

export default Students;
