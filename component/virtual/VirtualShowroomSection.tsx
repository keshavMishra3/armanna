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

type ShowroomLayout = {
  label: string;
  tourUrl?: string;
};

/** Swap this (or a per-layout `tourUrl`) for the real 3D-walkthrough site once it's live. */
const DEFAULT_TOUR_URL = "#";
const DEFAULT_IMAGE = "/layout.png";

const LAYOUTS: ShowroomLayout[] = [
  { label: "Island Kitchen" },
  { label: "Parallel Kitchen" },
  { label: "Peninsular Kitchen" },
  { label: "U-Shaped Kitchen" },
  { label: "L-Shaped Kitchen" },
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

function PanoramaIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="12" rx="9.5" ry="5.5" />
      <path d="M12 6.5c3.4 0 6 1 6 2.3" />
      <path d="M6 15.2c0 1.3 2.6 2.3 6 2.3" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function ExternalTourIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function BlueprintLines() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.05]"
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
    </svg>
  );
}

const heroContainer: Variants = {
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
  const text = "Kitchen Showroom Tour";
  const className =
    "mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl";

  if (reduceMotion) {
    return (
      <motion.h1 variants={headingFallback} className={className}>
        {text}
      </motion.h1>
    );
  }

  const words = text.split(" ");

  return (
    <motion.h1 variants={headingWordsContainer} className={className}>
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
    </motion.h1>
  );
}

const descriptionReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const featureRow: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const featurePill: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const FEATURES = ["360° Panoramas", "Architect-Crafted", "Real Walkthroughs"];

function ShowroomHero({ reduceMotion }: { reduceMotion: boolean }) {
  const finePointer = usePrefersFinePointer();
  const enableParallax = finePointer && !reduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springOpts = { stiffness: 140, damping: 20 };
  const bgX = useSpring(useTransform(rawX, [-0.5, 0.5], [-6, 6]), springOpts);
  const bgY = useSpring(useTransform(rawY, [-0.5, 0.5], [-6, 6]), springOpts);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (!enableParallax) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    rawY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-background-elevated py-24 sm:py-32"
    >
      <motion.div
        aria-hidden="true"
        style={{ x: enableParallax ? bgX : 0, y: enableParallax ? bgY : 0 }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-[linear-gradient(100deg,#3a3f47_0%,#262a2f_45%,#141618_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.08),transparent_55%)]" />
        <BlueprintLines />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-3xl px-6 text-center sm:px-10"
      >
        <motion.span
          variants={eyebrowVariants(reduceMotion)}
          className="text-sm font-bold text-accent"
        >
          VIRTUAL EXPERIENCE
        </motion.span>

        <CinematicHeadline reduceMotion={reduceMotion} />

        <motion.p
          variants={descriptionReveal}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
        >
          Designed for architects to build and share immersive walkthroughs —
          explore true-to-scale panoramas of every layout for a richer, more
          engaging way to experience your kitchen before it&apos;s built.
        </motion.p>

        <motion.div
          variants={featureRow}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {FEATURES.map((feature) => (
            <motion.span
              key={feature}
              variants={featurePill}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/80"
            >
              <PanoramaIcon className="h-3.5 w-3.5 text-accent" />
              {feature}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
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

function TourCard({
  label,
  tourUrl,
  index,
  finePointer,
  reduceMotion,
}: ShowroomLayout & {
  index: number;
  finePointer: boolean;
  reduceMotion: boolean;
}) {
  const enablePointerFx = finePointer && !reduceMotion;
  const href = tourUrl ?? DEFAULT_TOUR_URL;
  const isExternal = /^https?:\/\//.test(href);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const imgXRaw = useMotionValue(0);
  const imgYRaw = useMotionValue(0);

  const springOpts = { stiffness: 160, damping: 20, mass: 0.5 };
  const rotateX = useSpring(rotateXRaw, springOpts);
  const rotateY = useSpring(rotateYRaw, springOpts);
  const imgX = useSpring(imgXRaw, springOpts);
  const imgY = useSpring(imgYRaw, springOpts);

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (!enablePointerFx) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateXRaw.set(relY * -3);
    rotateYRaw.set(relX * 3);
    imgXRaw.set(relX * 8);
    imgYRaw.set(relY * 8);
  }

  function handlePointerLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    imgXRaw.set(0);
    imgYRaw.set(0);
  }

  return (
    <motion.div variants={cardReveal} className="group">
      <motion.a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        aria-label={`Enter the 3D walkthrough for the ${label}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileHover={reduceMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{
          rotateX: enablePointerFx ? rotateX : 0,
          rotateY: enablePointerFx ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="relative block aspect-[5/3] w-full overflow-hidden rounded-md shadow-[0_15px_35px_-18px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5 transition-shadow duration-300 will-change-transform hover:shadow-[0_26px_50px_-16px_rgba(15,23,42,0.4)] hover:ring-slate-900/10"
      >
        <motion.div
          variants={reduceMotion ? undefined : imageMaskReveal}
          className="absolute inset-0"
        >
          <motion.div
            style={{ x: imgX, y: imgY }}
            className="absolute inset-0 overflow-hidden"
          >
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: [0, 9, -7, 0],
                      y: [0, -4, 3, 0],
                      scale: [1, 1.02, 1.012, 1],
                      transition: { duration: 17, repeat: Infinity, ease: "easeInOut" },
                    }
              }
              whileHover={
                reduceMotion
                  ? undefined
                  : { scale: 1.06, transition: { duration: 0.4, ease: "easeOut" } }
              }
              className="absolute inset-[-10px] transition-[filter] duration-[800ms] ease-out group-hover:brightness-[1.04] group-hover:contrast-[1.02]"
            >
              <Image
                src={DEFAULT_IMAGE}
                alt={label}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {!reduceMotion && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-none group-hover:translate-x-[420%] group-hover:duration-[800ms] group-hover:ease-out group-hover:transition-transform" />
          </div>
        )}

        <div className="absolute inset-0 bg-black/30 transition-all duration-500 group-hover:bg-black/50" />

        <div
          style={{ transform: "translateZ(24px)" }}
          className="pointer-events-none absolute inset-4"
        >
          <BlueprintMarks className="h-full w-full text-white/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/85 backdrop-blur-sm">
          <motion.span
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={reduceMotion ? undefined : { duration: 7, repeat: Infinity, ease: "linear" }}
            className="inline-flex"
          >
            <PanoramaIcon className="h-3.5 w-3.5" />
          </motion.span>
          360°
        </span>

        <span className="pointer-events-none absolute right-4 top-4 text-[11px] font-medium tracking-[0.15em] text-white/50">
          {String(index + 1).padStart(2, "0")} / {String(LAYOUTS.length).padStart(2, "0")}
        </span>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
          <h3 className="text-lg font-bold text-white drop-shadow-sm sm:text-xl">
            {label}
          </h3>
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold tracking-wide text-slate-900 transition-all duration-300 ${
              reduceMotion
                ? "opacity-100"
                : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
            }`}
          >
            Enter 3D Tour
            <ExternalTourIcon className="h-3 w-3" />
          </span>
        </div>
      </motion.a>
    </motion.div>
  );
}

const sectionContent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
};

const gridContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

function ShowroomGrid({ reduceMotion }: { reduceMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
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
      className="relative overflow-hidden bg-white px-6 py-20 sm:px-10 sm:py-28"
    >
      <motion.svg
        aria-hidden="true"
        style={{ y: backgroundY }}
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] text-slate-300/40"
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

      <motion.div
        variants={sectionContent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto max-w-7xl"
      >
        <motion.div
          variants={gridContainer}
          className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {LAYOUTS.map((layout, index) => (
            <TourCard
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

export default function VirtualShowroomSection() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <>
      <ShowroomHero reduceMotion={reduceMotion} />
      <ShowroomGrid reduceMotion={reduceMotion} />
    </>
  );
}
