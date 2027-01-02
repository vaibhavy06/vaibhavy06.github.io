# The Language of Interfaces: A Field Guide to 30 UI Design Styles

*“Make it modern” is not a design brief. This field guide names 30 interface styles, the five structural rules underneath all of them, and how to choose, combine and prompt them without losing accessibility.*

By Vaibhav Yadav · 2 January 2027 · 14 min read


Short answer: interfaces have a vocabulary, and most design arguments are really vocabulary failures. When someone asks an AI — or a designer — to “make it modern” or “make it beautiful”, they have described a feeling, not a design. The model fills the gap with whatever is statistically average, which is why so many generated interfaces look like the same purple gradient wearing different logos.

This is a field guide, not peer-reviewed research. It surveys 30 named UI design styles, the five structural rules that sit underneath all of them, and a practical method for choosing and combining styles. It grew out of two short videos I watched on 2 January 2027 — one arguing for five structural rules instead of vague adjectives, one listing ten style names to use in prompts — and the catalogue I built from them. A companion demo, UI Styles Demo, renders the same wallet interface in ten of these styles so the comparison is fair: identical data, only the look changes.

> Style is the look. Structure is separate, and it is always on.

## Why “make it modern” fails

“Modern” has no stable referent. In 2007 it meant glossy skeuomorphic leather; in 2013 it meant flat colour; in 2020 it meant frosted glass; today it might mean liquid glass or a bento grid. A prompt built on adjectives asks the model to guess which decade you mean. A prompt built on names — bento grid, glassmorphism cards, aurora background — points at specific, recognisable visual systems with known markers. Nielsen Norman Group makes a related point about prompting design tools: referencing a recognisable visual style helps the model interpret visual intent far better than describing a mood.

There is a second failure hiding inside the first. Even when the look lands, vague briefs say nothing about hierarchy, spacing or type scale — the things that decide whether an interface is usable. That is why the structural rules come first in this guide, before any style name.

## The five structural rules

1 · HIERARCHY

BALANCE48,290
Send
Request
2 · 8-POINT GRID

3 · FOUR SIZES
DisplayHeading
Body textCaption / metaHierarchy, an 8-point spacing grid, and a four-size type scale. Original diagram drawn for this post.

- Visual hierarchy. The key number or action dominates; everything else steps back. If a screen has five things shouting, it has no hierarchy, whatever style it wears.

- An 8-point grid. All spacing in multiples of 8. The constraint feels arbitrary until you see how much visual noise random 13px and 27px gaps create.

- Only four font sizes. Display, heading, body, caption. A type scale with ten sizes is not a scale; it is indecision rendered in pixels.

- Layered glass surfaces where the style allows depth — translucency and blur to separate foreground from background without hard boxes everywhere.

- Ambient light. A soft background glow that gives the interface a light source and a premium feel, instead of flat dead colour.

These five are defaults, not laws. A brief that specifies a different look — pastel scrapbook, raw brutalism, editorial paper — overrides them. But the override should be a decision, not an accident.

## The catalogue: 30 styles

Each entry gives the visual markers that identify the style, where it works, where it hurts, and a prompt phrase you can copy. The families matter: the -morphisms are surface materials, the layout styles are structure, the platform languages are ecosystems, and the expressive styles are statements. Confusing a surface for a layout is how briefs go wrong.


### The -morphism family

| Style | Markers | Best for | Avoid |
|---|---|---|---|
| **Skeuomorphism** — `skeuomorphic materials, realistic textures, beveled physical controls` | Real-world materials — leather, metal, paper — knobs, bevels, realistic shadows | Music and audio tools, calculators, tactile or nostalgic products | Data-dense dashboards |
| **Neumorphism (Soft UI)** — `neumorphic soft UI, same-colour surfaces, dual soft shadows` | Elements extruded from a same-colour background with paired light and dark shadows | Wellness, smart-home controls, calm minimal apps | Critical controls and text-heavy screens; contrast and clickability are weak |
| **Glassmorphism** — `glassmorphism, frosted glass cards, backdrop blur, thin light borders over a vivid gradient` | Frosted translucent panels, background blur, thin bright borders, layered depth over vivid colour | Modern SaaS, fintech, premium dashboards | Busy backgrounds without a scrim; low-performance targets |
| **Claymorphism** — `claymorphism, puffy clay shapes, pastel colours, soft inner highlights` | Puffy inflated shapes, thick rounded corners, outer shadow plus inner highlight, pastel colours | Kids, education, playful consumer apps, planners | Finance, legal and serious enterprise |
| **Liquid Glass** — `liquid glass material, refractive translucent surfaces, specular edge highlights, dynamic light response` | Apple's dynamic glass material: refraction, specular highlights, surfaces that respond to motion and scroll | Apple-ecosystem-feeling premium apps, media, widgets | Legibility-critical text over photos without tint or dimming |

### Layout and structure

| Style | Markers | Best for | Avoid |
|---|---|---|---|
| **Bento Grid** — `bento grid layout, modular asymmetric cards, one feature per tile` | Modular unequal cards in a tight grid; each tile is a mini-poster for one feature | Portfolios, feature pages, dashboards, product showcases | Long single-column reading |
| **Swiss / International Typographic** — `Swiss design, strict grid, Helvetica-style type, asymmetric whitespace` | Strict grid, sans-serif type, asymmetric balance, whitespace, objective imagery | Editorial, corporate, portfolios, research | Playful brands that need warmth or chaos |
| **Minimalism** — `minimalist UI, essential elements only, generous whitespace, one accent colour` | Essential elements only, near-monochrome palette, generous space | Tools, dashboards, reading, premium calm | Brands that need energy, or dense information |
| **Maximalism** — `maximalist design, dense colourful layers, bold mixed type, stickers and patterns` | Dense, colourful, layered; everything at once, in controlled chaos | Music, fashion, festivals, Gen-Z consumer products | Finance, healthcare, government |
| **Spatial UI** — `spatial UI, floating glass panels in 3D depth, soft shadows, environment light` | Floating panels in 3D depth, glass materials, environment-aware light | Vision Pro-style interfaces, 3D products, futuristic dashboards | Text-heavy screens and low-end devices |
| **Dashboard / Data-Dense (Linear-style)** — `Linear-style product UI, hairline borders, precise small type, neutral surfaces, keyboard hints` | Neutral surfaces, tiny precise type, hairline borders, keyboard-first, charts | Dev tools, analytics, admin consoles | Marketing pages |

### Platform design languages

| Style | Markers | Best for | Avoid |
|---|---|---|---|
| **Material Design (Google)** — `Material 3 design, dynamic colour, elevated cards, expressive shape morphing` | Elevation, dynamic colour, floating action button; Material 3 Expressive adds springy motion and shape morphing | Android-feeling apps | When a distinct non-Google identity is the point |
| **Apple HIG / Cupertino** — `Apple HIG style, large titles, grouped inset lists, translucent bars` | Large titles, translucency, grouped lists, bottom sheets, SF-style type | iOS-feeling apps | Cross-platform products that must not look Apple-only |
| **Flat Design** — `flat design, solid colours, no shadows, simple geometric icons` | No shadows or gradients; solid colour and simple geometric icons | Icons, infographics, fast-loading simple tools | Interfaces where depth must signal what is pressable |
| **Corporate Modern** — `corporate modern UI, clean cards, restrained blue-grey palette` | Safe blue-grey palette, clean cards, standard components | B2B, enterprise, trust-first products | Creative portfolios — it reads generic |

### Expressive and retro

| Style | Markers | Best for | Avoid |
|---|---|---|---|
| **Brutalism (Web Brutalism)** — `web brutalism, raw system type, exposed structure, clashing colour` | Raw anti-polish: system fonts, exposed structure, clashing colour, default links, square corners | Art, statements, underground brands | Trust-critical products |
| **Neo-Brutalism** — `neo-brutalism, 3px black borders, hard offset shadows, loud flat colours, bold type` | Thick black borders, hard offset shadows, loud flat fills, bold type, grid discipline | Gen-Z products, portfolios, indie tools, planners | Corporate, healthcare and finance |
| **Anti-Design** — `anti-design, broken grid, clashing typography, deliberate visual tension` | Deliberate rule-breaking: broken grid, clashing type, intentional visual tension | Fashion and music statements | Anything that must age slowly; it dates fast |
| **Aurora / Mesh Gradient** — `aurora mesh gradient background, soft glowing colour blobs, clean UI on top` | Large blurred, slowly shifting colour blobs behind clean UI | AI products, landing pages, premium hero sections | When distinctiveness matters — aurora plus sparkle is now generic |
| **Dark Neon / Cyberpunk / Synthwave** — `dark neon cyberpunk UI, glowing accents on near-black, subtle grid` | Near-black base, neon glow, grid horizons, chrome type | Gaming, dev and AI tools, music, video-editing brands | Healthcare, finance, long reading |
| **Vaporwave** — `vaporwave aesthetic, pastel pink and cyan, retro tech motifs` | Pastel pink and cyan, retro tech, classical statues, dreamy irony | Music, art, nostalgia | Serious or trust-first products |
| **Y2K Revival** — `Y2K revival, chrome text, glossy highlights, baby blue and hot pink` | Chrome gradient text, glossy bubbles, baby blue and hot pink, early-2000s web chrome | Fashion, music, youth brands | Enterprise and accessibility-critical flows |
| **Retro / Pixel / 8-bit** — `pixel retro UI, 8-bit type, chunky borders, limited palette` | Pixel fonts, chunky borders, limited palette, game HUD elements | Games, hackathons, playful dev tools | Long reading and dense data |
| **Terminal / Hacker** — `terminal UI, monospace type, green on black, blinking cursor` | Monospace type, green or amber on black, blinking cursor, ASCII, prompt interactions | Dev tools, security, CLI products | General consumers unfamiliar with terminals |
| **Memphis** — `Memphis design, geometric confetti shapes, squiggles, bold primary colours` | 1980s geometric confetti, squiggles, bold primary colours on white | Playful brands, events, education | Calm, premium or serious products |
| **Art Deco** — `art deco, gold geometric ornament, symmetry, dark elegant background` | Gold and metallic accents, geometric ornament, symmetry, dark backgrounds | Luxury, hotels, events, premium invitations | Dense product UI |
| **Bauhaus** — `Bauhaus design, primary colours, geometric forms, functional typography` | Primary red, yellow and blue; circles, squares, triangles; functional type; square corners | Design-led brands, posters, portfolios | Soft, friendly consumer apps |

### Editorial, organic and personal

| Style | Markers | Best for | Avoid |
|---|---|---|---|
| **Editorial / Magazine** — `editorial magazine design, serif headlines, masthead, column grid, warm paper background` | Serif display headlines, masthead, columns, drop caps, numbered sections, warm paper | Blogs, research, portfolios with writing — including this journal | Dense app dashboards |
| **Organic / Japandi** — `organic japandi UI, earthy neutrals, soft curves, natural textures, calm whitespace` | Earthy neutrals, soft curves, natural texture, calm asymmetry | Wellness, lifestyle, home, slow brands | High-energy or data-dense products |
| **Pinterest / Scrapbook / Journal** — `scrapbook journal aesthetic, pastel, stickers, polaroid frames, handwritten accents` | Pastel palette, stickers, washi tape, polaroid frames, handwritten accents | Planners, vision boards, gift sites, study material | Corporate or finance products |

## Reading the families

### Surfaces carry the accessibility risk

The -morphism family is where beauty and usability fight hardest. Neumorphism's low contrast is not a side effect; it is the aesthetic itself, which is why Nielsen Norman Group notes it never became mainstream — clickability is hard to judge when clickable and static elements share the same extrusion. Glassmorphism has the opposite geometry but the same risk: text over a busy, translucent background loses contrast. Apple's own Human Interface Guidelines now say to use Liquid Glass sparingly, keep it in the control layer rather than the content layer, and add dimming behind clear glass over bright content. When the platform that invented the material tells you to restrain it, listen.

### Layout styles are the safest vocabulary

Bento grids, Swiss grids, minimalism and data-dense dashboards describe arrangement, not decoration, so they compose with almost any surface. Bento in particular — popularised by Apple's keynote feature slides — has become a near-default for portfolios and product pages because it packs varied content into one scannable overview while keeping hierarchy obvious.

### Platform languages are ecosystems, not skins

Material Design and Apple HIG are not colour palettes; they are component libraries, motion systems and conventions users already know. Material 3 Expressive pushes spring-based motion and shape morphing; Liquid Glass unifies Apple's control layer. Choosing a platform language is choosing whose conventions your users bring with them.

### Expressive styles are statements with expiry dates

Brutalism, anti-design, Y2K and vaporwave work because they signal membership and attitude. That signal ages. Anti-design's deliberate ugliness reads as authenticity in a fashion context and as incompetence in a banking context — the style is identical, the contract with the user is different. Neo-brutalism survives longer because it keeps grid discipline under the loud borders.

## Choosing a style by project

ProjectStart withWhy
PortfolioBento, Editorial, Swiss, Neo-Brutalism, Dark NeonIdentity first; never generic Corporate Modern
Dashboard / dev toolData-Dense, Minimalism, MaterialScanning speed and precision beat decoration
Finance / fintechGlassmorphism or Minimalism, strong hierarchyTrust and legibility; never clay or maximalism
Planner / gift / vision boardClaymorphism, Scrapbook, Liquid Glass, BentoWarmth and play are the product
AI product / landing pageAurora + Glass + Bento, distinctive typePremium signal without the generic AI look
Study / exam materialClean academic or EditorialThe look never compromises accuracy
Research / blogEditorial MagazineReading is the interface
GamePixel Retro, Spatial, Dark NeonWorld-building over convention

## Combining styles without mush

LAYOUT

+SURFACE

+ATMOSPHERE

bento + glass + auroraOne layout, one surface, one atmosphere. Original diagram drawn for this post.
Most good interfaces blend exactly three layers: one layout (bento, Swiss, dashboard), one surface (glass, clay, neo-brutalist borders) and one atmosphere (aurora, ambient light, dark neon). Name all three in the brief. The current AI-SaaS default — bento tiles, glass surfaces, aurora glow — is precisely this formula, which is also why it now risks looking generic: the formula is right, but if the typography and content are generic too, nothing distinguishes the result. Do not stack three surface styles at once; glass on clay on neumorphism is not richness, it is three materials arguing.

## Accessibility floors

No style excuses breaking these. They are floors, not aspirations.

- Text contrast at least 4.5:1 for body text (WCAG 2.2, Success Criterion 1.4.3); large text may use 3:1. Glass and neumorphic surfaces need scrims or darker text to get there.

- Non-text contrast at least 3:1 for the visual information that identifies controls and their states (WCAG 2.2, 1.4.11). A soft shadow alone rarely reaches it.

- Touch targets at least 44px for primary actions, and critical controls must never rely on shadow alone to look tappable.

- Motion respects prefers-reduced-motion; ambient animation stays slow and subtle.

- Verify at phone width — the width the reader actually opens — with no horizontal overflow and no clipped text.

## Prompt phrases that actually work

The catalogue table carries a copyable phrase per style. A complete brief names structure, layout, surface and atmosphere in one breath:

Redesign this UI with clear visual hierarchy — the balance
dominates, everything else steps back — an 8-point spacing
grid, only 4 font sizes, bento grid layout, glassmorphism
cards with frosted translucency, and soft ambient background
light. Keep all data and functionality unchanged.
Compare that with “make it modern and beautiful”. The first version can be checked, argued with and iterated. The second can only be re-rolled.

## Open questions: where styles are heading

These are observations, not findings.

- The Liquid Glass legibility debate. Apple's material is the most consequential surface change in years, and the usability criticism — content obscured by its own controls — is already shaping how restrained the guidance has become. Whether glass settles as a control-layer material or retreats further is an open question.

- The aurora backlash. Aurora gradients plus a sparkle icon became the de facto signifier of “AI product” so completely that newer AI branding is moving toward warmer, textured, less generic identities. A style that means everything eventually means nothing.

- Anti-design as authenticity. Deliberately wrong hues and low-resolution type keep appearing wherever polish reads as corporate. How long “ugly on purpose” stays a signal rather than a cliché is genuinely uncertain.

- Expressive platform motion. Both Apple and Google are pushing physics-based, springy motion and shape morphing. The next style wars may be fought over how interfaces move, not how they look in a screenshot.

## Conclusion

Learning style names is not trivia for design Twitter. It is compression: one word — claymorphism, bento, neo-brutalism — carries markers, history, appropriate contexts and known failure modes. Pair that vocabulary with five structural rules and accessibility floors, and a one-line brief can specify what a paragraph of adjectives cannot. The demo companion to this post, UI Styles Demo, puts ten of these styles on the same wallet so you can see the vocabulary work. Pick a name, state the structure, check the floors. That is the whole method.

## Sources and further reading

Apple, Human Interface Guidelines: Materials — Liquid Glass guidance, including using it sparingly and keeping it out of the content layer.

Google, Material Design 3 — components, dynamic colour and Material 3 Expressive motion and shape.

Nielsen Norman Group, Glassmorphism: Definition and Best Practices — translucency, blur and text-readability risks.

Nielsen Norman Group, Skeuomorphism — the cycle from skeuomorphism to flat design to neumorphism, and neumorphism's contrast and clickability problems.

W3C, Understanding WCAG 2.2 Success Criterion 1.4.3: Contrast (Minimum) — the 4.5:1 body-text floor.

ui-design · design-systems · research

