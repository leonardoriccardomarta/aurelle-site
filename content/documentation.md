# Mirel Theme Documentation

Mirel is an editorial Shopify Online Store 2.0 theme designed for luxury skincare and cosmetic brands. It installs complete with a single curated preset, four coordinated WCAG AA color schemes (Avorio, Sabbia, Salvia and Antracite), Playfair Display and Inter typography paired with monospace technical indices, interactive skincare sections, and clean merchant fallbacks across every template.

## 1. Getting started

1. Add the Mirel theme package to your Shopify store (upload the `.zip` archive or install from the Shopify Theme Store) and open **Customize**.
2. Mirel installs with the **Mirel** preset and its four coordinated color schemes already configured. Every section lets you switch between `scheme-1` (Avorio), `scheme-2` (Sabbia), `scheme-3` (Salvia) and `scheme-4` (Antracite) without touching code.
3. Upload your brand logo in the **Header** section (until a logo is set, Mirel renders your store name cleanly in Playfair Display) and replace the placeholder visuals in your homepage sections.
4. Connect your products and collections inside the interactive skincare sections (**Match by skin goal**, **Inside the formulas**, **Layer from light to rich**) and configure optional product metafields for INCI and routine guidance.
5. Review your navigation menus, policies and launch checklist at the bottom of this guide.

The default homepage is a neutral editorial base on purpose: its wording works for any skincare brand, so you can restyle the theme at any time without rewriting anything.

## 2. Style

| Style | Look | Best for |
|---|---|---|
| Mirel | Avorio (`#FAF9F5`), Sabbia (`#F2EFE9`), Salvia (`#3D5A4C`) and Antracite (`#161615`), Playfair Display headings, Inter UI, monospace spec indices, 4px corners | Editorial skincare, botanical and laboratory beauty brands |

## 3. Four coordinated color schemes

Mirel ships with four pre-balanced Shopify color schemes in **Theme settings → Colors**. All foreground, muted text and button pairings meet WCAG 2.1 AA contrast ratios out of the box:

| Scheme | Name | Background | Surface | Accent | Typical use |
|---|---|---|---|---|---|
| `scheme-1` | Avorio | `#FAF9F5` | `#F2EFE9` | `#3D5A4C` | Primary light canvas, product grids, PDP, FAQ |
| `scheme-2` | Sabbia | `#F2EFE9` | `#FAF9F5` | `#3D5A4C` | Alternating editorial bands, Match by skin goal, Journal |
| `scheme-3` | Salvia | `#3D5A4C` | `#486656` | `#FAF9F5` | Announcement bar, signature botanical anchor (*Inside the formulas*) |
| `scheme-4` | Antracite | `#161615` | `#232321` | `#FAF9F5` | High-contrast editorial bands and global footer |

### Typography, geometry and motion

- **Type hierarchy:** **Playfair Display** for editorial headings and formula titles, **Inter** for readable interface copy and product prose, and **monospace** with tabular numerals (`tabular-nums`) for step indices, volumes, prices, counters and metadata labels.
- **Corner geometry:** `4px` radius across buttons, cards, inputs, drawers and dialogs; circular (`50%`) variant swatches and circular cart count indicators.
- **Measured motion:** Subtle transitions on `cubic-bezier(0.22, 1, 0.36, 1)` for drawers, accordions, tab switches and hover states. All motion automatically respects `prefers-reduced-motion: reduce`.

## 4. Homepage and section library

Every section supports the four-scheme `color_scheme` selector (where applicable), editable headings, app blocks, and graceful degradation with clean placeholders in the Theme Editor when optional media or products are not yet assigned.

| Section | Handle | What it does |
|---|---|---|
| Match by skin goal | `skin-goal-matcher` | Interactive skin-goal tabs with cosmetic approach notes, compatible skin types, key active highlight, routine cadence, and up to 3 paired products with tabular pricing and quick add |
| Inside the formulas | `ingredient-spotlight` | Interactive cosmetic ingredient glossary with INCI subtitle, function, skin-type suitability, pairing notes, and optional linked product with quick add |
| Layer from light to rich | `texture-layering` | Interactive texture-weight and absorption guide ordered from lightest watery step to richest finishing veil, with AM / PM routine filter and per-step quick add |
| Routine steps | `routine-steps` | Numbered AM / PM routine sequence with timing labels, usage notes and linked products |
| Before / After comparison | `before-after-slider` | Drag and keyboard-accessible image comparison slider for texture and surface finish photography |
| Autoplay video | `video-banner` | Muted looping background video with heading, copy and CTA. Includes an accessible pause/play toggle, respects reduced motion, and degrades cleanly to a poster or placeholder |
| Hero | `hero` | Editorial split hero with image, heading, supporting text and primary button |
| Featured collection | `featured-collection` | Editorial product grid from any collection with optional quick add and "View all" link |
| Featured product | `featured-product` | Full single-product showcase with gallery, variants, pricing and buy buttons |
| Collection list | `collection-list` | Category grid ("Shop by category") supporting up to seven collections with optional product counts |
| Image with text | `image-with-text` | Asymmetric editorial pairing with image-left or image-right layout and portrait, square or landscape frame |
| Icon benefits | `icon-benefits` | Concise brand principles or store commitments, each paired with a minimal hairline icon |
| Logo list | `logo-list` | Press or partner logos with optional monochrome treatment |
| Testimonials | `testimonials` | Customer quotes with star rating and attribution; horizontal swipe on mobile and clean grid on desktop |
| Shoppable image | `shoppable-image` | Editorial photograph with interactive product pins that reveal a quick-add card |
| Editorial journal | `blog-posts` | Latest journal articles with automatic fallback to neutral sample posts until your first article is published |
| FAQ | `faq` | Smooth accordion of questions with optional single-open behavior and automatic `FAQPage` JSON-LD |
| Promo countdown | `promo-countdown` | Timed campaign banner using ISO-8601 dates (for example `2026-12-31T23:59:00-05:00`) |
| Newsletter | `newsletter` | Focused email signup band |
| Rich text | `rich-text` | Centered editorial heading, prose and optional button |
| Custom Liquid | `custom-liquid` | Free-form section for app embeds or custom Liquid code (also available as a block inside PDP and most sections) |

## 5. Setting up the interactive skincare sections

Mirel's signature sections are native Online Store 2.0 sections configured entirely from the Theme Editor with no third-party apps required:

1. **Match by skin goal (`skin-goal-matcher`):** Add up to 6 **Skin goal** blocks. For each block, enter a short tab title (such as *Barrier & Hydration*, *Tone & Radiance*, *Texture & Pores* or *Daily Protection*), a brief kicker, cosmetic approach text, compatible skin types, key active highlight, routine cadence, and up to three linked products. If no products are selected yet, the section displays a clean fallback CTA link so the layout never breaks.
2. **Inside the formulas (`ingredient-spotlight`):** Add **Ingredient** blocks to build a browsable formulation index. Fill in the display name, INCI subtitle, cosmetic description, function, skin-type suitability, pairing notes, and an optional featured product. Selecting **Salvia (`scheme-3`)** gives this section a distinctive botanical anchor on the homepage.
3. **Layer from light to rich (`texture-layering`):** Add **Layer step** blocks ordered by texture weight (`1` lightest watery toner to `4` richest cream or daily veil). Assign each step a routine phase (`AM`, `PM`, or `AM & PM`) so shoppers can filter the sequence using the built-in AM / PM toggle.
4. **Before / After comparison (`before-after-slider`):** Upload two macro texture or finish photos (`Before image` and `After image`). Shoppers can drag the divider or move it with the Left and Right arrow keys.

## 6. Navigation and search

- **Header:** Brand logo (or Playfair Display store name fallback), main menu, optional Shopify Markets country and language selector, instant-search trigger, Shopify customer account component (`customer-account-main-menu`), and cart drawer button with circular item count badge. On phones, an optional compact bottom navigation bar keeps key actions within thumb reach.
- **Mega menu:** Any top-level navigation item with three menu levels automatically opens a full-width, multi-column panel (second-level headings and third-level links). Attach **Mega menu promo** blocks (image, heading and link) by entering the exact top-level menu title in the block's **Menu item** field. Two-level items open a clean dropdown.
- **Instant search overlay:** Opens without leaving the page and suggests matching products, collections, pages and journal articles. Assign a menu in **Search overlay → Quick links** to populate suggested links. The dedicated search results page includes full native filtering and sorting.
- **Footer:** Anchored in Antracite (`scheme-4`) by default, with a brand column, editable link columns (**Links column** or **Menu column**), newsletter form, Follow on Shop button, store policy links, payment icons, and country/language selector.

## 7. Collections and product cards

- **Native Shopify filtering:** Configure availability, price, product type, vendor and custom skincare metafield filters (such as skin type or routine step) in the **Shopify Search and Discovery** app. Mirel renders active-filter chips, sort controls and "Clear all" without full-page reloads.
- **Editorial product cards:** Control image ratio (`portrait`, `square`, `landscape`), secondary hover image reveal, vendor label, subtle product metadata, circular variant swatches, scheme-aware badges and quick add from **Theme settings → Product cards**.
- **Quick add:** Adds single-variant items straight to the cart drawer and opens a compact variant picker when a product has multiple options. Can be toggled per section.

## 8. Product pages (PDP) and metafields

Every block in the main product section (`sections/main-product.liquid`) can be reordered, customized or removed in the Theme Editor. All skincare metafield blocks degrade gracefully: if neither block content nor a product metafield is filled in, the block hides automatically with no blank labels or empty spacing.

### Metafield reference

Create product metafield definitions under **Settings → Custom data → Products** using the `custom` namespace:

| Metafield key | Accepted type | Used in block |
|---|---|---|
| `custom.ingredients` (or `custom.inci`) | Rich text or multi-line text | **Ingredients (INCI)** accordion |
| `custom.key_actives` | Single-line text or list | Optional key-ingredient header inside **Ingredients (INCI)** |
| `custom.how_to_use` (or `custom.application`) | Rich text or multi-line text | **Application & routine** accordion |
| `custom.routine_time` | Single-line text or list | Optional AM / PM header inside **Application & routine** |
| `custom.routine_step` | Single-line text or list | Optional step label inside **Application & routine** |

### PDP capabilities

- **Uniform INCI & routine accordions:** **Ingredients (INCI)** and **Application & routine** share the exact same editorial typography, line height, spacing and dashed hairline metadata header across both rich-text and plain-text metafields or inline block text.
- **Editorial gallery & instant lightbox zoom:** Desktop displays a clean full-frame editorial gallery; mobile provides horizontal scroll-snap swiping with previous/next step buttons and a tabular slide counter (`01 / 04`) without redundant thumbnail strips below the main photo. Clicking the zoom trigger or tapping the product image opens a fixed-frame native `<dialog>` lightbox immediately displaying the already-loaded image, with silent background high-resolution upgrade and keyboard navigation (`Left`, `Right`, `Escape`).
- **Formula highlights:** Optional 4-cell structured specification grid (Skin type, Key actives, Texture & pH, Notes) above the variant selector.
- **Variant picker with swatches:** Renders Shopify native swatches first, then matches option names configured in **Swatch options** (`Color, Colour, Shade, Tint, Texture, Finish`) against hex values in **Swatch colors** (`Rose: #C48B7B`), falling back to variant photos or clean buttons.
- **Complementary & related products:** Uses Shopify Product Recommendations (**Search and Discovery**). Sections automatically stay hidden when no recommendations exist.
- **Commerce completeness:** Low-stock indicator (when inventory tracking is enabled), trust badges, sticky mobile Add to cart bar, dynamic checkout buttons, selling plans (subscriptions and prepaid plans), Shop Pay Installments banner, local pickup availability, gift card recipient form, tax-included note, unit prices and **Custom Liquid** blocks.

## 9. Cart drawer and cart page

The slide-over cart drawer updates asynchronously via the Section Rendering API without reloading the page. The dedicated cart page mirrors all line details and displays accelerated checkout buttons (Shop Pay, Apple Pay and others enabled in your payment settings).

- **Free shipping progress bar:** Configure the threshold in **Theme settings → Cart**.
- **Routine upsell suggestions:** Shows up to two complementary products from Search and Discovery, or falls back to the collection selected in the **Cart drawer** section (`routine_collection`).
- **Discounts, notes and plans:** Lists automatic discounts and discount codes already applied with total savings, optional customer order notes, unit prices, tax notes and selected selling plans.

## 10. Editorial journal and blog

The Blog template and homepage **Editorial journal** section display neutral sample posts until you publish your first real article, then switch automatically to your live posts. Sample posts can be edited, reordered or turned off in section settings. Article cards keep clean editorial imagery (never forcing empty SVG placeholders when an article has no cover image) and offer an optional tag toggle.

## 11. Privacy, accessibility and compliance

- **No built-in tracking:** Mirel does not inject third-party analytics, ad pixels or custom cookie banners. Enable Shopify's native Customer Privacy banner from **Settings → Customer privacy**.
- **Structured data (JSON-LD):** Outputs `Organization` and `WebSite` on the homepage, `BreadcrumbList` across interior templates, `CollectionPage`, `BlogPosting`, `ContactPage`, Shopify's native `Product` structured data and `FAQPage`.
- **WCAG 2.1 AA accessibility:** All four default color schemes pass AA text and UI contrast ratios. Menus, drawers, tabs, comparison sliders and dialogs are keyboard operable with visible focus states, semantic landmarks, screen-reader labels and full `prefers-reduced-motion` support.

## 12. Theme settings

| Group | What you control |
|---|---|
| Color schemes | Four coordinated schemes (`scheme-1` Avorio, `scheme-2` Sabbia, `scheme-3` Salvia, `scheme-4` Antracite) plus sale price and badge tokens |
| Typography | Heading font (Playfair Display), body font (Inter), base size, heading scale, capitalization, tracking and line height |
| Layout & product cards | Page width, corner radius (`4px` default), mobile bottom navigation, section spacing, card image ratio, secondary hover image, vendor, metadata and circular swatches |
| Buttons | Solid or outline style, corner radius, text case and letter spacing |
| Cart | Free shipping threshold, cart upsell toggle and order note toggle |
| Social media | Profile links displayed in the footer and Organization JSON-LD |
| SEO & favicon | Organization logo, fallback meta description and browser tab favicon |

## 13. Account, password and gift card pages

Mirel includes all Shopify customer account templates (login, register, account, orders, addresses, password reset and activation), a password/coming-soon page, a gift card page with QR code and Apple Wallet support, a contact page with form, an About page template and a FAQ page template. Assign page templates from **Online Store → Pages** in Shopify admin.

## 14. Before you launch

- Upload your logo in **Header** and favicon in **Theme settings → Favicon**, and replace placeholder images or video on the homepage.
- Link your real products and collections inside **Match by skin goal**, **Inside the formulas**, **Layer from light to rich**, **Shop by category** and **Cart drawer**.
- Configure your product metafields (`custom.ingredients`, `custom.how_to_use` and optional routine fields) if you want structured INCI and usage accordions on product pages.
- Publish your Terms, Privacy, Refund and Shipping policies in **Settings → Policies** so they appear automatically in the footer.
- Set your free shipping threshold in **Theme settings → Cart** to match your store currency.
- Review navigation menus (`main-menu`, `footer`, `customer-account-main-menu`) and publish your first journal articles or adjust the sample posts.

## 15. Customization

All colors, typography, radii, spacing and motion curves are driven by CSS custom properties wired to Theme settings. Prefer Theme settings and Custom CSS blocks over modifying core theme files so future updates remain effortless. If you customize code, keep changes in a duplicated theme copy and document your edits before upgrading.

## 16. Troubleshooting

- **A collection filter I need is missing:** Add and publish the filter in the official Shopify Search and Discovery app.
- **Ingredients (INCI) or Application & routine does not appear on a product page:** Both blocks hide automatically when empty. Add content directly in the block or populate `custom.ingredients` / `custom.inci` and `custom.how_to_use` / `custom.application` on the product.
- **The country or language selector is missing:** Shopify only renders localization selectors when your store sells in more than one market or language.
- **Suggested products do not appear in the cart drawer:** Configure complementary products in Shopify Search and Discovery, or assign a fallback collection in the Cart drawer section settings.
- **Pickup availability does not show:** Enable local pickup in Shopify admin for at least one location that stocks the selected variant.
- **The Shop Pay Installments banner does not show:** Shopify displays the banner only for eligible stores, regions and product price ranges.
- **Low stock never shows:** Enable inventory tracking on the variant in Shopify admin so the threshold can be evaluated.
