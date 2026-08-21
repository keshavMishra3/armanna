"use client";

import {
  AnimatePresence,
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

type Slide = {
  number: string;
  heading: string;
  subtext: string;
};

const SLIDES: Slide[] = [
  {
    number: "01",
    heading: "Timeless Design, Modern Living",
    subtext:
      "Every space we create blends elegance with everyday functionality, tailored to how you live.",
  },
  {
    number: "02",
    heading: "Designing Homes, Defining Lifestyles",
    subtext:
      "Kitchens should be designed around what’s truly important, family, food and life.",
  },
  {
    number: "03",
    heading: "Crafted With Precision, Delivered With Care",
    subtext:
      "From first sketch to final install, our team brings your vision to life with meticulous attention to detail.",
  },
];

const SLIDE_DURATION = 6000;

/** True only for mouse/trackpad-driven devices — gates 3D tilt and pointer parallax. */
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

function BlueprintCorners({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 16V4h12" />
      <path d="M84 4h12v12" />
      <path d="M96 84v12H84" />
      <path d="M16 96H4V84" />
    </svg>
  );
}

function SlideDot({
  active,
  onClick,
  label,
  reduceMotion,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  reduceMotion: boolean;
}) {
  const circumference = 2 * Math.PI * 8;

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="relative flex h-5 w-5 items-center justify-center"
    >
      {active && !reduceMotion && (
        <svg viewBox="0 0 20 20" className="absolute inset-0 h-5 w-5 -rotate-90 text-white">
          <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
          <motion.circle
            cx="10"
            cy="10"
            r="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
          />
        </svg>
      )}
      <span
        className={`rounded-full transition-all duration-300 ${
          active ? "h-2 w-2 bg-white" : "h-1.5 w-1.5 bg-white/50 hover:bg-white/80"
        }`}
      />
    </button>
  );
}

const contentVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.05 },
  },
  exit: { opacity: 0, y: -24, transition: { duration: 0.4, ease: "easeOut" } },
};

const headingWordsContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const wordReveal: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const headingFallback: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const descriptionReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const ctaReveal: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

function SlideHeading({ text, reduceMotion }: { text: string; reduceMotion: boolean }) {
  const className =
    "text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl";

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
          <span key={word + index}>
            <span className="inline-block overflow-hidden pb-1">
              <motion.span variants={wordReveal} className="inline-block">
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </motion.h1>
  );
}

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();
  const enableParallax = finePointer && !reduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springOpts = { stiffness: 160, damping: 22 };
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [1.5, -1.5]), springOpts);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-2, 2]), springOpts);
  const blueprintParallaxX = useSpring(useTransform(rawX, [-0.5, 0.5], [6, -6]), springOpts);
  const blueprintParallaxY = useSpring(useTransform(rawY, [-0.5, 0.5], [4, -4]), springOpts);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollImageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 120]
  );
  const scrollContentY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 60]
  );
  const scrollContentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enableParallax) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    rawY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [index]);

  const slide = SLIDES[index];

  return (
    <section
      ref={sectionRef}
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-background-elevated"
      style={{ perspective: 1400 }}
    >
      <motion.div style={{ y: scrollImageY }} className="absolute inset-0">
        <motion.div
          style={{
            rotateX: enableParallax ? rotateX : 0,
            rotateY: enableParallax ? rotateY : 0,
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-0 overflow-hidden will-change-transform"
        >
          <motion.div
            key={slide.number}
            initial={{ scale: 1, x: 0 }}
            animate={reduceMotion ? { scale: 1, x: 0 } : { scale: 1.05, x: -10 }}
            transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
            className="absolute inset-0"
          >
            <Image
              src="/banner1.jpg"
              alt="Armanaa Interiors"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>

          {!reduceMotion && (
            <motion.div
              key={`${slide.number}-shimmer`}
              initial={{ x: "-150%" }}
              animate={{ x: "150%" }}
              transition={{ duration: 1.4, ease: "easeInOut", delay: 0.3 }}
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/10" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(224,149,74,0.08),transparent_55%)]" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{
          x: enableParallax ? blueprintParallaxX : 0,
          y: enableParallax ? blueprintParallaxY : 0,
        }}
        className="pointer-events-none absolute inset-4 text-white/25 sm:inset-6"
      >
        <BlueprintCorners className="absolute left-0 top-0 h-6 w-6" />
        <BlueprintCorners className="absolute right-0 top-0 h-6 w-6 -scale-x-100" />
        <BlueprintCorners className="absolute bottom-0 left-0 h-6 w-6 -scale-y-100" />
        <BlueprintCorners className="absolute bottom-0 right-0 h-6 w-6 -scale-x-100 -scale-y-100" />
      </motion.div>

      <motion.div
        style={{ y: scrollContentY, opacity: scrollContentOpacity }}
        className="relative flex h-full items-center px-6 sm:px-12 lg:px-16"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${slide.number}-content`}
            variants={contentVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="max-w-xl"
          >
            <SlideHeading text={slide.heading} reduceMotion={reduceMotion} />

            <motion.p
              variants={descriptionReveal}
              className="mt-6 text-base leading-relaxed text-white/70 sm:text-lg"
            >
              {slide.subtext}
            </motion.p>

            <motion.a
              variants={ctaReveal}
              href="#about"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold tracking-widest text-slate-900 transition-colors duration-300 hover:bg-accent hover:text-white"
            >
              KNOW MORE
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white sm:left-8">
        <span className="h-px w-8 bg-white/60" />
        <span className="text-sm font-bold tracking-widest">{slide.number}</span>
      </div>

      <div className="absolute bottom-6 right-6 flex items-center gap-3 sm:right-8">
        {SLIDES.map((item, i) => (
          <SlideDot
            key={item.number}
            active={i === index}
            onClick={() => setIndex(i)}
            label={`Go to slide ${i + 1}`}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </section>
  );
}
