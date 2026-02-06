"use client";

import type { InvitationContent } from "@/lib/types";

interface SectionVisibilitySectionProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

const toggles: { key: keyof InvitationContent; label: string }[] = [
  { key: "showStory", label: "Hikaye bölümü" },
  { key: "showMap", label: "Harita" },
  { key: "rsvpEnabled", label: "Katılım (RSVP)" },
  { key: "showMusic", label: "Müzik düğmesi" },
];

export default function SectionVisibilitySection({ content, updateContent }: SectionVisibilitySectionProps) {
  return (
    <div className="space-y-3">
      <p className="font-sans text-sm text-stone">Davetiyede hangi bölümler görünsün?</p>
      <div className="space-y-2">
        {toggles.map(({ key, label }) => {
          const value = content[key];
          if (typeof value !== "boolean") return null;
          return (
            <label
              key={key}
              className="flex items-center justify-between gap-3 py-2 cursor-pointer"
            >
              <span className="font-sans text-sm text-charcoal">{label}</span>
              <input
                type="checkbox"
                checked={value}
                onChange={(e) => updateContent({ [key]: e.target.checked })}
                className="w-4 h-4 rounded border-stone text-charcoal focus:ring-stone/30"
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}
