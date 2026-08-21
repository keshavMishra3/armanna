"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

const DEFAULT_VIDEO_URL = "https://youtu.be/SHp-eVtRXNI?si=EvNxm7U4tbnMrD6h";
const MORE_VIDEOS_URL = "https://www.youtube.com/channel/UCa0323DiKvxZeMAXzgrliQQ";

function getYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1) || null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname === "/watch") return parsed.searchParams.get("v");
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/embed/")[1] ?? null;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/shorts/")[1] ?? null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/** True only for mouse/trackpad-driven devices — gates tilt/magnetic effects. */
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

function VideoModal({
  open,
  onClose,
  videoSrc,
  reduceMotion,
}: {
  open: boolean;
  onClose: () => void;
  videoSrc?: string;
  reduceMotion: boolean;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const youtubeId = videoSrc ? getYouTubeVideoId(videoSrc) : null;

  const backdropVariants: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
        exit: { opacity: 0, transition: { duration: 0.25, ease: "easeIn" } },
      };

  const containerVariants: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        hidden: { opacity: 0, scale: 0.94, y: 10, filter: "blur(6px)" },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
        },
        exit: {
          opacity: 0,
          scale: 0.96,
          transition: { duration: 0.22, ease: "easeIn" },
        },
      };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-6 backdrop-blur-md"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[70vh] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(event) => event.stopPropagation()}
            className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-white/20" />

            <motion.button
              ref={closeButtonRef}
              type="button"
              aria-label="Close video"
              onClick={onClose}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:bg-accent"
            >
              <CloseIcon className="h-5 w-5" />
            </motion.button>

            {youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title="Armanaa Interiors promo video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            ) : videoSrc ? (
              <video src={videoSrc} controls autoPlay className="h-full w-full" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[linear-gradient(135deg,#2a2e33_0%,#141516_100%)] px-6 text-center">
                <p className="text-sm font-semibold text-white/80">
                  No promo video linked yet
                </p>
                <p className="max-w-sm text-xs text-white/50">
                  Pass a <code className="text-white/70">videoSrc</code> to{" "}
                  <code className="text-white/70">VideoPromoSection</code> to
                  play it here.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const sectionContent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const textGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const headingLinesContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const lineReveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const HEADLINE_LINES = [
  "Crafting Exceptional Modular Kitchens",
  "for Homes Across Delhi NCR",
];

function CinematicHeadline({ reduceMotion }: { reduceMotion: boolean }) {
  const fullText = HEADLINE_LINES.join(" ");
  const className =
    "mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl";

  if (reduceMotion) {
    return (
      <motion.h2 variants={fadeUp} className={className}>
        {fullText}
      </motion.h2>
    );
  }

  return (
    <motion.h2 variants={headingLinesContainer} className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {HEADLINE_LINES.map((line, index) => (
          <span key={index} className="block overflow-hidden">
            <motion.span variants={lineReveal} className="block">
              {line}
            </motion.span>
          </span>
        ))}
      </span>
    </motion.h2>
  );
}

function GrainOverlay() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04] mix-blend-overlay"
    >
      <filter id="promo-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#promo-grain)" />
    </svg>
  );
}

export default function VideoPromoSection({
  videoSrc = DEFAULT_VIDEO_URL,
}: {
  videoSrc?: string;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const playButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();
  const enablePointerFx = finePointer && !reduceMotion;

  const youtubeId = getYouTubeVideoId(videoSrc);
  const thumbnailUrl = youtubeId
    ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
    : null;

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const magnetXRaw = useMotionValue(0);
  const magnetYRaw = useMotionValue(0);
  const springOpts = { stiffness: 170, damping: 20, mass: 0.5 };
  const rotateX = useSpring(rotateXRaw, springOpts);
  const rotateY = useSpring(rotateYRaw, springOpts);
  const magnetX = useSpring(magnetXRaw, springOpts);
  const magnetY = useSpring(magnetYRaw, springOpts);

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!enablePointerFx) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateXRaw.set(relY * -1.5);
    rotateYRaw.set(relX * 1.5);
    magnetXRaw.set(relX * 10);
    magnetYRaw.set(relY * 10);
  }

  function handlePointerLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    magnetXRaw.set(0);
    magnetYRaw.set(0);
  }

  function closeModal() {
    setModalOpen(false);
    playButtonRef.current?.focus();
  }

  const videoFrameReveal: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
      }
    : {
        hidden: {
          opacity: 0,
          scale: 0.96,
          y: 20,
          clipPath: "inset(0 0 100% 0)",
        },
        show: {
          opacity: 1,
          scale: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
        },
      };

  return (
    <section
      id="promo-video"
      className="relative scroll-mt-20 overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,#2b2d33_0%,#1a1b1f_45%,#0d0e10_100%)]" />
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(115deg,transparent_20%,rgba(255,255,255,0.05)_35%,transparent_50%)]"
            animate={{ backgroundPositionX: ["-40%", "140%"] }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        )}
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-white/5 blur-[140px]" />
        <GrainOverlay />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <motion.div
        variants={sectionContent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-2"
      >
        <motion.div variants={textGroup}>
          <motion.span
            variants={fadeUp}
            className="text-sm font-bold tracking-[0.2em] text-accent"
          >
            PROMO VIDEO
          </motion.span>

          <CinematicHeadline reduceMotion={reduceMotion} />

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Thoughtfully designed kitchens that combine elegance, smart
            functionality, and superior craftsmanship for modern homes.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href={MORE_VIDEOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduceMotion ? undefined : { scale: 1.02, y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold tracking-widest text-slate-900 shadow-md transition-[background-color,color,box-shadow] duration-300 hover:bg-accent hover:text-white hover:shadow-lg"
          >
            MORE VIDEOS
            <PlayIcon className="h-4 w-4 text-accent-warm transition-all duration-300 group-hover:translate-x-1 group-hover:text-white" />
          </motion.a>
        </motion.div>

        <motion.div variants={videoFrameReveal} className="relative">
          <motion.button
            ref={playButtonRef}
            type="button"
            onClick={() => setModalOpen(true)}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            whileHover={reduceMotion ? undefined : { y: -6 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            style={{
              rotateX: enablePointerFx ? rotateX : 0,
              rotateY: enablePointerFx ? rotateY : 0,
              transformStyle: "preserve-3d",
            }}
            aria-label="Play promo video"
            className="group relative block aspect-video w-full overflow-hidden rounded-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 transition-shadow duration-300 will-change-transform hover:shadow-[0_45px_80px_-20px_rgba(0,0,0,0.7)] hover:ring-white/20"
          >
            <div className="absolute inset-0 transition-[transform,filter] duration-[900ms] ease-out group-hover:scale-[1.04] group-hover:brightness-[1.05] group-hover:contrast-[1.03]">
              {thumbnailUrl ? (
                <Image
                  src={thumbnailUrl}
                  alt="Armanaa Interiors promo video thumbnail"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-[linear-gradient(135deg,#3a4048_0%,#23272c_55%,#101214_100%)]" />
              )}
            </div>

            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.5)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_45%,rgba(0,0,0,0.25)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <span className="absolute inset-0 flex items-center justify-center">
              <motion.span
                style={{
                  x: enablePointerFx ? magnetX : 0,
                  y: enablePointerFx ? magnetY : 0,
                }}
                className="relative flex items-center justify-center"
              >
                {!reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute h-16 w-16 rounded-full border border-white/40 sm:h-20 sm:w-20"
                    animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.15, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/80 bg-white/0 text-white shadow-[0_0_0_0_rgba(255,255,255,0)] transition-all duration-300 group-hover:scale-110 group-hover:border-white group-hover:bg-white/15 group-hover:shadow-[0_0_35px_8px_rgba(255,255,255,0.2)] sm:h-20 sm:w-20">
                  <PlayIcon className="ml-1 h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 sm:h-7 sm:w-7" />
                </span>
              </motion.span>
            </span>
          </motion.button>
        </motion.div>
      </motion.div>

      <VideoModal
        open={modalOpen}
        onClose={closeModal}
        videoSrc={videoSrc}
        reduceMotion={reduceMotion}
      />
    </section>
  );
}
