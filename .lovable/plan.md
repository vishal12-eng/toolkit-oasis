

# SEO & Content Improvement Plan for Toolnix

## Overview
Three major deliverables: (1) SEO improvements across all page types to rank for tool-name queries and "toolnix", (2) a brand-authority blog post, and (3) a generated OG image.

---

## 1. Generate OG Image (`og-image.png`)

Use the Lovable AI image generation endpoint to create a 1200x630 OG image with:
- Dark cinematic background matching site theme (#0B0E11)
- "Toolnix" in large bold text
- Tagline: "250+ Free Online Tools"
- Subtle gradient/glow effects
- Save to `public/og-image.png`

**Why**: Currently referencing `og-image.png` in all meta tags but the file doesn't exist, causing broken social previews.

---

## 2. Add Brand Authority Blog Post

Add a new blog post entry in `src/data/blogPosts.ts`:
- **Slug**: `what-is-toolnix`
- **Title**: "What is Toolnix? The Ultimate Free Online Tools Platform"
- **Content**: ~1200 words covering what Toolnix is, categories of tools, why it's free, how it works, use cases, comparison to alternatives
- **Category**: General/text (to appear prominently)
- **Tags**: toolnix, free online tools, tool platform, browser tools

This post creates a dedicated indexable page for the "toolnix" brand query, building topical authority.

---

## 3. SEO Improvements Across All Pages

### 3a. Tool Pages — Title Tag Enhancement (`ToolLayout.tsx`)
Current: `{title} – Free Online Tool | Toolnix`
Change to: `{title} – Free {title} Online | Toolnix`

More importantly, make tool titles match **exact search queries**. E.g., "Word Counter" should produce title "Free Word Counter Online — Count Words Instantly | Toolnix". Update the meta description to be more CTR-optimized with the tool name repeated naturally.

### 3b. Homepage — Strengthen Brand Signal (`Index.tsx`)
- Add `"Toolnix"` as the first word in the `<title>` (already done)
- Add a visible "About Toolnix" section on homepage with the brand name mentioned 3-4 times in natural prose — this reinforces brand entity for Google

### 3c. Category Pages — Tool-Name Keywords (`Category.tsx`)
- Each category page title already branded. Ensure each tool listed has its name as anchor text (already done via links).

### 3d. About Page SEO (`About.tsx`)
- Update title to "About Toolnix — Free Online Tools Platform"
- Add structured `Organization` schema
- Mention "Toolnix" naturally 5-6 times in content

### 3e. Footer — Add "About Toolnix" Text
Already has brand description. Will enhance with more keyword-rich copy mentioning tool categories.

### 3f. Add Internal Links from Blog Post to Key Tool Pages
The new blog post will link to 10+ individual tools, distributing link equity.

---

## 4. Technical SEO Fixes

### 4a. `index.html` — Add `name` meta for Google Knowledge Panel
```html
<meta name="name" content="Toolnix" />
```

### 4b. Sitemap — Add blog post URL
Add `what-is-toolnix` blog entry to `public/sitemap.xml`.

### 4c. Homepage — Add visible "What is Toolnix?" content section
A new component `AboutToolnix.tsx` with ~150 words of brand-defining content visible on homepage. This directly targets the "toolnix" query with on-page content.

---

## Files to Create/Modify

| File | Action |
|------|--------|
| `public/og-image.png` | Generate via AI image API |
| `src/data/blogPosts.ts` | Add "What is Toolnix?" blog post |
| `src/components/tools/ToolLayout.tsx` | Improve tool page titles & meta |
| `src/pages/Index.tsx` | Add AboutToolnix section |
| `src/components/home/AboutToolnix.tsx` | New — brand content section |
| `src/pages/About.tsx` | Enhance SEO metadata |
| `index.html` | Add brand meta tag |
| `public/sitemap.xml` | Add blog post URL |

