"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import {
  useEffect,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

const IMAGE_SRC = "/kitchenservice.png";

/** True only for mouse/trackpad-driven devices — gates image tilt/parallax. */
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

type FormState = { name: string; phone: string; email: string };
type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = { name: "", phone: "", email: "" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;

const FIELD_ERRORS: Record<keyof FormState, string> = {
  name: "Please enter your name",
  phone: "Enter valid mobile number",
  email: "Enter valid email",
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

const errorReveal: Variants = {
  hidden: { opacity: 0, y: -4, height: 0 },
  show: { opacity: 1, y: 0, height: "auto", transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, y: -4, height: 0, transition: { duration: 0.2, ease: "easeIn" } },
};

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
  const springX = useSpring(x, { stiffness: 240, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 240, damping: 22, mass: 0.4 });

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!enableMagnetic) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (bounds.left + bounds.width / 2);
    const relY = event.clientY - (bounds.top + bounds.height / 2);
    x.set(clamp(relX * 0.2, -5, 5));
    y.set(clamp(relY * 0.25, -4, 4));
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
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group relative mt-2 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-3.5 text-sm font-bold tracking-widest text-white shadow-[0_15px_35px_-14px_rgba(230,57,70,0.55)] transition-colors duration-300 [&:active]:shadow-[0_6px_16px_-8px_rgba(230,57,70,0.55)] hover:bg-white hover:text-accent disabled:opacity-70"
    >
      CONNECT WITH DESIGNER
      <SendIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
    </motion.button>
  );
}

function DesignerConnectForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function handleBlur(key: keyof FormState) {
    setErrors((current) => ({ ...current, [key]: validateField(key, form[key]) ?? undefined }));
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
      "w-full rounded-md border bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 backdrop-blur-sm transition-all duration-200 focus:bg-white/15 focus:outline-none focus:ring-4";
    return errors[key]
      ? `${base} border-red-400 focus:border-red-400 focus:ring-red-400/15 focus:shadow-[0_0_0_1px_rgba(248,113,113,0.4)]`
      : `${base} border-white/15 focus:border-accent focus:ring-accent/20 focus:shadow-[0_0_0_1px_rgba(230,57,70,0.5),0_10px_24px_-10px_rgba(230,57,70,0.4)]`;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4">
      <div>
        <input
          type="text"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          onBlur={() => handleBlur("name")}
          placeholder="Full name"
          disabled={submitted}
          aria-label="Full name"
          aria-invalid={Boolean(errors.name)}
          className={fieldClass("name")}
        />
        <AnimatePresence>
          {errors.name && (
            <motion.p
              key="name-error"
              variants={reduceMotion ? undefined : errorReveal}
              initial="hidden"
              animate="show"
              exit="exit"
              className="mt-1.5 overflow-hidden text-xs font-medium text-red-300"
            >
              {errors.name}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div>
        <input
          type="tel"
          value={form.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          onBlur={() => handleBlur("phone")}
          placeholder="Phone number"
          disabled={submitted}
          aria-label="Phone number"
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
              className="mt-1.5 overflow-hidden text-xs font-medium text-red-300"
            >
              {errors.phone}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div>
        <input
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          onBlur={() => handleBlur("email")}
          placeholder="Email address"
          disabled={submitted}
          aria-label="Email address"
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
              className="mt-1.5 overflow-hidden text-xs font-medium text-red-300"
            >
              {errors.email}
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
            Thanks — a designer will reach out shortly.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

function DesignerImagePanel({ reduceMotion }: { reduceMotion: boolean }) {
  const finePointer = usePrefersFinePointer();
  const enableFx = finePointer && !reduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue("50%");
  const glowY = useMotionValue("50%");

  const tiltSpring = { stiffness: 170, damping: 20 };
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [6, -6]), tiltSpring);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-6, 6]), tiltSpring);

  const glassSpring = { stiffness: 130, damping: 18 };
  const glassX = useSpring(useTransform(rawX, [-0.5, 0.5], [-16, 16]), glassSpring);
  const glassY = useSpring(useTransform(rawY, [-0.5, 0.5], [-12, 12]), glassSpring);

  const markSpring = { stiffness: 150, damping: 20 };
  const markX = useSpring(useTransform(rawX, [-0.5, 0.5], [4, -4]), markSpring);
  const markY = useSpring(useTransform(rawY, [-0.5, 0.5], [3, -3]), markSpring);

  const shadowX = useTransform(rotateY, (value) => value * -2.2);
  const shadowY = useTransform(rotateX, (value) => value * 2.2);

  // Decorative elements read the same shared pointer values at different
  // multipliers so they drift at different depths/speeds than the image.
  const orbAX = useSpring(useTransform(rawX, [-0.5, 0.5], [-26, 26]), { stiffness: 90, damping: 16 });
  const orbAY = useSpring(useTransform(rawY, [-0.5, 0.5], [-20, 20]), { stiffness: 90, damping: 16 });
  const orbBX = useSpring(useTransform(rawX, [-0.5, 0.5], [20, -20]), { stiffness: 110, damping: 18 });
  const orbBY = useSpring(useTransform(rawY, [-0.5, 0.5], [16, -16]), { stiffness: 110, damping: 18 });
  const gridX = useSpring(useTransform(rawX, [-0.5, 0.5], [-10, 10]), { stiffness: 70, damping: 16 });
  const dotsX = useSpring(useTransform(rawX, [-0.5, 0.5], [-34, 34]), { stiffness: 100, damping: 15 });
  const dotsY = useSpring(useTransform(rawY, [-0.5, 0.5], [-26, 26]), { stiffness: 100, damping: 15 });

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!enableFx) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rawX.set(relX);
    rawY.set(relY);
    glowX.set(`${(relX + 0.5) * 100}%`);
    glowY.set(`${(relY + 0.5) * 100}%`);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
    glowX.set("50%");
    glowY.set("50%");
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      className="relative w-full"
    >
      {!reduceMotion && (
        <>
          <motion.div
            aria-hidden="true"
            style={{ x: enableFx ? orbAX : 0, y: enableFx ? orbAY : 0 }}
            className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-accent/25 blur-2xl"
          />
          <motion.div
            aria-hidden="true"
            style={{ x: enableFx ? orbBX : 0, y: enableFx ? orbBY : 0 }}
            className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-white/10 blur-3xl"
          />
          <motion.svg
            aria-hidden="true"
            style={{ x: enableFx ? gridX : 0 }}
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -left-10 top-1/4 h-28 w-28 text-white/10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M0 40h200M0 100h200" />
            <path d="M60 0v200" />
          </motion.svg>
          <motion.div
            aria-hidden="true"
            style={{ x: enableFx ? dotsX : 0, y: enableFx ? dotsY : 0 }}
            className="pointer-events-none absolute -right-3 bottom-1/3 flex flex-col gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
            <span className="h-1 w-1 rounded-full bg-accent/50" />
            <span className="h-1 w-1 rounded-full bg-white/40" />
          </motion.div>
        </>
      )}

      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={
          reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
        style={{ perspective: 1200 }}
        className="relative"
      >
        <motion.div
          aria-hidden="true"
          style={{ x: enableFx ? shadowX : 0, y: enableFx ? shadowY : 0 }}
          className="pointer-events-none absolute inset-4 -z-10 rounded-2xl bg-black/50 opacity-60 blur-2xl"
        />

        <motion.div
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            rotateX: enableFx ? rotateX : 0,
            rotateY: enableFx ? rotateY : 0,
            transformStyle: "preserve-3d",
          }}
          className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_30px_70px_-20px_rgba(0,0,0,0.6)] transition-shadow duration-300 will-change-transform hover:shadow-[0_45px_90px_-20px_rgba(0,0,0,0.7)] lg:aspect-auto lg:h-[520px]"
        >
          <div style={{ transform: "translateZ(0px)" }} className="absolute inset-0">
            <Image
              src={IMAGE_SRC}
              alt="Kitchen ideas and inspiration"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div
            style={{ transform: "translateZ(18px)" }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent"
          />

          {enableFx && (
            <div
              aria-hidden="true"
              style={{ transform: "translateZ(30px)" }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <motion.div
                style={
                  {
                    x: glassX,
                    y: glassY,
                    "--lx": glowX,
                    "--ly": glowY,
                    background:
                      "radial-gradient(circle at var(--lx) var(--ly), rgba(255,255,255,0.22), transparent 45%)",
                  } as unknown as CSSProperties
                }
                className="absolute inset-0 mix-blend-soft-light"
              />
            </div>
          )}

          {!reduceMotion && (
            <>
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-none group-hover:translate-x-[420%] group-hover:duration-[800ms] group-hover:ease-out group-hover:transition-transform" />
              </div>

              <div
                aria-hidden="true"
                style={{ transform: "translateZ(24px)" }}
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <motion.div
                  animate={{ y: ["0%", "100%"] }}
                  transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 7, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/80 to-transparent shadow-[0_0_10px_2px_rgba(230,57,70,0.5)]" />
                </motion.div>
              </div>
            </>
          )}
        </motion.div>

        <div
          style={{ transform: "translateZ(46px)" }}
          className="pointer-events-none absolute inset-3 text-white/40"
        >
          <motion.div
            style={{ x: enableFx ? markX : 0, y: enableFx ? markY : 0 }}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.4 }}
            className="drop-shadow-[0_0_4px_rgba(230,57,70,0.25)]"
          >
            <CornerMarks className="absolute left-0 top-0 h-6 w-6" />
            <CornerMarks className="absolute right-0 top-0 h-6 w-6 -scale-x-100" />
            <CornerMarks className="absolute bottom-0 left-0 h-6 w-6 -scale-y-100" />
            <CornerMarks className="absolute bottom-0 right-0 h-6 w-6 -scale-x-100 -scale-y-100" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

function fadeUpVariants(reduceMotion: boolean): Variants {
  return reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { type: "spring", stiffness: 170, damping: 26, mass: 0.7 },
        },
      };
}

export default function DesignerConnectSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const fadeUp = fadeUpVariants(reduceMotion);

  return (
    <section className="relative overflow-hidden bg-background-elevated px-6 py-20 sm:px-10 sm:py-28">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_50%,rgba(230,57,70,0.06),transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.p variants={fadeUp} className="text-sm font-bold tracking-[0.2em] text-accent">
            LOOKING FOR IDEAS AND INSPIRATIONS FOR YOUR KITCHEN?
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
          >
            Connect with our{" "}
            <motion.span
              initial={reduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.5 }}
              className="inline-block text-accent"
            >
              Designers
            </motion.span>{" "}
            right away!
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-md text-base leading-relaxed text-white/70">
            Share a few details and one of our design experts will reach out
            to help bring your vision to life.
          </motion.p>

          <motion.div variants={fadeUp}>
            <DesignerConnectForm />
          </motion.div>
        </motion.div>

        <DesignerImagePanel reduceMotion={reduceMotion} />
      </div>
    </section>
  );
}
