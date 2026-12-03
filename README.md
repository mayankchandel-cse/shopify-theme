# Demo Store Theme

A minimal, complete Shopify Online Store 2.0 (JSON-template) theme for a small
demo store. Built as a portfolio project to show a working Shopify Liquid
theme structure — no real products, clients, or store are involved. All
content in the theme is generic demo/sample content.

## Stack

- **Shopify Liquid** — `layout/theme.liquid`, sections, snippets, JSON templates
- **Shopify Online Store 2.0** — JSON templates (`templates/*.json`) + section
  schemas (`{% schema %}` blocks)
- **CSS** — plain `assets/base.css`, no framework, responsive product grid
- **JavaScript** — plain vanilla JS (`assets/theme.js`), no dependencies
- **Locales** — English translations in `locales/en.default.json`

## File structure

```
shopify-theme/
├── README.md
├── assets/
│   ├── base.css          # All theme styles (variables from theme settings)
│   └── theme.js          # Mobile menu toggle + quantity guard
├── config/
│   ├── settings_data.json    # Default theme settings values
│   └── settings_schema.json  # Theme editor settings (colours, logo, fonts)
├── layout/
│   └── theme.liquid      # HTML shell, header/footer sections, assets
├── locales/
│   └── en.default.json   # English translations
├── sections/
│   ├── featured-collection.liquid  # Featured products, uses product-card snippet
│   ├── footer.liquid
│   ├── header.liquid
│   ├── hero.liquid
│   ├── main-collection.liquid     # Collection page (paginated grid)
│   └── main-product.liquid        # Product page (variant form, add to cart)
├── snippets/
│   └── product-card.liquid   # Reusable product card (image, title, price)
└── templates/
    ├── collection.json   # Uses main-collection
    ├── index.json        # Home: hero + featured-collection
    └── product.json      # Uses main-product
```

## How to use

### Option A — Upload in Shopify admin (no CLI needed)

1. Zip the contents of this folder (the zip must contain `layout/`,
   `templates/`, `sections/`, etc. at its top level, not a nested folder).
2. In Shopify admin go to **Online Store → Themes → Add theme → Upload zip file**.
3. Select the zip, then **Publish** or **Customize** to edit colours, logo,
   announcement text, hero copy, and the featured collection.
4. Add a few sample products and a collection in the admin, then pick that
   collection in the Featured collection section — the home page shows
   placeholder sample cards until a real collection is chosen.

### Option B — Shopify CLI (for local development)

```bash
shopify theme dev --store <your-store>.myshopify.com
```

This requires a Shopify partner/development store and the Shopify CLI; neither
is included here and nothing in this project signs you up for anything.

## Notes / limitations

- Demo/sample content only — placeholder product cards are labelled as such.
- No apps, no checkout customisation, no third-party scripts.
- The theme has not been published to a live store; it was validated locally
  for JSON syntax, balanced Liquid tags, and consistent cross-references
  (see verification below).

## Verification (run locally)

```bash
# Validate every JSON file
find . -name '*.json' -exec python3 -m json.tool {} > /dev/null \;
```

Verification was done with a small one-off Python checker (run during
development, not shipped in the theme) that counts `{% ... %}` open/close
pairs (`if/endif`, `for/endfor`, `form/endform`, `paginate/endpaginate`,
`schema/endschema`, `comment/endcomment`) and `{{ }}` pairs in every
`.liquid` file, plus a cross-reference check that every section in the
templates exists in `sections/`, every `render` target exists in
`snippets/`, every asset referenced exists in `assets/`, and every
`settings.*` key used in `theme.liquid` exists in `settings_schema.json`.
All checks passed.
