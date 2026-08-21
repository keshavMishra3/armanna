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
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const DreamKitchenScene3D = dynamic(() => import("./DreamKitchenScene3D"), {
  ssr: false,
});

/** True only for mouse/trackpad-driven devices — gates tilt, magnetic CTA, and the 3D scene. */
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

function useWebGLSupported() {
  const [supported] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      return Boolean(gl);
    } catch {
      return false;
    }
  });

  return supported;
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

function CornerMarks({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M4 16V4h12" />
      <path d="M84 4h12v12" />
      <path d="M96 84v12H84" />
      <path d="M16 96H4V84" />
    </svg>
  );
}

function BlueprintBackdrop({
  x,
  y,
}: {
  x: ReturnType<typeof useMotionValue<number>>;
  y: ReturnType<typeof useMotionValue<number>>;
}) {
  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 0.07, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      style={{ x, y }}
      viewBox="0 0 500 600"
      className="pointer-events-none absolute inset-y-0 left-0 h-full w-[60%] text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path d="M40 600V120l90-60 90 60v480" />
      <path d="M130 60v540" />
      <path d="M60 180h60M60 260h60M60 340h60M60 420h60M60 500h60" />
      <path d="M160 180h60M160 260h60M160 340h60M160 420h60M160 500h60" />
      <path d="M260 600V80l100-60 100 60v520" />
      <path d="M360 20v580" />
      <path d="M290 160h60M290 260h60M290 360h60M290 460h60" />
      <path d="M390 160h60M390 260h60M390 360h60M390 460h60" />
    </motion.svg>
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
      href="#contact"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative mt-10 inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent px-8 py-4 text-sm font-bold tracking-widest text-white shadow-md transition-[background-color,color,box-shadow] duration-300 will-change-transform hover:bg-white hover:text-accent hover:shadow-lg"
    >
      BOOK NOW
      <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
    </motion.a>
  );
}

function ImagePanel({
  ctaHovered,
  reduceMotion,
}: {
  ctaHovered: boolean;
  reduceMotion: boolean;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const finePointer = usePrefersFinePointer();
  const webglSupported = useWebGLSupported();
  const show3D = finePointer && !reduceMotion && webglSupported;
  const enableTilt = finePointer && !reduceMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const scrollY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-15, 15]
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    stiffness: 170,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    stiffness: 170,
    damping: 20,
  });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enableTilt) return;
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
      ref={sectionRef}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.35 }}
      style={{ perspective: 1200, y: scrollY }}
      className="relative h-full w-full"
    >
      <div
        style={{ transform: "translateZ(-10px)" }}
        className={`pointer-events-none absolute -inset-8 rounded-full bg-accent/15 blur-3xl transition-opacity duration-500 ${
          ctaHovered ? "opacity-100" : "opacity-60"
        }`}
      />

      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        animate={
          reduceMotion
            ? undefined
            : { scale: ctaHovered ? 1.01 : 1 }
        }
        whileHover={reduceMotion ? undefined : { scale: 1.025, z: 10 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{
          rotateX: enableTilt ? rotateX : 0,
          rotateY: enableTilt ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_30px_70px_-20px_rgba(0,0,0,0.6)] transition-shadow duration-300 will-change-transform hover:shadow-[0_45px_90px_-20px_rgba(0,0,0,0.7)] lg:aspect-auto lg:h-[560px]"
      >
        {show3D && (
          <div className="pointer-events-none absolute inset-0 opacity-80">
            <DreamKitchenScene3D />
          </div>
        )}

        <Image
          src="/dream.png"
          alt="Your dream kitchen"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />

        {!reduceMotion && (
          <>
            <motion.div
              initial={{ x: "-150%" }}
              whileInView={{ x: "150%" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
            />
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-none group-hover:translate-x-[420%] group-hover:duration-[800ms] group-hover:ease-out group-hover:transition-transform" />
            </div>
          </>
        )}
      </motion.div>

      <div
        style={{ transform: "translateZ(5px)" }}
        className="pointer-events-none absolute inset-3 text-white/40"
      >
        <motion.div
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: "easeInOut", delay: 0.5 }}
        >
          <CornerMarks className="absolute left-0 top-0 h-6 w-6" />
          <CornerMarks className="absolute right-0 top-0 h-6 w-6 -scale-x-100" />
          <CornerMarks className="absolute bottom-0 left-0 h-6 w-6 -scale-y-100" />
          <CornerMarks className="absolute bottom-0 right-0 h-6 w-6 -scale-x-100 -scale-y-100" />
        </motion.div>
      </div>
    </motion.div>
  );
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function DreamKitchenCtaSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const [ctaHovered, setCtaHovered] = useState(false);

  const blueprintX = useMotionValue(0);
  const blueprintY = useMotionValue(0);
  const blueprintSpringX = useSpring(blueprintX, { stiffness: 120, damping: 20 });
  const blueprintSpringY = useSpring(blueprintY, { stiffness: 120, damping: 20 });

  function handleGridPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
    blueprintX.set(relX * -6);
    blueprintY.set(relY * -4);
  }

  function handleGridPointerLeave() {
    blueprintX.set(0);
    blueprintY.set(0);
  }

  return (
    <section
      id="dream-kitchen-cta"
      className="relative scroll-mt-20 overflow-hidden bg-background-elevated px-6 py-20 sm:px-10 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(230,57,70,0.06),transparent_60%)]" />

      <BlueprintBackdrop x={blueprintSpringX} y={blueprintSpringY} />

      <div
        onPointerMove={handleGridPointerMove}
        onPointerLeave={handleGridPointerLeave}
        className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2"
      >
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Your <span className="text-accent">dream kitchen</span> is just a
            click away
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-sm text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Book a free* design consultation with our experts now
          </motion.p>

          <motion.div
            variants={fadeUp}
            onHoverStart={() => setCtaHovered(true)}
            onHoverEnd={() => setCtaHovered(false)}
            className="inline-block"
          >
            <MagneticBookNowButton reduceMotion={reduceMotion} />
          </motion.div>
        </motion.div>

        <ImagePanel ctaHovered={ctaHovered} reduceMotion={reduceMotion} />
      </div>
    </section>
  );
}
