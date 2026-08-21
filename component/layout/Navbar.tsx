"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import Logo from "./Logo";

const NAV_LINKS = [
  { label: "ARMANAA", href: "/" },
  { label: "ABOUT US", href: "/about-us" },
  { label: "VIRTUAL TOUR", href: "/virtual-showroom" },
  { label: "SERVICES", href: "/services" },
  { label: "CONTACT US", href: "/contact" },
];

/** True only for mouse/trackpad-driven devices — gates magnetic links and logo tilt. */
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

function MagneticLogo({ reduceMotion }: { reduceMotion: boolean }) {
  const finePointer = usePrefersFinePointer();
  const enableTilt = finePointer && !reduceMotion;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 300, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 300, damping: 20 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enableTilt) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateY.set(relX * 4);
    rotateX.set(relY * -4);
  }

  function handlePointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={{
        rotateX: enableTilt ? springX : 0,
        rotateY: enableTilt ? springY : 0,
        transformStyle: "preserve-3d",
      }}
    >
      <Logo />
    </motion.div>
  );
}

function MagneticNavLink({
  href,
  label,
  isActive,
  finePointer,
  reduceMotion,
}: {
  href: string;
  label: string;
  isActive: boolean;
  finePointer: boolean;
  reduceMotion: boolean;
}) {
  const enableMagnetic = finePointer && !reduceMotion;
  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.3 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!enableMagnetic) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (bounds.left + bounds.width / 2);
    x.set(clamp(relX * 0.25, -3, 3));
  }

  function handlePointerLeave() {
    x.set(0);
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX }}
    >
      <Link
        href={href}
        className={`group relative py-2 text-sm font-bold tracking-wider transition-colors duration-200 ${
          isActive ? "text-foreground" : "text-muted hover:text-foreground"
        }`}
      >
        {label}
        {!isActive && (
          <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-accent/50 transition-all duration-300 ease-out group-hover:w-full" />
        )}
      </Link>
    </motion.div>
  );
}

const mobileListContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

function mobileItemVariants(reduceMotion: boolean): Variants {
  if (reduceMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } };
  }
  return {
    hidden: { opacity: 0, x: -16, filter: "blur(4px)" },
    show: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };
}

const navEnter: Variants = {
  hidden: { opacity: 0, y: -10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.06 },
  },
};

const navItemEnter: Variants = {
  hidden: { opacity: 0, y: -6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = usePrefersFinePointer();
  const enableGlow = mounted && finePointer && !reduceMotion;

  function isLinkActive(href: string) {
    if (href.startsWith("#")) return pathname === "/" && activeHref === href;
    if (href === "/") return pathname === "/" && activeHref === "#home";
    return pathname === href;
  }

  // Gates the glow div, which conditionally renders different DOM structure —
  // deferring to post-mount avoids a hydration mismatch (server never knows
  // pointer/hover capability, so it must render the same as the client's
  // first pass, then update afterward).
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  const glowX = useMotionValue("50%");
  const glowY = useMotionValue("50%");

  function handleNavPointerMove(event: PointerEvent<HTMLElement>) {
    if (!enableGlow) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    glowX.set(`${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    glowY.set(`${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.filter((link) => link.href.startsWith("#"))
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <motion.header
      variants={navEnter}
      initial="hidden"
      animate="show"
      onPointerMove={handleNavPointerMove}
      style={{ perspective: 1200 }}
      className={`sticky top-0 z-50 w-full transition-[background-color,backdrop-filter,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-b border-border bg-background-elevated/85 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.6)] backdrop-blur-lg"
          : "border-b border-transparent bg-background-elevated"
      }`}
    >
      {scrolled && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      )}

      {enableGlow && (
        <div
          aria-hidden="true"
          style={
            {
              "--gx": glowX,
              "--gy": glowY,
              background:
                "radial-gradient(circle at var(--gx) var(--gy), rgba(230,57,70,0.06), transparent 60%)",
            } as CSSProperties
          }
          className="pointer-events-none absolute inset-0 hidden md:block"
        />
      )}

      <motion.nav
        animate={{ height: scrolled ? 56 : 64 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10"
      >
        <motion.div variants={navItemEnter}>
          <Link href="/">
            <MagneticLogo reduceMotion={reduceMotion} />
          </Link>
        </motion.div>

        <motion.ul variants={navItemEnter} className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = isLinkActive(link.href);
            return (
              <li key={link.href} className="relative">
                <MagneticNavLink
                  href={link.href}
                  label={link.label}
                  isActive={isActive}
                  finePointer={finePointer}
                  reduceMotion={reduceMotion}
                />
                {isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute -bottom-0.5 left-0 h-[2px] w-full bg-accent"
                  />
                )}
              </li>
            );
          })}
        </motion.ul>

        <motion.button
          variants={navItemEnter}
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          whileTap={{ scale: 0.9 }}
          className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <motion.span
            animate={
              mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }
            }
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="h-0.5 w-6 bg-foreground"
          />
          <motion.span
            animate={{ opacity: mobileOpen ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            className="h-0.5 w-6 bg-foreground"
          />
          <motion.span
            animate={
              mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }
            }
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="h-0.5 w-6 bg-foreground"
          />
        </motion.button>
      </motion.nav>

      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-accent/60"
        style={{ scaleX: progress, transformOrigin: "left" }}
      />

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            />
            <motion.div
              key="menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-x-0 top-full z-50 overflow-hidden border-t border-border bg-background-elevated md:hidden"
            >
              <motion.ul
                variants={mobileListContainer}
                initial="hidden"
                animate="show"
                exit="hidden"
                className="flex flex-col gap-1 px-6 py-4"
              >
                {NAV_LINKS.map((link) => {
                  const isActive = isLinkActive(link.href);
                  return (
                    <motion.li key={link.href} variants={mobileItemVariants(reduceMotion)}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-md px-3 py-3 text-sm font-bold tracking-wider transition-all duration-200 active:scale-[0.98] ${
                          isActive
                            ? "border-l-2 border-accent bg-white/5 text-foreground"
                            : "text-muted hover:translate-x-1 hover:bg-white/5 hover:text-foreground"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
