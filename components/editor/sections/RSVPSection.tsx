"use client";

import type { InvitationContent } from "@/lib/types";

interface RSVPSectionProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function RSVPSection({ content, updateContent }: RSVPSectionProps) {
  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 font-sans text-sm text-charcoal cursor-pointer">
        <input
          type="checkbox"
          checked={content.rsvpEnabled}
          onChange={(e) => updateContent({ rsvpEnabled: e.target.checked })}
          className="rounded border-stone text-charcoal"
        />
        Katılım bölümünü göster
      </label>
      {content.rsvpEnabled && (
        <label className="flex items-center gap-2 font-sans text-sm text-charcoal cursor-pointer">
          <input
            type="checkbox"
            checked={content.rsvpAllowMessage}
            onChange={(e) => updateContent({ rsvpAllowMessage: e.target.checked })}
            className="rounded border-stone text-charcoal"
          />
          İsteğe bağlı mesaj alanı
        </label>
      )}
    </div>
  );
}
