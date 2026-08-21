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

type Finish = {
  label: string;
  description: string;
  image?: string;
};

const DEFAULT_IMAGE = "/kitchenservice.png";

const ROW_ONE: Finish[] = [
  {
    label: "Laminate Finish",
    description:
      "Durable, versatile, and budget-friendly laminate finishes offer a wide range of colors and textures, making them a practical choice for modern homes without compromising on style.",
  },
  {
    label: "Acrylic Finish",
    description:
      "High-gloss acrylic surfaces bring a sleek, contemporary shine to your kitchen, reflecting light beautifully while staying easy to clean and maintain.",
  },
  {
    label: "PU Paint Finish",
    description:
      "A smooth, richly pigmented finish that delivers a premium, seamless look, resistant to scratches and perfect for a refined, timeless kitchen.",
  },
];

const ROW_TWO: Finish[] = [
  {
    label: "Veneer Finish",
    description:
      "Natural wood veneers add warmth and organic texture, giving your kitchen an authentic, handcrafted character that laminates can't replicate.",
  },
  {
    label: "Membrane Finish",
    description:
      "Seamless PVC membrane wraps every edge and contour for a clean, moisture-resistant surface that keeps its finish looking new for years.",
  },
];

/** True only for mouse/trackpad-driven devices — gates pointer-based image parallax. */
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

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function FinishCard({
  label,
  description,
  image,
  finePointer,
  reduceMotion,
}: Finish & { finePointer: boolean; reduceMotion: boolean }) {
  const enableParallax = finePointer && !reduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 150, damping: 20, mass: 0.5 });
  const parallaxY = useSpring(rawY, { stiffness: 150, damping: 20, mass: 0.5 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enableParallax) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rawX.set(relX * 14);
    rawY.set(relY * 14);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.div
      variants={cardReveal}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-[0_15px_35px_-15px_rgba(0,0,0,0.5)] ring-1 ring-white/10 transition-shadow duration-500 will-change-transform hover:shadow-[0_30px_55px_-18px_rgba(0,0,0,0.6)] hover:ring-white/20"
    >
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ x: parallaxX, y: parallaxY }}
        className="absolute inset-0 overflow-hidden"
      >
        <div
          className={`absolute inset-[-10px] transition-[transform,filter] ease-out ${
            reduceMotion
              ? "duration-300"
              : "duration-[900ms] group-hover:scale-[1.06] group-hover:brightness-[1.05] group-hover:contrast-[1.03]"
          }`}
        >
          <Image
            src={image ?? DEFAULT_IMAGE}
            alt={label}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </motion.div>

      {!reduceMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-none group-hover:translate-x-[420%] group-hover:duration-[900ms] group-hover:ease-out group-hover:transition-transform" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/10 transition-colors duration-500 group-hover:from-black/80 group-hover:via-black/50" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-accent/0 opacity-0 transition-opacity duration-700 group-hover:to-accent/15" />

      <div className="absolute inset-0 flex flex-col px-6 py-5">
        <div className="flex items-center gap-2 transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <span className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_0_0_rgba(230,57,70,0)] transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_10px_2px_rgba(230,57,70,0.5)]" />
          <h3 className="text-xl font-bold tracking-normal text-white transition-[letter-spacing] duration-500 group-hover:tracking-tight sm:text-2xl">
            {label}
          </h3>
        </div>
        <span className="mt-2 h-px w-0 bg-white/40 transition-all duration-500 ease-out group-hover:w-12" />
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 transition-all duration-500 ease-out [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:blur-[4px] [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:blur-none sm:text-base">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

const sectionContent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.05 } },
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

const headingReveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const gridContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

const rowStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export default function KitchenRangeSection() {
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
      id="kitchen-range"
      className="relative scroll-mt-20 overflow-hidden bg-background px-6 py-20 sm:px-10 sm:py-28"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-0"
      >
        <motion.svg
          viewBox="0 0 400 400"
          className="absolute -left-20 -top-20 h-[360px] w-[360px] text-white/5"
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
          <path d="M120 200 L200 120 L280 200 L200 280 Z" />
        </motion.svg>
        <motion.svg
          viewBox="0 0 400 400"
          className="absolute -bottom-20 -right-20 h-[360px] w-[360px] text-white/5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 22, repeat: Infinity, ease: "linear" }
          }
        >
          <path d="M0 200 L200 0 L400 200 L200 400 Z" />
          <path d="M60 200 L200 60 L340 200 L200 340 Z" />
          <path d="M120 200 L200 120 L280 200 L200 280 Z" />
        </motion.svg>
      </motion.div>

      <motion.div
        variants={sectionContent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto max-w-7xl"
      >
        <motion.div variants={headingGroup} className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <motion.span
              variants={eyebrowLabel}
              className="text-sm font-bold tracking-[0.2em] text-accent"
            >
              KITCHEN FINISHES
            </motion.span>
            <motion.span
              variants={lineReveal}
              style={{ transformOrigin: "left" }}
              className="h-px w-16 bg-accent/50"
            />
          </div>
          <motion.h2
            variants={headingReveal}
            className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
          >
            Explore Our Kitchen Range
          </motion.h2>
        </motion.div>

        <motion.div variants={gridContainer} className="mt-14">
          <motion.div
            variants={rowStagger}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {ROW_ONE.map((finish) => (
              <FinishCard
                key={finish.label}
                {...finish}
                finePointer={finePointer}
                reduceMotion={reduceMotion}
              />
            ))}
          </motion.div>

          <motion.div
            variants={rowStagger}
            className="mt-6 flex flex-col gap-6 sm:flex-row sm:justify-center"
          >
            {ROW_TWO.map((finish) => (
              <div
                key={finish.label}
                className="sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]"
              >
                <FinishCard
                  {...finish}
                  finePointer={finePointer}
                  reduceMotion={reduceMotion}
                />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
