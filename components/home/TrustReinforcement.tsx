"use client";

import { motion, useReducedMotion } from "framer-motion";

const items = [
  {
    label: "Dakikalar içinde hazır",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "Mobil uyumlu",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Paylaşmaya hazır link",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.172-1.172a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.172 1.172a4 4 0 00-.828 2.172z" />
      </svg>
    ),
  },
];

export default function TrustReinforcement() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="flex flex-wrap justify-center gap-x-8 gap-y-3 sm:gap-x-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.5,
        delay: reduceMotion ? 0 : 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {items.map((item, i) => (
        <span
          key={item.label}
          className="inline-flex items-center gap-2 font-sans text-xs text-stone/80"
        >
          <span className="text-stone/60" aria-hidden>
            {item.icon}
          </span>
          {item.label}
        </span>
      ))}
    </motion.div>
  );
}
