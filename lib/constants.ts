// Slugs that are app routes — public invitation URLs must not match these.
export const RESERVED_SLUGS = new Set([
  "giris",
  "kayit",
  "panel",
  "kategori",
  "editor",
  "api",
  "d",
  "new",
  "edit",
  "invitation",
  "create",
  "_next",
  "favicon.ico",
]);

export const SLUG_REGEX = /^[a-z0-9][a-z0-9-]*[a-z0-9]$|^[a-z0-9]$/;
export const SLUG_MIN = 3;
export const SLUG_MAX = 30;
