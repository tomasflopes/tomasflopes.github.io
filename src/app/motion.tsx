"use client";

import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { HeroTrack } from "./hero-track";

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p";
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Component>
  );
}

export function Hero({
  meta,
  lede,
  links,
}: {
  meta: string[];
  lede: React.ReactNode;
  links: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  return (
    <section ref={ref} className="hero">
      <motion.div className="hero-text" style={{ y: textY, opacity: fade }}>
        <p className="meta enter-fade">
          {meta.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </p>
        <h1 aria-label="Tomás Lopes">
          {["Tomás", "Lopes"].map((w, i) => (
            <span key={w} aria-hidden="true">
              {i > 0 && " "}
              <span className="mask">
                <span className="enter-word">{w}</span>
              </span>
            </span>
          ))}
          <span className="dot-wrap" aria-hidden="true">
            <span className="dot">.</span>
            <span className="dot-ring" />
          </span>
        </h1>
        <div className="enter-up">{lede}</div>
        <div className="enter-up enter-up-late">{links}</div>
      </motion.div>

      <motion.figure className="portrait" style={{ y: photoY }}>
        <img src="/tomas.jpg" alt="Tomás Lopes" width={460} height={460} />
      </motion.figure>

      <HeroTrack />
    </section>
  );
}
