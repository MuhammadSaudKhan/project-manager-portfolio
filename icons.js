// Minimal 1.6px-stroke line icons, one per app concept.
// Kept in one place so every tile in the grid shares the same hand.

const ICONS = {
  translate: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 5h8M8 3v2M6.5 5c.4 3 2 5.3 4.5 6.8M10 5c-.8 2.8-2.6 5-5.5 6.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 20l3.5-9 3.5 9M14.9 17.5h5.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  lens: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.2" stroke="currentColor" stroke-width="1.6"/></svg>`,

  voice: `<svg viewBox="0 0 24 24" fill="none"><rect x="9.5" y="3.5" width="5" height="9" rx="2.5" stroke="currentColor" stroke-width="1.6"/><path d="M6 12a6 6 0 0 0 12 0M12 18v2.5M9 20.5h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,

  sound: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 14V10M8.5 17V7M13 20V4M17.5 15.5V8.5M21 12.8V11.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,

  ar: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 4h4M4 4v4M20 4h-4M20 4v4M4 20h4M4 20v-4M20 20h-4M20 20v-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M9 15l5.5-5.5M14 9l1 1M9 15v-2.2L11.2 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  wallpaper: `<svg viewBox="0 0 24 24" fill="none"><rect x="6" y="6" width="13" height="13" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="3.5" y="3.5" width="13" height="13" rx="1.5" stroke="currentColor" stroke-width="1.6"/></svg>`,

  pin: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 21s6.5-6.1 6.5-11A6.5 6.5 0 0 0 5.5 10c0 4.9 6.5 11 6.5 11z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.2" stroke="currentColor" stroke-width="1.6"/></svg>`,

  download: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 4v11M8 11.5l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 18.5h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,

  chat: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v6a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5v-3.5H6.5A2.5 2.5 0 0 1 4 12.5v-6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 9.3l1.1 1.1L12.6 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  qr: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.6"/><rect x="14" y="4" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.6"/><rect x="4" y="14" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.6"/><path d="M15 15h2.2M15 18.5h5M19.5 15v3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
};
