"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "@/lib/motion";
import type { Template } from "@/lib/types";

interface TemplateCardProps {
  template: Template;
  categorySlug: string;
}

export default function TemplateCard({ template, categorySlug }: TemplateCardProps) {
  return (
    <motion.article
      className="rounded-2xl border border-sand bg-white overflow-hidden shadow-sm"
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      transition={defaultTransition}
    >
      <div className="aspect-[4/3] bg-sand/50 flex items-center justify-center">
        <span className="font-serif text-4xl text-stone/60">💒</span>
      </div>
      <div className="p-5">
        <span className="inline-block font-sans text-xs text-sage uppercase tracking-wider mb-2">
          Premium Tasarım
        </span>
        <h2 className="font-serif text-xl text-charcoal">{template.name}</h2>
        <p className="font-sans text-stone text-sm mt-1">{template.tagline}</p>
        <div className="flex flex-wrap gap-3 mt-5">
          <Link
            href="/demo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center py-2.5 px-4 rounded-lg border border-stone/50 text-charcoal font-sans text-sm font-medium hover:border-stone transition-colors"
          >
            Önizle
          </Link>
          <Link
            href={`/editor?template=${template.slug}`}
            className="inline-flex items-center justify-center py-2.5 px-4 rounded-lg bg-charcoal text-cream font-sans text-sm font-medium hover:bg-charcoal/90 transition-colors"
          >
            Özelleştir
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
