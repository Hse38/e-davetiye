"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Category } from "@/lib/types";

interface CategoryCardProps {
  category: Category;
  icon: React.ReactNode;
  index: number;
}

export default function CategoryCard({ category, icon, index }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      className="origin-center"
    >
      <Link
        href={`/kategori/${category.slug}`}
        className="group flex items-center gap-4 w-full py-5 px-5 sm:py-6 sm:px-6 rounded-2xl bg-white border border-sand/80 text-left transition-colors duration-300 hover:border-stone/40 hover:shadow-lg hover:shadow-stone/10 focus:outline-none focus:ring-2 focus:ring-stone/20 focus:ring-offset-2"
        style={{ WebkitTapHighlightColor: "transparent" }}
      >
        <span className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-sand/50 flex items-center justify-center text-charcoal/80 group-hover:bg-sand/70 transition-colors">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <span className="font-serif text-lg sm:text-xl font-medium text-charcoal block">
            {category.name}
          </span>
          <span className="font-sans text-sm text-stone mt-0.5 block">
            {category.description}
          </span>
        </div>
        <span className="flex-shrink-0 text-stone/50 group-hover:text-stone transition-colors" aria-hidden>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </Link>
    </motion.div>
  );
}
