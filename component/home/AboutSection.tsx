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

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/** True only for mouse/trackpad-driven devices — gates pointer-based 3D/magnetic effects. */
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

function FloatingDecoration({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute -right-5 -top-5 z-10 hidden h-24 w-24 items-center justify-center rounded-full border border-slate-900/10 bg-white/80 shadow-[0_8px_25px_-10px_rgba(15,23,42,0.25)] backdrop-blur-sm sm:flex lg:-right-8 lg:-top-8"
      animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
      transition={
        reduceMotion
          ? undefined
          : { duration: 7, repeat: Infinity, ease: "easeInOut" }
      }
    >
      <motion.span
        aria-hidden="true"
        className="absolute h-[70px] w-[70px] rounded-full border border-dashed border-accent/30"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 24, repeat: Infinity, ease: "linear" }
        }
      />
      <span className="text-center text-[9px] font-bold uppercase leading-tight tracking-[0.18em] text-slate-900/60">
        Interior
        <br />
        Design
      </span>
    </motion.div>
  );
}

function ImagePanel() {
  const shouldReduceMotion = useReducedMotion();
  const finePointer = usePrefersFinePointer();
  const enablePointerTilt = finePointer && !shouldReduceMotion;

  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });
  const imageParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-12, 12]
  );
  const frameParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-22, 22]
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 160,
    damping: 20,
    mass: 0.6,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 160,
    damping: 20,
    mass: 0.6,
  });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enablePointerTilt) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left) / bounds.width - 0.5);
    y.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={panelRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.85, ease: "easeOut" }}
      style={{ perspective: 1200 }}
      className="relative"
    >
      <motion.div
        aria-hidden="true"
        className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 18, -8, 0], y: [0, -12, 8, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-12 -right-8 h-60 w-60 rounded-full bg-accent-warm/10 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -14, 10, 0], y: [0, 10, -8, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 17, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <motion.div
        aria-hidden="true"
        style={{ y: frameParallaxY }}
        className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl border border-slate-900/10 sm:block lg:-bottom-6 lg:-right-6"
      />

      <FloatingDecoration reduceMotion={Boolean(shouldReduceMotion)} />

      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX: enablePointerTilt ? rotateX : 0,
          rotateY: enablePointerTilt ? rotateY : 0,
          y: imageParallaxY,
          transformStyle: "preserve-3d",
        }}
        className="group relative aspect-[4/3] w-full origin-center overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgba(15,23,42,0.35)] transition-shadow duration-300 will-change-transform hover:shadow-[0_40px_80px_-20px_rgba(15,23,42,0.45)]"
      >
        <div className="absolute inset-0 transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.02] group-hover:brightness-[1.03] group-hover:contrast-[1.02]">
          <Image
            src="/about.png"
            alt="Armanaa Interiors kitchen"
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            priority
            className="object-cover"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15" />

        <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="flex w-full items-center justify-between p-5">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-white">
              Armanaa Interiors
            </span>
            <ArrowIcon className="h-4 w-4 text-white/90" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MagneticButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();
  const finePointer = usePrefersFinePointer();
  const enableMagnetic = finePointer && !shouldReduceMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.4 });

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (!enableMagnetic) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (bounds.left + bounds.width / 2);
    const relY = event.clientY - (bounds.top + bounds.height / 2);
    x.set(clamp(relX * 0.25, -6, 6));
    y.set(clamp(relY * 0.25, -6, 6));
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-slate-900 px-7 py-3.5 text-xs font-bold tracking-widest text-white shadow-md transition-[background-color,box-shadow] duration-300 will-change-transform hover:bg-accent hover:shadow-lg"
    >
      {children}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
    </motion.a>
  );
}

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.13, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const lineReveal: Variants = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.1 },
  },
};

const paragraphReveal: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const headingContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const wordReveal: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function AnimatedHeading({
  text,
  className,
  reduceMotion,
}: {
  text: string;
  className?: string;
  reduceMotion: boolean;
}) {
  if (reduceMotion) {
    return (
      <motion.h2 variants={item} className={className}>
        {text}
      </motion.h2>
    );
  }

  const words = text.split(" ");

  return (
    <motion.h2 variants={headingContainer} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={word + index} className="inline-block overflow-hidden pb-1">
            <motion.span variants={wordReveal} className="inline-block">
              {word}
              {index < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </motion.h2>
  );
}

export default function AboutSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="about"
      className="scroll-mt-20 overflow-hidden bg-white px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20 xl:gap-24">
        <ImagePanel />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="lg:pl-2 lg:pt-8"
        >
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-[0.2em] text-accent">
              ABOUT US
            </span>
            <motion.span
              variants={lineReveal}
              style={{ transformOrigin: "left" }}
              className="h-px w-16 bg-accent/50"
            />
          </motion.div>

          <AnimatedHeading
            text="Where Design Meets Functionality"
            reduceMotion={shouldReduceMotion}
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl"
          />

          <motion.p
            variants={paragraphReveal}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            At <span className="font-semibold text-slate-900">Armanaa Interiors</span>,
            we believe exceptional design is more than just aesthetics&mdash;it
            is about crafting spaces that inspire, comfort, and truly reflect
            your lifestyle. With an uncompromising eye for detail and a
            dedication to excellence, we transform everyday interiors into
            refined, timeless experiences.
          </motion.p>

          <motion.div variants={item} className="mt-9">
            <MagneticButton href="#services">
              CONTINUE READING
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
