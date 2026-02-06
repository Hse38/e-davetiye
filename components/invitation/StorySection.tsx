"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, defaultTransition } from "@/lib/motion";
import type { InvitationContent } from "@/lib/types";
import { TYPOGRAPHY_STYLES } from "@/lib/editor-config";

interface StorySectionProps {
  content: InvitationContent;
}

export default function StorySection({ content }: StorySectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const typography = TYPOGRAPHY_STYLES.find((t) => t.id === content.fontOption) ?? TYPOGRAPHY_STYLES[0];

  return (
    <section ref={ref} className="px-6 py-20 sm:py-28 bg-cream">
      <motion.div
        className="max-w-xl mx-auto text-center"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
        transition={defaultTransition}
      >
        <p
          className={`${typography.bodyClass} text-xl sm:text-2xl leading-relaxed`}
          style={{ color: "var(--inv-primary, #2C2826)" }}
        >
          {content.storyText || "Hikaye metninizi buraya yazabilirsiniz."}
        </p>
      </motion.div>
    </section>
  );
}
