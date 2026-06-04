---
name: Heritage Technical Editorial
colors:
  surface: '#fff8f5'
  surface-dim: '#e7d7cd'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1e9'
  surface-container: '#fcebe1'
  surface-container-high: '#f6e5db'
  surface-container-highest: '#f0dfd6'
  on-surface: '#221a14'
  on-surface-variant: '#56423d'
  inverse-surface: '#382e28'
  inverse-on-surface: '#ffede4'
  outline: '#89726b'
  outline-variant: '#ddc0b9'
  surface-tint: '#9f4124'
  primary: '#9b3f22'
  on-primary: '#ffffff'
  primary-container: '#bb5638'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb59f'
  secondary: '#625e51'
  on-secondary: '#ffffff'
  secondary-container: '#e8e2d1'
  on-secondary-container: '#686457'
  tertiary: '#51604e'
  on-tertiary: '#ffffff'
  tertiary-container: '#697966'
  on-tertiary-container: '#f7fff1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd1'
  primary-fixed-dim: '#ffb59f'
  on-primary-fixed: '#3a0a00'
  on-primary-fixed-variant: '#7f2a0f'
  secondary-fixed: '#e8e2d1'
  secondary-fixed-dim: '#ccc6b6'
  on-secondary-fixed: '#1e1c11'
  on-secondary-fixed-variant: '#4a473a'
  tertiary-fixed: '#d7e7d1'
  tertiary-fixed-dim: '#bbcbb6'
  on-tertiary-fixed: '#111f11'
  on-tertiary-fixed-variant: '#3c4b3a'
  background: '#fff8f5'
  on-background: '#221a14'
  surface-variant: '#f0dfd6'
  warm-cream: '#F5F2E9'
  taupe-muted: '#6F635B'
  terracotta: '#C05A3B'
  sand: '#EAE4D3'
  espresso: '#2D241E'
  sage: '#8A9A86'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Literata
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-technical:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-ui:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
spacing:
  unit: 8px
  gutter: 32px
  margin-mobile: 24px
  margin-desktop: 64px
  story-max-width: 800px
  section-gap: 120px
---

## Brand & Style

This design system embodies the "Heritage Technical" aesthetic, a distinctive blend of high-end editorial print and raw agricultural data. It is designed to evoke a sense of radical transparency, premium quality, and deep-rooted agricultural history. The target audience includes B2B global importers and luxury culinary buyers who value origin stories as much as technical specifications.

The visual style is a mixture of **Minimalism** and **Brutalism**. It utilizes the expansive whitespace and refined typography of luxury magazines while adopting the rigid, sharp-edged, and honest structural elements of technical broadsheets. The UI should feel mechanical and intentional, rejecting the "softness" of modern SaaS in favor of a "flat print" philosophy that mimics physical paper and botanical records.

## Colors

The palette is grounded in the earthy tones of the Gujarat soil. 

- **Primary (Terracotta):** Used for interactive elements and brand accents. It represents the sun-baked earth and botanical vitality.
- **Secondary (Sand):** A surface color used to create subtle depth through color blocking against the main background.
- **Neutral (Espresso):** The primary color for typography and structural borders. Its high contrast ensures readability and reinforces the "ink on paper" feel.
- **Background (Warm Cream):** The foundational surface, chosen to reduce the harshness of pure white and provide a vintage, organic texture.
- **Accent (Sage):** Reserved specifically for "Success" states, farm-origin validation, and organic certifications.

## Typography

The tri-font strategy creates a functional tension between narrative and data.

- **Playfair Display** is used for brand storytelling and editorial headlines. It should be typeset with tight leading to mimic premium mastheads.
- **Literata** (as a high-quality alternative to Lora) handles the narrative body text, ensuring long-form reading comfort with a scholarly, literary feel.
- **Space Mono** is the "industrial" layer. It is used for all technical data, batch numbers, coordinates, and UI actions. This font signals precision and transparency.

Use all-caps for button labels and small technical metadata to enhance the "archival document" aesthetic.

## Layout & Spacing

The layout philosophy is **Editorial Fixed-Fluid**. Narrative content blocks are restricted to a narrow 800px max-width to maintain the readability of a book or magazine column. Technical dashboards and hero sections may use a full-width 12-column fluid grid.

**Breakpoints & Reflow:**
- **Desktop (1440px+):** Asymmetric split-screen layouts (e.g., imagery on left, text on right) with 64px margins.
- **Tablet (768px - 1024px):** Shift to stacked blocks with 32px gutters.
- **Mobile (<768px):** Single column, 24px margins. Headlines scale down significantly to prevent awkward word breaks.

Use significant vertical whitespace (120px) between major narrative sections to allow the user to "breath" between chapters of the brand story.

## Elevation & Depth

This system intentionally avoids depth. There are no box-shadows, blurs, or gradients.

**Tonal Layering:** Depth is achieved exclusively through the stacking of color surfaces. A "Sand" colored card sits flat atop a "Warm Cream" background. 
**Structural Outlines:** Hierarchy is defined by borders. Use 1px Espresso or Taupe borders for standard containers. Use a 2px Espresso border for focus states or high-emphasis structural elements like the primary search bar or navigation headers.
**Textual Depth:** Use the Monospace font to "overlay" technical data on top of images or editorial spreads, creating a layer of information that feels like a physical stamp or label on a product.

## Shapes

The shape language is strictly **Sharp (0px)**. All buttons, input fields, image containers, and cards must have square corners. This reinforces the technical, print-document nature of the design and contrasts against the organic, flowing lines of the botanical line art.

## Components

- **Buttons:** Strictly rectangular. Primary buttons use a Terracotta background with White Space Mono text. On hover, the background should instantly switch to Espresso with no easing transition.
- **Input Fields:** Use a 2px bottom border (Espresso) instead of a full box for a more editorial look. In the Traceability Dashboard, active fields should include a blinking terminal-style cursor.
- **Cards:** Defined by a 1px Taupe border or a Sand background fill. No shadows. Technical data within cards must be in Space Mono.
- **Traceability Timeline:** A vertical 1px Espresso line with square nodes. Each node reveals metadata in Space Mono.
- **Botanical Assets:** Integrate vintage-style line drawings of products (e.g., Onions, Garlic) as background accents or decorative headers. These should use the Terracotta color at low opacity or as sharp line work.
- **Chips/Badges:** Small rectangular boxes with a 1px border. For "Organic" or "Validated" status, use a Sage Green background with Espresso text.