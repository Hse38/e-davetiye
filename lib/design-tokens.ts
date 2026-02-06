/**
 * Global design tokens — FIXED across the entire platform.
 * Never change per theme. Ensures brand consistency: calm, trustworthy, premium.
 */

export const SPACING = {
  0: "0",
  1: "0.25rem",   // 4px
  2: "0.5rem",    // 8px
  3: "0.75rem",   // 12px
  4: "1rem",      // 16px
  5: "1.25rem",   // 20px
  6: "1.5rem",    // 24px
  8: "2rem",      // 32px
  10: "2.5rem",   // 40px
  12: "3rem",     // 48px
  16: "4rem",     // 64px
  20: "5rem",     // 80px
  24: "6rem",     // 96px
} as const;

export const RADIUS = {
  none: "0",
  sm: "0.375rem",   // 6px
  DEFAULT: "0.5rem", // 8px
  md: "0.75rem",    // 12px
  lg: "1rem",       // 16px
  xl: "1.25rem",   // 20px
  "2xl": "1.5rem",  // 24px
  "3xl": "2rem",   // 32px
} as const;

/** Base duration in ms. Themes can scale via animation mood. */
export const MOTION = {
  durationFast: 0.3,
  durationBase: 0.5,
  durationSlow: 0.7,
  easeOut: [0.25, 0.46, 0.45, 0.94] as const,
  easeSoft: [0.4, 0, 0.2, 1] as const,
} as const;

/** Typography scale — hierarchy rules (relative). */
export const TYPE = {
  xs: "0.75rem",
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
} as const;
