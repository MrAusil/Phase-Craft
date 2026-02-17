"use client";

// ============================================================
// SHARED UI COMPONENTS
// Reusable, accessible building blocks used across all pages
// ============================================================

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn, fadeUpVariants, easeOutQuart } from "@/lib/utils";

// ── SECTION HEADER ───────────────────────────────────────────
interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  centered?: boolean;
  light?: boolean; // for dark backgrounds
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
  className,
}: SectionHeaderProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12 } },
      }}
      className={cn("mb-14", centered && "text-center", className)}
    >
      {/* Eyebrow label */}
      <motion.div
        variants={fadeUpVariants}
        className={cn(
          "inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.12em] uppercase mb-4",
          light ? "text-emerald-400" : "text-brand-red"
        )}
      >
        <span className={cn("block w-6 h-[2px] rounded-full", light ? "bg-emerald-400" : "bg-brand-red")} />
        {eyebrow}
      </motion.div>

      {/* Title */}
      <motion.h2
        variants={fadeUpVariants}
        className={cn(
          "font-display font-bold leading-tight tracking-tight mb-4",
          "text-[clamp(28px,4vw,48px)]",
          light ? "text-white" : "text-charcoal"
        )}
        style={{ letterSpacing: "-0.5px" }}
      >
        {title}
      </motion.h2>

      {/* Description */}
      {description && (
        <motion.p
          variants={fadeUpVariants}
          className={cn(
            "text-[17px] leading-relaxed max-w-xl",
            centered && "mx-auto",
            light ? "text-white/55" : "text-mist"
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

// ── TAG / BADGE ──────────────────────────────────────────────
interface TagProps {
  children: React.ReactNode;
  variant?: "red" | "green" | "brown" | "gold" | "dark";
  className?: string;
}

export function Tag({ children, variant = "red", className }: TagProps) {
  const variantMap = {
    red:   "bg-brand-red-light text-brand-red",
    green: "bg-brand-green-light text-brand-green",
    brown: "bg-brand-brown-light text-brand-brown",
    gold:  "bg-brand-gold-light text-brand-gold",
    dark:  "bg-white/8 border border-white/12 text-white/60",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-[3px] rounded-full",
        "text-[11px] font-semibold tracking-[0.08em] uppercase",
        variantMap[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

// ── ANIMATED COUNTER ─────────────────────────────────────────
interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 2000,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      setDisplayed(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target, duration]);

  const formatted = target >= 100000
    ? `${(displayed / 100000).toFixed(0)}L`
    : displayed.toLocaleString("en-IN");

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${target}${suffix}`}>
      {prefix}{formatted}{suffix}
    </span>
  );
}

// ── REVEAL ON SCROLL ─────────────────────────────────────────
interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}

export function Reveal({ children, className, delay = 0, direction = "up" }: RevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const directionMap = {
    up:    { y: 36,  x: 0  },
    left:  { y: 0,   x: -36 },
    right: { y: 0,   x: 36  },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directionMap[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── GRADIENT TEXT ─────────────────────────────────────────────
export function GradientText({
  children,
  from = "#D42B2B",
  to = "#FF6B6B",
  className,
}: {
  children: React.ReactNode;
  from?: string;
  to?: string;
  className?: string;
}) {
  return (
    <span
      className={cn("font-display italic", className)}
      style={{
        background: `linear-gradient(135deg, ${from}, ${to})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {children}
    </span>
  );
}

// ── PILL BUTTON ───────────────────────────────────────────────
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "ghost-dark" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  const variantClass = {
    primary:    "bg-brand-red text-white hover:bg-brand-red-muted shadow-red-glow hover:shadow-red-glow-hover",
    ghost:      "bg-cream-dark text-ink border border-cloud hover:border-mist",
    "ghost-dark": "bg-white/10 text-white/80 border border-white/20 hover:bg-white/[0.15] backdrop-blur-sm",
    outline:    "border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white",
  };
  const sizeClass = {
    sm: "px-5 py-2 text-xs gap-1.5",
    md: "px-7 py-3.5 text-sm gap-2",
    lg: "px-9 py-4 text-base gap-2.5",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-pill font-semibold",
        "transition-all duration-200 hover:-translate-y-0.5",
        variantClass[variant],
        sizeClass[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
