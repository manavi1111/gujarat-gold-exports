---
name: Heritage Technical Organic
colors:
  surface: '#fcf9f0'
  surface-dim: '#dddad1'
  surface-bright: '#fcf9f0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ea'
  surface-container: '#f1eee5'
  surface-container-high: '#ebe8df'
  surface-container-highest: '#e5e2da'
  on-surface: '#1c1c17'
  on-surface-variant: '#56423d'
  inverse-surface: '#31312b'
  inverse-on-surface: '#f4f1e8'
  outline: '#89726b'
  outline-variant: '#ddc0b9'
  surface-tint: '#9f4124'
  primary: '#9b3f22'
  on-primary: '#ffffff'
  primary-container: '#bb5638'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb59f'
  secondary: '#685c55'
  on-secondary: '#ffffff'
  secondary-container: '#eddcd3'
  on-secondary-container: '#6c6059'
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
  secondary-fixed: '#f0dfd6'
  secondary-fixed-dim: '#d3c3ba'
  on-secondary-fixed: '#221a14'
  on-secondary-fixed-variant: '#4f453e'
  tertiary-fixed: '#d7e7d1'
  tertiary-fixed-dim: '#bbcbb6'
  on-tertiary-fixed: '#111f11'
  on-tertiary-fixed-variant: '#3c4b3a'
  background: '#fcf9f0'
  on-background: '#1c1c17'
  surface-variant: '#e5e2da'
  surface-alt: '#EAE4D3'
  muted-border: '#6F635B'
typography:
  display-hero:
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
    fontFamily: Merriweather
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.8'
  body-sm:
    fontFamily: Merriweather
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.6'
  data-mono:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
  button-label:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
spacing:
  unit: 4px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 120px
  gutter: 32px
  margin-mobile: 20px
  max-width-content: 800px
  max-width-site: 1440px
---

## Brand & Style

This design system embodies "Heritage Technical"—a synthesis of traditional agricultural craftsmanship and modern export precision. It is designed to evoke a high-trust, editorial response, positioning the product as a premium commodity rather than a mere industrial supply.

The visual direction leans heavily into **Brutalism-lite** filtered through an **Organic Editorial** lens. It rejects common modern web tropes like rounded corners and soft shadows in favor of the rigid authority of print media. The aesthetic mimics high-end trade journals, botanical manifests, and technical certificates. The experience should feel established, transparent, and authoritative, using massive white space and sharp geometric constraints to signal quality.

## Colors

The palette is grounded in the earth, utilizing a "warm terracotta" as the primary driver for action and brand identity. This is balanced by "espresso brown" for typography to maintain a softer, more organic contrast than pure black.

- **Primary (#C05A3B):** Reserved for high-priority calls to action, active states, and critical brand moments.
- **Secondary (#2D241E):** Used for primary text and structural emphasis, providing a deep, grounded foundation.
- **Tertiary (#8A9A86):** A muted sage green utilized for success states, validated data badges, and "farm-to-table" indicators.
- **Neutral (#F5F2E9):** The primary canvas color, providing a warm, paper-like background that reduces eye strain compared to stark white.
- **Surface Alt (#EAE4D3):** Used for secondary sections and card backgrounds to create subtle containment without relying on shadows.

## Typography

The typographic strategy relies on a "Serif-to-Mono" hierarchy. **Playfair Display** provides the editorial elegance for headlines, while **Merriweather** (substituted for Lora for enhanced digital readability while maintaining the serif charm) handles narrative content.

**Space Mono** is the critical "Technical" layer. It is used exclusively for batch numbers, weights, coordinates, and interactive labels. This contrast signals that while the brand is premium (serif), the data is precise (monospaced).

Layouts should prioritize generous line heights (1.8 for body text) to reinforce the airy, premium feel of a luxury magazine.

## Layout & Spacing

This design system uses a **Fixed Grid** philosophy inspired by print mechanicals. 

- **Story Blocks:** Long-form narrative content is constrained to an 800px central column to ensure optimal readability.
- **Grid:** A 12-column grid is used for dashboard and portal views, while editorial sections use asymmetrical layouts with large horizontal offsets.
- **Rhythm:** Vertical rhythm is aggressive. Use `120px` (xl) to separate major thematic sections, creating a sense of "luxury through whitespace."
- **Breakpoints:**
    - **Desktop (1440px+):** Full editorial layout with wide margins.
    - **Tablet (768px - 1024px):** Margins reduce to 48px; 12-column grid collapses to 6.
    - **Mobile (<768px):** Single column flow; section spacing reduces from `120px` to `64px` to maintain momentum.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Bold Outlines** rather than light and shadow.

- **Flat Philosophy:** There are no shadows in this system (0px blur, 0% opacity).
- **Containment:** 1px solid borders using the `muted-border` color define cards and sections. 
- **Active State Depth:** 2px solid borders in `espresso brown` are used to indicate focus on inputs or active selections, creating a "pressed" feel without skeuomorphism.
- **Hierarchy:** Elements are "stacked" using different background fills (Neutral vs. Surface Alt) to separate the navigation, content, and utility areas.

## Shapes

The shape language is strictly **Sharp (0px)**. 

Every interactive element—buttons, input fields, images, and dropdowns—must have perfectly square corners. This reinforces the "Technical Manifest" aesthetic and differentiates the system from the "soft" nature of consumer-grade SaaS products. It suggests rigidity, permanence, and traditional architecture.

## Components

### Buttons
- **Primary:** Terracotta background, espresso text (or white for contrast), 0px radius, uppercase Space Mono label. 
- **Hover:** Instant swap to Espresso background with Terracotta text. No easing.
- **Secondary:** 1px solid Espresso border, transparent background.

### Input Fields
- **Default:** 1px solid `muted-border`, Neutral background, 0px radius.
- **Focus:** 2px solid `espresso brown`. Label uses Space Mono at 12px above the field.

### Cards
- **Editorial Card:** No border, Surface Alt background, padding-lg (64px).
- **Data Card:** 1px solid `muted-border`, Neutral background, padding-sm (16px).

### Chips & Tags
- **Status Tags:** Space Mono text, 1px solid border matching the status color (e.g., Tertiary for success). No background fill. 0px radius.

### Lists & Tables
- **Technical Tables:** 1px horizontal dividers only. Header row uses Espresso background with Neutral text in Space Mono. Data cells use Data-Mono type.

### Imagery
- **Treatment:** All images must be contained in sharp-edged containers. Subtle 1.05x zoom on hover to provide life without breaking the rigid grid. Use vintage line-art illustrations for iconography.