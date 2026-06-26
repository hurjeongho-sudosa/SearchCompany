---
name: Aura Intelligence
colors:
  surface: '#13131b'
  surface-dim: '#13131b'
  surface-bright: '#393841'
  surface-container-lowest: '#0d0d15'
  surface-container-low: '#1b1b23'
  surface-container: '#1f1f27'
  surface-container-high: '#292932'
  surface-container-highest: '#34343d'
  on-surface: '#e4e1ed'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#e4e1ed'
  inverse-on-surface: '#303038'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#ddb7ff'
  on-secondary: '#490080'
  secondary-container: '#6f00be'
  on-secondary-container: '#d6a9ff'
  tertiary: '#ffb783'
  on-tertiary: '#4f2500'
  tertiary-container: '#d97721'
  on-tertiary-container: '#452000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#13131b'
  on-background: '#e4e1ed'
  surface-variant: '#34343d'
typography:
  headline-xl:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The design system is engineered for a premium corporate search dashboard, targeting high-level decision-makers and data analysts. The brand personality is authoritative yet innovative, blending the reliability of enterprise software with the cutting-edge aesthetic of modern AI platforms.

The visual style is a sophisticated iteration of **Glassmorphism** and **Corporate Modernism**. It utilizes deep obsidian backgrounds and semi-transparent "frozen" layers to create a sense of infinite digital space. The emotional response should be one of "controlled power"—users should feel they are operating a highly precise, high-performance instrument. High-end micro-interactions, such as subtle scale-down effects on clicks and neon-infused focus states, reinforce the premium quality of the experience.

## Colors

The palette is rooted in a deep "Midnight Navy" foundation to ensure maximum visual comfort during long-term data analysis. 

- **Primary & Secondary:** An Indigo-to-Purple gradient serves as the hallmark of the system, used for high-intent actions and critical data visualizations.
- **Surface Strategy:** This design system utilizes "Steel Gray" for elevated containers. In dark mode, these surfaces use a subtle 1px border with 10-15% opacity to define boundaries without heavy shadows.
- **Semantic Accents:** Beyond the core palette, success states should lean into a cool emerald, and warnings into a desaturated amber, ensuring they don't clash with the primary indigo theme.

## Typography

This design system employs a dual-typeface strategy to balance character with utility. **Outfit** is used for headlines to provide a geometric, modern flair that feels distinct and high-end. **Inter** handles all functional body text and data tables, ensuring maximum legibility across varied pixel densities.

- **Hierarchical Weighting:** Use bold weights sparingly for primary headers; semi-bold is preferred for sub-headers and button labels to maintain a sleek profile.
- **Letter Spacing:** Headlines utilize negative tracking (-1% to -2%) to appear tighter and more professional. Labels use increased tracking (+5%) to maintain readability at small sizes.

## Layout & Spacing

The layout philosophy follows a **Fluid-Fixed Hybrid Grid**. The sidebar navigation is fixed at 280px, while the main content area utilizes a 12-column fluid grid.

- **Desktop (1440px+):** 48px outer margins, 24px gutters. Content is divided into high-level dashboard cards spanning 3, 4, or 6 columns.
- **Tablet (768px - 1024px):** 32px outer margins, 16px gutters. Sidebar collapses into an icon-only rail or a hamburger menu.
- **Mobile (<768px):** 16px outer margins. Content stacks vertically.
- **Rhythm:** A strictly enforced 4px/8px baseline grid ensures vertical harmony across all components.

## Elevation & Depth

Depth in this design system is achieved through **Glassmorphism** and tonal layering rather than traditional drop shadows.

- **Backdrop Filters:** All elevated surfaces (modals, popovers, navigation bars) must use `backdrop-filter: blur(12px)`.
- **The "Glass" Stroke:** Surfaces are defined by a 1px top-down inner stroke. The top and left borders use a higher opacity (20%) to simulate a light source, while the bottom and right borders fade to 5-10%.
- **Layering:** 
  - **Level 0:** Background (#0f172a).
  - **Level 1:** Surface (#1e293b) for main content cards.
  - **Level 2:** Floating elements (tooltips, dropdowns) with increased blur and a subtle 40% indigo glow if interactive.

## Shapes

The shape language is "Soft-Modern." While the dashboard handles complex data, the corners are rounded to 0.5rem (8px) to make the interface feel approachable and polished.

- **Cards & Inputs:** Use the standard 8px radius.
- **Outer Containers:** Larger layout sections may use `rounded-xl` (1.5rem/24px) to create a "container-within-a-container" aesthetic.
- **Feedback Elements:** Small chips or tags may use a full pill-shape to contrast against the more structural rectangular cards.

## Components

### Buttons
- **Primary:** Gradient fill (Indigo to Purple). No shadow, but a subtle 2px outer glow of the same color on hover.
- **States:** On `active`, the button scales down to `0.97` to provide tactile feedback.
- **Radius:** Strictly 8px.

### Input Fields
- **Default:** Surface background (#1e293b) with a 1px border (#334155).
- **Focus State:** The border color shifts to Primary Indigo, accompanied by a 4px neon glow (`0px 0px 8px rgba(99, 102, 241, 0.5)`).

### Cards
- **Construction:** Semi-transparent surface background. 1px border. 
- **Interaction:** On hover, the border opacity increases, and the backdrop-blur intensifies slightly.

### Search Bar (Hero)
- The flagship component. Features a larger 12px radius, a magnifying glass icon in Primary Indigo, and a persistent but subtle Indigo glow to draw the eye as the primary entry point.

### Lists & Data Tables
- Row hover states use a slight lightening of the surface color (5% increase in brightness).
- Dividers are 1px thick with 5% white opacity.

### Chips/Tags
- Low-contrast backgrounds with high-contrast text. For example, an "Active" tag would have a 10% opacity Indigo background with a 100% opacity Indigo label.