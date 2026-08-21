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

type ServiceDetail = {
  title: string;
  description: string;
  image: string;
};

const SERVICES: ServiceDetail[] = [
  {
    title: "Automation and Curtain Solution",
    description:
      "Upgrade your home with intelligent automation powered by Somfy. From motorized curtains and blinds to smart lighting and motion systems, Armanaa integrates technology that enhances comfort and efficiency. The automation and curtain solutions are designed for effortless control, energy efficiency, and modern living, combining convenience with a refined aesthetic.",
    image: "/banner1.jpg",
  },
  {
    title: "Furnitures – Movable Furniture",
    description:
      "Our range of movable furniture combines versatility with design finesse. Each piece is crafted to blend functionality with form, offering flexible options that adapt to your lifestyle. Whether it's a modular sofa, dining set, or accent table, Armanaa's furniture collection is curated for comfort, aesthetic balance, and long-term durability, all customizable to your taste and space.",
    image: "/about.png",
  },
  {
    title: "Wardrobe",
    description:
      "Armanaa wardrobes are a blend of smart storage and elegant design. Built with precision, each unit maximizes space while maintaining visual harmony with your interiors. Choose from hinged, sliding, or walk-in formats with customizable finishes in laminates, glass, or wood textures. Every wardrobe is a statement of craftsmanship, tailored to your space, your needs, and your lifestyle.",
    image: "/layout.png",
  },
  {
    title: "Modular Kitchen",
    description:
      "At Armanaa, the kitchen isn't just a cooking space, it's the heart of the home. Our modular kitchens are tailored to your layout, workflow, and aesthetic preferences, using premium materials and hardware that ensure both beauty and endurance. With options across laminates, acrylics, PU, wood, and membrane finishes, we bring a personalized touch to every design, making your kitchen both functional and inspiring.",
    image: "/kitchen.png",
  },
  {
    title: "Complete Turnkey Interiors",
    description:
      "Armanaa offers end-to-end interior design and execution solutions that transform empty spaces into ready-to-live homes. From concept to completion, we manage every detail — design, material sourcing, and on-site execution — so you can move in without lifting a finger.",
    image: "/dream.png",
  },
];

/** True only for mouse/trackpad-driven devices — gates pointer-based 3D tilt/parallax. */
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
    </svg>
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
  show: { scaleX: 1, transition: { duration: 0.5, ease: "easeOut", delay: 0.05 } },
};

function headingVariants(reduceMotion: boolean): Variants {
  return reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" },
        show: {
          opacity: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          transition: { duration: 0.7, ease: "easeOut" },
        },
      };
}

const descriptionReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const rowReveal: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 0.96, clipPath: "inset(0 0 100% 0)" },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] },
  },
};

const textReveal: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const textRevalReversed: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function ServiceRow({
  title,
  description,
  image,
  index,
  finePointer,
  reduceMotion,
}: ServiceDetail & { index: number; finePointer: boolean; reduceMotion: boolean }) {
  const reversed = index % 2 === 1;
  const enableFx = finePointer && !reduceMotion;
  const rowRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltSpring = { stiffness: 160, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [6, -6]), tiltSpring);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-6, 6]), tiltSpring);
  const parallaxX = useSpring(useTransform(rawX, [-0.5, 0.5], [-10, 10]), tiltSpring);
  const parallaxY = useSpring(useTransform(rawY, [-0.5, 0.5], [-10, 10]), tiltSpring);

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

  // Image and text drift at slightly different scroll speeds for a layered,
  // parallax sense of depth as the row moves through the viewport.
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const imageScrollY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [26, -26]);
  const textScrollY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [12, -12]);

  return (
    <motion.div
      ref={rowRef}
      variants={rowReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className={`group flex flex-col items-center gap-10 lg:gap-16 ${
        reversed ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      <motion.div
        variants={imageReveal}
        style={{ y: imageScrollY, perspective: 1400 }}
        className="w-full lg:w-1/2"
      >
        <motion.div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          whileHover={reduceMotion ? undefined : { scale: 1.015 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            rotateX: enableFx ? rotateX : 0,
            rotateY: enableFx ? rotateY : 0,
            transformStyle: "preserve-3d",
          }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-[0_20px_45px_-20px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 transition-shadow duration-300 will-change-transform group-hover:shadow-[0_32px_60px_-18px_rgba(15,23,42,0.45)]"
        >
          <motion.div
            style={{ x: enableFx ? parallaxX : 0, y: enableFx ? parallaxY : 0 }}
            className="absolute inset-0 overflow-hidden"
          >
            <div className="absolute inset-[-10px] transition-[transform,filter] duration-[900ms] ease-out group-hover:scale-[1.08] group-hover:brightness-[1.05]">
              <Image
                src={image}
                alt={title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {!reduceMotion && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-none group-hover:translate-x-[420%] group-hover:duration-[900ms] group-hover:ease-out group-hover:transition-transform" />
            </div>
          )}

          <div
            style={{ transform: "translateZ(14px)" }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
          />

          <div
            style={{ transform: "translateZ(30px)" }}
            className="pointer-events-none absolute inset-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          >
            <BlueprintMarks className="h-full w-full text-white/50" />
          </div>

          <div
            style={{ transform: "translateZ(42px)" }}
            className="pointer-events-none absolute inset-3 rounded-md border border-white/0 transition-all duration-500 group-hover:inset-2.5 group-hover:border-white/25"
          />

          <span
            style={{ transform: "translateZ(52px)" }}
            className="pointer-events-none absolute left-4 top-4 text-[11px] font-medium tracking-[0.15em] text-white/70 transition-transform duration-500 group-hover:-translate-y-0.5"
          >
            {String(index + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
          </span>
        </motion.div>
      </motion.div>

      <motion.div
        variants={reversed ? textRevalReversed : textReveal}
        style={{ y: textScrollY }}
        className="relative w-full lg:w-1/2"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 -left-1 select-none text-7xl font-black leading-none text-slate-900/[0.045] sm:-top-10 sm:text-8xl"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="relative flex items-center gap-3">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(230,57,70,0.4)] transition-transform duration-300 group-hover:scale-125" />
          <span className="h-px w-12 flex-none bg-accent/40 transition-all duration-500 ease-out group-hover:w-[72px]" />
        </div>
        <h3 className="relative mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h3>
        <p className="relative mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function ServicesOverviewSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: bgProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgSlowY = useTransform(bgProgress, [0, 1], reduceMotion ? [0, 0] : [-24, 24]);
  const bgFastY = useTransform(bgProgress, [0, 1], reduceMotion ? [0, 0] : [-48, 48]);
  const headingY = useTransform(bgProgress, [0, 1], reduceMotion ? [0, 0] : [-8, 8]);

  const { scrollYProgress: spineProgress } = useScroll({
    target: rowsRef,
    offset: ["start 0.8", "end 0.55"],
  });
  const spineScale = useTransform(spineProgress, [0, 1], reduceMotion ? [1, 1] : [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative scroll-mt-20 overflow-hidden bg-white px-6 py-20 sm:px-10 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
        <svg className="absolute inset-0 h-full w-full text-slate-900/[0.025]">
          <defs>
            <pattern id="services-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M60 0H0V60" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#services-grid)" />
        </svg>

        <motion.svg
          aria-hidden="true"
          style={{ y: bgSlowY }}
          viewBox="0 0 400 400"
          className="absolute -right-24 -top-16 h-[360px] w-[360px] text-slate-300/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={reduceMotion ? undefined : { duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <path d="M0 200 L200 0 L400 200 L200 400 Z" />
          <path d="M60 200 L200 60 L340 200 L200 340 Z" />
        </motion.svg>

        <motion.svg
          aria-hidden="true"
          style={{ y: bgFastY }}
          viewBox="0 0 400 400"
          className="absolute -bottom-28 -left-24 h-[300px] w-[300px] text-slate-300/30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={reduceMotion ? undefined : { duration: 32, repeat: Infinity, ease: "linear" }}
        >
          <path d="M0 200 L200 0 L400 200 L200 400 Z" />
        </motion.svg>

        {!reduceMotion && (
          <motion.div
            style={{ y: bgFastY }}
            className="absolute right-1/4 top-1/2 h-72 w-72 rounded-full bg-accent/[0.05] blur-[110px]"
            animate={{ x: [0, 18, -12, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </div>

      <motion.div
        variants={sectionContent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto max-w-7xl"
      >
        <motion.div
          variants={headingGroup}
          style={{ y: headingY }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <motion.span
              variants={eyebrowLabel}
              className="text-sm font-bold tracking-[0.2em] text-accent"
            >
              OUR SERVICES
            </motion.span>
            <motion.span
              variants={lineReveal}
              style={{ transformOrigin: "left" }}
              className="h-px w-16 bg-accent/50"
            />
          </div>

          <motion.h2
            variants={headingVariants(reduceMotion)}
            className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
          >
            We provide more than just quality services
          </motion.h2>

          <motion.p
            variants={descriptionReveal}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            At Armanaa, every kitchen is crafted to reflect your personality,
            lifestyle, and space. We don&apos;t believe in
            &ldquo;one-size-fits-all.&rdquo; Each design is tailored from
            layout to finish, using precision engineering, premium materials,
            and aesthetic balance.
          </motion.p>
        </motion.div>

        <div ref={rowsRef} className="relative mt-20 flex flex-col gap-20 sm:gap-24 lg:pl-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-0 top-2 hidden w-px bg-slate-200 lg:block"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScale, transformOrigin: "top" }}
            className="pointer-events-none absolute bottom-2 left-0 top-2 hidden w-px bg-accent lg:block"
          />

          {SERVICES.map((service, index) => (
            <ServiceRow
              key={service.title}
              index={index}
              finePointer={finePointer}
              reduceMotion={reduceMotion}
              {...service}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
