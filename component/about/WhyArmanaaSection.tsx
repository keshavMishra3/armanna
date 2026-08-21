"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const HIGHLIGHTS = [
  {
    title: "Tailored for You",
    description:
      "Whether your space is compact or sprawling, we offer straight, L-shape, U-shape, parallel, island, and more layouts so your kitchen flows naturally with your home.",
  },
  {
    title: "Material & Finish Variety",
    description:
      "Choose from laminates, acrylic, membrane wood finishes, PU finishes, and more to create a surface that reflects your taste and lifestyle.",
  },
  {
    title: "Precision + Craftsmanship",
    description:
      "We take exact on-site measurements, use factory finishing to reduce manual errors, and deliver every detail with care.",
  },
  {
    title: "Speed without Sacrifice",
    description:
      "From finalising the design to installation, we aim to deliver in about 3–4 weeks, with installation typically completed within 45 days.",
  },
  {
    title: "Built to Last",
    description:
      "Branded hardware and top-tier materials keep your kitchen reliable under everyday use, backed by a 10-year warranty.",
  },
  {
    title: "Design + Functionality, Hand in Hand",
    description:
      "Every cabinet, drawer, and storage solution is thoughtfully planned for space, ease, ergonomics, and Indian cooking habits.",
  },
];

const contentVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

function headingVariants(reduceMotion: boolean): Variants {
  return reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 22, clipPath: "inset(0 0 100% 0)" },
        show: {
          opacity: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          transition: { duration: 0.7, ease: "easeOut" },
        },
      };
}

function cardVariants(reduceMotion: boolean): Variants {
  return reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: "easeOut" },
        },
      };
}

export default function WhyArmanaaSection() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="relative overflow-hidden bg-slate-100 px-6 py-20 sm:px-10 sm:py-28">
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 30, repeat: Infinity, ease: "linear" }
        }
        className="pointer-events-none absolute -right-40 -top-40 h-[440px] w-[440px] rounded-full border border-slate-300/70"
      >
        <span className="absolute inset-12 rounded-full border border-dashed border-accent/25" />
      </motion.div>

      <motion.div
        variants={contentVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto max-w-7xl"
      >
        <motion.div variants={headingVariants(reduceMotion)} className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-[0.2em] text-accent">WHY ARMANAA</span>
            <span className="h-px w-16 bg-accent/50" />
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Why Armanaa Stands Out
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Thoughtful kitchens, tailored around how you live, cook, and make your home your own.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((highlight, index) => (
            <motion.article
              key={highlight.title}
              variants={cardVariants(reduceMotion)}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group relative overflow-hidden border border-slate-200 bg-white p-7 shadow-[0_14px_32px_-24px_rgba(15,23,42,0.45)] transition-shadow duration-300 hover:shadow-[0_22px_40px_-24px_rgba(15,23,42,0.5)]"
            >
              <span className="absolute left-0 top-0 h-1 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-xs font-bold tracking-wider text-white shadow-[0_12px_24px_-12px_rgba(161,29,39,0.7)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-6 text-xl font-bold text-slate-900 group-hover:text-accent">
                {highlight.title}
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">{highlight.description}</p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
