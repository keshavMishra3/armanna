"use client";

import {
  AnimatePresence,
  LayoutGroup,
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

type FaqItem = {
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    question: "How much does the Armanaa Modular kitchens cost?",
    answer:
      "The price of a kitchen will depend on the size, material, handles, hardware and other products used in the kitchen as well as according to the need and usage of the kitchens. Our kitchens are designed by our kitchen specialists ensuring that the planned space has the perfect blend of functionality, storage and aesthetics according to the user of the kitchen. For more information, you can fill the enquiry form and someone from our team will get in touch with you.",
  },
  {
    question: "Why should I choose Armanaa Modular kitchens?",
    answer:
      "Armanaa offers a wide range of layouts — straight, L-shape, U-shape, parallel, and island — so your kitchen flows naturally with your home. Every project is built with precise on-site measurements, factory finishing, branded hardware, and a dedicated design team focused on functionality as much as aesthetics.",
  },
  {
    question: "What is the warranty that you offer?",
    answer:
      "Every Armanaa kitchen is built to withstand daily use and backed by a 10-year warranty on our branded hardware and materials, so your investment holds up for years to come.",
  },
  {
    question: "What are the different kitchen shutter options available?",
    answer:
      "We offer a wide variety of finishes to suit your style, including laminate, acrylic, membrane wood finishes, veneer, and PU paint finishes — each available across multiple colours and textures.",
  },
  {
    question: "How long does it take to get a kitchen installed?",
    answer:
      "From finalizing your design to installation, we aim to deliver your kitchen in about 3-4 weeks, with on-site installation typically completed within 45 days.",
  },
];

/** True only for mouse/trackpad-driven devices — gates image tilt and parallax. */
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

function PlusMinusIcon({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
      <span className="absolute h-0.5 w-4 rounded-full bg-current" />
      <motion.span
        animate={{ scaleY: open ? 0 : 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="absolute h-4 w-0.5 rounded-full bg-current"
      />
    </span>
  );
}

const rowReveal: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

function FaqAccordionItem({
  item,
  index,
  open,
  onToggle,
}: {
  item: FaqItem;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const answerId = `faq-answer-${index}`;

  return (
    <motion.div
      layout
      variants={rowReveal}
      className={`border-t border-dashed py-6 transition-colors duration-300 ${
        open ? "border-white/25" : "border-white/15"
      }`}
    >
      <motion.span
        layout
        initial={false}
        animate={{ width: open ? 48 : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{ transformOrigin: "left" }}
        className="mb-3 block h-px bg-accent"
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={answerId}
        className="group flex w-full items-center justify-between gap-6 rounded-md text-left transition-transform duration-300 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span
          className={`text-lg font-bold transition-colors duration-200 ${
            open
              ? "text-accent"
              : "text-white/70 group-hover:text-white"
          }`}
        >
          {item.question}
        </span>
        <span
          className={`transition-colors duration-200 ${
            open ? "text-accent" : "text-white/40 group-hover:text-white/70"
          }`}
        >
          <PlusMinusIcon open={open} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={answerId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <motion.p
              initial={{ y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="pt-4 text-base leading-relaxed text-white/70"
            >
              {item.answer}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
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

function BlueprintFloorPlan() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.05]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <rect x="20" y="20" width="360" height="360" rx="2" />
      <path d="M20 160h140M20 260h140M160 20v360" />
      <path d="M240 90h120M240 190h120" />
      <circle cx="300" cy="300" r="40" />
      <path d="M260 300h-20M340 300h20" />
    </svg>
  );
}

function ImagePanel({
  reduceMotion,
  faqPulse,
}: {
  reduceMotion: boolean;
  faqPulse: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const finePointer = usePrefersFinePointer();
  const enableTilt = finePointer && !reduceMotion;

  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });
  const imageScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-12, 12]
  );
  const bgScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-6, 6]
  );

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springOpts = { stiffness: 170, damping: 20 };
  const rotateX = useSpring(
    useTransform(rawY, [-0.5, 0.5], [4, -4]),
    springOpts
  );
  const rotateY = useSpring(
    useTransform(rawX, [-0.5, 0.5], [-5, 5]),
    springOpts
  );
  const imageParallaxX = useSpring(useTransform(rawX, [-0.5, 0.5], [-7, 7]), springOpts);
  const imageParallaxY = useSpring(useTransform(rawY, [-0.5, 0.5], [-7, 7]), springOpts);
  const frameParallaxX = useSpring(useTransform(rawX, [-0.5, 0.5], [-3, 3]), springOpts);
  const frameParallaxY = useSpring(useTransform(rawY, [-0.5, 0.5], [-3, 3]), springOpts);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enableTilt) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    rawY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div ref={panelRef} className="relative">
      <motion.div
        aria-hidden="true"
        style={{ y: bgScrollY }}
        className="pointer-events-none absolute -inset-10"
      >
        <BlueprintFloorPlan />
      </motion.div>

      <motion.div
        style={{ x: frameParallaxX, y: frameParallaxY }}
        className="pointer-events-none absolute -inset-3 text-white/40"
      >
        <motion.div
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeInOut", delay: 0.4 }}
        >
          <CornerMarks className="absolute left-0 top-0 h-6 w-6" />
          <CornerMarks className="absolute right-0 top-0 h-6 w-6 -scale-x-100" />
          <CornerMarks className="absolute bottom-0 left-0 h-6 w-6 -scale-y-100" />
          <CornerMarks className="absolute bottom-0 right-0 h-6 w-6 -scale-x-100 -scale-y-100" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        style={{ perspective: 1200, y: imageScrollY }}
        className="relative"
      >
        <motion.div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          animate={
            reduceMotion ? undefined : { scale: faqPulse ? 1.01 : 1 }
          }
          whileHover={reduceMotion ? undefined : { scale: 1.02, z: 8 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            x: enableTilt ? imageParallaxX : 0,
            y: enableTilt ? imageParallaxY : 0,
            rotateX: enableTilt ? rotateX : 0,
            rotateY: enableTilt ? rotateY : 0,
            transformStyle: "preserve-3d",
          }}
          className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg shadow-[0_25px_60px_-20px_rgba(0,0,0,0.6)] transition-shadow duration-300 will-change-transform hover:shadow-[0_35px_75px_-20px_rgba(0,0,0,0.7)]"
        >
          <Image
            src="/faq.png"
            alt="Armanaa Interiors kitchen"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />

          {!reduceMotion && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-none group-hover:translate-x-[420%] group-hover:duration-[800ms] group-hover:ease-out group-hover:transition-transform" />
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}

const headingReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const headingLineReveal: Variants = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 0.4, ease: "easeOut", delay: 0.15 },
  },
};

const faqListContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [faqPulse, setFaqPulse] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (reduceMotion) return;
    const frame = requestAnimationFrame(() => setFaqPulse(true));
    const timeout = setTimeout(() => setFaqPulse(false), 500);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [openIndex, reduceMotion]);

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 overflow-hidden bg-background px-6 py-20 sm:px-10 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(230,57,70,0.05),transparent_55%)]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <ImagePanel reduceMotion={reduceMotion} faqPulse={faqPulse} />

        <div>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={headingReveal}
            className="text-3xl font-extrabold text-white sm:text-4xl"
          >
            Frequently asked questions
          </motion.h2>
          <motion.span
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={headingLineReveal}
            style={{ transformOrigin: "left" }}
            className="mt-3 block h-px w-[45px] bg-accent/60"
          />

          <LayoutGroup>
            <motion.div
              variants={faqListContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-8"
            >
              {FAQS.map((item, index) => (
                <FaqAccordionItem
                  key={item.question}
                  item={item}
                  index={index}
                  open={openIndex === index}
                  onToggle={() =>
                    setOpenIndex((current) =>
                      current === index ? null : index
                    )
                  }
                />
              ))}
              <div className="border-t border-dashed border-white/15" />
            </motion.div>
          </LayoutGroup>
        </div>
      </div>
    </section>
  );
}
