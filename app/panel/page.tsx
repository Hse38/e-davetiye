"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { fadeUp, defaultTransition } from "@/lib/motion";

interface InvitationItem {
  id: string;
  slug: string;
  status: string;
  content: { brideName: string; groomName: string; eventTitle: string };
  updatedAt: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading, logout } = useAuth();
  const [list, setList] = useState<InvitationItem[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const refreshList = () => {
    if (!user) return;
    fetch(`/api/invitations?userId=${encodeURIComponent(user.id)}`)
      .then((r) => r.json())
      .then((data) => (Array.isArray(data) ? setList(data) : []));
  };

  const handleUnpublish = async (id: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/invitations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "draft" }),
      });
      if (res.ok) refreshList();
    } finally {
      setUpdatingId(null);
    }
  };

  useEffect(() => {
    if (!user) return;
    fetch(`/api/invitations?userId=${encodeURIComponent(user.id)}`)
      .then((r) => r.json())
      .then((data) => (Array.isArray(data) ? setList(data) : []))
      .catch(() => setList([]))
      .finally(() => setLoadingList(false));
  }, [user]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/giris?redirect=/panel");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center">
        <p className="font-sans text-stone">Yükleniyor...</p>
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-cream">
      <header className="px-4 py-6 flex items-center justify-between max-w-4xl mx-auto border-b border-sand">
        <Link href="/" className="font-serif text-xl text-charcoal">
          eDavetiye
        </Link>
        <div className="flex items-center gap-4">
          <span className="font-sans text-sm text-stone">{user.email}</span>
            <button
            type="button"
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="font-sans text-sm text-stone hover:text-charcoal"
          >
            Çıkış
          </button>
        </div>
      </header>

      <section className="px-4 py-10 max-w-2xl mx-auto">
        <h1 className="font-serif text-2xl text-charcoal mb-2">Davetiyelerim</h1>
        <p className="font-sans text-stone text-sm mb-8">
          Oluşturduğun davetiyeleri buradan düzenleyebilir veya görüntüleyebilirsin.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 font-sans text-charcoal font-medium mb-8 hover:underline"
        >
          ← Yeni davetiye oluştur
        </Link>

        {loadingList ? (
          <p className="font-sans text-stone text-sm">Yükleniyor...</p>
        ) : list.length === 0 ? (
          <motion.div
            className="rounded-2xl border border-sand bg-white p-8 text-center"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={defaultTransition}
          >
            <p className="font-sans text-stone mb-4">Henüz davetiye oluşturmadın.</p>
            <Link
              href="/"
              className="inline-block py-2.5 px-5 rounded-lg bg-charcoal text-cream font-sans text-sm font-medium"
            >
              İlk davetiyeni oluştur
            </Link>
          </motion.div>
        ) : (
          <ul className="space-y-4">
            {list.map((inv, i) => (
              <motion.li
                key={inv.id}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ ...defaultTransition, delay: i * 0.05 }}
                className="rounded-2xl border border-sand bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-serif text-lg text-charcoal">
                      {inv.content?.brideName && inv.content?.groomName
                        ? `${inv.content.brideName} & ${inv.content.groomName}`
                        : inv.content?.eventTitle || "Davetiye"}
                    </p>
                    <p className="font-sans text-xs text-stone mt-1">
                      {new Date(inv.updatedAt).toLocaleDateString("tr-TR")}
                    </p>
                  </div>
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full font-sans text-xs ${
                      inv.status === "published"
                        ? "bg-sage/20 text-sage"
                        : "bg-stone/20 text-stone"
                    }`}
                  >
                    {inv.status === "published" ? "Yayında" : "Taslak"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Link
                    href={`/editor?edit=${inv.id}`}
                    className="py-2 px-4 rounded-lg border border-sand font-sans text-sm text-charcoal hover:bg-sand/30"
                  >
                    Düzenle
                  </Link>
                  {inv.status === "published" && (
                    <>
                      <a
                        href={`/${inv.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-4 rounded-lg border border-sand font-sans text-sm text-charcoal hover:bg-sand/30"
                      >
                        Görüntüle
                      </a>
                      <button
                        type="button"
                        onClick={() => handleUnpublish(inv.id)}
                        disabled={updatingId === inv.id}
                        className="py-2 px-4 rounded-lg border border-stone/50 font-sans text-sm text-stone hover:bg-sand/30 disabled:opacity-60"
                      >
                        Yayından kaldır
                      </button>
                    </>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
