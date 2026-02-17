"use client";

// ============================================================
// AI NUTRITION ASSISTANT
// Multi-step conversational UI with simulated product recs
// ============================================================

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, RotateCcw, Sparkles, Bot, User } from "lucide-react";
import { SectionHeader, Tag, Reveal } from "@/components/shared";
import { aiRecommendations } from "@/data";
import { generateId } from "@/lib/utils";
import type { ChatMessage, ProductRecommendation, UserProfile } from "@/types";

// ── CHAT FLOW STEPS ──────────────────────────────────────────
interface ChatStep {
  text: string;
  chips?: string[];
  isProductRecs?: boolean;
}

const chatFlow: ChatStep[] = [
  {
    text: "👋 Hello! I'm NutriBot by Nestlé. I'll help you discover the perfect nutrition plan tailored just for you.",
    chips: ["Let's Start!", "What can you do?"],
  },
  {
    text: "🎂 What's your age group?",
    chips: ["Child (5–12)", "Teen (13–18)", "Adult (19–45)", "Senior (45+)"],
  },
  {
    text: "🌿 What's your diet preference?",
    chips: ["Vegetarian", "Vegan", "Non-vegetarian", "Diabetic-friendly"],
  },
  {
    text: "🎯 What's your primary health goal?",
    chips: ["Build Strength", "Boost Immunity", "Lose Weight", "Better Energy"],
  },
  {
    text: "✨ Based on your profile, here are your personalised Nestlé recommendations:",
    isProductRecs: true,
  },
];

// ── TYPING INDICATOR ─────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex gap-2 items-center px-4 py-3 bg-white/8 border border-white/10 rounded-2xl rounded-tl-sm w-fit">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-white/40"
          style={{ animation: `typing 1.2s ease-in-out ${i * 0.2}s infinite` }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

// ── PRODUCT RECOMMENDATION CARD ───────────────────────────────
function ProductRecCard({ rec }: { rec: ProductRecommendation }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 bg-white/6 border border-white/10 rounded-xl p-3
                 hover:bg-white/10 transition-colors cursor-pointer"
    >
      <span className="text-2xl flex-shrink-0" aria-hidden="true">{rec.emoji}</span>
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold text-white leading-tight">{rec.name}</div>
        <div className="text-[11px] text-white/50 mt-0.5">{rec.reason}</div>
      </div>
      <span className="flex-shrink-0 text-[10px] font-bold px-2 py-1 rounded-full
                       bg-emerald-400/15 border border-emerald-400/25 text-emerald-400 whitespace-nowrap">
        {rec.tag}
      </span>
    </motion.div>
  );
}

// ── MAIN CHAT WIDGET ─────────────────────────────────────────
export function AIChatWidget({ compact = false }: { compact?: boolean }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [step, setStep] = useState(0);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  // Add a bot message with typing delay
  const addBotMessage = useCallback((chatStep: ChatStep, recs?: ProductRecommendation[]) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          from: "bot",
          text: chatStep.text,
          timestamp: new Date(),
          chips: chatStep.chips,
          isProductRecs: chatStep.isProductRecs,
          products: recs,
        },
      ]);
    }, 800 + Math.random() * 500);
  }, []);

  // Init first message
  useEffect(() => {
    setTimeout(() => addBotMessage(chatFlow[0]), 400);
  }, [addBotMessage]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Advance to next step
  const advance = useCallback((userText: string) => {
    // Add user message
    setMessages((prev) => [
      ...prev,
      { id: generateId(), from: "user", text: userText, timestamp: new Date() },
    ]);

    const nextStep = step + 1;
    if (nextStep >= chatFlow.length) return;
    setStep(nextStep);

    // If final step, pick recommendations
    if (nextStep === chatFlow.length - 1) {
      const key = "default";
      const recs = aiRecommendations[key] ?? aiRecommendations.default;
      addBotMessage(chatFlow[nextStep], recs);
    } else {
      addBotMessage(chatFlow[nextStep]);
    }
  }, [step, addBotMessage]);

  const handleChip = (text: string) => advance(text);

  const handleSend = () => {
    if (!input.trim()) return;
    advance(input.trim());
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const reset = () => {
    setMessages([]);
    setStep(0);
    setInput("");
    setTimeout(() => addBotMessage(chatFlow[0]), 300);
  };

  // Current chips (from last bot message)
  const lastBotMsg = [...messages].reverse().find((m) => m.from === "bot");
  const currentChips = lastBotMsg?.chips;
  const isDone = step >= chatFlow.length - 1 && messages.length > 0;

  return (
    <div className={`bg-white/[0.04] border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl
                     flex flex-col ${compact ? "h-[500px]" : "h-[600px]"}`}
         role="region"
         aria-label="AI nutrition chatbot"
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-green to-brand-green-muted
                          flex items-center justify-center"
               aria-hidden="true">
            <Bot size={16} className="text-white" />
          </div>
          <div>
            <div className="text-[14px] font-semibold text-white">NutriBot by Nestlé</div>
            <div className="flex items-center gap-1.5 text-[11px] text-white/45">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Online · Ready to help
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] uppercase px-2.5 py-1 rounded-full
                           bg-white/8 border border-white/12 text-white/45">
            Concept Demo
          </span>
          <button
            onClick={reset}
            className="w-8 h-8 rounded-lg bg-white/6 border border-white/10 flex items-center justify-center
                       text-white/50 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Reset conversation"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4 scroll-smooth"
        role="log"
        aria-live="polite"
        aria-label="Chat conversation"
        style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(255,255,255,0.1) transparent" }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-2 items-end ${msg.from === "user" ? "flex-row-reverse" : ""}`}
            >
              {/* Avatar */}
              <div className={`w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center text-xs
                               ${msg.from === "bot"
                                 ? "bg-brand-green/30 text-emerald-300"
                                 : "bg-white/15 text-white/70"}`}
                   aria-hidden="true">
                {msg.from === "bot" ? <Bot size={13} /> : <User size={13} />}
              </div>

              <div className={`max-w-[80%] ${msg.from === "user" ? "items-end" : "items-start"} flex flex-col gap-2`}>
                <div className={`px-4 py-3 rounded-2xl text-[14px] leading-relaxed
                                 ${msg.from === "bot"
                                   ? "bg-white/8 border border-white/8 text-white/85 rounded-tl-sm"
                                   : "bg-brand-green text-white rounded-tr-sm"}`}>
                  {msg.text}
                </div>

                {/* Product recommendations */}
                {msg.isProductRecs && msg.products && (
                  <div className="w-full flex flex-col gap-2 mt-1">
                    {msg.products.map((rec, i) => (
                      <ProductRecCard key={i} rec={rec} />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2 items-end"
          >
            <div className="w-7 h-7 rounded-lg bg-brand-green/30 flex items-center justify-center"
                 aria-hidden="true">
              <Bot size={13} className="text-emerald-300" />
            </div>
            <TypingIndicator />
          </motion.div>
        )}
      </div>

      {/* Suggestion chips */}
      {currentChips && !isTyping && !isDone && (
        <div className="px-4 pb-2 flex flex-wrap gap-2" aria-label="Quick reply options">
          {currentChips.map((chip) => (
            <motion.button
              key={chip}
              onClick={() => handleChip(chip)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="text-[13px] px-4 py-2 rounded-full bg-white/6 border border-white/12
                         text-white/75 hover:bg-white/12 hover:border-brand-green-muted hover:text-white
                         transition-colors duration-150"
            >
              {chip}
            </motion.button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3.5 border-t border-white/8 flex gap-3 items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isDone ? "Ask another question..." : "Type a message..."}
          aria-label="Chat input"
          className="flex-1 bg-white/6 border border-white/12 rounded-xl px-4 py-3 text-[14px]
                     text-white/85 placeholder:text-white/30 outline-none
                     focus:border-brand-green-muted focus:bg-white/9 transition font-body"
        />
        <motion.button
          onClick={handleSend}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="w-11 h-11 bg-brand-green rounded-xl flex items-center justify-center
                     text-white hover:bg-brand-green-muted transition-colors flex-shrink-0"
          aria-label="Send message"
        >
          <Send size={15} />
        </motion.button>
      </div>
    </div>
  );
}

// ── AI SECTION (homepage block) ──────────────────────────────
export function AISection() {
  return (
    <section
      id="ai-assistant"
      className="relative py-[96px] overflow-hidden"
      style={{ background: "linear-gradient(160deg, #0F1F17 0%, #1A1A1A 50%, #1A0F0F 100%)" }}
      aria-label="AI Nutrition Assistant"
    >
      {/* Decorative bg */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
           style={{
             background: `
               radial-gradient(ellipse 60% 40% at 80% 20%, rgba(46,107,78,0.15) 0%, transparent 60%),
               radial-gradient(ellipse 40% 60% at 10% 80%, rgba(212,43,43,0.10) 0%, transparent 50%)
             `
           }} />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: intro */}
          <div>
            <SectionHeader
              eyebrow="AI Innovation"
              title={
                <>
                  Meet Your Personal{" "}
                  <span className="italic" style={{ color: "#86EFAC" }}>Nutrition Guide</span>
                </>
              }
              description="Powered by AI, guided by nutrition science — get personalised product recommendations tailored to your age, lifestyle, and health goals."
              light
            />

            {/* Feature bullets */}
            <div className="flex flex-col gap-4 mt-2">
              {[
                { icon: "🧬", title: "Science-Backed Recommendations", desc: "Based on ICMR nutritional guidelines for Indian diets" },
                { icon: "🎯", title: "Goal-Aligned Products", desc: "From weight management to immunity building and energy" },
                { icon: "🌿", title: "Diet Preference Aware", desc: "Vegetarian, vegan, diabetic-friendly & more" },
              ].map((f) => (
                <Reveal key={f.title}>
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-white/6 border border-white/10
                                    flex items-center justify-center text-lg">
                      {f.icon}
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-white mb-0.5">{f.title}</div>
                      <div className="text-[13px] text-white/45">{f.desc}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10">
              <a href="/ai-assistant"
                 className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm
                            bg-brand-green text-white transition-all duration-200
                            hover:bg-brand-green-muted hover:-translate-y-0.5
                            shadow-[0_8px_24px_rgba(46,107,78,0.35)]">
                <Sparkles size={15} />
                Try Full Experience
              </a>
            </div>
          </div>

          {/* Right: Chat widget */}
          <Reveal direction="right">
            <AIChatWidget compact />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
