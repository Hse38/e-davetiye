"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, defaultTransition } from "@/lib/motion";
import type { InvitationContent } from "@/lib/types";

interface CountdownSectionProps {
  content: InvitationContent;
}

function useCountdown(targetDate: string) {
  const [diff, setDiff] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const target = new Date(targetDate).setHours(0, 0, 0, 0);

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const d = Math.max(0, target - now);
      setDiff({
        days: Math.floor(d / (1000 * 60 * 60 * 24)),
        hours: Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((d % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((d % (1000 * 60)) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate, target]);

  return diff;
}

function DigitBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-16 sm:w-20 h-16 sm:h-20 flex items-center justify-center rounded-lg bg-sand/60 border border-sand">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="font-serif text-3xl sm:text-4xl text-charcoal tabular-nums"
        >
          {String(value).padStart(2, "0")}
        </motion.span>
      </div>
      <span className="font-sans text-xs text-stone uppercase tracking-wider mt-2">{label}</span>
    </div>
  );
}

export default function CountdownSection({ content }: CountdownSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const targetDate = content.weddingDate || new Date().toISOString().slice(0, 10);
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <section ref={ref} className="px-6 py-20 sm:py-28 bg-sand/50">
      <motion.div
        className="max-w-2xl mx-auto text-center"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
        transition={defaultTransition}
      >
        <h2 className="font-serif text-2xl sm:text-3xl text-charcoal mb-12">
          Kalan Süre
        </h2>
        <div className="flex justify-center gap-4 sm:gap-6 flex-wrap">
          <DigitBlock value={days} label="Gün" />
          <DigitBlock value={hours} label="Saat" />
          <DigitBlock value={minutes} label="Dakika" />
          <DigitBlock value={seconds} label="Saniye" />
        </div>
      </motion.div>
    </section>
  );
}
