"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, defaultTransition } from "@/lib/motion";
import type { InvitationContent } from "@/lib/types";

interface MapSectionProps {
  content: InvitationContent;
}

export default function MapSection({ content }: MapSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const embedUrl = content.googleMapsUrl?.includes("embed")
    ? content.googleMapsUrl
    : `https://www.google.com/maps?output=embed&q=${encodeURIComponent(content.venueName || "Istanbul")}`;
  const openInMapsUrl =
    content.googleMapsUrl?.startsWith("http") && !content.googleMapsUrl.includes("output=embed")
      ? content.googleMapsUrl
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content.venueName || "Istanbul")}`;

  return (
    <section ref={ref} className="px-0 py-20 sm:py-28 bg-cream">
      <motion.div
        className="max-w-4xl mx-auto px-6"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
        transition={defaultTransition}
      >
        <h2 className="font-serif text-2xl sm:text-3xl text-charcoal text-center mb-10">
          Konum
        </h2>
        <div className="aspect-[4/3] sm:aspect-video rounded-lg overflow-hidden bg-sand/50 border border-sand">
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mekan konumu"
            className="w-full h-full"
          />
        </div>
        <motion.a
          href={openInMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          variants={fadeUp}
          transition={defaultTransition}
          className="mt-6 inline-flex items-center gap-2 font-sans text-stone hover:text-charcoal transition-colors mx-auto w-full justify-center sm:justify-center"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          Haritada Aç
        </motion.a>
      </motion.div>
    </section>
  );
}
