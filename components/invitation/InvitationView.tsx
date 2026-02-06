"use client";

import type { InvitationContent } from "@/lib/types";
import { COLOR_PALETTES } from "@/lib/editor-config";
import { getThemeById } from "@/lib/themes";
import HeroSection from "./HeroSection";
import StorySection from "./StorySection";
import EventDetailsSection from "./EventDetailsSection";
import MapSection from "./MapSection";
import CountdownSection from "./CountdownSection";
import RSVPSection from "./RSVPSection";
import FooterSection from "./FooterSection";

interface InvitationViewProps {
  content: InvitationContent;
  slug?: string;
  isPreview?: boolean;
}

export default function InvitationView({ content, slug, isPreview }: InvitationViewProps) {
  const effectiveSlug = slug ?? "preview";
  const theme = content.themeId ? getThemeById(content.themeId) : undefined;
  const effectiveContent: InvitationContent = theme
    ? { ...content, fontOption: theme.fontOption }
    : content;
  const palette = COLOR_PALETTES.find((p) => p.id === content.colorTheme) ?? COLOR_PALETTES[0];

  return (
    <main
      className="min-h-screen"
      data-theme={theme ? content.themeId : ""}
      style={
        theme
          ? undefined
          : ({
              "--inv-primary": palette.primary,
              "--inv-secondary": palette.secondary,
              "--inv-accent": palette.accent,
              "--inv-overlay": palette.overlay,
            } as React.CSSProperties)
      }
    >
      <HeroSection content={effectiveContent} isPreview={isPreview} />
      {content.showStory && <StorySection content={effectiveContent} />}
      <EventDetailsSection content={effectiveContent} />
      {content.showMap && <MapSection content={effectiveContent} />}
      <CountdownSection content={effectiveContent} />
      {content.rsvpEnabled && (
        <RSVPSection slug={effectiveSlug} content={effectiveContent} disabled={isPreview} />
      )}
      <FooterSection content={effectiveContent} />
    </main>
  );
}
