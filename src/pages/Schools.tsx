/**
 * Schools — MOBILE FIXES:
 * - px-8 md:px-16 → px-4 sm:px-8 md:px-16 throughout
 * - ProgramsGrid: grid-cols-1 md:grid-cols-2 with reduced padding on mobile
 * - Hero: reduced min-height on mobile
 * - Stats: reduced padding on mobile cells
 */
import { PageShell, RevealBlock, FloatingShape } from "@/components/MotionKit";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";
import { memo } from "react";

const programs = [
  { title: "Atal Tinkering Labs",  desc: "NEP 2020-aligned innovation labs with robotics, AI, and IoT toolkits. Fully integrated with school STEM curriculum.",                tag: "Grades 6–12"   },
  { title: "Robotics Curriculum", desc: "12-module structured robotics program. From basic electronics to autonomous systems — zero prior experience required.",                tag: "Self-paced"    },
  { title: "Teacher Training",    desc: "Certified educator programs that equip school faculty with hands-on technical confidence and pedagogical tools.",                      tag: "Certification" },
  { title: "AI & IoT Track",      desc: "Advanced track covering machine learning basics, sensor networks, and real-world data projects for senior students.",                  tag: "Grades 9–12"   },
];

const stats = [
  { value: "84",       label: "Partner Schools" },
  { value: "34",       label: "States & UTs"    },
  { value: "6,720+",   label: "Kits Deployed"   },
  { value: "NEP 2020", label: "Aligned"         },
];

const StatsGrid = memo(() => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/20">
    {stats.map((s, i) => (
      <RevealBlock key={s.label} delay={i * 0.07}>
        <div className="p-4 md:p-8 text-center">
          <p className="font-display text-2xl md:text-4xl tracking-[-0.03em] text-foreground/90">{s.value}</p>
          <p className="mt-1 md:mt-2 text-[9px] md:text-[10px] tracking-[0.2em] text-muted-foreground/50 font-body uppercase">{s.label}</p>
        </div>
      </RevealBlock>
    ))}
  </div>
));

const ProgramsGrid = memo(() => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border/30">
    {programs.map((program, i) => (
      <RevealBlock key={program.title} delay={i * 0.1}>
        <div className="relative group p-6 sm:p-10 md:p-14 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <FloatingShape type={i % 2 === 0 ? "ring" : "diamond"} size={80} x="70%" y="60%" delay={0} duration={12} rotateRange={30} opacity={0.06} />
          </div>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground/50 font-body uppercase">0{i + 1}</span>
            <span className="text-[9px] tracking-[0.2em] px-2 py-0.5 border border-foreground/15 text-foreground/40 font-body uppercase">{program.tag}</span>
          </div>
          <h3 className="font-display text-xl md:text-2xl tracking-[-0.01em] text-foreground/90 mt-1">{program.title}</h3>
          <p className="mt-4 text-sm text-muted-foreground font-body leading-relaxed">{program.desc}</p>
          <div className="mt-6 h-px w-0 group-hover:w-12 bg-foreground/20 transition-all duration-500" />
        </div>
      </RevealBlock>
    ))}
  </div>
));

const Schools = () => (
  <PageShell minHeight="280vh">
    <Navigation />

    <section className="min-h-[60vh] md:min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 pt-20">
      <div className="text-center w-full max-w-2xl mx-auto">
        <RevealBlock>
          <p className="text-xs tracking-[0.3em] text-muted-foreground font-body uppercase mb-6">For Schools</p>
          <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-[0.9] tracking-[-0.02em] text-gradient">Schools</h1>
        </RevealBlock>
        <RevealBlock delay={0.2}>
          <div className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-foreground/30 to-transparent" />
          <p className="mt-6 md:mt-8 text-sm tracking-[0.15em] text-muted-foreground font-body max-w-lg mx-auto leading-relaxed">
            We partner with schools to build future-ready tech labs,
            deliver NEP 2020-aligned programs, and train educators.
          </p>
        </RevealBlock>
      </div>
    </section>

    <section className="px-4 sm:px-8 md:px-16 pb-10 md:pb-16 max-w-5xl mx-auto">
      <StatsGrid />
    </section>

    <section className="px-4 sm:px-8 md:px-16 pb-16 md:pb-32 max-w-5xl mx-auto">
      <RevealBlock>
        <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-8 md:mb-10">Programs</p>
      </RevealBlock>
      <ProgramsGrid />
    </section>

    <SiteFooter />
  </PageShell>
);

export default Schools;
