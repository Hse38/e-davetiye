"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { Template } from "@/lib/types";
import { getDefaultContentForTemplate } from "@/lib/mock-data";
import MobileFrame from "@/components/editor/MobileFrame";
import InvitationView from "@/components/invitation/InvitationView";

interface TemplatePreviewModalProps {
  template: Template | null;
  onClose: () => void;
}

const BADGE_LABELS: Record<NonNullable<Template["badge"]>, string> = {
  popular: "En Çok Tercih Edilen",
  new: "Yeni",
  premium: "Premium",
};

export default function TemplatePreviewModal({ template, onClose }: TemplatePreviewModalProps) {
  const router = useRouter();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (template) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [template, onClose]);

  if (!template) return null;

  const defaultContent = getDefaultContentForTemplate(template.id);
  const badgeLabel = template.badge ? BADGE_LABELS[template.badge] : null;

  const handleContinue = () => {
    onClose();
    router.push(`/editor?template=${encodeURIComponent(template.slug)}`);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-[400px] max-h-[90vh] flex flex-col bg-cream rounded-2xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="shrink-0 px-4 py-3 border-b border-sand flex items-center justify-between bg-white">
            <span className="font-sans text-sm font-medium text-charcoal">{template.name}</span>
            {badgeLabel && (
              <span className="font-sans text-xs text-stone bg-sand/50 px-2 py-1 rounded">
                {badgeLabel}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-stone hover:bg-sand/50 hover:text-charcoal transition-colors"
              aria-label="Kapat"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex justify-center bg-sand/20">
            <MobileFrame>
              <InvitationView content={defaultContent} isPreview />
            </MobileFrame>
          </div>
          <div className="shrink-0 p-4 border-t border-sand bg-white">
            <button
              type="button"
              onClick={handleContinue}
              className="w-full py-3 rounded-lg bg-charcoal text-cream font-sans font-medium hover:bg-charcoal/90 transition-colors"
            >
              Bu Şablonla Devam Et
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
