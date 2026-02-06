import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryBySlug, getTemplatesByCategoryId } from "@/lib/mock-data";
import TemplateGallery from "./TemplateGallery";

interface PageProps {
  params: Promise<{ categorySlug: string }>;
}

export default async function CategoryTemplatesPage({ params }: PageProps) {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const templates = getTemplatesByCategoryId(category.id);
  if (templates.length === 0) notFound();

  return (
    <main className="min-h-screen bg-cream">
      <header className="sticky top-0 z-10 px-4 py-5 sm:py-6 flex items-center justify-between max-w-4xl mx-auto bg-cream/80 backdrop-blur-sm border-b border-sand/60">
        <Link href="/" className="font-serif text-xl text-charcoal">
          eDavetiye
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/giris" className="font-sans text-sm text-stone hover:text-charcoal transition-colors">
            Giriş
          </Link>
          <Link href="/kayit" className="font-sans text-sm text-charcoal font-medium">
            Kayıt
          </Link>
        </nav>
      </header>

      <TemplateGallery category={category} templates={templates} />
    </main>
  );
}
