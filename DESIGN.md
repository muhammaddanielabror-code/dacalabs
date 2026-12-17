# DACA Labs interactive header

Preserves the original five service pillars and Swiss editorial brand. React and Framer Motion implement circular service motion, pointer tilt, scroll rotation, swipe navigation, pause controls, and keyboard access. Reduced-motion disables ambient, pointer and scroll transforms. Animation pauses when offscreen, the document is hidden, a dialog is open, or the orbit has pointer/keyboard focus.

## Verification — 17 December 2026
- TypeScript and Vite production build passed.
- All five orbit services open the corresponding drawers by keyboard; Escape closes them.
- Next-service control and EN/ID orbit copy checked in browser.
- No document horizontal overflow at iframe viewport widths 360, 390, 430, 768, 1024, 1280, 1440 and 1920px (15px reserved for scrollbar).
- Desktop and 360px compositions visually inspected.
- Physical touch devices, OS reduced-motion switching, Lighthouse and a whole-site regression audit were not performed in this scoped update.

## 17 December 2026 — refined business-facing presentation
Preserved page sections, their order, DACA logo, headline and subheadline. Replaced the hero orbit with four bilingual benefit cards and lightweight illustrative HTML/CSS visuals, without generated assets or fictional client screenshots. Updated palette, one Inter font family, 64px blurred navigation, consultation CTA, spacing and typography. Rewrote founder experience exactly as supplied, shortened biography and grouped expertise into four areas. Simplified selected operational/security copy while retaining accurate project attribution.

Checks: production TypeScript/Vite build; desktop and 360px screenshots; all four detail buttons, consultation modal, Escape, mobile navigation, EN/ID; no document overflow at 360/390/430/768/1024/1280/1440/1920 iframe widths. Reduced-motion rules inspected in code. Physical-device touch, OS reduced-motion and Lighthouse were not measured. No new raster images were required.
