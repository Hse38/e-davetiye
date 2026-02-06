"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, defaultTransition, staggerContainer } from "@/lib/motion";
import type { InvitationContent } from "@/lib/types";

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "—";
  const d = new Date(isoDate);
  return d.toLocaleDateString("tr-TR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

interface EventDetailsSectionProps {
  content: InvitationContent;
}

const iconClass = "w-5 h-5 text-stone shrink-0";

function CalendarIcon() {
  return (
    <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

export default function EventDetailsSection({ content }: EventDetailsSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="px-6 py-20 sm:py-28 bg-sand/50">
      <motion.div
        className="max-w-md mx-auto"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.h2
          variants={fadeUp}
          transition={defaultTransition}
          className="font-serif text-2xl sm:text-3xl text-charcoal text-center mb-12"
        >
          Detaylar
        </motion.h2>

        <div className="space-y-8">
          <motion.div
            variants={fadeUp}
            transition={defaultTransition}
            className="flex items-start gap-4"
          >
            <CalendarIcon />
            <div>
              <p className="font-sans text-sm text-stone uppercase tracking-wider">Tarih</p>
              <p className="font-serif text-lg text-charcoal mt-0.5">
                {formatDisplayDate(content.weddingDate)}
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={defaultTransition}
            className="flex items-start gap-4"
          >
            <ClockIcon />
            <div>
              <p className="font-sans text-sm text-stone uppercase tracking-wider">Saat</p>
              <p className="font-serif text-lg text-charcoal mt-0.5">{content.weddingTime || "—"}</p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={defaultTransition}
            className="flex items-start gap-4"
          >
            <LocationIcon />
            <div>
              <p className="font-sans text-sm text-stone uppercase tracking-wider">Mekan</p>
              <p className="font-serif text-lg text-charcoal mt-0.5">{content.venueName || "—"}</p>
              {content.venueAddress && (
                <p className="font-sans text-stone text-sm mt-1">{content.venueAddress}</p>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
