"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

const LoaderScene3D = dynamic(() => import("./LoaderScene3D"), { ssr: false });

const FULL_DURATION = 1500;
const REDUCED_MOTION_DURATION = 600;

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const [show3D, setShow3D] = useState(false);
  const frameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;

    const setup = requestAnimationFrame(() => {
      if (cancelled) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      let webglSupported = false;
      try {
        const canvas = document.createElement("canvas");
        webglSupported = Boolean(
          canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
        );
      } catch {
        webglSupported = false;
      }

      setShow3D(webglSupported && !reduceMotion);

      const duration = reduceMotion ? REDUCED_MOTION_DURATION : FULL_DURATION;
      let start: number | null = null;

      function step(timestamp: number) {
        if (cancelled) return;
        if (start === null) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        setPercent(Math.round(progress * 100));
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(step);
        } else {
          setVisible(false);
        }
      }

      frameRef.current = requestAnimationFrame(step);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(setup);
      if (frameRef.current !== undefined) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  // Scroll lock is tied directly to `visible` so it releases the instant the
  // loader finishes, rather than waiting for the exit-fade animation and the
  // eventual unmount to run the effect above's cleanup.
  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
        >
          {show3D && (
            <div className="absolute inset-0 opacity-30">
              <LoaderScene3D />
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <Logo />
          </motion.div>

          <div className="relative mt-8 h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              animate={{ scaleX: percent / 100 }}
              transition={{ duration: 0.1, ease: "linear" }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-accent"
            />
          </div>

          <p className="relative mt-4 text-xs font-bold tracking-[0.3em] text-white/50">
            {percent}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
