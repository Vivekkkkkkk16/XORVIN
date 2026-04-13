/**
 * CartPanel — slide-in panel from the right.
 * PERFORMANCE: opacity + transform only, no layout thrash.
 */
import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

const CartPanel = memo(() => {
  const { items, count, total, removeItem, isOpen, closeCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            key="cart-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-[70] w-[min(100vw,24rem)] bg-[rgb(var(--theme-bg-r),var(--theme-bg-g),var(--theme-bg-b))] border-l border-border/40 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-border/30">
              <div>
                <p className="text-[10px] tracking-[0.3em] text-muted-foreground/50 font-body uppercase mb-1">
                  Cart
                </p>
                <p className="font-body text-xs text-muted-foreground/70">
                  {count} {count === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                onClick={closeCart}
                className="text-muted-foreground/50 hover:text-foreground transition-colors duration-200 text-lg leading-none"
              >
                ✕
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-4">
              {count === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 px-8 text-center">
                  <div className="w-12 h-12 rounded-full border border-border/30 flex items-center justify-center">
                    <span className="text-muted-foreground/30 text-lg">○</span>
                  </div>
                  <p className="text-xs text-muted-foreground/50 font-body tracking-[0.1em]">
                    Your cart is empty
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-border/20">
                  {items.map((item) => (
                    <li key={item.id} className="px-8 py-5 flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="font-body text-xs text-foreground/85 leading-tight mb-1 truncate">
                          {item.title}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground/60">{item.price}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[10px] tracking-[0.15em] text-muted-foreground/40 hover:text-foreground/60 font-body uppercase transition-colors duration-200 shrink-0 mt-0.5"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {count > 0 && (
              <div className="border-t border-border/30 px-8 py-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.25em] text-muted-foreground/50 font-body uppercase">
                    Total
                  </span>
                  <span className="font-mono text-base text-foreground/80">
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
                <button className="w-full py-3 border border-foreground/25 hover:border-foreground/55 transition-colors duration-300 text-[10px] tracking-[0.25em] font-body uppercase text-foreground/70 hover:text-foreground">
                  Enquire
                </button>
                <p className="text-[9px] text-muted-foreground/30 font-body text-center tracking-[0.1em]">
                  Payment integration coming soon
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
});

export default CartPanel;
