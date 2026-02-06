"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, defaultTransition, quickTransition } from "@/lib/motion";
import type { InvitationContent } from "@/lib/types";

interface RSVPSectionProps {
  slug: string;
  content: InvitationContent;
  disabled?: boolean;
  onSuccess?: () => void;
}

export default function RSVPSection({ slug, content, disabled, onSuccess }: RSVPSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [attending, setAttending] = useState<boolean | null>(null);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (value: boolean) => {
    if (disabled) return;
    setAttending(value);
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, attending: value, note: note || undefined }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <section ref={ref} className="px-6 py-20 sm:py-28 bg-cream">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={defaultTransition}
          className="max-w-md mx-auto text-center"
        >
          <div className="w-14 h-14 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
            <svg className="w-7 h-7 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-serif text-2xl text-charcoal mb-2">Teşekkürler</h2>
          <p className="font-sans text-stone">
            Yanıtınız kaydedildi. {content.brideName} ve {content.groomName} sizi ağırlamaktan mutluluk duyacak.
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section ref={ref} className="px-6 py-20 sm:py-28 bg-cream">
      <motion.div
        className="max-w-md mx-auto"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
        transition={defaultTransition}
      >
        <h2 className="font-serif text-2xl sm:text-3xl text-charcoal text-center mb-4">
          Katılım
        </h2>
        <p className="font-sans text-stone text-center text-sm mb-10">
          Lütfen katılım durumunuzu belirtin
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <motion.button
            type="button"
            onClick={() => handleSubmit(true)}
            disabled={status === "sending" || disabled}
            className="flex-1 py-4 px-6 rounded-lg border-2 border-charcoal bg-charcoal text-cream font-sans font-medium hover:bg-charcoal/90 transition-colors disabled:opacity-60"
            whileTap={{ scale: 0.98 }}
            transition={quickTransition}
          >
            Katılacağım
          </motion.button>
          <motion.button
            type="button"
            onClick={() => handleSubmit(false)}
            disabled={status === "sending" || disabled}
            className="flex-1 py-4 px-6 rounded-lg border-2 border-stone/50 text-charcoal font-sans font-medium hover:border-stone transition-colors disabled:opacity-60"
            whileTap={{ scale: 0.98 }}
            transition={quickTransition}
          >
            Katılamayacağım
          </motion.button>
        </div>

        {content.rsvpAllowMessage !== false && (
        <div className="mb-4">
          <label htmlFor="rsvp-note" className="font-sans text-sm text-stone block mb-2">
            Not (isteğe bağlı)
          </label>
          <textarea
            id="rsvp-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Mesajınız..."
            rows={3}
            className="w-full px-4 py-3 rounded-lg border border-sand bg-cream text-charcoal placeholder-stone/60 font-sans text-sm resize-none focus:outline-none focus:ring-2 focus:ring-stone/30"
          />
        </div>
        )}

        {status === "error" && (
          <p className="text-sm text-red-600/80 text-center mt-2">
            Bir hata oluştu. Lütfen tekrar deneyin.
          </p>
        )}
      </motion.div>
    </section>
  );
}
