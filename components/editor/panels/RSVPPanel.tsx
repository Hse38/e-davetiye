"use client";

import type { InvitationContent } from "@/lib/types";

interface RSVPPanelProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function RSVPPanel({ content, updateContent }: RSVPPanelProps) {
  return (
    <div className="space-y-5">
      <h3 className="font-serif text-lg text-charcoal">Katılım (RSVP)</h3>
      <label className="flex items-center gap-2 font-sans text-sm text-charcoal">
        <input
          type="checkbox"
          checked={content.rsvpEnabled}
          onChange={(e) => updateContent({ rsvpEnabled: e.target.checked })}
          className="rounded border-stone"
        />
        Katılım bölümünü göster
      </label>
      <p className="font-sans text-xs text-stone">
        Açıksa misafirler &quot;Katılacağım&quot; / &quot;Katılamayacağım&quot; ile yanıt verebilir.
      </p>
    </div>
  );
}
