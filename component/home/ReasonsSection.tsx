"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef } from "react";

type IconProps = { className?: string; reduceMotion?: boolean };

type Reason = {
  title: string;
  description: string;
  Icon: (props: IconProps) => React.ReactElement;
};

const iconContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

function shapeVariants(reduceMotion?: boolean): Variants {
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
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };
}

function dotVariants(reduceMotion?: boolean): Variants {
  if (reduceMotion) {
    return {
      hidden: { opacity: 1, scale: 1 },
      show: { opacity: 1, scale: 1 },
    };
  }
  return {
    hidden: { opacity: 0, scale: 0.3 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
  };
}

function BlueprintIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.rect variants={shape} x="5" y="4" width="3" height="16" />
      <motion.rect variants={shape} x="10.5" y="7" width="3" height="13" />
      <motion.rect variants={shape} x="16" y="10" width="3" height="10" />
      <motion.path variants={shape} d="M20.5 5v3M20.5 9v3" />
    </motion.svg>
  );
}

function HouseShieldIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path variants={shape} d="M4 11 12 4l8 7" />
      <motion.path variants={shape} d="M6 10v9h12v-9" />
      <motion.path variants={shape} d="M14.5 13.5v3.5l2 1 2-1v-3.5l-2-1-2 1Z" />
      <motion.path variants={shape} d="M15.7 15.2l.7.7 1.3-1.3" />
    </motion.svg>
  );
}

function WorkerIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.circle variants={shape} cx="12" cy="7" r="2.6" />
      <motion.path variants={shape} d="M9 6.5a3 1.5 0 0 1 6 0" />
      <motion.path variants={shape} d="M6.5 18v-2a5.5 5.5 0 0 1 11 0v2" />
      <motion.path variants={shape} d="M6 15.5h3M15 15.5h3" />
    </motion.svg>
  );
}

function SmartWaveIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  const dot = dotVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path variants={shape} d="M6 15l5-5 3 3 5-5" />
      <motion.path variants={shape} d="M8 17.5c2-2 6-2 8 0" />
      <motion.circle variants={dot} cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
      <motion.path variants={shape} d="M9.5 17c1.4-1.4 3.6-1.4 5 0" />
      <motion.path variants={shape} d="M7 14.5c3-3 7-3 10 0" />
    </motion.svg>
  );
}

function StorefrontIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path variants={shape} d="M4 9l1-4h14l1 4" />
      <motion.path variants={shape} d="M4 9a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" />
      <motion.path variants={shape} d="M5 9.5V20h14V9.5" />
      <motion.rect variants={shape} x="10" y="14" width="4" height="6" />
    </motion.svg>
  );
}

function CraftIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.rect variants={shape} x="4" y="5" width="16" height="12" rx="1.5" />
      <motion.circle variants={shape} cx="9" cy="11" r="1.8" />
      <motion.path variants={shape} d="M6.5 14.5c.6-1.4 1.8-2 2.5-2s1.9.6 2.5 2" />
      <motion.path variants={shape} d="M16 8.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4Z" />
      <motion.path variants={shape} d="M4 20h16" />
    </motion.svg>
  );
}

function CabinetIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path variants={shape} d="M9 8V5.5a2 2 0 0 1 4 0V8" />
      <motion.rect variants={shape} x="5" y="8" width="14" height="12" rx="1" />
      <motion.path variants={shape} d="M5 14h14" />
      <motion.path variants={shape} d="M8.5 11v1.4M8.5 15.6v1.4M15.5 11v1.4M15.5 15.6v1.4" />
    </motion.svg>
  );
}

function HandshakeIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path variants={shape} d="M2 11l4-3 3 1.5" />
      <motion.path variants={shape} d="M22 11l-4-3-3 1.5" />
      <motion.path variants={shape} d="M9 9.5l3 2.2 3-2.2" />
      <motion.path variants={shape} d="M6 8.5l4.4 3.6a1.6 1.6 0 0 0 2 0" />
      <motion.path variants={shape} d="M18 8.5l-4.4 3.6" />
      <motion.path variants={shape} d="M6 8.5L3 11l3.2 3.6c.5.6 1.4.6 2 .1" />
      <motion.path variants={shape} d="M18 8.5l3 2.5-3.2 3.6c-.5.6-1.4.6-2 .1" />
    </motion.svg>
  );
}

function OfferIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path variants={shape} d="M6 4h9l3 3v13H6Z" />
      <motion.path variants={shape} d="M8 9h6M8 12h6M8 15h4" />
      <motion.path variants={shape} d="M16.5 15.5l3-3 1.5 1.5-3 3-1.8.3.3-1.8Z" />
    </motion.svg>
  );
}

function ChatQuestionIcon({ className = "", reduceMotion }: IconProps) {
  const shape = shapeVariants(reduceMotion);
  const dot = dotVariants(reduceMotion);
  return (
    <motion.svg
      variants={iconContainer}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path variants={shape} d="M4 5.5h16v10H9l-4 3.5v-3.5H4Z" />
      <motion.path variants={shape} d="M9.5 9.3c0-1 .9-1.8 2.2-1.8s2.1.7 2.1 1.6c0 1.3-1.9 1.3-2 2.6" />
      <motion.circle variants={dot} cx="11.7" cy="14" r="0.15" fill="currentColor" />
    </motion.svg>
  );
}

const REASONS: Reason[] = [
  {
    title: "European Premium Design",
    description:
      "Our kitchens are a testament to timeless beauty and elegant design, enhancing the aesthetics of your home.",
    Icon: BlueprintIcon,
  },
  {
    title: "Superior Materials",
    description:
      "We use the finest materials & branded hardware, ensuring long-lasting durability and a touch of luxury in every detail.",
    Icon: HouseShieldIcon,
  },
  {
    title: "Customized To Your Liking",
    description:
      "From the layout to the finishes, we thoughtfully craft your kitchen to reflect your unique style.",
    Icon: WorkerIcon,
  },
  {
    title: "Seamless Appliance Integration",
    description:
      "Drawing from our experience with leading kitchen appliance brands, we can recommend technology that complements your kitchen perfectly.",
    Icon: SmartWaveIcon,
  },
  {
    title: "Efficiency & Organization",
    description:
      "Our kitchens are a testament to timeless beauty and elegant design, enhancing the aesthetics of your home.",
    Icon: StorefrontIcon,
  },
  {
    title: "Outstanding Craftsmanship",
    description:
      "Our skilled artisans create kitchens with unparalleled attention to detail, ensuring top-tier quality.",
    Icon: CraftIcon,
  },
  {
    title: "45 Days Installation",
    description:
      "We understand the value of your time and do our best to deliver your kitchen within 45 days of placing the order.",
    Icon: CabinetIcon,
  },
  {
    title: "10 Years Warranty",
    description:
      "Our kitchens are built to withstand the test of time, providing longevity and enduring value.",
    Icon: HandshakeIcon,
  },
  {
    title: "Offers Like No Other",
    description:
      "We always have some great offerings for you. Ask us to know more & you won't be disappointed.",
    Icon: OfferIcon,
  },
  {
    title: "Customer Service",
    description:
      "We are dedicated to ensuring your satisfaction, providing exceptional customer service and support throughout the entire life of your kitchen.",
    Icon: ChatQuestionIcon,
  },
];

const gridContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

function cardVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } };
  }
  return {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };
}

function circleVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 1, scale: 1 }, show: { opacity: 1, scale: 1 } };
  }
  return {
    hidden: { opacity: 0, scale: 0.75 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 180, damping: 18 },
    },
  };
}

function ReasonCard({
  title,
  description,
  Icon,
  index,
  reduceMotion,
}: Reason & { index: number; reduceMotion: boolean }) {
  return (
    <motion.div
      variants={cardVariants(reduceMotion)}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group flex flex-col items-center text-center"
    >
      <span className="mb-3 text-xs font-semibold tracking-[0.15em] text-slate-400">
        {String(index + 1).padStart(2, "0")} / {String(REASONS.length).padStart(2, "0")}
      </span>

      <motion.span
        variants={circleVariants(reduceMotion)}
        className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#a11d27] text-white shadow-[0_15px_30px_-12px_rgba(161,29,39,0.6)] transition-all duration-300 group-hover:scale-[1.06] group-hover:shadow-[0_20px_40px_-14px_rgba(161,29,39,0.7)]"
      >
        <span className="pointer-events-none absolute inset-0 scale-[0.85] rounded-full border border-slate-900/0 opacity-0 transition-all duration-300 group-hover:scale-110 group-hover:border-slate-900/10 group-hover:opacity-40" />
        <motion.span
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -2, 0], rotate: [0, 2, -2, 0] }
          }
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 3.2,
                  delay: index * 0.12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="relative flex"
        >
          <Icon
            className="h-11 w-11 transition-transform duration-300 group-hover:-translate-y-0.5"
            reduceMotion={reduceMotion}
          />
        </motion.span>
      </motion.span>

      <h3 className="mt-6 text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-accent">
        {title}
      </h3>
      <span className="mt-1.5 h-px w-0 bg-accent/50 transition-all duration-300 ease-out group-hover:w-8" />
      <p className="mt-3 max-w-[260px] translate-y-0.5 text-sm leading-relaxed text-slate-600 opacity-75 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        {description}
      </p>
    </motion.div>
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
  show: {
    scaleX: 1,
    transition: { duration: 0.5, ease: "easeOut", delay: 0.05 },
  },
};

function headingVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } };
  }
  return {
    hidden: { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" },
    show: {
      opacity: 1,
      y: 0,
      clipPath: "inset(0 0 0% 0)",
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };
}

export default function ReasonsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = Boolean(useReducedMotion());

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
      id="reasons"
      className="relative scroll-mt-20 overflow-hidden bg-slate-100 px-6 py-20 sm:px-10 sm:py-28"
    >
      <motion.svg
        aria-hidden="true"
        style={{ y: backgroundY }}
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -bottom-24 -right-16 h-[420px] w-[420px] text-slate-300/60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 20, repeat: Infinity, ease: "linear" }
        }
      >
        <path d="M0 200 L200 0 L400 200 L200 400 Z" />
        <path d="M60 200 L200 60 L340 200 L200 340 Z" />
        <path d="M120 200 L200 120 L280 200 L200 280 Z" />
      </motion.svg>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          variants={sectionContent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={headingGroup}>
            <div className="flex items-center gap-3">
              <motion.span
                variants={eyebrowLabel}
                className="text-sm font-bold tracking-[0.2em] text-accent"
              >
                WHY CHOOSE US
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
              10 Reasons to Choose Armanaa
            </motion.h2>
          </motion.div>

          <motion.div
            variants={gridContainer}
            className="relative mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden lg:block"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, transparent 0, transparent calc(25% - 1px), rgba(15,23,42,0.05) calc(25% - 1px), rgba(15,23,42,0.05) 25%)",
              }}
            />
            {REASONS.map((reason, index) => (
              <ReasonCard
                key={reason.title}
                index={index}
                reduceMotion={reduceMotion}
                {...reason}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
