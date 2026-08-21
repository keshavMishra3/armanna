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
import Link from "next/link";
import {
  useEffect,
  useState,
  type FormEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import Logo from "./Logo";

const ABOUT_LINKS = [
  { label: "Gallery", href: "#" },
  { label: "Testimonials", href: "#" },
  { label: "Become a Partner", href: "#" },
  { label: "Virtual Showroom", href: "/virtual-showroom" },
  { label: "Contact Us", href: "/contact" },
];

const PHONE_NUMBERS: { number: string; type: "phone" | "whatsapp" }[] = [
  { number: "+91 9654367750", type: "phone" },
  { number: "+91 9310372390", type: "phone" },
  { number: "+91 7827650119", type: "whatsapp" },
];

/** True only for mouse/trackpad-driven devices — gates magnetic icons and pointer parallax. */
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

function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8.2h2.75l.41-3.2h-3.16V7.6c0-.93.26-1.56 1.6-1.56h1.7V3.14C16.5 3.1 15.5 3 14.35 3c-2.4 0-4.05 1.47-4.05 4.16v2.44H7.5v3.2h2.8V21h3.2Z" />
    </svg>
  );
}

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.6c-.24-.9-.95-1.6-1.85-1.84C18.05 5.3 12 5.3 12 5.3s-6.05 0-7.75.46A2.6 2.6 0 0 0 2.4 7.6C2 9.3 2 12 2 12s0 2.7.4 4.4c.24.9.95 1.6 1.85 1.84C5.95 18.7 12 18.7 12 18.7s6.05 0 7.75-.46a2.6 2.6 0 0 0 1.85-1.84C22 14.7 22 12 22 12s0-2.7-.4-4.4ZM10 14.8V9.2L15.2 12 10 14.8Z" />
    </svg>
  );
}

function LinkedinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V20.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.27 7.42 1.96 1.96 0 0 0 5.25 3.5ZM20.5 20.5H17.13V14.35c0-1.47-.03-3.35-2.04-3.35-2.05 0-2.37 1.6-2.37 3.24v6.26H9.34V8.5h3.24v1.64h.05c.45-.86 1.56-1.77 3.21-1.77 3.44 0 4.66 2.27 4.66 5.21v7Z" />
    </svg>
  );
}

function PinterestIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.5A9.5 9.5 0 0 0 8.3 20.9c-.05-.85-.1-2.16.02-3.09.11-.83.72-3.32.72-3.32s-.18-.37-.18-.9c0-.85.49-1.48 1.11-1.48.52 0 .78.4.78.87 0 .53-.34 1.32-.51 2.06-.15.62.31 1.13.92 1.13 1.1 0 1.94-1.17 1.94-2.85 0-1.49-1.07-2.53-2.6-2.53-1.77 0-2.81 1.33-2.81 2.7 0 .53.2 1.11.46 1.42.05.06.06.12.04.18-.05.2-.15.62-.18.7-.03.12-.09.14-.21.09-.79-.37-1.28-1.52-1.28-2.44 0-1.99 1.44-3.82 4.17-3.82 2.19 0 3.89 1.56 3.89 3.65 0 2.18-1.37 3.93-3.28 3.93-.64 0-1.24-.34-1.45-.73l-.39 1.5c-.14.55-.53 1.23-.79 1.65A9.5 9.5 0 1 0 12 2.5Z" />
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
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6.6 10.8c1.2 2.4 3.2 4.4 5.6 5.6l1.9-1.9c.24-.24.6-.32.9-.2 1 .34 2.07.52 3.17.52.5 0 .9.4.9.9v3.1c0 .5-.4.9-.9.9C10.6 19.7 4.3 13.4 4.3 5.8c0-.5.4-.9.9-.9h3.1c.5 0 .9.4.9.9 0 1.1.18 2.17.52 3.17.11.3.04.66-.2.9l-1.9 1.9Z" />
    </svg>
  );
}

function WhatsappIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.15-1.74-.86-2-.96-.27-.1-.47-.15-.66.15-.2.3-.76.95-.93 1.15-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.14.3-.34.45-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.18-.24-.58-.48-.5-.66-.5h-.56c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45s1.06 2.85 1.2 3.05c.15.2 2.1 3.2 5.08 4.48.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.74-.71 1.98-1.4.25-.68.25-1.27.17-1.4-.07-.12-.27-.2-.57-.35Z" />
      <path d="M12.02 2C6.5 2 2.04 6.44 2.04 11.94c0 1.87.52 3.62 1.42 5.12L2 22l5.08-1.43a10 10 0 0 0 4.94 1.3h.01c5.52 0 9.97-4.44 9.97-9.94C21.99 6.44 17.54 2 12.02 2Zm0 18.13h-.01c-1.6 0-3.16-.43-4.51-1.24l-.32-.19-3.02.85.8-2.94-.21-.31a8.06 8.06 0 0 1-1.29-4.36c0-4.5 3.68-8.16 8.24-8.16 2.2 0 4.27.86 5.82 2.4a8.03 8.03 0 0 1 2.41 5.75c0 4.5-3.68 8.2-8.11 8.2Z" />
    </svg>
  );
}

function ChevronUpIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 15l7-7 7 7" />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 13l4 4 10-10" />
    </svg>
  );
}

const SOCIAL_LINKS: {
  label: string;
  href: string;
  Icon: (props: { className?: string }) => React.ReactElement;
}[] = [
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "Instagram", href: "#", Icon: InstagramIcon },
  { label: "YouTube", href: "#", Icon: YoutubeIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedinIcon },
  { label: "Pinterest", href: "#", Icon: PinterestIcon },
];

const itemReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

function columnVariants(reduceMotion: boolean, stagger = 0.06): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } };
  }
  return {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        staggerChildren: stagger,
        delayChildren: 0.1,
      },
    },
  };
}

function MagneticSocialIcon({
  label,
  href,
  Icon,
  finePointer,
  reduceMotion,
}: {
  label: string;
  href: string;
  Icon: (props: { className?: string }) => React.ReactElement;
  finePointer: boolean;
  reduceMotion: boolean;
}) {
  const enableMagnetic = finePointer && !reduceMotion;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 20, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 250, damping: 20, mass: 0.3 });

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (!enableMagnetic) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (bounds.left + bounds.width / 2);
    const relY = event.clientY - (bounds.top + bounds.height / 2);
    x.set(clamp(relX * 0.35, -4, 4));
    y.set(clamp(relY * 0.35, -4, 4));
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      href={href}
      aria-label={label}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      whileHover={reduceMotion ? undefined : { scale: 1.15, rotate: 3, y: -3 }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative text-muted transition-colors duration-200 hover:text-accent-warm"
    >
      <span className="pointer-events-none absolute -inset-2 rounded-full bg-accent-warm/0 blur-md transition-colors duration-300 group-hover:bg-accent-warm/15" />
      <Icon className="relative h-[18px] w-[18px]" />
    </motion.a>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex items-center text-sm text-muted transition-all duration-300 hover:translate-x-1 hover:text-foreground"
    >
      {label}
      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent-warm transition-all duration-300 ease-out group-hover:w-full" />
    </Link>
  );
}

function ContactLink({
  number,
  type,
}: {
  number: string;
  type: "phone" | "whatsapp";
}) {
  const digits = number.replace(/[^\d+]/g, "");
  const href =
    type === "whatsapp"
      ? `https://wa.me/${digits.replace("+", "")}`
      : `tel:${digits}`;

  return (
    <a
      href={href}
      className="group flex items-center gap-3 text-sm font-semibold text-foreground"
    >
      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center text-accent-warm transition-transform duration-300 group-hover:scale-125">
        <span className="pointer-events-none absolute -inset-1.5 rounded-full bg-accent-warm/0 blur-sm transition-colors duration-300 group-hover:bg-accent-warm/25" />
        {type === "whatsapp" ? (
          <WhatsappIcon className="relative h-5 w-5" />
        ) : (
          <PhoneIcon className="relative h-5 w-5" />
        )}
      </span>
      <span className="transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-warm">
        {number}
      </span>
    </a>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <div className="mt-5">
      <motion.form
        onSubmit={handleSubmit}
        animate={{
          borderColor: submitted
            ? "rgba(224,149,74,0.6)"
            : "rgba(245,244,240,0.1)",
        }}
        className="flex overflow-hidden rounded-lg border bg-white/5 shadow-[0_0_0_0_rgba(224,149,74,0)] transition-shadow duration-300 focus-within:border-accent-warm focus-within:shadow-[0_0_0_3px_rgba(224,149,74,0.15)]"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email"
          disabled={submitted}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none disabled:opacity-50"
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="group relative shrink-0 overflow-hidden bg-white/10 px-5 text-xs font-bold tracking-wider text-foreground transition-colors hover:bg-accent-warm hover:text-background"
        >
          <span className="relative">SUBSCRIBE</span>
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
        </motion.button>
      </motion.form>

      <AnimatePresence mode="wait">
        {submitted && (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mt-2 flex items-center gap-1.5 text-xs text-accent-warm"
          >
            <CheckIcon className="h-3.5 w-3.5" />
            Thanks for subscribing!
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function ScrollToTopButton({ reduceMotion }: { reduceMotion: boolean }) {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const circumference = 2 * Math.PI * 21;

  return (
    <motion.button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      initial={false}
      animate={
        visible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 16, scale: 0.85 }
      }
      whileHover={reduceMotion ? undefined : { scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="group fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white shadow-[0_8px_25px_-8px_rgba(0,0,0,0.7)] transition-shadow duration-300 hover:shadow-[0_10px_30px_-6px_rgba(224,149,74,0.5)]"
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90 text-accent-warm">
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.25"
        />
        <motion.circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ pathLength: progress }}
        />
      </svg>
      <ChevronUpIcon className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </motion.button>
  );
}

function FooterAmbientBackground({ reduceMotion }: { reduceMotion: boolean }) {
  const { scrollYProgress } = useScroll();
  const glowY = useTransform(scrollYProgress, [0.7, 1], reduceMotion ? [0, 0] : [20, -10]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ y: glowY }}
      className="pointer-events-none absolute inset-0"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(230,57,70,0.06),transparent_55%),radial-gradient(circle_at_85%_0%,rgba(224,149,74,0.08),transparent_50%)]" />

      {!reduceMotion && (
        <>
          <motion.div
            className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent/10 blur-[110px]"
            animate={{ x: [0, 20, -10, 0], y: [0, -14, 10, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-accent-warm/10 blur-[120px]"
            animate={{ x: [0, -18, 12, 0], y: [0, 12, -8, 0] }}
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <svg
        viewBox="0 0 400 200"
        className="absolute inset-x-0 bottom-0 h-full w-full text-white/[0.04]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M0 40h400M0 100h400" />
        <path d="M100 0v200M300 0v200" />
        <circle cx="200" cy="70" r="45" />
      </svg>
    </motion.div>
  );
}

function AnimatedColumn({
  children,
  reduceMotion,
  stagger = 0.06,
}: {
  children: ReactNode;
  reduceMotion: boolean;
  stagger?: number;
}) {
  return (
    <motion.div
      variants={columnVariants(reduceMotion, stagger)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default function Footer() {
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background-elevated">
      <FooterAmbientBackground reduceMotion={reduceMotion} />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-y-12 px-6 py-16 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr] lg:gap-x-10">
        <AnimatedColumn reduceMotion={reduceMotion}>
          <motion.div variants={itemReveal} className="inline-block">
            <motion.div whileHover={reduceMotion ? undefined : { scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
              <Logo />
            </motion.div>
          </motion.div>

          <motion.p variants={itemReveal} className="mt-6 text-xs font-bold tracking-wider text-foreground">
            VISIT OUR SHOWROOM :
          </motion.p>
          <motion.p variants={itemReveal} className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
            2nd Floor, HR Complex, near Karma Hyundai, Sector 49, Noida, Uttar
            Pradesh 201301
          </motion.p>

          <motion.div variants={itemReveal} className="mt-6 flex items-center gap-4">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <MagneticSocialIcon
                key={label}
                label={label}
                href={href}
                Icon={Icon}
                finePointer={finePointer}
                reduceMotion={reduceMotion}
              />
            ))}
          </motion.div>
        </AnimatedColumn>

        <AnimatedColumn reduceMotion={reduceMotion}>
          <motion.p variants={itemReveal} className="text-xs font-bold tracking-wider text-foreground">
            ABOUT US
          </motion.p>
          <ul className="mt-5 flex flex-col gap-3">
            {ABOUT_LINKS.map((link) => (
              <motion.li key={link.label} variants={itemReveal}>
                <FooterLink href={link.href} label={link.label} />
              </motion.li>
            ))}
          </ul>
        </AnimatedColumn>

        <AnimatedColumn reduceMotion={reduceMotion}>
          <p className="mb-5 text-xs font-bold tracking-wider text-foreground opacity-0 select-none sm:hidden">
            CONTACT
          </p>
          <ul className="flex flex-col gap-4">
            {PHONE_NUMBERS.map(({ number, type }) => (
              <motion.li key={number} variants={itemReveal}>
                <ContactLink number={number} type={type} />
              </motion.li>
            ))}
          </ul>
        </AnimatedColumn>

        <AnimatedColumn reduceMotion={reduceMotion}>
          <motion.p variants={itemReveal} className="text-xs font-bold tracking-wider text-foreground">
            SUBSCRIBE TO OUR NEWSLETTER
          </motion.p>
          <motion.p variants={itemReveal} className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Subscribe to receive inspiration, ideas, and news in your inbox.
          </motion.p>
          <motion.div variants={itemReveal}>
            <NewsletterForm />
          </motion.div>
        </AnimatedColumn>
      </div>

      <div className="relative border-t border-border">
        <p className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-muted">
          &copy; Copyright {new Date().getFullYear()}{" "}
          <span className="font-medium text-accent-warm">Armanaa</span>. All
          rights reserved.
        </p>
      </div>

      <ScrollToTopButton reduceMotion={reduceMotion} />
    </footer>
  );
}
