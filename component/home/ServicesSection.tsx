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
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

type Service = {
  title: string;
  description: string;
  Icon: (props: { className?: string }) => React.ReactElement;
};

function WardrobeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="6" width="32" height="36" rx="2" />
      <path d="M24 6v36" />
      <circle cx="20" cy="24" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="28" cy="24" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function KitchenIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="20" width="36" height="18" rx="2" />
      <path d="M6 28h36" />
      <path d="M18 12c0-3 2-5 6-5s6 2 6 5" />
      <path d="M24 7v13" />
    </svg>
  );
}

function TurnkeyIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 22 24 8l18 14" />
      <path d="M10 20v18h28V20" />
      <path d="M20 38V27h8v11" />
    </svg>
  );
}

function AutomationIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 10c8 6 28 6 36 0" />
      <path d="M6 20c8 6 28 6 36 0" />
      <rect x="17" y="30" width="14" height="10" rx="2" />
      <path d="M24 30v-4" />
    </svg>
  );
}

const SERVICES: Service[] = [
  {
    title: "Wardrobe",
    description:
      "Armanaa wardrobes are a blend of smart storage and elegant design. Built with precision, each unit maximizes...",
    Icon: WardrobeIcon,
  },
  {
    title: "Modular Kitchen",
    description:
      "At Armanaa, the kitchen isn't just a cooking space, it's the heart of the home. Our modular...",
    Icon: KitchenIcon,
  },
  {
    title: "Complete Turnkey Interiors",
    description:
      "Armanaa offers end-to-end interior design and execution solutions that transform empty spaces into ready-to-live...",
    Icon: TurnkeyIcon,
  },
  {
    title: "Automation and Curtain Solution",
    description:
      "Upgrade your home with intelligent automation powered by Somfy. From motorized curtains and...",
    Icon: AutomationIcon,
  },
];

/** True only for mouse/trackpad-driven devices — gates pointer-based 3D tilt. */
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
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function ServiceCard({
  service,
  finePointer,
  reduceMotion,
}: {
  service: Service;
  finePointer: boolean;
  reduceMotion: boolean;
}) {
  const enableTilt = finePointer && !reduceMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 190,
    damping: 20,
    mass: 0.5,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 190,
    damping: 20,
    mass: 0.5,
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

  const { title, description, Icon } = service;

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.02, y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative h-full w-full overflow-hidden rounded-2xl bg-white shadow-[0_15px_35px_-15px_rgba(15,23,42,0.25)] transition-shadow duration-300 will-change-transform hover:shadow-[0_28px_55px_-18px_rgba(15,23,42,0.35),0_15px_30px_-12px_rgba(230,57,70,0.15)]"
    >
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.03] group-hover:brightness-[1.04]">
          <Image
            src="/kitchen.png"
            alt={title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 85vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent transition-opacity duration-500 group-hover:from-black/55 group-hover:via-accent/10" />

        <div
          style={{ transform: "translateZ(28px)" }}
          className="relative flex h-16 w-16 items-center justify-center rounded-full transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-[1.08] group-hover:rotate-3"
        >
          <span className="absolute inset-0 scale-75 rounded-full bg-white/0 shadow-[0_0_0_0_rgba(255,255,255,0)] transition-all duration-300 group-hover:scale-100 group-hover:bg-white/10 group-hover:shadow-[0_0_25px_6px_rgba(255,255,255,0.15)]" />
          <Icon className="relative h-12 w-12 text-white/90" />
        </div>
      </div>

      <div
        style={{ transform: "translateZ(14px)" }}
        className="relative z-10 -mt-8 mx-4 mb-4 rounded-xl border-t-2 border-transparent bg-white p-5 shadow-[0_10px_25px_-10px_rgba(15,23,42,0.2)] transition-colors duration-300 group-hover:border-accent/60"
      >
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 shrink-0 rounded-full bg-accent shadow-[0_0_0_0_rgba(230,57,70,0)] transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_10px_2px_rgba(230,57,70,0.45)]" />
          <h3 className="text-lg font-bold text-slate-900 transition-transform duration-300 group-hover:translate-x-1">
            {title}
          </h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      aria-label={direction === "left" ? "Previous services" : "Next services"}
      className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-700 shadow-[0_10px_25px_-8px_rgba(15,23,42,0.3)] transition-all duration-300 hover:bg-accent hover:text-white hover:shadow-[0_14px_32px_-8px_rgba(230,57,70,0.45)]"
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 transition-transform duration-300 ${
          direction === "left"
            ? "group-hover:-translate-x-0.5"
            : "group-hover:translate-x-0.5"
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {direction === "left" ? (
          <path d="M15 6l-6 6 6 6" />
        ) : (
          <path d="M9 6l6 6-6 6" />
        )}
      </svg>
    </motion.button>
  );
}

const sectionContent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
};

const headingGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const eyebrowRow: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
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
  hidden: { opacity: 0, y: 22, filter: "blur(5px)" },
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

function AnimatedSectionHeading({ reduceMotion }: { reduceMotion: boolean }) {
  const text = "Armanaa's Services";
  const className =
    "text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl";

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

const carouselGroup: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const trackContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const controlReveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

function CardHoverDim({
  index,
  hoveredIndex,
  onHoverChange,
  children,
}: {
  index: number;
  hoveredIndex: number | null;
  onHoverChange: (index: number | null) => void;
  children: ReactNode;
}) {
  const isDimmed = hoveredIndex !== null && hoveredIndex !== index;
  return (
    <motion.div
      onHoverStart={() => onHoverChange(index)}
      onHoverEnd={() => onHoverChange(null)}
      animate={{ opacity: isDimmed ? 0.92 : 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

export default function ServicesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-16, 16]
  );

  function scrollToIndex(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }

  function handlePrev() {
    scrollToIndex(Math.max(activeIndex - 1, 0));
  }

  function handleNext() {
    scrollToIndex(Math.min(activeIndex + 1, SERVICES.length - 1));
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function onScroll() {
      if (!track) return;
      const cards = Array.from(track.children) as HTMLElement[];
      let closest = 0;
      let closestDistance = Infinity;
      cards.forEach((card, index) => {
        const distance = Math.abs(card.offsetLeft - track.offsetLeft - track.scrollLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = index;
        }
      });
      setActiveIndex(closest);
    }

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative scroll-mt-20 overflow-hidden bg-slate-100 px-6 py-20 sm:px-10 sm:py-28"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-0"
      >
        <motion.svg
          viewBox="0 0 400 400"
          className="absolute -bottom-16 -right-16 h-[420px] w-[420px] text-slate-300/60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 90, repeat: Infinity, ease: "linear" }
          }
        >
          <path d="M0 200 L200 0 L400 200 L200 400 Z" />
          <path d="M60 200 L200 60 L340 200 L200 340 Z" />
          <path d="M120 200 L200 120 L280 200 L200 280 Z" />
        </motion.svg>

        <motion.div
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/5 blur-3xl"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, 20, -10, 0], y: [0, -14, 10, 0] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 16, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </motion.div>

      <motion.div
        variants={sectionContent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto max-w-7xl"
      >
        <motion.div variants={headingGroup} className="max-w-2xl">
          <motion.div variants={eyebrowRow} className="flex items-center gap-3">
            <motion.span
              variants={eyebrowLabel}
              className="text-sm font-bold tracking-[0.2em] text-accent"
            >
              OUR EXPERTISE
            </motion.span>
            <motion.span
              variants={lineReveal}
              style={{ transformOrigin: "left" }}
              className="h-px w-16 bg-accent/50"
            />
          </motion.div>

          <div className="mt-3">
            <AnimatedSectionHeading reduceMotion={reduceMotion} />
          </div>
        </motion.div>

        <motion.div variants={carouselGroup} className="relative mt-12">
          <motion.div variants={controlReveal} className="hidden sm:block">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-20 flex items-center">
              <div className="pointer-events-auto -translate-x-5">
                <ArrowButton direction="left" onClick={handlePrev} />
              </div>
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 flex items-center">
              <div className="pointer-events-auto translate-x-5">
                <ArrowButton direction="right" onClick={handleNext} />
              </div>
            </div>
          </motion.div>

          <motion.div
            ref={trackRef}
            variants={trackContainer}
            className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth"
          >
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.title}
                variants={cardReveal}
                style={{ perspective: 1000 }}
                className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
              >
                <CardHoverDim
                  index={index}
                  hoveredIndex={hoveredIndex}
                  onHoverChange={setHoveredIndex}
                >
                  <ServiceCard
                    service={service}
                    finePointer={finePointer}
                    reduceMotion={reduceMotion}
                  />
                </CardHoverDim>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={controlReveal}
            className="mt-8 flex items-center justify-center gap-2 sm:hidden"
          >
            <ArrowButton direction="left" onClick={handlePrev} />
            <ArrowButton direction="right" onClick={handleNext} />
          </motion.div>

          <motion.div
            variants={controlReveal}
            className="mt-8 flex items-center justify-center gap-2"
          >
            {SERVICES.map((service, index) => (
              <button
                key={service.title}
                type="button"
                aria-label={`Go to ${service.title}`}
                onClick={() => scrollToIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-6 bg-accent shadow-[0_0_10px_1px_rgba(230,57,70,0.5)]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
