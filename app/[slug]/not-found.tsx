import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-cream flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="font-serif text-3xl text-charcoal mb-2">Davetiye bulunamadı</h1>
        <p className="font-sans text-stone mb-8">
          Bu link geçersiz veya davetiye henüz yayınlanmamış olabilir.
        </p>
        <Link
          href="/"
          className="py-3 px-6 rounded-lg bg-charcoal text-cream font-sans font-medium hover:bg-charcoal/90 transition-colors"
        >
          Ana sayfaya dön
        </Link>
      </div>
    </main>
  );
}
