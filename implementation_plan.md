# Kinetic Studio — Fix & Refactor Pass

Implementation plan for the 9-item engineering audit, confirmed against current codebase.

---

## Priority 1 — Quick Wins

### 1. Delete Unused Shadcn Primitives

**Confirmed**: `src/components/ui/` has 49 files. Only these are actually imported by app code:

| Component | Imported by |
|---|---|
| `dialog.tsx` | `CTABar.tsx` |
| `sonner.tsx` | `App.tsx` |
| `toast.tsx` | `toaster.tsx`, `hooks/use-toast.ts` |
| `toaster.tsx` | `App.tsx` |
| `tooltip.tsx` | `App.tsx` |

Some UI files cross-import each other (e.g. `form.tsx` → `label.tsx`, `carousel.tsx` → `button.tsx`, `sidebar.tsx` → many others), but since none of *those* are imported by app code either, the entire dependency chain is dead.

#### [DELETE] 44 unused files:
`accordion.tsx`, `alert-dialog.tsx`, `alert.tsx`, `aspect-ratio.tsx`, `avatar.tsx`, `badge.tsx`, `breadcrumb.tsx`, `button.tsx`, `calendar.tsx`, `card.tsx`, `carousel.tsx`, `chart.tsx`, `checkbox.tsx`, `collapsible.tsx`, `command.tsx`, `context-menu.tsx`, `drawer.tsx`, `dropdown-menu.tsx`, `form.tsx`, `hover-card.tsx`, `input-otp.tsx`, `input.tsx`, `label.tsx`, `menubar.tsx`, `navigation-menu.tsx`, `pagination.tsx`, `popover.tsx`, `progress.tsx`, `radio-group.tsx`, `resizable.tsx`, `scroll-area.tsx`, `select.tsx`, `separator.tsx`, `sheet.tsx`, `sidebar.tsx`, `skeleton.tsx`, `slider.tsx`, `switch.tsx`, `table.tsx`, `tabs.tsx`, `textarea.tsx`, `toggle-group.tsx`, `toggle.tsx`, `use-toast.ts`

#### [KEEP] 5 files:
`dialog.tsx`, `sonner.tsx`, `toast.tsx`, `toaster.tsx`, `tooltip.tsx`

> [!IMPORTANT]
> The `use-toast.ts` in `ui/` is a re-export shim (see Item 2). It will be deleted as part of this cleanup since nothing imports from it.

---

### 2. Fix Duplicate `use-toast` Hook

**Confirmed**: `src/components/ui/use-toast.ts` is a 4-line re-export of `src/hooks/use-toast.ts`. No file imports from `@/components/ui/use-toast` — the only consumer (`toaster.tsx`) already imports directly from `@/hooks/use-toast`.

**Action**: Delete `src/components/ui/use-toast.ts` (already covered by Item 1). No import rewiring needed.

---

### 3. Fix SEO / Social Metadata in `index.html`

**Confirmed**: `index.html` has OG/Twitter tags but they contain placeholder content:
- Description says "An interactive website builder" (incorrect — this is a design agency site)
- `og:url` is missing entirely
- `twitter:site` references `@Lovable` (should be the agency's handle or removed)
- TODOs still present in comments

#### [MODIFY] [index.html](file:///Users/akayr/interactive-design-studio/index.html)
- Update `<title>`, `og:title`, `twitter:title` → `"Kinetic — Systems & Aesthetics | Design & Dev Agency"`
- Update description/`og:description`/`twitter:description` → accurate agency copy
- Add `og:url` with canonical URL placeholder
- Remove `@Lovable` from `twitter:site` (replace with `@kinetic_studio` placeholder)
- Remove TODO comments
- Keep the existing OG image URL (it's a valid preview screenshot)

---

## Priority 2 — Functionality Gaps

### 4. Real Lead-Capture Form in CTABar Dialog

**Confirmed**: `CTABar.tsx` dialog contains only `mailto:` and `tel:` links plus a static address block.

#### [MODIFY] [CTABar.tsx](file:///Users/akayr/interactive-design-studio/src/components/kinetic/CTABar.tsx)
- Replace `ContactDialogContent` static links with a multi-field form: Name, Email, Message
- Use controlled React state + basic validation (required fields, email format)
- Loading spinner on submit button
- Submit handler stubbed with `// TODO: connect to webhook (e.g. Formspree)`
- On success → show toast via existing `sonner` (`toast.success(...)`)
- On error → show error toast
- Keep the existing address block below the form as supplementary contact info

> [!IMPORTANT]
> No webhook endpoint was provided. The submit handler will be stubbed. The form UI, validation, loading state, and toast feedback will all be fully functional.

---

### 5. Extract Hardcoded Data to `src/config/`

**Confirmed**: Hardcoded arrays exist in:
- `WorkPage.tsx` lines 12–63: `projects` array (5 items with title, year, desc, tags, color, text, img, url)
- `ProcessPage.tsx` lines 5–10: `steps` array (4 items with n, title, desc, icon, color)
- `LabPage.tsx` lines 4–11: `experiments` array (6 items)

#### [NEW] [projects.ts](file:///Users/akayr/interactive-design-studio/src/config/projects.ts)
- Typed `Project` interface, exported `projects` and `filters` arrays

#### [NEW] [processSteps.ts](file:///Users/akayr/interactive-design-studio/src/config/processSteps.ts)
- Typed `ProcessStep` interface, exported `steps` array

#### [NEW] [experiments.ts](file:///Users/akayr/interactive-design-studio/src/config/experiments.ts)
- Typed `Experiment` interface, exported `experiments` array

#### [MODIFY] [WorkPage.tsx](file:///Users/akayr/interactive-design-studio/src/components/kinetic/WorkPage.tsx)
- Remove inline `projects`/`filters`, import from config

#### [MODIFY] [ProcessPage.tsx](file:///Users/akayr/interactive-design-studio/src/components/kinetic/ProcessPage.tsx)
- Remove inline `steps`, import from config

#### [MODIFY] [LabPage.tsx](file:///Users/akayr/interactive-design-studio/src/components/kinetic/LabPage.tsx)
- Remove inline `experiments`, import from config

---

## Priority 3 — UI/UX and Polish

### 6. Dark Mode Toggle

**Confirmed**: `tailwind.config.ts` has `darkMode: ["class"]` configured but no `.dark` class is ever toggled, and `index.css` has no dark-mode CSS variable overrides.

#### [MODIFY] [index.css](file:///Users/akayr/interactive-design-studio/src/index.css)
- Add `.dark` variant of all CSS custom properties (inverted sand/ink palette)

#### [NEW] [ThemeToggle.tsx](file:///Users/akayr/interactive-design-studio/src/components/kinetic/ThemeToggle.tsx)
- Sun/Moon icon toggle button
- Reads/writes `localStorage` key `"theme"`
- Toggles `.dark` class on `<html>` element
- Respects `prefers-color-scheme` on first visit

#### [MODIFY] [Navbar.tsx](file:///Users/akayr/interactive-design-studio/src/components/kinetic/Navbar.tsx)
- Add `ThemeToggle` to the nav bar

---

### 7. Mobile Animation Frame Drop Audit

**Confirmed**: `Index.tsx` uses `<AnimatePresence mode="wait">` with a single `<motion.div key={section}>` wrapper. This is already well-structured — only one section animates at a time. The `WorkPage.tsx` uses `layout` prop on project cards which can cause forced reflows.

#### [MODIFY] [WorkPage.tsx](file:///Users/akayr/interactive-design-studio/src/components/kinetic/WorkPage.tsx)
- Remove `layout` prop from project `<motion.a>` cards (it triggers expensive FLIP animations on every filter change that aren't needed since cards already have `initial`/`animate` props)
- Add `will-change: "transform, opacity"` to the page transition wrapper only (not to individual cards)

---

### 8. Mobile CTA-Bar / Chat-Bubble Overlap Verification

**Confirmed**: `CTABar.tsx` line 101 already has `bottom-28 sm:bottom-8` on the floating chat bubble, pushing it above the CTA bar on mobile. This needs visual verification at 375px, 390px, 428px widths.

**Action**: Verify in browser devtools at the three breakpoints. If it holds, mark as confirmed. If overlap exists, adjust spacing.

---

## Priority 4 — Assets & Performance

### 9. Convert Portfolio JPEGs to WebP

**Confirmed**: 5 JPEG files totaling ~340KB in `src/assets/`:
- `work-eleve.jpg` (63KB)
- `work-handloom.jpg` (36KB)
- `work-kalanjali.jpg` (76KB)
- `work-streetkult.jpg` (106KB)
- `work-vibes.jpg` (51KB)

#### Action:
- Convert each to `.webp` using `cwebp` (quality 80)
- Update imports in `WorkPage.tsx` (or the new `config/projects.ts` by this point)
- Delete original JPEGs
- Confirm no visual regression

---

## Verification Plan

### Automated Tests
After each item: `npm run test` → expect 7/7 passing.

### Build Check
After all items: `npm run build` → clean compilation, no errors.

### Manual Verification
- Items 3, 6, 8: visual inspection in browser/devtools
- Item 4: form interaction test (submit, validation errors, success toast)
- Item 9: compare WebP screenshots against JPEG originals
