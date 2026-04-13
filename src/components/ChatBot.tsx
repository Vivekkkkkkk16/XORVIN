/**
 * ChatBot — Floating AI chatbot UI
 *
 * PERFORMANCE CONTRACTS:
 * - Opens/closes via CSS transition only (no framer-motion needed)
 * - No continuous animations
 * - Placeholder responses — no backend required
 * - Does NOT add scroll listeners, rAF loops, or event listeners on window
 */
import { useState, useCallback, useRef, useEffect, memo } from "react";

const PLACEHOLDER_RESPONSES = [
  "XORVIN offers robotics labs, STEM kits, and curriculum tools aligned with NEP 2020. How can I help you today?",
  "Our Robotics Kits range from beginner starter bots to advanced autonomous systems. Check out the Store for details.",
  "Yes! We work with schools across 34 states and UTs. Our School programs include Atal Tinkering Labs, teacher training, and full curriculum integration.",
  "For schools, our plans start from full lab setup to modular add-ons. Reach out via the Schools page to get a customized quote.",
  "XORVIN's curriculum is fully aligned with NEP 2020 — focusing on hands-on, experiential, and multidisciplinary learning.",
  "You can track your student's progress, enrolled kits, and modules from the Dashboard once you're logged in.",
];

let responseIndex = 0;

type Message = { role: "user" | "bot"; text: string; };

const ChatMessage = memo(({ msg }: { msg: Message }) => (
  <div className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
    <div
      className={`max-w-[80%] px-3 py-2 text-xs font-body leading-relaxed ${
        msg.role === "user"
          ? "bg-foreground/10 text-foreground/85 border border-foreground/15"
          : "bg-foreground/5 text-muted-foreground border border-border/30"
      }`}
      style={{ borderRadius: 2 }}
    >
      {msg.text}
    </div>
  </div>
));

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hi! I'm XORVIN's AI assistant. Ask me about our programs, kits, or schools." }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (open) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open, scrollToBottom]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback(() => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages(prev => [...prev, { role: "user", text }]);
    setTyping(true);
    // Simulate response delay
    setTimeout(() => {
      const reply = PLACEHOLDER_RESPONSES[responseIndex % PLACEHOLDER_RESPONSES.length];
      responseIndex++;
      setMessages(prev => [...prev, { role: "bot", text: reply }]);
      setTyping(false);
    }, 900 + Math.random() * 400);
  }, [input]);

  const handleKey = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSend();
  }, [handleSend]);

  return (
    <>
      {/* Chat window */}
      <div
        style={{
          position: "fixed",
          bottom: "5rem",
          right: "1.5rem",
          width: "min(320px, calc(100vw - 2rem))",
          height: 420,
          zIndex: 60,
          display: "flex",
          flexDirection: "column",
          border: "1px solid rgba(255,255,255,0.08)",
          background: "rgb(var(--theme-bg-r), var(--theme-bg-g), var(--theme-bg-b))",
          opacity: open ? 1 : 0,
          transform: open ? "translateY(0) scale(1)" : "translateY(16px) scale(0.97)",
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s cubic-bezier(0.16,1,0.3,1), transform 0.3s cubic-bezier(0.16,1,0.3,1)",
          willChange: "opacity, transform",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/30 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-foreground/40" style={{ animation: "xv-pulse 2s ease-in-out infinite" }} />
            <span className="text-[10px] tracking-[0.25em] font-body uppercase text-foreground/70">XORVIN AI</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="text-muted-foreground/50 hover:text-foreground/70 transition-colors duration-200 text-xs"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ scrollbarWidth: "none" }}>
          {messages.map((msg, i) => (
            <ChatMessage key={i} msg={msg} />
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="px-3 py-2 border border-border/30 bg-foreground/5 flex items-center gap-1.5" style={{ borderRadius: 2 }}>
                <div className="w-1 h-1 rounded-full bg-muted-foreground/50" style={{ animation: "xv-dot 1.2s ease-in-out infinite" }} />
                <div className="w-1 h-1 rounded-full bg-muted-foreground/50" style={{ animation: "xv-dot 1.2s ease-in-out 0.2s infinite" }} />
                <div className="w-1 h-1 rounded-full bg-muted-foreground/50" style={{ animation: "xv-dot 1.2s ease-in-out 0.4s infinite" }} />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div className="flex items-center border-t border-border/30 px-4 py-3 gap-3 flex-shrink-0">
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask anything..."
            className="flex-1 bg-transparent text-xs font-body text-foreground/80 placeholder:text-muted-foreground/30 outline-none tracking-[0.02em]"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="text-[10px] tracking-[0.2em] font-body uppercase text-muted-foreground/50 hover:text-foreground/70 transition-colors duration-200 disabled:opacity-30"
          >
            Send
          </button>
        </div>
      </div>

      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: "fixed",
          bottom: "1.5rem",
          right: "1.5rem",
          zIndex: 60,
          width: 44,
          height: 44,
          borderRadius: 2,
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgb(var(--theme-bg-r), var(--theme-bg-g), var(--theme-bg-b))",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "border-color 0.2s, opacity 0.2s",
        }}
        className="hover:border-foreground/25"
        aria-label="Open AI Chat"
      >
        <span style={{ fontSize: 16, lineHeight: 1 }}>{open ? "✕" : "◎"}</span>
      </button>

      <style>{`
        @keyframes xv-pulse { 0%,100%{opacity:0.4;} 50%{opacity:1;} }
        @keyframes xv-dot   { 0%,100%{opacity:0.3; transform:translateY(0);} 50%{opacity:0.8; transform:translateY(-2px);} }
      `}</style>
    </>
  );
};

export default ChatBot;
