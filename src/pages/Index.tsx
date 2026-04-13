/**
 * Index — Storytelling homepage
 * MOBILE FIXES:
 * - Hero text clamp, buttons stack on mobile
 * - StorySection: reduced py, proper flex-col → md:flex-row
 * - AboutSection: reduced padding, stats grid 2-col on mobile
 * - StorePreview: reduced padding
 * - Mission: reduced min-height on mobile
 * - Pillar cards: reduced padding on mobile
 * - All px-16 reduced to px-4 sm:px-8 md:px-16
 */
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { memo } from "react";
import { Link } from "react-router-dom";
import { useMouseParallax, PageShell, FloatingShape, RevealBlock } from "@/components/MotionKit";
import Navigation from "@/components/Navigation";
import ScrollIndicator, { IndicatorSection } from "@/components/ScrollIndicator";
import SiteFooter from "@/components/SiteFooter";

const SECTIONS: IndicatorSection[] = [
  { id: "hero",          label: "Hero"    },
  { id: "mission",       label: "Mission" },
  { id: "story",         label: "Story"   },
  { id: "about",         label: "About"   },
  { id: "store-preview", label: "Store"   },
];

const pillars = [
  { num: "01", title: "Robotics Labs",  desc: "NEP 2020-aligned hands-on robotics labs for schools across India." },
  { num: "02", title: "STEM Kits",      desc: "Precision-built learning kits. Every component chosen for real outcomes." },
  { num: "03", title: "Tech Ecosystem", desc: "End-to-end from curriculum design to student mentorship." },
];

const storySections = [
  { tag: "The Problem",   headline: "Education is still theoretical",               body: "Students memorize equations but never touch a circuit. Schools have textbooks on robotics — but no robots. The gap between knowledge and doing has never been wider.", accent: "01" },
  { tag: "The Solution",  headline: "XORVIN brings learning to life",               body: "Real components. Real code. Real builds. We replace passive reading with active engineering — so students don't just understand concepts, they create with them.", accent: "02" },
  { tag: "The Ecosystem", headline: "Labs, kits, and curriculum — one system",      body: "From equipping school labs to personal take-home kits, XORVIN delivers a complete learning environment. Hardware, software, and pedagogy — unified.", accent: "03" },
  { tag: "NEP 2020",      headline: "Aligned with the future of education",         body: "Every program, every kit, every module is designed to fulfill NEP 2020's vision for experiential, multidisciplinary, and skill-based education in India.", accent: "04" },
];

const aboutStats = [
  { value: "84",     label: "Partner Schools" },
  { value: "34",     label: "States & UTs"    },
  { value: "6,720+", label: "Kits Deployed"   },
  { value: "2,400+", label: "Active Students" },
];

// ─── SUB-COMPONENTS ──────────────────────────────────────────────

const PillarsGrid = memo(() => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/20">
    {pillars.map((p, i) => (
      <RevealBlock key={p.num} delay={i * 0.1}>
        <div className="group p-6 md:p-10 hover:bg-foreground/[0.02] transition-colors duration-400">
          <span className="text-[10px] tracking-[0.3em] text-muted-foreground/30 font-body uppercase">
            {p.num}
          </span>
          <h3 className="font-display text-xl tracking-[-0.01em] text-foreground/85 mt-3">
            {p.title}
          </h3>
          <p className="mt-3 text-xs text-muted-foreground/60 font-body leading-relaxed">
            {p.desc}
          </p>
          <div className="mt-6 h-px w-0 group-hover:w-12 bg-foreground/20 transition-all duration-500" />
        </div>
      </RevealBlock>
    ))}
  </div>
));

const StorySection = memo(({
  section, index,
}: {
  section: (typeof storySections)[0];
  index: number;
}) => (
  <RevealBlock delay={0.05} yOffset={36}>
    <div
      className={`relative py-10 md:py-28 px-4 sm:px-8 md:px-16 max-w-5xl mx-auto flex flex-col items-center gap-8 md:gap-20 ${
        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      <div className="flex-shrink-0 w-16 h-16 md:w-28 md:h-28 rounded-full border border-foreground/10 flex items-center justify-center">
        <span className="font-display text-xl md:text-3xl text-foreground/20 tracking-[-0.03em]">
          {section.accent}
        </span>
      </div>
      <div className="flex-1 text-center md:text-left">
        <p className="text-[10px] tracking-[0.35em] text-muted-foreground/40 font-body uppercase mb-4">
          {section.tag}
        </p>
        <h2 className="font-display text-[clamp(1.4rem,4vw,2.8rem)] leading-[1.15] tracking-[-0.02em] text-foreground/90 mb-5">
          {section.headline}
        </h2>
        <p className="text-sm text-muted-foreground/70 font-body leading-relaxed max-w-md mx-auto md:mx-0">
          {section.body}
        </p>
      </div>
    </div>
    <div className="flex items-center justify-center px-4 sm:px-8">
      <div className="h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-border/25 to-transparent" />
    </div>
  </RevealBlock>
));

const AboutSection = memo(() => (
  <section id="about" className="relative py-12 md:py-24 px-4 sm:px-8 md:px-16 max-w-5xl mx-auto">
    <RevealBlock>
      <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-8 md:mb-16">
        About XORVIN
      </p>
    </RevealBlock>

    <RevealBlock delay={0.1} yOffset={32}>
      <p className="font-display text-[clamp(1.5rem,4.5vw,4rem)] leading-[1.1] tracking-[-0.02em] text-foreground/90 max-w-3xl mb-8 md:mb-16">
        We exist to close the gap between India's classrooms and the future they're supposed to prepare for.
      </p>
    </RevealBlock>

    <RevealBlock delay={0.15}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/20 mb-10 md:mb-20">
        {aboutStats.map((s) => (
          <div key={s.label} className="p-4 md:p-8 text-center">
            <p className="font-display text-2xl md:text-4xl tracking-[-0.03em] text-foreground/90">{s.value}</p>
            <p className="mt-1 md:mt-2 text-[9px] md:text-[10px] tracking-[0.2em] text-muted-foreground/50 font-body uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </RevealBlock>

    <RevealBlock delay={0.2}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-5">Our Vision</p>
          <p className="text-sm text-muted-foreground/70 font-body leading-relaxed">
            A generation of Indian engineers, designers, and innovators who learned by doing — not just reading. We believe every student deserves access to real tools, real problems, and real mentorship.
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-5">Our Method</p>
          <p className="text-sm text-muted-foreground/70 font-body leading-relaxed">
            XORVIN builds complete learning ecosystems: labs equipped with robotics and IoT hardware, take-home STEM kits, and a NEP 2020-aligned curriculum that connects what students build with what they're tested on.
          </p>
        </div>
      </div>
    </RevealBlock>
  </section>
));

const StorePreview = memo(() => (
  <section id="store-preview" className="py-12 md:py-24 px-4 sm:px-8 md:px-16 max-w-5xl mx-auto">
    <RevealBlock>
      <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-8 md:mb-10">
        Store Preview
      </p>
    </RevealBlock>
    <RevealBlock delay={0.1}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/20">
        {[
          { title: "Starter Bot Kit",   price: "₹6,999", desc: "First-build 2-wheel drive robot." },
          { title: "Physics Explorer",  price: "₹5,199", desc: "40+ experiments, one guided kit." },
          { title: "AI Vision Starter", price: "₹9,499", desc: "ML on Raspberry Pi + camera."    },
        ].map((item, i) => (
          <div key={item.title} className="group p-6 md:p-8 hover:bg-foreground/[0.02] transition-colors duration-400">
            <p className="text-[10px] tracking-[0.25em] text-muted-foreground/30 font-body uppercase mb-4">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h4 className="font-display text-lg tracking-[-0.01em] text-foreground/85 group-hover:text-foreground transition-colors duration-300">
              {item.title}
            </h4>
            <p className="mt-2 text-xs text-muted-foreground/60 font-body leading-relaxed">{item.desc}</p>
            <p className="mt-4 font-mono text-sm text-foreground/50">{item.price}</p>
            <div className="mt-4 h-px w-0 group-hover:w-8 bg-foreground/20 transition-all duration-500" />
          </div>
        ))}
      </div>
    </RevealBlock>
    <RevealBlock delay={0.2}>
      <div className="mt-8 md:mt-10 flex justify-center">
        <Link
          to="/store"
          className="group inline-flex items-center gap-3 px-6 md:px-8 py-3 border border-foreground/20 hover:border-foreground/50 transition-colors duration-300"
        >
          <span className="text-xs tracking-[0.2em] font-body uppercase text-foreground/60 group-hover:text-foreground transition-colors duration-300">
            View All Products
          </span>
          <div className="w-4 group-hover:w-8 h-px bg-foreground/30 transition-all duration-400" />
        </Link>
      </div>
    </RevealBlock>
  </section>
));

// ─── PAGE ─────────────────────────────────────────────────────────

const Index = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 30, mass: 0.5 });
  const mouse = useMouseParallax(0.025);

  const heroScale   = useTransform(smooth, [0, 0.22], [1, 0.92]);
  const heroOpacity = useTransform(smooth, [0.04, 0.22], [1, 0]);
  const heroY       = useTransform(smooth, [0, 0.22], [0, -80]);
  const lineWidth   = useTransform(smooth, [0.18, 0.4], ["0%", "60%"]);

  return (
    <PageShell minHeight="auto">
      <Navigation />
      <ScrollIndicator sections={SECTIONS} />

      {/* ── HERO ── */}
      <div id="hero" className="relative" style={{ height: "100vh" }}>
        <motion.section
          style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          className="sticky top-0 h-screen flex flex-col items-center justify-center will-change-transform"
        >
          <motion.div
            style={{ x: mouse.x, y: mouse.y }}
            className="text-center px-4 sm:px-8 w-full max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 32 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display text-[clamp(3rem,14vw,10rem)] leading-[0.85] tracking-[-0.02em] text-gradient">
                XORVIN
              </h1>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.0, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-foreground/30 to-transparent origin-center"
            />

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 md:mt-7 font-body text-[clamp(0.8rem,2.5vw,1.05rem)] tracking-[0.04em] text-foreground/70 leading-relaxed max-w-xl mx-auto"
            >
              Building the Future of Technical Education
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-xs text-muted-foreground/55 font-body max-w-sm sm:max-w-lg mx-auto leading-relaxed tracking-[0.02em]"
            >
              Hands-on robotics, real-world engineering, aligned with NEP 2020.
              From school labs to personal kits — XORVIN builds complete learning ecosystems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-6 sm:px-0"
            >
              <Link
                to="/schools"
                className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-3 border border-foreground/25 hover:border-foreground/55 transition-colors duration-300"
              >
                <span className="text-xs tracking-[0.2em] font-body uppercase text-foreground/80 group-hover:text-foreground transition-colors duration-300">
                  For Schools
                </span>
                <div className="w-4 group-hover:w-8 h-px bg-foreground/40 transition-all duration-400" />
              </Link>
              <Link
                to="/store"
                className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-3 border border-foreground/10 hover:border-foreground/25 transition-all duration-300"
              >
                <span className="text-xs tracking-[0.2em] font-body uppercase text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                  Explore Kits
                </span>
                <div className="w-4 group-hover:w-8 h-px bg-muted-foreground/40 transition-all duration-400" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.9 }}
            className="absolute bottom-8 md:bottom-12 flex flex-col items-center gap-3"
          >
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground/50 uppercase font-body">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-8 md:h-10 bg-gradient-to-b from-foreground/30 to-transparent"
            />
          </motion.div>
        </motion.section>
      </div>

      {/* ── SCROLL CONTENT ── */}
      <div className="relative z-20">
        <div className="flex items-center justify-center py-4">
          <motion.div
            style={{ width: lineWidth }}
            className="h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent"
          />
        </div>

        {/* Mission */}
        <div id="mission" className="relative min-h-[60vh] md:min-h-[85vh] flex items-center justify-center px-4 sm:px-8 py-16 md:py-0">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <FloatingShape type="ring"    size={70} x="5%"  y="20%" delay={0} duration={18} rotateRange={50}  opacity={0.03} />
            <FloatingShape type="cross"   size={22} x="90%" y="35%" delay={3} duration={13} rotateRange={-80} opacity={0.035} />
            <FloatingShape type="diamond" size={20} x="20%" y="80%" delay={2} duration={15} rotateRange={-35} opacity={0.03} />
          </div>
          <RevealBlock yOffset={32} className="relative z-10 max-w-4xl text-center w-full">
            <p className="text-[10px] tracking-[0.35em] text-muted-foreground/40 font-body uppercase mb-6 md:mb-8">
              Mission
            </p>
            <p className="font-display text-[clamp(1.4rem,4vw,3.8rem)] leading-[1.15] tracking-[-0.01em] text-foreground/90">
              Building India's next generation of engineers — one school at a time.
            </p>
            <div className="mx-auto mt-6 md:mt-8 h-px w-16 bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
            <p className="mt-6 md:mt-10 text-sm leading-relaxed text-muted-foreground font-body max-w-md mx-auto">
              XORVIN is a futuristic tech education ecosystem. We bring robotics,
              AI, and hands-on STEM into schools through NEP 2020-aligned labs
              and curriculum-integrated learning kits.
            </p>
          </RevealBlock>
        </div>

        {/* Story */}
        <section id="story" className="py-8">
          <RevealBlock>
            <div className="px-4 sm:px-8 md:px-16 max-w-5xl mx-auto">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground/30 font-body uppercase mb-3">
                Our Story
              </p>
              <div className="h-px w-full bg-gradient-to-r from-border/40 to-transparent" />
            </div>
          </RevealBlock>
          {storySections.map((section, i) => (
            <StorySection key={section.tag} section={section} index={i} />
          ))}
        </section>

        {/* Core Pillars */}
        <section className="px-4 sm:px-8 md:px-16 pb-12 md:pb-24 max-w-5xl mx-auto">
          <RevealBlock>
            <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-8 md:mb-12">
              Core Pillars
            </p>
          </RevealBlock>
          <PillarsGrid />
        </section>

        {/* About */}
        <AboutSection />

        {/* Store Preview */}
        <StorePreview />

        <SiteFooter />
      </div>
    </PageShell>
  );
};

export default Index;
