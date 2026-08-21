"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

type Layout = {
  label: string;
  image?: string;
};

const DEFAULT_IMAGE = "/layout.png";

const LAYOUTS: Layout[] = [
  { label: "U-Shape Kitchen" },
  { label: "Peninsular Kitchen" },
  { label: "L-Shaped Kitchen" },
  { label: "Island Kitchen" },
  { label: "Parallel Kitchen" },
  { label: "Straight Kitchen" },
];

/** True only for mouse/trackpad-driven devices — gates pointer-based tilt/parallax. */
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

function BlueprintMarks({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M4 14V4h10" />
      <path d="M86 4h10v10" />
      <path d="M96 86v10H86" />
      <path d="M14 96H4V86" />
      <path d="M50 4v8M50 88v8M4 50h8M88 50h8" strokeOpacity="0.5" />
    </svg>
  );
}

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const imageMaskReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  show: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] },
  },
};

function LayoutCard({
  label,
  image,
  index,
  finePointer,
  reduceMotion,
}: Layout & {
  index: number;
  finePointer: boolean;
  reduceMotion: boolean;
}) {
  const enablePointerFx = finePointer && !reduceMotion;

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const imgXRaw = useMotionValue(0);
  const imgYRaw = useMotionValue(0);
  const bpXRaw = useMotionValue(0);
  const bpYRaw = useMotionValue(0);

  const springOpts = { stiffness: 160, damping: 20, mass: 0.5 };
  const rotateX = useSpring(rotateXRaw, springOpts);
  const rotateY = useSpring(rotateYRaw, springOpts);
  const imgX = useSpring(imgXRaw, springOpts);
  const imgY = useSpring(imgYRaw, springOpts);
  const bpX = useSpring(bpXRaw, springOpts);
  const bpY = useSpring(bpYRaw, springOpts);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enablePointerFx) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateXRaw.set(relY * -3);
    rotateYRaw.set(relX * 3);
    imgXRaw.set(relX * 8);
    imgYRaw.set(relY * 8);
    bpXRaw.set(relX * -5);
    bpYRaw.set(relY * -5);
  }

  function handlePointerLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    imgXRaw.set(0);
    imgYRaw.set(0);
    bpXRaw.set(0);
    bpYRaw.set(0);
  }

  return (
    <motion.div variants={cardReveal} className="group">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileHover={reduceMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{
          rotateX: enablePointerFx ? rotateX : 0,
          rotateY: enablePointerFx ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[5/3] w-full overflow-hidden rounded-md shadow-[0_15px_35px_-18px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5 transition-shadow duration-300 will-change-transform hover:shadow-[0_26px_50px_-16px_rgba(15,23,42,0.4)] hover:ring-slate-900/10"
      >
        <motion.div
          variants={reduceMotion ? undefined : imageMaskReveal}
          className="absolute inset-0"
        >
          <motion.div
            style={{ x: imgX, y: imgY }}
            className="absolute inset-0 overflow-hidden"
          >
            <div className="absolute inset-[-10px] transition-[transform,filter] duration-[800ms] ease-out group-hover:scale-[1.05] group-hover:brightness-[1.04] group-hover:contrast-[1.02]">
              <Image
                src={image ?? DEFAULT_IMAGE}
                alt={label}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        {!reduceMotion && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-none group-hover:translate-x-[420%] group-hover:duration-[800ms] group-hover:ease-out group-hover:transition-transform" />
          </div>
        )}

        <div className="absolute inset-0 bg-black/25 transition-all duration-500 group-hover:bg-gradient-to-b group-hover:from-black/10 group-hover:via-black/15 group-hover:to-black/50" />

        <div
          style={{ transform: "translateZ(24px)" }}
          className="pointer-events-none absolute inset-4"
        >
          <motion.div
            style={{ x: bpX, y: bpY }}
            className="h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          >
            <BlueprintMarks className="h-full w-full text-white/50" />
          </motion.div>
        </div>

        <span className="pointer-events-none absolute right-4 top-4 text-[11px] font-medium tracking-[0.15em] text-white/50">
          {String(index + 1).padStart(2, "0")} / {String(LAYOUTS.length).padStart(2, "0")}
        </span>
      </motion.div>

      <h3 className="mt-5 text-center text-xl font-bold tracking-normal text-slate-900 transition-all duration-300 group-hover:tracking-tight group-hover:text-accent">
        {label}
      </h3>
    </motion.div>
  );
}

const sectionContent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
};

const headingGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const eyebrowLabel: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const lineReveal: Variants = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 0.5, ease: "easeOut", delay: 0.05 },
  },
};

const headingWordsContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const wordReveal: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(5px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const headingFallback: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const descriptionReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function AnimatedSectionHeading({ reduceMotion }: { reduceMotion: boolean }) {
  const text = "Discover Your Perfect Kitchen Layout";
  const className =
    "mt-4 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl";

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

const gridContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

export default function KitchenLayoutsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-14, 14]
  );

  return (
    <section
      ref={sectionRef}
      id="kitchen-layouts"
      className="relative scroll-mt-20 overflow-hidden bg-white px-6 py-20 sm:px-10 sm:py-28"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-0"
      >
        <svg className="absolute inset-0 h-full w-full text-slate-900/[0.035]">
          <defs>
            <pattern
              id="layouts-grid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M64 0H0V64"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#layouts-grid)" />
        </svg>

        <motion.svg
          viewBox="0 0 400 400"
          className="absolute -right-24 -top-24 h-[340px] w-[340px] text-slate-300/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 18, repeat: Infinity, ease: "linear" }
          }
        >
          <path d="M0 200 L200 0 L400 200 L200 400 Z" />
          <path d="M60 200 L200 60 L340 200 L200 340 Z" />
        </motion.svg>
      </motion.div>

      <motion.div
        variants={sectionContent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto max-w-7xl"
      >
        <motion.div variants={headingGroup} className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <motion.span
              variants={eyebrowLabel}
              className="text-sm font-bold tracking-[0.2em] text-accent"
            >
              OUR KITCHEN
            </motion.span>
            <motion.span
              variants={lineReveal}
              style={{ transformOrigin: "left" }}
              className="h-px w-16 bg-accent/50"
            />
          </div>

          <AnimatedSectionHeading reduceMotion={reduceMotion} />

          <motion.p
            variants={descriptionReveal}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Explore thoughtfully designed kitchen layouts that maximize
            space, enhance functionality, and complement your lifestyle.
          </motion.p>
        </motion.div>

        <motion.div
          variants={gridContainer}
          className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {LAYOUTS.map((layout, index) => (
            <LayoutCard
              key={layout.label}
              index={index}
              {...layout}
              finePointer={finePointer}
              reduceMotion={reduceMotion}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
