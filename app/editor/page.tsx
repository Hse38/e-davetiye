"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { getTemplateBySlug, getDefaultContentForTemplate } from "@/lib/mock-data";
import type { InvitationContent } from "@/lib/types";
import EditorLayout from "@/components/editor/EditorLayout";

function EditorContent() {
  const searchParams = useSearchParams();
  const templateSlug = searchParams.get("template");
  const editId = searchParams.get("edit");

  const [content, setContent] = useState<InvitationContent | null>(null);
  const [templateName, setTemplateName] = useState<string>("");
  const [templateId, setTemplateId] = useState<string>("tpl-wedding");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (editId) {
      fetch(`/api/invitations/${editId}`)
        .then((r) => r.ok ? r.json() : null)
        .then((inv) => {
          if (inv?.content) {
            const defaults = getDefaultContentForTemplate(inv.templateId ?? "tpl-wedding");
            setContent({ ...defaults, ...inv.content });
            setTemplateName(inv.templateName ?? "Düzenle");
            setTemplateId(inv.templateId ?? "tpl-wedding");
          } else setError("Davetiye bulunamadı.");
        })
        .catch(() => setError("Yüklenemedi."));
      return;
    }
    if (!templateSlug) {
      setError("Şablon seçilmedi.");
      return;
    }
    const template = getTemplateBySlug(templateSlug);
    if (!template) {
      setError("Geçersiz şablon.");
      return;
    }
    setTemplateName(template.name);
    setTemplateId(template.id);
    const defaultContent = getDefaultContentForTemplate(template.id);
    setContent(defaultContent);
  }, [templateSlug, editId]);

  useEffect(() => {
    if (editId || !templateId) return;
    try {
      const raw = typeof window !== "undefined" && localStorage.getItem("edavetiye_editor_draft");
      if (!raw) return;
      const draft = JSON.parse(raw) as { templateId?: string; content?: InvitationContent };
      if (draft.templateId === templateId && draft.content) setContent(draft.content);
    } catch {
      // ignore
    }
  }, [templateId, editId]);

  const updateContent = useCallback((updates: Partial<InvitationContent>) => {
    setContent((prev) => (prev ? { ...prev, ...updates } : null));
  }, []);

  if (error) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center p-6">
        <div className="text-center">
          <p className="font-sans text-stone mb-4">{error}</p>
          <Link href="/" className="text-charcoal font-medium underline">
            Ana sayfaya dön
          </Link>
        </div>
      </main>
    );
  }

  if (!content) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center">
        <p className="font-sans text-stone">Yükleniyor...</p>
      </main>
    );
  }

  return (
    <EditorLayout
      content={content}
      updateContent={updateContent}
      templateName={templateName}
      templateId={templateId}
      invitationId={editId ?? undefined}
    />
  );
}

export default function EditorPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-cream flex items-center justify-center">
          <p className="font-sans text-stone">Yükleniyor...</p>
        </main>
      }
    >
      <EditorContent />
    </Suspense>
  );
}
