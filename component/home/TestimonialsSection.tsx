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
import { useEffect, useRef, useState, type PointerEvent } from "react";

const TestimonialsScene3D = dynamic(() => import("./TestimonialsScene3D"), {
  ssr: false,
});

type Testimonial = {
  quote: string;
  name: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Armanaa Kitchens made the entire kitchen renovation experience into a simple, holistic and integrated exercise. We could get the design, budgeting and execution, all in one places. We loved the range. Our kitchen looks exactly the same as discussed with them.",
    name: "Swaroop & Krishna",
  },
  {
    quote:
      "Armanaa Kitchens transformed our kitchen into a modern marvel. The informative design session with their experts made the entire process seamless, from planning to installation. The diverse range of kitchen cabinet finishes showcased at their showroom assured us of an A-one kitchen design. Highly recommended for a hassle-free and impressive kitchen upgrade!",
    name: "Deepak & Parul Sharma",
  },
];

/** True only for mouse/trackpad-driven devices — gates card tilt and the 3D scene. */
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

function CoupleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="15" cy="14" r="5" />
      <path d="M6 32c0-5.5 4-9 9-9s9 3.5 9 9" />
      <circle cx="27" cy="15" r="4.4" />
      <path d="M20 32c.6-4.6 4-7.6 8-7.6s7.4 3 8 7.6" />
    </svg>
  );
}

function QuoteMark() {
  return (
    <span
      aria-hidden="true"
      className="font-serif text-6xl italic leading-none text-accent"
    >
      &ldquo;
    </span>
  );
}

const cardReveal: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

function contentVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } };
  }
  return {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };
}

function quoteMarkVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 1, scale: 1, rotate: 0 }, show: { opacity: 1, scale: 1, rotate: 0 } };
  }
  return {
    hidden: { opacity: 0, scale: 0.7, rotate: -8 },
    show: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };
}

const quoteTextReveal: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const customerReveal: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

function TestimonialCard({
  quote,
  name,
  index,
  finePointer,
  reduceMotion,
}: Testimonial & { index: number; finePointer: boolean; reduceMotion: boolean }) {
  const enableTilt = finePointer && !reduceMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const baseRotateY = index === 0 ? 2 : -2;
  const baseRotateX = index === 0 ? -1 : 1;
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [3, -3]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-3, 3]), {
    stiffness: 180,
    damping: 22,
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
      variants={cardReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        variants={contentVariants(reduceMotion)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileHover={reduceMotion ? undefined : { scale: 1.015, y: -4 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{
          rotateX: enableTilt ? rotateX : baseRotateX * (reduceMotion ? 0 : 1),
          rotateY: enableTilt ? rotateY : baseRotateY * (reduceMotion ? 0 : 1),
          transformStyle: "preserve-3d",
        }}
        className="group relative rounded-lg bg-background-elevated p-8 shadow-[0_20px_45px_-20px_rgba(0,0,0,0.5)] transition-shadow duration-300 will-change-transform hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.65)] sm:p-10"
      >
        <motion.div variants={quoteMarkVariants(reduceMotion)}>
          <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">
            <QuoteMark />
          </span>
        </motion.div>

        <motion.p
          variants={quoteTextReveal}
          className="mt-2 text-base italic leading-relaxed text-white/85 sm:text-lg"
        >
          {quote}
        </motion.p>

        <motion.div variants={customerReveal} className="mt-8 flex items-center gap-4">
          <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8a7358_0%,#4a3d2c_100%)] text-white/80 transition-all duration-300 group-hover:scale-105 group-hover:text-white/95 group-hover:brightness-110">
            <span className="pointer-events-none absolute inset-0 scale-90 rounded-full border border-white/0 opacity-0 transition-all duration-300 group-hover:scale-110 group-hover:border-white/20 group-hover:opacity-100" />
            <CoupleIcon className="relative h-7 w-7 transition-transform duration-300 group-hover:translate-x-px" />
          </span>
          <span className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-white">
            {name}
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function shapeVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return {
      hidden: { pathLength: 1, opacity: 1 },
      show: { pathLength: 1, opacity: 1 },
    };
  }
  return {
    hidden: { pathLength: 0, opacity: 0 },
    show: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.6, ease: "easeInOut" },
    },
  };
}

const stripContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

function KitchenIconStrip({ reduceMotion }: { reduceMotion: boolean }) {
  const shape = shapeVariants(reduceMotion);
  return (
    <motion.svg
      variants={stripContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      viewBox="0 0 800 90"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[90px] w-full text-slate-200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <motion.rect variants={shape} x="20" y="10" width="50" height="40" rx="3" />
      <motion.path variants={shape} d="M45 10V0M35 50c0 8 20 8 20 0" />
      <motion.path variants={shape} d="M130 55c0-16 10-28 22-28s22 12 22 28" />
      <motion.rect variants={shape} x="130" y="55" width="44" height="6" />
      <motion.ellipse variants={shape} cx="240" cy="45" rx="20" ry="10" />
      <motion.path variants={shape} d="M240 35v-14M232 21h16" />
      <motion.rect variants={shape} x="330" y="30" width="60" height="26" rx="4" />
      <motion.circle variants={shape} cx="342" cy="43" r="4" />
      <motion.circle variants={shape} cx="360" cy="43" r="4" />
      <motion.circle variants={shape} cx="378" cy="43" r="4" />
      <motion.path variants={shape} d="M460 20v36M478 20v36M496 20l-6 20 6 16" />
      <motion.rect variants={shape} x="560" y="20" width="60" height="42" rx="4" />
      <motion.rect variants={shape} x="568" y="28" width="44" height="20" rx="2" />
      <motion.circle variants={shape} cx="608" cy="55" r="2" />
    </motion.svg>
  );
}

const headingReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.08 },
  },
};

const lineReveal: Variants = {
  hidden: { width: 0 },
  show: { width: 50, transition: { duration: 0.4, ease: "easeOut", delay: 0.35 } },
};

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();
  const webglSupported = useWebGLSupported();
  const show3D = finePointer && !reduceMotion && webglSupported;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const stripY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-20, 20]
  );

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative scroll-mt-20 overflow-hidden bg-white px-6 py-20 sm:px-10 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(230,57,70,0.04),transparent_55%)]" />

      {show3D && (
        <div className="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-[420px] max-w-6xl opacity-70">
          <TestimonialsScene3D />
        </div>
      )}

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-sm font-bold tracking-[0.2em] text-accent"
          >
            OUR CLIENTS
          </motion.span>

          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={headingReveal}
            className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl"
          >
            Client Experiences That Reflect Our Commitment To Excellence
          </motion.h2>

          <motion.span
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={lineReveal}
            className="mx-auto mt-4 block h-px bg-accent/50"
          />
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              index={index}
              finePointer={finePointer}
              reduceMotion={reduceMotion}
              {...testimonial}
            />
          ))}
        </div>
      </div>

      <motion.div style={{ y: stripY }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[90px]">
        <KitchenIconStrip reduceMotion={reduceMotion} />
      </motion.div>
    </section>
  );
}
