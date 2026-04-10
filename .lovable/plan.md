

# Hero Section UI/UX Improvement Plan

## Problem
1. Hero text colors don't match the rest of the homepage — sections like "Featured **Tools**" use the site's `gradient-text` class (cyan-to-blue gradient), but the hero uses a different gradient (`from-primary via-primary to-accent`)
2. Too much text in the hero — the long paragraph listing tool names feels cluttered
3. "For Everyone" line in `text-muted-foreground` looks washed out and disconnected

## Changes (only `src/components/home/HeroSection.tsx`)

### Typography & Color Fixes
- **"Toolnix"** heading: Switch from `bg-gradient-to-r from-primary via-primary to-accent` to the site's `gradient-text` CSS class so it matches "Featured **Tools**" and other sections
- **"250+ Free Tools"**: Keep as `text-foreground` (white) — clean and bold
- **"For Everyone"**: Change from `text-muted-foreground` to `gradient-text` class to add visual punch and match the site's accent style

### Reduce Text Clutter
- Remove the verbose paragraph listing individual tool names (word counter, JSON formatter, image compressor, etc.)
- Replace with a single clean subtitle: "Fast, private, browser-based tools for text, images, PDFs, SEO, code & more."
- Remove the separate "No signup needed" cyan line — fold that into the subtitle
- This keeps SEO keywords present but in a concise, premium format

### Layout Polish
- Reduce hero height from `min-h-[95vh]` to `min-h-[85vh]` — less dead space
- Tighten spacing between heading and search bar (`mb-12` → `mb-8` on subtitle)
- Keep the search bar, trust badges, popular links, and stats section exactly as they are

### What stays unchanged
- All background effects (glow orbs, mesh grid, particles)
- Search bar glassmorphism design
- Trust badges (Instant Access, 100% Private, Free Forever)
- Popular tools links
- Stats section at bottom
- Brand badge at top
- **No changes to any other component or page**

## Summary of Text Changes
```
Before:
  "Toolnix" (custom gradient)
  "250+ Free Tools" (white)
  "For Everyone" (gray/muted)
  [Long paragraph listing 6 tools + "240+ more"]
  "No signup needed — fast, private, and browser-based." (cyan)

After:
  "Toolnix" (site gradient-text class)
  "250+ Free Tools" (white)
  "For Everyone" (site gradient-text class)
  "Fast, private, browser-based tools for text, images, PDFs, SEO, code & more. No signup needed." (muted)
```

