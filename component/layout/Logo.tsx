"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import { useState, type PointerEvent } from "react";

/** True only for mouse/trackpad-driven devices — gates the magnetic hover pull. */
function usePrefersFinePointer() {
  const [finePointer] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
  return finePointer;
}

const blueprintGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const draftLine: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: [0, 1, 1, 0],
    transition: {
      pathLength: { duration: 0.6, ease: "easeInOut" },
      opacity: { duration: 1.7, times: [0, 0.32, 0.72, 1], ease: "easeInOut" },
    },
  },
};

const markReveal: Variants = {
  hidden: { opacity: 0, scale: 0.92, filter: "blur(6px)" },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.35 },
  },
};

export default function Logo({ className = "" }: { className?: string }) {
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();
  const enableMagnetic = finePointer && !reduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springOpts = { stiffness: 220, damping: 16, mass: 0.4 };
  const springX = useSpring(rawX, springOpts);
  const springY = useSpring(rawY, springOpts);

  function handlePointerMove(event: PointerEvent<HTMLSpanElement>) {
    if (!enableMagnetic) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 6);
    rawY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 4);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  if (reduceMotion) {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <Image
          src="/logo.png"
          alt="Armanaa"
          width={477}
          height={60}
          priority
          className="h-7 w-auto"
        />
      </span>
    );
  }

  return (
    <motion.span
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      className={`relative inline-flex items-center ${className}`}
    >
      <motion.svg
        aria-hidden="true"
        variants={blueprintGroup}
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-3 -inset-y-2.5 text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeLinecap="round"
      >
        <motion.path variants={draftLine} d="M2 2v7M2 2h11" />
        <motion.path variants={draftLine} d="M98 2v7M98 2h-11" />
        <motion.path variants={draftLine} d="M2 38v-7M2 38h11" />
        <motion.path variants={draftLine} d="M98 38v-7M98 38h-11" />
        <motion.path
          variants={draftLine}
          d="M4 20h92"
          strokeOpacity="0.4"
          strokeDasharray="1 2.6"
        />
      </motion.svg>

      <motion.span
        variants={markReveal}
        style={{ x: springX, y: springY }}
        className="relative inline-flex overflow-hidden"
      >
        <Image
          src="/logo.png"
          alt="Armanaa"
          width={477}
          height={60}
          priority
          className="h-7 w-auto"
        />
      </motion.span>
    </motion.span>
  );
}
