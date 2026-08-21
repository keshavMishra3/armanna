"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";

type Step = {
  title: string;
};

const STEPS: Step[] = [
  { title: "Provide your requirements & approx size to our team." },
  { title: "Approve an approximate estimate & home visit." },
  { title: "Our team takes exact dimensions at your home." },
  { title: "Discuss & approve design & cost." },
  { title: "Production start & finish in about 3-4 weeks." },
  { title: "Our team will take 1-2 week for installation." },
  { title: "Celebrate the new Modular Kitchen in your home." },
];

const ROW_ONE = STEPS.slice(0, 4);
const ROW_TWO = STEPS.slice(4);

/** True only for mouse/trackpad-driven devices — gates card 3D tilt. */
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

function CornerMarks({ className = "" }: { className?: string }) {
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
      <path d="M4 14V4h10" />
      <path d="M86 4h10v10" />
      <path d="M96 86v10H86" />
      <path d="M14 96H4V86" />
    </svg>
  );
}

const contentVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

function headingVariants(reduceMotion: boolean): Variants {
  return reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 18, clipPath: "inset(0 0 100% 0)" },
        show: {
          opacity: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          transition: { duration: 0.6, ease: "easeOut" },
        },
      };
}

const rowStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

function cardReveal(reduceMotion: boolean): Variants {
  return reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: 18, scale: 0.96 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { type: "spring", stiffness: 220, damping: 22 },
        },
      };
}

/** Horizontal architectural path: fills with scroll, with a slow traveling shimmer. */
function ConnectingLine({
  fill,
  reduceMotion,
}: {
  fill: MotionValue<number>;
  reduceMotion: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 overflow-visible">
      <div className="absolute inset-0 bg-slate-300/70" />
      <motion.div
        style={{ scaleX: fill, transformOrigin: "left" }}
        className="absolute inset-0 bg-accent shadow-[0_0_8px_1px_rgba(230,57,70,0.45)]"
      />
      {!reduceMotion && (
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "100%"] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div className="absolute left-0 top-1/2 h-2 w-10 -translate-y-1/2 rounded-full bg-white/90 blur-[3px]" />
          </motion.div>
        </div>
      )}
    </div>
  );
}

function ProcessCard({
  title,
  index,
  total,
  scrollYProgress,
  finePointer,
  reduceMotion,
}: {
  title: string;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  finePointer: boolean;
  reduceMotion: boolean;
}) {
  const enableFx = finePointer && !reduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltSpring = { stiffness: 180, damping: 20 };
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [5, -5]), tiltSpring);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-5, 5]), tiltSpring);
  const shadowX = useTransform(rotateY, (value) => value * -1.6);
  const shadowY = useTransform(rotateX, (value) => value * 1.6);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enableFx) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    rawY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  const activeProgress = useTransform(
    scrollYProgress,
    [index / total, index / total + 0.12],
    [0, 1]
  );
  const activeLift = useTransform(activeProgress, [0, 1], reduceMotion ? [0, 0] : [0, -4]);
  const badgeScale = useTransform(activeProgress, [0, 1], [1, 1.08]);

  return (
    <motion.div variants={cardReveal(reduceMotion)} style={{ perspective: 900 }} className="relative">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileHover={reduceMotion ? undefined : { scale: 1.015 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{
          rotateX: enableFx ? rotateX : 0,
          rotateY: enableFx ? rotateY : 0,
          y: activeLift,
          transformStyle: "preserve-3d",
        }}
        className="peer group relative overflow-hidden rounded-lg border border-slate-200 bg-white p-4 shadow-[0_10px_25px_-16px_rgba(15,23,42,0.35)] transition-shadow duration-300 will-change-transform hover:shadow-[0_18px_34px_-14px_rgba(15,23,42,0.4)]"
      >
        <motion.span
          aria-hidden="true"
          style={{ opacity: activeProgress }}
          className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-accent/50"
        />

        <div style={{ transform: "translateZ(20px)" }} className="relative">
          <motion.span
            style={{ scale: badgeScale }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#a11d27] text-xs font-bold text-white shadow-[0_8px_16px_-8px_rgba(161,29,39,0.6)]"
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>
          <span className="mt-2.5 block h-px w-6 bg-accent/50" />
          <p className="mt-2.5 text-[13px] leading-snug text-slate-700 sm:text-sm">
            {title}
          </p>
        </div>

        <div
          style={{ transform: "translateZ(30px)" }}
          className="pointer-events-none absolute right-2 top-2 text-slate-900/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <CornerMarks className="h-4 w-4" />
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ x: enableFx ? shadowX : 0, y: enableFx ? shadowY : 0 }}
        className="pointer-events-none absolute inset-1 -z-10 rounded-lg bg-slate-900/10 opacity-0 blur-md transition-opacity duration-300 peer-hover:opacity-100"
      />
    </motion.div>
  );
}

function ProcessRow({
  steps,
  startIndex,
  total,
  columns,
  fill,
  scrollYProgress,
  finePointer,
  reduceMotion,
  className = "",
}: {
  steps: Step[];
  startIndex: number;
  total: number;
  columns: number;
  fill: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
  finePointer: boolean;
  reduceMotion: boolean;
  className?: string;
}) {
  const gridClass = columns === 4 ? "grid-cols-4" : "grid-cols-3";

  return (
    <div className={className}>
      <div className="relative h-5">
        <ConnectingLine fill={fill} reduceMotion={reduceMotion} />
        <div className={`absolute inset-x-0 top-full grid ${gridClass} gap-6`}>
          {steps.map((step) => (
            <span key={step.title} className="mx-auto h-3 w-px bg-slate-300/80" />
          ))}
        </div>
      </div>

      <motion.div
        variants={rowStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className={`mt-3 grid ${gridClass} gap-6`}
      >
        {steps.map((step, i) => (
          <ProcessCard
            key={step.title}
            title={step.title}
            index={startIndex + i}
            total={total}
            scrollYProgress={scrollYProgress}
            finePointer={finePointer}
            reduceMotion={reduceMotion}
          />
        ))}
      </motion.div>
    </div>
  );
}

function MobileStepRow({
  step,
  index,
  reduceMotion,
}: {
  step: Step;
  index: number;
  reduceMotion: boolean;
}) {
  return (
    <motion.li
      variants={
        reduceMotion
          ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
          : {
              hidden: { opacity: 0, x: -14 },
              show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
            }
      }
      className="relative flex items-start gap-4"
    >
      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#a11d27] text-xs font-bold text-white shadow-[0_8px_16px_-8px_rgba(161,29,39,0.6)]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{step.title}</p>
    </motion.li>
  );
}

export default function DeliveryTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.35"],
  });

  const rowSplit = ROW_ONE.length / STEPS.length;
  const rowOneFill = useTransform(scrollYProgress, [0, rowSplit], reduceMotion ? [1, 1] : [0, 1]);
  const rowTwoFill = useTransform(scrollYProgress, [rowSplit, 1], reduceMotion ? [1, 1] : [0, 1]);
  const mobileLineFill = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="delivery-timeline"
      className="relative overflow-hidden bg-slate-100 px-6 py-14 sm:px-10 lg:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <svg className="absolute inset-0 h-full w-full text-slate-900/[0.03]">
          <defs>
            <pattern id="timeline-grid" width="52" height="52" patternUnits="userSpaceOnUse">
              <path d="M52 0H0V52" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#timeline-grid)" />
        </svg>

        <motion.div
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={reduceMotion ? undefined : { duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -left-28 -bottom-28 h-[320px] w-[320px] rounded-full border border-slate-300/60"
        >
          <span className="absolute inset-8 rounded-full border border-dashed border-accent/20" />
        </motion.div>

        <span
          aria-hidden="true"
          className="absolute right-6 top-6 select-none text-6xl font-black tracking-tight text-slate-900/[0.035] sm:text-7xl"
        >
          01 &rarr; 07
        </span>
      </div>

      <motion.div
        variants={contentVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto max-w-6xl"
      >
        <motion.div variants={headingVariants(reduceMotion)} className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-[0.2em] text-accent">
              OUR PROCESS
            </span>
            <span className="h-px w-16 bg-accent/50" />
          </div>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            <span className="block">Your Kitchen will be delivered</span>
            <span className="block">
              in <span className="text-accent">3&ndash;4 weeks</span>
            </span>
          </h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            A streamlined path from first conversation to move-in day.
          </p>
        </motion.div>

        {/* Desktop: two-row architectural journey */}
        <div className="mt-12 hidden rounded-2xl border border-slate-200 bg-white/70 p-8 shadow-[0_20px_45px_-30px_rgba(15,23,42,0.35)] backdrop-blur-sm lg:block">
          <ProcessRow
            steps={ROW_ONE}
            startIndex={0}
            total={STEPS.length}
            columns={4}
            fill={rowOneFill}
            scrollYProgress={scrollYProgress}
            finePointer={finePointer}
            reduceMotion={reduceMotion}
          />
          <ProcessRow
            steps={ROW_TWO}
            startIndex={4}
            total={STEPS.length}
            columns={3}
            fill={rowTwoFill}
            scrollYProgress={scrollYProgress}
            finePointer={finePointer}
            reduceMotion={reduceMotion}
            className="mx-auto mt-10 max-w-[76%]"
          />
        </div>

        {/* Tablet: compact 2-column grid */}
        <motion.div
          variants={rowStagger}
          className="mt-12 hidden grid-cols-2 gap-x-8 gap-y-10 sm:grid md:grid lg:hidden"
        >
          {STEPS.map((step, index) => (
            <ProcessCard
              key={step.title}
              title={step.title}
              index={index}
              total={STEPS.length}
              scrollYProgress={scrollYProgress}
              finePointer={finePointer}
              reduceMotion={reduceMotion}
            />
          ))}
        </motion.div>

        {/* Mobile: compact vertical timeline */}
        <div className="relative mt-10 pl-1 sm:hidden">
          <div className="absolute left-[17px] top-1 bottom-1 w-px bg-slate-300/80" />
          <motion.div
            style={{ scaleY: mobileLineFill, transformOrigin: "top" }}
            className="absolute left-[17px] top-1 bottom-1 w-px bg-accent"
          />
          <motion.ol variants={rowStagger} className="space-y-6">
            {STEPS.map((step, index) => (
              <MobileStepRow key={step.title} step={step} index={index} reduceMotion={reduceMotion} />
            ))}
          </motion.ol>
        </div>
      </motion.div>
    </section>
  );
}
