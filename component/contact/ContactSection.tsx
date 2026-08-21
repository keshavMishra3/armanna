"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent,
} from "react";

const ADDRESS =
  "2nd Floor, HR Complex, near Karma Hyundai, Sector 49, Noida, Uttar Pradesh 201301";
const PHONE_NUMBERS = ["+91 9654367750", "+91 9310372390"];
const EMAIL = "sriwant@ivorygroup.in";

const MAP_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  ADDRESS
)}&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS
)}`;

function MapPinIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6.6 10.8c1.2 2.4 3.2 4.4 5.6 5.6l1.9-1.9c.24-.24.6-.32.9-.2 1 .34 2.07.52 3.17.52.5 0 .9.4.9.9v3.1c0 .5-.4.9-.9.9C10.6 19.7 4.3 13.4 4.3 5.8c0-.5.4-.9.9-.9h3.1c.5 0 .9.4.9.9 0 1.1.18 2.17.52 3.17.11.3.04.66-.2.9l-1.9 1.9Z" />
    </svg>
  );
}

function MailIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4.5 7 12 13l7.5-6" />
    </svg>
  );
}

function SendIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function DrawnCheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path
        d="M5 13l4 4 10-10"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
      />
    </svg>
  );
}

function BlueprintCorners({ className = "" }: { className?: string }) {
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
      <path d="M4 16V4h12" />
      <path d="M84 4h12v12" />
      <path d="M96 84v12H84" />
      <path d="M16 96H4V84" />
    </svg>
  );
}

/** True only for mouse/trackpad-driven devices — gates tilt, magnetic button, and cursor glow. */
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

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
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

const infoRow: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

function infoCardVariants(reduceMotion: boolean): Variants {
  return reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: 28, scale: 0.95, rotateX: -8 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        },
      };
}

const errorReveal: Variants = {
  hidden: { opacity: 0, y: -4, height: 0 },
  show: { opacity: 1, y: 0, height: "auto", transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, y: -4, height: 0, transition: { duration: 0.2, ease: "easeIn" } },
};

function InfoCard({
  Icon,
  label,
  children,
  finePointer,
  reduceMotion,
}: {
  Icon: (props: { className?: string }) => React.ReactElement;
  label: string;
  children: React.ReactNode;
  finePointer: boolean;
  reduceMotion: boolean;
}) {
  const enableTilt = finePointer && !reduceMotion;

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glowX = useMotionValue("50%");
  const glowY = useMotionValue("50%");
  const springOpts = { stiffness: 180, damping: 20, mass: 0.5 };
  const rotateX = useSpring(rotateXRaw, springOpts);
  const rotateY = useSpring(rotateYRaw, springOpts);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enableTilt) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateXRaw.set(relY * -6);
    rotateYRaw.set(relX * 6);
    glowX.set(`${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    glowY.set(`${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  }

  function handlePointerLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }

  return (
    <motion.div variants={infoCardVariants(reduceMotion)} style={{ perspective: 900 }} className="group">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileHover={reduceMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{
          rotateX: enableTilt ? rotateX : 0,
          rotateY: enableTilt ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="relative flex flex-col items-start gap-4 overflow-hidden rounded-lg border border-slate-200 bg-white p-6 shadow-[0_15px_35px_-24px_rgba(15,23,42,0.4)] transition-shadow duration-300 will-change-transform hover:shadow-[0_24px_50px_-20px_rgba(15,23,42,0.35)] hover:border-accent/30"
      >
        {enableTilt && (
          <motion.div
            aria-hidden="true"
            style={
              {
                "--gx": glowX,
                "--gy": glowY,
                background:
                  "radial-gradient(circle at var(--gx) var(--gy), rgba(230,57,70,0.08), transparent 60%)",
              } as CSSProperties
            }
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        <span
          style={{ transform: "translateZ(20px)" }}
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#a11d27] text-white shadow-[0_12px_25px_-10px_rgba(161,29,39,0.6)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
        >
          <Icon className="h-5 w-5" />
        </span>
        <div style={{ transform: "translateZ(12px)" }} className="relative">
          <p className="text-xs font-bold tracking-[0.15em] text-slate-400">
            {label.toUpperCase()}
          </p>
          <div className="mt-1.5 text-sm leading-relaxed text-slate-700">{children}</div>
        </div>

        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />
      </motion.div>
    </motion.div>
  );
}

type FormState = { fullName: string; email: string; phone: string; address: string };
type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = { fullName: "", email: "", phone: "", address: "" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;

const FIELD_ERRORS: Record<keyof FormState, string> = {
  fullName: "Please enter your name",
  email: "Enter valid email",
  phone: "Enter valid mobile number",
  address: "Enter address",
};

function validateField(key: keyof FormState, value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return FIELD_ERRORS[key];
  if (key === "email" && !EMAIL_PATTERN.test(trimmed)) return FIELD_ERRORS.email;
  if (key === "phone" && !PHONE_PATTERN.test(trimmed.replace(/[\s-]/g, ""))) {
    return FIELD_ERRORS.phone;
  }
  return null;
}

function MagneticSubmitButton({
  submitted,
  reduceMotion,
}: {
  submitted: boolean;
  reduceMotion: boolean;
}) {
  const finePointer = usePrefersFinePointer();
  const enableMagnetic = finePointer && !reduceMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.4 });

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!enableMagnetic) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (bounds.left + bounds.width / 2);
    const relY = event.clientY - (bounds.top + bounds.height / 2);
    x.set(clamp(relX * 0.25, -6, 6));
    y.set(clamp(relY * 0.3, -5, 5));
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      type="submit"
      disabled={submitted}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group relative mt-1 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-3.5 text-sm font-bold tracking-widest text-white shadow-[0_15px_35px_-14px_rgba(230,57,70,0.55)] transition-colors duration-300 hover:bg-[#c62d39] disabled:opacity-70"
    >
      SEND MESSAGE
      <SendIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
    </motion.button>
  );
}

function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  }

  function handleBlur(key: keyof FormState) {
    const error = validateField(key, form[key]);
    setErrors((current) => ({ ...current, [key]: error ?? undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    (Object.keys(form) as (keyof FormState)[]).forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) nextErrors[key] = error;
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setForm(INITIAL_FORM);
    setTimeout(() => setSubmitted(false), 5000);
  }

  function fieldClass(key: keyof FormState) {
    const base =
      "w-full rounded-md border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4";
    return errors[key]
      ? `${base} border-red-400 focus:border-red-400 focus:ring-red-100`
      : `${base} border-slate-200 focus:border-accent focus:ring-accent/10`;
  }

  return (
    <div className="group/card relative overflow-hidden rounded-lg border border-slate-200 bg-white p-6 shadow-[0_15px_35px_-24px_rgba(15,23,42,0.4)] sm:p-8">
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ transformOrigin: "left" }}
        className="absolute inset-x-0 top-0 h-0.5 bg-accent"
      />
      <div className="pointer-events-none absolute inset-3 text-accent/0 opacity-0 transition-opacity duration-500 group-hover/card:text-accent/25 group-hover/card:opacity-100">
        <BlueprintCorners className="absolute left-0 top-0 h-5 w-5" />
        <BlueprintCorners className="absolute right-0 top-0 h-5 w-5 -scale-x-100" />
      </div>

      <h3 className="text-xl font-bold text-slate-900">
        We would love to hear from you.
      </h3>
      <p className="mt-1.5 text-sm text-slate-500">
        Your email address will not be published. Required fields are marked *
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        <div>
          <label htmlFor="contact-fullName" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Full Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            value={form.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            onBlur={() => handleBlur("fullName")}
            disabled={submitted}
            aria-invalid={Boolean(errors.fullName)}
            className={fieldClass("fullName")}
          />
          <AnimatePresence>
            {errors.fullName && (
              <motion.p
                key="fullName-error"
                variants={reduceMotion ? undefined : errorReveal}
                initial="hidden"
                animate="show"
                exit="exit"
                className="mt-1.5 overflow-hidden text-xs font-medium text-red-500"
              >
                {errors.fullName}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Email Address <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            onBlur={() => handleBlur("email")}
            disabled={submitted}
            aria-invalid={Boolean(errors.email)}
            className={fieldClass("email")}
          />
          <AnimatePresence>
            {errors.email && (
              <motion.p
                key="email-error"
                variants={reduceMotion ? undefined : errorReveal}
                initial="hidden"
                animate="show"
                exit="exit"
                className="mt-1.5 overflow-hidden text-xs font-medium text-red-500"
              >
                {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Phone Number <span className="text-accent">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            onBlur={() => handleBlur("phone")}
            disabled={submitted}
            aria-invalid={Boolean(errors.phone)}
            className={fieldClass("phone")}
          />
          <AnimatePresence>
            {errors.phone && (
              <motion.p
                key="phone-error"
                variants={reduceMotion ? undefined : errorReveal}
                initial="hidden"
                animate="show"
                exit="exit"
                className="mt-1.5 overflow-hidden text-xs font-medium text-red-500"
              >
                {errors.phone}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <label htmlFor="contact-address" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Address <span className="text-accent">*</span>
          </label>
          <input
            id="contact-address"
            type="text"
            value={form.address}
            onChange={(event) => updateField("address", event.target.value)}
            onBlur={() => handleBlur("address")}
            disabled={submitted}
            aria-invalid={Boolean(errors.address)}
            className={fieldClass("address")}
          />
          <AnimatePresence>
            {errors.address && (
              <motion.p
                key="address-error"
                variants={reduceMotion ? undefined : errorReveal}
                initial="hidden"
                animate="show"
                exit="exit"
                className="mt-1.5 overflow-hidden text-xs font-medium text-red-500"
              >
                {errors.address}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <MagneticSubmitButton submitted={submitted} reduceMotion={reduceMotion} />

        <AnimatePresence mode="wait">
          {submitted && (
            <motion.p
              key="success"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex items-center gap-1.5 text-sm font-medium text-accent"
            >
              <DrawnCheckIcon className="h-4 w-4" />
              Thanks — we&apos;ll be in touch shortly.
            </motion.p>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}

function LocationMap({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.div
      initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group/map relative flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_15px_35px_-24px_rgba(15,23,42,0.4)]"
    >
      <div className="relative min-h-[380px] flex-1 sm:min-h-[440px] lg:min-h-[560px]">
        <iframe
          title="Armanaa Interiors location"
          src={MAP_EMBED_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full grayscale-[15%] transition-[filter] duration-500 group-hover/map:grayscale-0"
        />

        <div className="pointer-events-none absolute inset-3 text-white/0 opacity-0 transition-opacity duration-500 group-hover/map:text-white/70 group-hover/map:opacity-100">
          <BlueprintCorners className="absolute left-0 top-0 h-5 w-5" />
          <BlueprintCorners className="absolute right-0 top-0 h-5 w-5 -scale-x-100" />
        </div>

        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? undefined : { opacity: 0, y: -14, scale: 0.7 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(50%+14px)]"
        >
          <MapPinIcon className="h-12 w-12 text-accent drop-shadow-[0_10px_14px_rgba(161,29,39,0.55)] sm:h-14 sm:w-14" />
          <span className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/25 blur-[2px]" />
        </motion.div>

        <span className="pointer-events-none absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
          <span className="relative flex h-2 w-2 shrink-0">
            {!reduceMotion && (
              <motion.span
                className="absolute inset-0 rounded-full bg-accent"
                animate={{ scale: [1, 2.2], opacity: [0.7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <span className="relative h-2 w-2 shrink-0 rounded-full bg-accent" />
          </span>
          <span className="truncate">{ADDRESS}</span>
        </span>
      </div>
      <a
        href={MAP_DIRECTIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-between gap-3 overflow-hidden border-t border-slate-200 px-6 py-4 text-sm font-semibold text-slate-900 transition-colors duration-200 hover:text-accent"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-accent/5 transition-transform duration-500 ease-out group-hover:translate-x-0" />
        <span className="relative flex items-center gap-2">
          <MapPinIcon className="h-4 w-4 text-accent" />
          Get directions on Google Maps
        </span>
        <SendIcon className="relative h-3.5 w-3.5 -rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
      </a>
    </motion.div>
  );
}

export default function ContactSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  // Gates the spotlight div, which conditionally renders different DOM
  // structure — deferring to post-mount avoids a hydration mismatch (server
  // never knows pointer/hover capability, so it must render the same as the
  // client's first pass, then update afterward).
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const enableSpotlight = mounted && finePointer && !reduceMotion;
  const spotlightX = useMotionValue("50%");
  const spotlightY = useMotionValue("50%");

  function handleSectionPointerMove(event: PointerEvent<HTMLElement>) {
    if (!enableSpotlight) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    spotlightX.set(`${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    spotlightY.set(`${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  }

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-16, 16]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [14, -14]);
  const mapY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [22, -22]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      onPointerMove={handleSectionPointerMove}
      className="relative scroll-mt-20 overflow-hidden bg-slate-100 px-6 py-20 sm:px-10 sm:py-28"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-0"
      >
        <svg className="absolute inset-0 h-full w-full text-slate-900/[0.03]">
          <defs>
            <pattern id="contact-grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M56 0H0V56" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contact-grid)" />
        </svg>

        <motion.svg
          viewBox="0 0 400 400"
          className="absolute -left-24 -top-24 h-[340px] w-[340px] text-slate-300/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={
            reduceMotion ? undefined : { duration: 24, repeat: Infinity, ease: "linear" }
          }
        >
          <path d="M0 200 L200 0 L400 200 L200 400 Z" />
          <path d="M60 200 L200 60 L340 200 L200 340 Z" />
        </motion.svg>

        <motion.svg
          viewBox="0 0 400 400"
          className="absolute -bottom-28 -right-20 h-[320px] w-[320px] text-slate-300/30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={
            reduceMotion ? undefined : { duration: 30, repeat: Infinity, ease: "linear" }
          }
        >
          <path d="M0 200 L200 0 L400 200 L200 400 Z" />
        </motion.svg>

        {!reduceMotion && (
          <motion.div
            className="absolute -right-16 top-1/3 h-72 w-72 rounded-full bg-accent/[0.06] blur-[110px]"
            animate={{ x: [0, -18, 12, 0], y: [0, 14, -10, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </motion.div>

      {enableSpotlight && (
        <motion.div
          aria-hidden="true"
          style={
            {
              "--sx": spotlightX,
              "--sy": spotlightY,
              background:
                "radial-gradient(circle at var(--sx) var(--sy), rgba(230,57,70,0.05), transparent 55%)",
            } as CSSProperties
          }
          className="pointer-events-none absolute inset-0 hidden sm:block"
        />
      )}

      <motion.div
        variants={sectionContent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        style={{ y: contentY }}
        className="relative mx-auto max-w-7xl"
      >
        <motion.div variants={headingGroup} className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <motion.span
              variants={eyebrowLabel}
              className="text-sm font-bold tracking-[0.2em] text-accent"
            >
              OUR CONTACTS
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
            Get in touch with us
          </motion.h2>

          <motion.p
            variants={descriptionReveal}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Get in touch to discuss your dream kitchen or interior project
            today. Please give us a call, drop us an email, or fill out the
            contact form and we&apos;ll get back to you.
          </motion.p>
        </motion.div>

        <motion.div
          variants={infoRow}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3"
        >
          <InfoCard Icon={MapPinIcon} label="Address" finePointer={finePointer} reduceMotion={reduceMotion}>
            {ADDRESS}
          </InfoCard>
          <InfoCard Icon={PhoneIcon} label="Phone Number" finePointer={finePointer} reduceMotion={reduceMotion}>
            {PHONE_NUMBERS.map((number) => (
              <a
                key={number}
                href={`tel:${number.replace(/[^\d+]/g, "")}`}
                className="block transition-colors duration-200 hover:text-accent"
              >
                {number}
              </a>
            ))}
          </InfoCard>
          <InfoCard Icon={MailIcon} label="Email us" finePointer={finePointer} reduceMotion={reduceMotion}>
            <a
              href={`mailto:${EMAIL}`}
              className="break-all transition-colors duration-200 hover:text-accent"
            >
              {EMAIL}
            </a>
          </InfoCard>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <ContactForm />
          </motion.div>
          <motion.div style={{ y: mapY }}>
            <LocationMap reduceMotion={reduceMotion} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
