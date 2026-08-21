"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";

/** True only for mouse/trackpad-driven devices — gates parallax, magnetic CTA, and cursor light. */
function usePrefersFinePointer() {
  const [finePointer, setFinePointer] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const handleChange = (event: MediaQueryListEvent) =>
      setFinePointer(event.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return finePointer;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function BlueprintLines() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.04]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <path d="M40 40h320M40 260h320M40 40v220M360 40v220" />
      <path d="M150 40v220M250 40v220" />
      <circle cx="200" cy="150" r="60" />
    </svg>
  );
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

function eyebrowVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } };
  }
  return {
    hidden: { opacity: 0, y: 12, letterSpacing: "0.05em" },
    show: {
      opacity: 1,
      y: 0,
      letterSpacing: "0.3em",
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
}

function buttonReveal(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } };
  }
  return {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };
}

const headingWordsContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const wordReveal: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const headingFallback: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function CinematicHeadline({ reduceMotion }: { reduceMotion: boolean }) {
  const text = "Let’s Create the Kitchen You’ve Always Dreamed Of";
  const className =
    "mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl";

  if (reduceMotion) {
    return (
      <motion.h2 variants={headingFallback} className={className}>
        {text}
      </motion.h2>
    );
  }

  const words = text.split(" ");

  return (
    <motion.h2 variants={headingWordsContainer} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={word + index} className="inline-block overflow-hidden pb-1">
            <motion.span variants={wordReveal} className="inline-block">
              {word}
              {index < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </motion.h2>
  );
}

function MagneticBookNowButton({ reduceMotion }: { reduceMotion: boolean }) {
  const finePointer = usePrefersFinePointer();
  const enableMagnetic = finePointer && !reduceMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.4 });

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (!enableMagnetic) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (bounds.left + bounds.width / 2);
    const relY = event.clientY - (bounds.top + bounds.height / 2);
    x.set(clamp(relX * 0.3, -7, 7));
    y.set(clamp(relY * 0.3, -7, 7));
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      variants={buttonReveal(reduceMotion)}
      href="#contact"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative mt-9 inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-8 py-4 text-sm font-bold tracking-widest text-white shadow-[0_15px_35px_-12px_rgba(230,57,70,0.5)] transition-[background-color,color,box-shadow] duration-300 will-change-transform hover:bg-white hover:text-accent hover:shadow-[0_20px_45px_-12px_rgba(230,57,70,0.35)]"
    >
      BOOK YOUR FREE DESIGN CONSULTATION
      <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
    </motion.a>
  );
}

export default function AboutCtaSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();
  const enableParallax = finePointer && !reduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springOpts = { stiffness: 140, damping: 20 };
  const bgX = useSpring(useTransform(rawX, [-0.5, 0.5], [-6, 6]), springOpts);
  const bgY = useSpring(useTransform(rawY, [-0.5, 0.5], [-6, 6]), springOpts);
  const contentX = useSpring(useTransform(rawX, [-0.5, 0.5], [2, -2]), springOpts);
  const contentY = useSpring(useTransform(rawY, [-0.5, 0.5], [2, -2]), springOpts);

  const lightX = useMotionValue("50%");
  const lightY = useMotionValue("50%");

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (!enableParallax) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rawX.set(relX);
    rawY.set(relY);
    lightX.set(`${(relX + 0.5) * 100}%`);
    lightY.set(`${(relY + 0.5) * 100}%`);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
    lightX.set("50%");
    lightY.set("50%");
  }

  return (
    <section
      id="about-consultation"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative scroll-mt-20 overflow-hidden bg-background-elevated py-24 sm:py-32"
    >
      <motion.div
        aria-hidden="true"
        style={{ x: enableParallax ? bgX : 0, y: enableParallax ? bgY : 0 }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-[linear-gradient(100deg,#3a3f47_0%,#262a2f_45%,#141618_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.08),transparent_55%)]" />

        {!reduceMotion && (
          <>
            <motion.div
              className="absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-accent/10 blur-[120px]"
              animate={{ x: [0, 24, -12, 0], y: [0, -16, 10, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-white/5 blur-[130px]"
              animate={{ x: [0, -20, 14, 0], y: [0, 14, -10, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute inset-0 bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.05)_35%,transparent_50%)]"
              animate={{ backgroundPositionX: ["-40%", "140%"] }}
              transition={{
                duration: 12,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            />
          </>
        )}

        <BlueprintLines />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {enableParallax && (
        <div
          aria-hidden="true"
          style={
            {
              "--lx": lightX,
              "--ly": lightY,
              background:
                "radial-gradient(circle at var(--lx) var(--ly), rgba(230,57,70,0.1), transparent 50%)",
            } as CSSProperties
          }
          className="pointer-events-none absolute inset-0"
        />
      )}

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        style={{
          x: enableParallax ? contentX : 0,
          y: enableParallax ? contentY : 0,
        }}
        className="relative mx-auto max-w-3xl px-6 text-center sm:px-10"
      >
        <motion.span
          variants={eyebrowVariants(reduceMotion)}
          className="text-sm font-bold text-accent"
        >
          YOU DREAM IT, WE DESIGN IT
        </motion.span>

        <CinematicHeadline reduceMotion={reduceMotion} />

        <MagneticBookNowButton reduceMotion={reduceMotion} />
      </motion.div>
    </section>
  );
}
