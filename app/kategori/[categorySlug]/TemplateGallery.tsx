"use client";

import { useState } from "react";
import type { Category, Template } from "@/lib/types";
import TemplateGalleryCard from "@/components/templates/TemplateGalleryCard";
import TemplatePreviewModal from "@/components/templates/TemplatePreviewModal";

interface TemplateGalleryProps {
  category: Category;
  templates: Template[];
}

export default function TemplateGallery({ category, templates }: TemplateGalleryProps) {
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);

  const isCurated = templates.length >= 2 && templates.length <= 4;

  return (
    <>
      <section className="px-4 pt-8 pb-20 max-w-4xl mx-auto">
        <h1 className="font-serif text-2xl sm:text-3xl text-charcoal mb-2">
          {category.name} şablonları
        </h1>
        {isCurated ? (
          <p className="font-sans text-stone text-sm mb-10">
            Özenle hazırlanmış özel tasarımlar. Birini seçip kendi davetiyenizi oluşturun.
          </p>
        ) : (
          <p className="font-sans text-stone text-sm mb-10">
            Bir şablon seçip özelleştirebilir veya önizleyebilirsin.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {templates.map((template, i) => (
            <TemplateGalleryCard
              key={template.id}
              template={template}
              index={i}
              onPreview={setPreviewTemplate}
            />
          ))}
        </div>
      </section>

      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
      />
    </>
  );
}
