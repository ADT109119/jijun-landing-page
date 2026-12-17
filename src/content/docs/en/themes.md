---
title: Theme Development Guide
description: Create custom Easy Accounting themes with a single JSON file overriding 10 semantic wabi-* color variables and CSS-selector icon replacements.
locale: en
docSlug: themes
category: developers
order: 5
badge: THEME_DEV_GUIDE.md
sourceFile: THEME_DEV_GUIDE.md
keywords: [theme, JSON, CSS variables, wabi-bg, SVG, sanitizer, whitelist, Sakura, theme store]
---

## 1. Theme JSON Structure

An Easy Accounting theme is a single declarative `.json` file composed of metadata, `colors` token overrides, and optional `icons` replacements:

```json
{
  "id": "com.yourname.themename",
  "name": "My Custom Theme",
  "description": "A calm custom color palette",
  "version": "1.0",
  "author": "Your Name",
  "colors": {
    "wabi-bg": "#121212",
    "wabi-primary": "#BB86FC",
    "wabi-expense": "#CF6679",
    "wabi-income": "#03DAC6",
    "wabi-accent": "#03DAC6",
    "wabi-text-primary": "#E1E1E1",
    "wabi-text-secondary": "#A0A0A0",
    "wabi-surface": "#1E1E1E",
    "wabi-border": "#2C2C2C",
    "wabi-keypad": "#334155"
  },
  "icons": {
    "nav#bottom-nav a[data-page='home'] i.fa-house": {
      "type": "fontawesome",
      "className": "fa-solid fa-moon"
    }
  }
}
```

---

## 2. The 10 Semantic Color Tokens

Overriding these 10 CSS variables immediately updates the entire TailwindCSS-powered interface:

| Token Key | Default | Usage |
| --------- | ------- | ----- |
| `wabi-bg` | `#F5F5F3` | Base page background |
| `wabi-primary` | `#334A52` | Primary brand color (headers, primary buttons, titles) |
| `wabi-expense` | `#B95A5A` | Expense amounts & buttons |
| `wabi-income` | `#6A9C89` | Income amounts & buttons |
| `wabi-accent` | `#E2B67A` | Accent highlight (primarily the floating `+` quick-add button) |
| `wabi-text-primary` | `#2D3748` | Primary headings and body copy |
| `wabi-text-secondary` | `#718096` | Secondary descriptions & muted labels |
| `wabi-surface` | `#FFFFFF` | Card & transaction item surfaces |
| `wabi-border` | `#E2E8F0` | Dividers & card borders |
| `wabi-keypad` | `#E5E7EB` | Calculator keypad background |

> **Security Filtering (v2.1.6.4+)**: Color keys are restricted to alphanumeric, hyphen, and underscore characters; dangerous characters (`;`, `}`, `@`, `<`, `>`) are stripped from values to prevent CSS injection. Standard HEX colors are recommended for maximum compatibility.

---

## 3. Icon Replacement Modes (`icons`)

Each key under `icons` is a **CSS Selector**. `ThemeManager` watches dynamic page transitions with a `MutationObserver` and swaps matched icons using one of three modes:

### Mode A: FontAwesome Class

```json
"nav#bottom-nav a[data-page='home'] i.fa-house": {
  "type": "fontawesome",
  "className": "fa-solid fa-star"
}
```

### Mode B: Inline Static SVG

```json
".add-btn-icon": {
  "type": "svg",
  "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M12 2L2 22h20L12 2z\"/></svg>",
  "className": "text-wabi-primary w-6 h-6"
}
```

> **Strict SVG Whitelist Sanitizer (v2.1.9.4+)**: Every `svg` and `svgPreview` string is sanitized via HTML5 `DOMParser`:
> - Only static vector tags (`svg`, `path`, `circle`, `ellipse`, `rect`, `line`, `polyline`, `polygon`, `g`, `defs`, `linearGradient`, `radialGradient`, `stop`, `title`, `clipPath`, `mask`, `a`) are kept.
> - `<script>`, `<foreignObject>`, `<iframe>`, `<style>`, `<use>`, SMIL animations, `on*` event attributes, and dangerous URIs (`javascript:`, `data:`, `vbscript:`) are stripped automatically to block XSS.

### Mode C: Image / Base64 Data URL

```json
"#sidebar-ledger-icon i": {
  "type": "image",
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "className": "rounded-full shadow-sm",
  "width": "24px",
  "height": "24px"
}
```

Prefer inline **Base64 Data URLs** so custom icons render reliably even when completely offline.

---

## 4. Registering in the Built-In Store (`public/themes/index.json`)

To publish a theme to the built-in Theme Store, add a catalog entry to `public/themes/index.json`:

```json
{
  "id": "com.yourname.themename",
  "name": "Theme Display Name",
  "description": "Short theme summary",
  "version": "1.0",
  "author": "Author Name",
  "file": "themes/yourtheme.json",
  "svgPreview": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\">...</svg>",
  "iconPreview": "fa-solid fa-moon",
  "colorsPreview": {
    "bg": "#FFF0F5",
    "primary": "#D53F8C",
    "surface": "#FFFFFF",
    "accent": "#FFB6C1"
  }
}
```

### Thumbnail Fallback Order
1. **`svgPreview` (Highest priority)**: Use `viewBox` and `fill="currentColor"` so the store card renders a crisp white vector emblem over your `primary` color swatch (like Sakura’s 5-petal blossom).
2. **`iconPreview`**: Renders the FontAwesome class in `primary` over `bg`.
3. **Fallback dot**: Renders a `primary` dot over `bg` if neither is provided.

---

## 5. Testing & Publishing Checklist

1. Import your `.json` file directly in **Settings → Appearance Themes** to preview live contrast across home, keypad, and analytics screens.
2. When contributing to the official repo, add `public/themes/yourtheme.json`, register it in `public/themes/index.json`, and run `npm run build && npx cap sync android` to verify store thumbnails and version-update checks.
