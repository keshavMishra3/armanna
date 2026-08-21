"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent, type CSSProperties } from "react";

type Stat = {
  value: number;
  label: string;
};

const STATS: Stat[] = [
  { value: 25, label: "Interior Design" },
  { value: 93, label: "Architechture" },
  { value: 48, label: "Construction" },
  { value: 68, label: "Projects Done" },
];

/** True only for mouse/trackpad-driven devices — gates the studio-light follow. */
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

function CountUp({
  target,
  duration = 1500,
  reduceMotion,
}: {
  target: number;
  duration?: number;
  reduceMotion?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(reduceMotion ? target : 0);

  useEffect(() => {
    if (!isInView) return;
    let start: number | null = null;
    let frame: number;

    if (reduceMotion) {
      frame = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(frame);
    }

    function step(timestamp: number) {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target, duration, reduceMotion]);

  return <span ref={ref}>{value}</span>;
}

function statItemVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } };
  }
  return {
    hidden: { opacity: 0, y: 18, scale: 0.94 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };
}

const plusReveal: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut", delay: 0.15 },
  },
};

const labelReveal: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut", delay: 0.2 },
  },
};

function StatItem({
  value,
  label,
  index,
  reduceMotion,
}: Stat & { index: number; reduceMotion: boolean }) {
  return (
    <motion.div variants={statItemVariants(reduceMotion)} className="group">
      <span className="text-[11px] font-medium tracking-[0.15em] text-white/30">
        {String(index + 1).padStart(2, "0")}
      </span>
      <p className="flex items-start text-5xl font-extrabold leading-none text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-white sm:text-6xl lg:text-7xl">
        <CountUp target={value} reduceMotion={reduceMotion} />
        <motion.span variants={plusReveal} className="text-3xl font-bold sm:text-4xl">
          +
        </motion.span>
      </p>
      <motion.p
        variants={labelReveal}
        className="mt-2 text-base font-semibold text-white/80 transition-colors duration-300 group-hover:text-white/95 sm:text-lg"
      >
        {label}
      </motion.p>
      <span className="mt-2 block h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-8" />
    </motion.div>
  );
}

const linesGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

function lineVariants(reduceMotion: boolean, axis: "scaleY" | "scaleX"): Variants {
  if (reduceMotion) {
    return { hidden: { scaleX: 1, scaleY: 1 }, show: { scaleX: 1, scaleY: 1 } };
  }
  if (axis === "scaleY") {
    return {
      hidden: { scaleY: 0 },
      show: { scaleY: 1, transition: { duration: 0.9, ease: "easeOut" } },
    };
  }
  return {
    hidden: { scaleX: 0 },
    show: { scaleX: 1, transition: { duration: 0.9, ease: "easeOut" } },
  };
}

function statsGridVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: {}, show: { transition: { staggerChildren: 0 } } };
  }
  return {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.25 } },
  };
}

const statsPanelContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.25 } },
};

const headingGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const eyebrowReveal: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function headingRevealVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } };
  }
  return {
    hidden: { opacity: 0, y: 30, clipPath: "inset(0 0 100% 0)" },
    show: {
      opacity: 1,
      y: 0,
      clipPath: "inset(0 0 0% 0)",
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
}

export default function DesignLegacySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();
  const enableLight = finePointer && !reduceMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-16, 16]
  );

  const lightX = useMotionValue("50%");
  const lightY = useMotionValue("50%");

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enableLight) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    lightX.set(`${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    lightY.set(`${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  }

  function handlePointerLeave() {
    lightX.set("50%");
    lightY.set("50%");
  }

  return (
    <section
      ref={sectionRef}
      id="design-legacy"
      className="relative scroll-mt-20 overflow-hidden bg-background py-24 sm:py-32"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: backgroundY }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-[linear-gradient(120deg,#2c3038_0%,#1c1f24_55%,#101215_100%)]" />
        <motion.svg
          className="absolute inset-0 h-full w-full text-white/[0.06]"
          xmlns="http://www.w3.org/2000/svg"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, 10, -6, 0], y: [0, -8, 6, 0] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 20, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <defs>
            <pattern
              id="hex-pattern"
              width="56"
              height="98"
              patternUnits="userSpaceOnUse"
              patternTransform="scale(1)"
            >
              <path
                d="M28 0 56 16 56 48 28 64 0 48 0 16Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path
                d="M28 64 56 80 56 112 28 128 0 112 0 80Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                transform="translate(0 -30)"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hex-pattern)" />
        </motion.svg>
        <div className="absolute inset-0 bg-black/45" />
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-10 lg:grid-cols-[1.3fr_1fr]">
        <motion.div
          variants={headingGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.span
            variants={eyebrowReveal}
            className="text-sm font-bold tracking-[0.2em] text-accent"
          >
            OUR DESIGN LEGACY
          </motion.span>
          <motion.h2
            variants={headingRevealVariants(reduceMotion)}
            className="mt-5 text-3xl font-extrabold leading-snug tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Every project reflects our commitment to exceptional design,
            meticulous craftsmanship, and timeless elegance that elevates
            modern living.
          </motion.h2>
        </motion.div>

        <motion.div
          variants={statsPanelContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative grid grid-cols-2 gap-x-16 gap-y-10"
        >
          {enableLight && (
            <div
              aria-hidden="true"
              style={
                {
                  "--lx": lightX,
                  "--ly": lightY,
                  background:
                    "radial-gradient(circle at var(--lx) var(--ly), rgba(255,255,255,0.12), transparent 55%)",
                } as CSSProperties
              }
              className="pointer-events-none absolute -inset-10"
            />
          )}

          <motion.div variants={linesGroup} className="contents">
            <motion.div
              variants={lineVariants(reduceMotion, "scaleY")}
              style={{ transformOrigin: "top" }}
              className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white/20"
            />
            <motion.div
              variants={lineVariants(reduceMotion, "scaleX")}
              style={{ transformOrigin: "left" }}
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/20"
            />
          </motion.div>

          <motion.div
            variants={statsGridVariants(reduceMotion)}
            className="contents"
          >
            {STATS.map((stat, index) => (
              <StatItem key={stat.label} index={index} reduceMotion={reduceMotion} {...stat} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
