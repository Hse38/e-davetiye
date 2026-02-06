"use client";

import type { InvitationContent } from "@/lib/types";

interface BasicInfoPanelProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function BasicInfoPanel({ content, updateContent }: BasicInfoPanelProps) {
  return (
    <div className="space-y-5">
      <h3 className="font-serif text-lg text-charcoal">Temel bilgiler</h3>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Gelin adı</label>
        <input
          type="text"
          value={content.brideName}
          onChange={(e) => updateContent({ brideName: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          placeholder="Elif"
        />
      </div>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Damat adı</label>
        <input
          type="text"
          value={content.groomName}
          onChange={(e) => updateContent({ groomName: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          placeholder="Can"
        />
      </div>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Etkinlik başlığı</label>
        <input
          type="text"
          value={content.eventTitle}
          onChange={(e) => updateContent({ eventTitle: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          placeholder="Düğün Davetiyesi"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block font-sans text-sm text-charcoal mb-1">Tarih</label>
          <input
            type="date"
            value={content.weddingDate}
            onChange={(e) => updateContent({ weddingDate: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          />
        </div>
        <div>
          <label className="block font-sans text-sm text-charcoal mb-1">Saat</label>
          <input
            type="text"
            value={content.weddingTime}
            onChange={(e) => updateContent({ weddingTime: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
            placeholder="18:00"
          />
        </div>
      </div>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Açıklama / Hikaye</label>
        <textarea
          value={content.storyText}
          onChange={(e) => updateContent({ storyText: e.target.value })}
          rows={4}
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm resize-none focus:outline-none focus:ring-2 focus:ring-stone/30"
          placeholder="Kısa bir hikaye veya davet metni..."
        />
      </div>
    </div>
  );
}
