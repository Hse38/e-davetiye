"use client";

import type { InvitationContent } from "@/lib/types";
import { TYPOGRAPHY_STYLES } from "@/lib/editor-config";
import { motion } from "framer-motion";

interface TypographySectionProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function TypographySection({ content, updateContent }: TypographySectionProps) {
  return (
    <div className="space-y-3">
      <p className="font-sans text-sm text-stone">Yazı stilini seçin. Önizlemede anında güncellenir.</p>
      <div className="grid grid-cols-1 gap-2">
        {TYPOGRAPHY_STYLES.map((style) => (
          <motion.button
            key={style.id}
            type="button"
            onClick={() => updateContent({ fontOption: style.id })}
            className={`text-left py-3 px-4 rounded-lg border-2 transition-all ${
              content.fontOption === style.id
                ? "border-charcoal bg-charcoal/5"
                : "border-sand hover:border-stone/60"
            }`}
            whileTap={{ scale: 0.99 }}
          >
            <span className={`${style.headingClass} block text-lg text-charcoal`}>
              {style.label}
            </span>
            <span className={`${style.bodyClass} block text-sm text-stone mt-0.5`}>
              Örnek metin
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
