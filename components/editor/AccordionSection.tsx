"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AccordionSectionProps {
  id: string;
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export default function AccordionSection(props: AccordionSectionProps) {
  const { id, title, children, defaultOpen = false } = props;
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = "accordion-panel-" + id;
  const triggerId = "accordion-" + id;

  return (
    <section className="border-b border-sand last:border-b-0">
      <button
        type="button"
        id={triggerId}
        onClick={() => setIsOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 px-0 font-sans text-left text-charcoal hover:text-charcoal/80 transition-colors"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="font-medium">{title}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <svg className="w-5 h-5 text-stone" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="overflow-hidden"
            role="region"
            aria-labelledby={triggerId}
          >
            <div className="pb-5 pt-0">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
