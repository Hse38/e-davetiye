"use client";

import { motion } from "framer-motion";
import { fadeIn, defaultTransition } from "@/lib/motion";
import type { InvitationContent } from "@/lib/types";
import { TYPOGRAPHY_STYLES } from "@/lib/editor-config";

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "—";
  const d = new Date(isoDate);
  return d.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

interface FooterSectionProps {
  content: InvitationContent;
}

export default function FooterSection({ content }: FooterSectionProps) {
  const typography = TYPOGRAPHY_STYLES.find((t) => t.id === content.fontOption) ?? TYPOGRAPHY_STYLES[0];
  return (
    <footer className="px-6 py-16 bg-sand/30">
      <motion.div
        className="max-w-xl mx-auto text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        transition={defaultTransition}
      >
        <p className={`${typography.headingClass} text-lg`} style={{ color: "var(--inv-primary, #2C2826)" }}>
          {content.brideName || "—"} & {content.groomName || "—"}
        </p>
        <p className={`${typography.bodyClass} text-sm mt-1`} style={{ color: "var(--inv-secondary, #9C958C)" }}>
          {formatDisplayDate(content.weddingDate)}
        </p>
        <p className="font-sans text-stone/80 text-xs mt-8">E-Davetiye</p>
      </motion.div>
    </footer>
  );
}
