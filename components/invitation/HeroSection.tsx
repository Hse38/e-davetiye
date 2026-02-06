"use client";

import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { fadeUp, defaultTransition, staggerContainer } from "@/lib/motion";
import type { InvitationContent } from "@/lib/types";
import { BACKGROUND_OPTIONS } from "@/lib/editor-config";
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

interface HeroSectionProps {
  content: InvitationContent;
  isPreview?: boolean;
}

export default function HeroSection({ content, isPreview }: HeroSectionProps) {
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const backgroundImageUrl = useMemo(() => {
    if (content.backgroundOption === "custom" && content.customBackgroundUrl) return content.customBackgroundUrl;
    const opt = BACKGROUND_OPTIONS.find((b) => b.id === content.backgroundOption);
    return opt?.imageUrl ?? "";
  }, [content.backgroundOption, content.customBackgroundUrl]);

  const typography = TYPOGRAPHY_STYLES.find((t) => t.id === content.fontOption) ?? TYPOGRAPHY_STYLES[0];
  const overlayOpacity = typeof content.overlayIntensity === "number" ? content.overlayIntensity : 0.25;

  useEffect(() => {
    if (content.backgroundMusicUrl && content.backgroundMusicEnabled && typeof window !== "undefined") {
      audioRef.current = new Audio(content.backgroundMusicUrl);
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [content.backgroundMusicUrl, content.backgroundMusicEnabled]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      audio.currentTime = 0;
    } else {
      audio.play().catch(() => {});
    }
    setMusicPlaying((p) => !p);
  }, [musicPlaying]);

  const showMusic =
    content.showMusic !== false &&
    content.backgroundMusicUrl &&
    content.backgroundMusicEnabled &&
    !isPreview;

  return (
    <section className="relative min-h-dvh min-h-[100dvh] flex flex-col items-center justify-center px-6 py-16 overflow-hidden">
      {backgroundImageUrl ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImageUrl})` }}
          />
          <div
            className="absolute inset-0 bg-black"
            style={{ opacity: overlayOpacity }}
          />
        </>
      ) : (
        <div className="absolute inset-0 bg-cream" />
      )}
      {showMusic && (
        <button
          type="button"
          onClick={toggleMusic}
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:border-white/70 transition-colors bg-black/20"
          aria-label={musicPlaying ? "Müziği kapat" : "Müziği aç"}
        >
          {musicPlaying ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          )}
        </button>
      )}

      <motion.div
        className="relative z-10 text-center max-w-xl mx-auto"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={fadeUp}
          transition={defaultTransition}
          className={`${typography.bodyClass} text-sm uppercase tracking-[0.2em] mb-6`}
          style={{ color: "var(--inv-secondary, #9C958C)" }}
        >
          {content.eventTitle || "Davetiye"}
        </motion.p>
        <motion.h1
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.1 }}
          className={`${typography.headingClass} text-4xl sm:text-5xl md:text-6xl font-medium mb-2`}
          style={{ color: "var(--inv-primary, #2C2826)" }}
        >
          {content.brideName || "Gelin"}
          <span className="block text-2xl sm:text-3xl font-light" style={{ color: "var(--inv-secondary, #9C958C)" }}>&</span>
          {content.groomName || "Damat"}
        </motion.h1>
        <motion.p
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.2 }}
          className={`${typography.bodyClass} text-lg mt-6`}
          style={{ color: "var(--inv-secondary, #9C958C)" }}
        >
          {formatDisplayDate(content.weddingDate)}
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <span className="block w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-white/80"
          />
        </span>
      </motion.div>
    </section>
  );
}
