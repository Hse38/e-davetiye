"use client";

import { ReactNode } from "react";

interface MobileFrameProps {
  children: ReactNode;
  className?: string;
}

export default function MobileFrame({ children, className = "" }: MobileFrameProps) {
  return (
    <div
      className={`relative mx-auto rounded-[2.5rem] border-[10px] border-charcoal/90 bg-charcoal shadow-2xl overflow-hidden ${className}`}
      style={{ maxWidth: 360 }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-28 h-6 rounded-b-2xl bg-charcoal/90" />
      <div className="relative w-full overflow-hidden bg-cream" style={{ height: 640 }}>
        <div className="w-full h-full overflow-y-auto overflow-x-hidden overscroll-contain [&>*]:min-h-full">
          {children}
        </div>
      </div>
    </div>
  );
}
