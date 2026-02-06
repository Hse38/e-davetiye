"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Template } from "@/lib/types";

const BADGE_CONFIG: Record<NonNullable<Template["badge"]>, { label: string; className: string }> = {
  popular: { label: "En Çok Tercih Edilen", className: "bg-sage/15 text-sage" },
  new: { label: "Yeni", className: "bg-charcoal/10 text-charcoal" },
  premium: { label: "Premium", className: "bg-stone/20 text-stone" },
};

interface TemplateGalleryCardProps {
  template: Template;
  index: number;
  onPreview: (template: Template) => void;
}

export default function TemplateGalleryCard({ template, index, onPreview }: TemplateGalleryCardProps) {
  const badge = template.badge ? BADGE_CONFIG[template.badge] : null;

  return (
    <motion.article
      className="rounded-2xl border border-sand bg-white overflow-hidden shadow-sm flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -2, boxShadow: "0 12px 40px -12px rgba(0,0,0,0.08)" }}
    >
      <div className="aspect-[4/3] bg-sand/40 relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={template.previewImage}
          alt=""
          className="w-full h-full object-cover"
        />
        {badge && (
          <span
            className={`absolute top-3 left-3 font-sans text-xs font-medium px-2.5 py-1 rounded-full ${badge.className}`}
          >
            {badge.label}
          </span>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h2 className="font-serif text-xl text-charcoal">{template.name}</h2>
        <p className="font-sans text-stone text-sm mt-1.5 leading-relaxed flex-1">
          {template.shortDescription}
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <button
            type="button"
            onClick={() => onPreview(template)}
            className="inline-flex items-center justify-center py-2.5 px-4 rounded-lg border border-stone/50 text-charcoal font-sans text-sm font-medium hover:border-stone transition-colors"
          >
            Önizle
          </button>
          <Link
            href={`/editor?template=${encodeURIComponent(template.slug)}`}
            className="inline-flex items-center justify-center py-2.5 px-4 rounded-lg bg-charcoal text-cream font-sans text-sm font-medium hover:bg-charcoal/90 transition-colors"
          >
            Bu Şablonu Seç
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
