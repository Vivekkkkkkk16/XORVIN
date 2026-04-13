/**
 * Store — Premium product grid.
 * MOBILE FIXES:
 * - Featured card: flex-col on mobile, reduced padding
 * - Product cards: 1 per row on mobile, proper touch targets
 * - Category headers: hide desc text on mobile (shown on md+)
 * - All px-16 → px-4 sm:px-8 md:px-16
 * - CartButton: larger tap target on mobile
 * - Badge overflow fixed
 */
import { PageShell, RevealBlock, FloatingShape } from "@/components/MotionKit";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";
import { memo, useCallback } from "react";
import { useCart, CartItem } from "@/context/CartContext";

const featuredProducts: (CartItem & { desc: string; difficulty: string; tag: string; type: string })[] = [
  {
    id: "adv-rob-pro",
    title: "Advanced Robotics Kit Pro",
    type: "Robotics Kits",
    price: "₹19,999",
    priceNum: 19999,
    desc: "Complete 6-DOF robotic arm with servo motors, Arduino Mega controller, and NEP 2020-aligned STEM curriculum. Build, program, and iterate.",
    difficulty: "Advanced",
    tag: "Best Seller",
  },
];

const categories = [
  {
    id: "robotics",
    label: "Robotics Kits",
    desc: "From beginner chassis builds to advanced autonomous systems.",
    products: [
      { id: "starter-bot",  title: "Starter Bot Kit",     price: "₹6,999",  priceNum: 6999,  desc: "2-wheel differential drive robot. Perfect first build.",         difficulty: "Beginner"     },
      { id: "arm-pro",      title: "Arm Builder Pro",     price: "₹12,499", priceNum: 12499, desc: "4-DOF articulated arm with gripper end effector.",               difficulty: "Intermediate" },
      { id: "swarm-pack",   title: "Swarm Pack (3×)",     price: "₹16,999", priceNum: 16999, desc: "Three coordinated mini-bots with mesh radio protocol.",           difficulty: "Advanced"     },
    ],
  },
  {
    id: "electronics",
    label: "Electronics Components",
    desc: "Precision-selected components for reliable experimentation.",
    products: [
      { id: "sensor-32",    title: "Sensor Bundle 32",    price: "₹3,499",  priceNum: 3499,  desc: "32 mixed sensors: ultrasonic, IR, temperature, flex.",           difficulty: "Beginner"     },
      { id: "breadboard",   title: "Breadboard Mega Kit", price: "₹2,199",  priceNum: 2199,  desc: "Full jumper set, breadboard, resistor assortment, LEDs.",        difficulty: "Beginner"     },
      { id: "motor-driver", title: "Motor Driver Board",  price: "₹1,499",  priceNum: 1499,  desc: "Dual H-bridge, 3A per channel, Arduino-compatible.",             difficulty: "Intermediate" },
    ],
  },
  {
    id: "stem",
    label: "STEM Learning Kits",
    desc: "Curriculum-aligned kits for ages 10–18.",
    products: [
      { id: "physics",      title: "Physics Explorer",    price: "₹5,199",  priceNum: 5199,  desc: "Optics, mechanics, and electricity in one guided kit. 40+ experiments.", difficulty: "Beginner"  },
      { id: "code-circuit", title: "Code & Circuit Set",  price: "₹6,299",  priceNum: 6299,  desc: "Learn Python while building real hardware circuits.",             difficulty: "Intermediate" },
      { id: "ai-vision",    title: "AI Vision Starter",   price: "₹9,499",  priceNum: 9499,  desc: "Raspberry Pi + camera module with vision ML notebooks.",         difficulty: "Advanced"     },
    ],
  },
];

const DiffBadge = memo(({ level }: { level: string }) => {
  const cls = level === "Beginner" ? "diff-beginner" : level === "Intermediate" ? "diff-intermediate" : "diff-advanced";
  return (
    <span className={`text-[8px] tracking-[0.2em] px-1.5 py-0.5 border font-body uppercase whitespace-nowrap ${cls}`}>
      {level}
    </span>
  );
});

const CartButton = memo(({ item, onAdd, inCart }: { item: CartItem; onAdd: (item: CartItem) => void; inCart: boolean }) => (
  <button
    onClick={() => !inCart && onAdd(item)}
    className={`group/btn flex items-center gap-2 py-2 transition-all duration-300 ${inCart ? "opacity-60 cursor-default" : "hover:opacity-100 opacity-80"}`}
    aria-label={inCart ? "Already in cart" : `Add ${item.title} to cart`}
  >
    <span className={`text-[10px] tracking-[0.2em] font-body uppercase transition-colors duration-300 ${inCart ? "text-foreground/40" : "text-muted-foreground group-hover/btn:text-foreground"}`}>
      {inCart ? "In Cart" : "Add to Cart"}
    </span>
    <div className={`h-px bg-foreground/30 transition-all duration-400 ${inCart ? "w-3 opacity-30" : "w-4 group-hover/btn:w-8"}`} />
  </button>
));

const ProductCard = memo(({ item, delay = 0, onAdd, inCart }: {
  item: CartItem & { desc: string; difficulty: string };
  delay?: number;
  onAdd: (item: CartItem) => void;
  inCart: boolean;
}) => (
  <RevealBlock delay={delay}>
    <div className="group relative p-5 md:p-6 border border-border/30 overflow-hidden cursor-default hover:border-border/60 transition-all duration-400 hover:scale-[1.015] hover:shadow-lg hover:shadow-black/20 h-full">
      <div className="absolute inset-0 bg-foreground/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      <div className="relative flex flex-col h-full">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h4 className="font-body text-sm tracking-[-0.01em] text-foreground/85 group-hover:text-foreground transition-colors duration-300 leading-snug flex-1 min-w-0">{item.title}</h4>
          <DiffBadge level={item.difficulty} />
        </div>
        <p className="text-xs text-muted-foreground/70 font-body leading-relaxed flex-1">{item.desc}</p>
        <div className="mt-4 flex items-center justify-between flex-wrap gap-2">
          <span className="font-mono text-sm text-foreground/60">{item.price}</span>
          <CartButton item={item} onAdd={onAdd} inCart={inCart} />
        </div>
      </div>
    </div>
  </RevealBlock>
));

const Store = () => {
  const { addItem, hasItem } = useCart();

  const handleAdd = useCallback((item: CartItem) => {
    addItem(item);
  }, [addItem]);

  return (
    <PageShell>
      <Navigation />

      {/* Hero */}
      <section className="min-h-[55vh] md:min-h-[65vh] flex flex-col items-center justify-center px-4 sm:px-8 pt-20">
        <div className="text-center w-full max-w-2xl mx-auto">
          <RevealBlock>
            <p className="text-xs tracking-[0.3em] text-muted-foreground font-body uppercase mb-6">Products</p>
            <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-[0.9] tracking-[-0.02em] text-gradient">Store</h1>
          </RevealBlock>
          <RevealBlock delay={0.2}>
            <div className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-foreground/30 to-transparent" />
            <p className="mt-6 md:mt-8 text-sm tracking-[0.15em] text-muted-foreground font-body max-w-lg mx-auto leading-relaxed">
              Precision-built kits, components, and learning tools.
              Every product engineered for real education outcomes.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Featured */}
      <section className="px-4 sm:px-8 md:px-16 pb-12 md:pb-24 max-w-5xl mx-auto">
        <RevealBlock>
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground/50 font-body uppercase mb-6">Featured</p>
        </RevealBlock>
        {featuredProducts.map((product) => (
          <RevealBlock key={product.id} delay={0.1}>
            <div className="group relative p-6 md:p-14 border border-border/40 overflow-hidden cursor-default hover:border-border/70 transition-all duration-500 hover:scale-[1.005]">
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <FloatingShape type="ring"    size={120} x="75%" y="20%" delay={0} duration={14} rotateRange={20} opacity={0.04} />
                <FloatingShape type="diamond" size={40}  x="85%" y="65%" delay={1} duration={11} rotateRange={30} opacity={0.03} />
              </div>
              <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-4">
                    <span className="text-[9px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase">{product.type}</span>
                    <DiffBadge level={product.difficulty} />
                    <span className="text-[9px] tracking-[0.2em] px-2 py-0.5 border border-foreground/20 text-foreground/50 font-body uppercase">{product.tag}</span>
                  </div>
                  <h3 className="font-display text-[clamp(1.3rem,4vw,2.5rem)] tracking-[-0.02em] text-foreground/90 group-hover:text-foreground transition-colors duration-300 leading-tight">{product.title}</h3>
                  <p className="mt-3 md:mt-4 text-sm text-muted-foreground/70 font-body leading-relaxed max-w-lg">{product.desc}</p>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-4 md:gap-4 pt-2 md:pt-0 border-t border-border/20 md:border-0">
                  <span className="font-mono text-2xl md:text-4xl text-foreground/70 tracking-[-0.02em]">{product.price}</span>
                  <CartButton item={product} onAdd={handleAdd} inCart={hasItem(product.id)} />
                </div>
              </div>
            </div>
          </RevealBlock>
        ))}
      </section>

      <div className="flex items-center justify-center py-4 px-4 sm:px-8">
        <div className="h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-border/40 to-transparent" />
      </div>

      {/* Category sections */}
      {categories.map((cat, ci) => (
        <section key={cat.id} className="px-4 sm:px-8 md:px-16 py-10 md:py-16 max-w-5xl mx-auto">
          <RevealBlock delay={0.05}>
            <div className="flex items-end justify-between mb-8 md:mb-10 pb-4 border-b border-border/20">
              <div>
                <p className="text-[10px] tracking-[0.3em] text-muted-foreground/40 font-body uppercase mb-2">Category {String(ci + 1).padStart(2, "0")}</p>
                <h2 className="font-display text-xl md:text-2xl tracking-[-0.01em] text-foreground/85">{cat.label}</h2>
              </div>
              <p className="text-xs text-muted-foreground/50 font-body max-w-xs text-right leading-relaxed hidden md:block">{cat.desc}</p>
            </div>
          </RevealBlock>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-px md:bg-border/20">
            {cat.products.map((product, pi) => (
              <ProductCard key={product.id} item={product} delay={pi * 0.07} onAdd={handleAdd} inCart={hasItem(product.id)} />
            ))}
          </div>
        </section>
      ))}

      <SiteFooter />
    </PageShell>
  );
};

export default Store;
