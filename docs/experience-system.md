# Between Worlds — Experience System

## Context and goals

The portfolio is a single continuous journey through five worlds: Work, Travel, Anime, Music, and More. Each world has a recognisable atmosphere, but the same typography, spacing, borders, transitions, and interaction grammar keep the experience coherent.

The site must feel authored, not templated. Motion reveals hierarchy, explains transitions, and rewards curiosity without obscuring information.

## Architecture

```text
app/
  layout.tsx                 Global metadata, viewport, fonts, theme
  page.tsx                   Journey entry point
  globals.css                Tokens, world art direction, responsive rules
  opengraph-image.tsx        Generated social card
components/
  journey/
    portfolio-journey.tsx    Client orchestration and active-world state
    world-nav.tsx            Compass navigation and scroll progress
    journey-transition.tsx   Cross-world visual interludes
  motion/
    reveal.tsx               Reusable viewport reveal
    split-text.tsx           Accessible word choreography
  providers/
    smooth-scroll.tsx        Lenis + GSAP clock integration
  ui/
    button.tsx               shadcn-style button primitive
  worlds/
    tech-world.tsx           Identity, skills, experience, work, education
    tech-field.tsx           Lazy WebGL signal field
    mountain-world.tsx       Procedural landscape and travel notes
    anime-world.tsx          Original manga/neon composition
    music-world.tsx          Vinyl, waveform, and listening notes
    elsewhere-world.tsx      Interests and contact finale
data/
  content.ts                 Typed, auditable portfolio content
lib/
  cn.ts                      Class composition helper
```

## Design tokens and foundations

### Type

- Display: `Arial Narrow`, `Inter Tight`, system sans; 700–900 weight.
- Body: `Inter`, `Avenir Next`, system sans; 400–600 weight.
- Data/labels: `SFMono-Regular`, `Cascadia Code`, monospace; uppercase at 0.14–0.2em tracking.
- Fluid display scale: `clamp(3.75rem, 13vw, 11.5rem)`.
- Body measure: maximum 66 characters.

### Space and shape

- Base spacing unit: 4px.
- Section inset: `clamp(20px, 5vw, 80px)`.
- Content width: 1440px.
- Editorial card radius: 24px; compact controls: 999px.
- Borders: 1px at 14–24% white/ink opacity.

### World palettes

| World | Canvas | Primary | Accent | Text |
| --- | --- | --- | --- | --- |
| Work | `#05070A` | `#79F7C5` | `#6E8BFF` | `#F4F6F2` |
| Travel | `#B8D3DC` | `#164C43` | `#EF9F68` | `#102E2A` |
| Anime | `#0B0918` | `#FF5CA8` | `#75E8FF` | `#FFF4FA` |
| Music | `#0A0710` | `#A77BFF` | `#F3B45D` | `#F7F1FC` |
| More | `#EFE5CF` | `#1E1B18` | `#C5F25B` | `#1E1B18` |

### Motion

- Micro interaction: 160–240ms, ease-out.
- Reveal: 650–900ms, cubic-bezier `(0.22, 1, 0.36, 1)`.
- World transition: 1000–1600ms driven by scroll.
- Only `transform`, `opacity`, and shader uniforms animate continuously.
- `prefers-reduced-motion` disables Lenis, WebGL, parallax, marquee, and decorative loops.

## Component rules

- World sections must expose a stable anchor and visible numeric label.
- Interactive cards must work with keyboard focus and touch; hover cannot reveal essential information.
- Project cards keep the full title, summary, stack, and outbound action visible at every breakpoint.
- The compass keeps a text label for the active world on desktop and becomes a five-target bottom dock on small screens.
- External links must use `rel="noreferrer"` and show an outbound icon.

## Accessibility requirements

- All body text meets WCAG 2.2 AA contrast.
- Focus rings are at least 2px and never removed.
- Decorative SVGs and canvas scenes are ignored by assistive technology.
- Landmark order is header, main sections, footer/contact.
- Reduced-motion mode preserves every section and removes only choreography.
- Touch targets are at least 44px in either width or height.

## Content and tone

The voice is observant, concise, and human. Technical facts stay specific; personal-world copy is atmospheric without inventing places, artists, characters, or achievements that were not present in the source material.

## Prohibited patterns

- No generic skill progress bars, headshot-over-gradient hero, or three-column service cards.
- No scroll hijacking that prevents native navigation.
- No continuous layout/paint animation on large elements.
- No copyrighted anime imagery or traced characters.
- No hidden contact information or motion-only instructions.

## QA checklist

- Keyboard through the complete page and each world jump.
- Verify section labels and primary text at 320px, 768px, 1280px, and 1920px.
- Check reduced motion in the operating-system setting.
- Confirm Canvas is dynamically loaded and absent from reduced-motion/mobile constrained modes.
- Run `npm run lint` and `npm run build`.
- Inspect hero, every world transition, outbound links, and the final contact panel in Chromium.
- Confirm resume download, canonical URL, Open Graph card, sitemap, and robots output.
