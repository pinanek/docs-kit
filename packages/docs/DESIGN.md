# Documentation homepage

The homepage extends the shared Comfit and ContextCraft documentation design.
Preserve the package’s navigation, theme palette, Hanken Grotesk typography,
JetBrains Mono code, accent links, code blocks, and copy controls.

The page introduces Docs Kit to developers choosing a documentation setup. Its
primary action opens installation; configuration is the second entry. Installation
copy must reflect that the package is currently distributed from this checkout
or a tarball.

## Composition

Use the source sites’ centered introduction, a four-part explanatory walkthrough,
split quick-start section, resource rows, and closing documentation links. The
walkthrough follows Markdown, configuration, the reading interface, and static
output. Sample code lives in `components/home/examples/` and uses the package’s build-time
Markdown renderer. The miniature reading view is explicitly labeled as an example.

Homepage-only code and CSS live in `components/homepage.tsx` and `components/home/`. The
`homepage` option in `docs-kit.config.ts` selects this page. Guide pages remain
under `/docs/` with their shared reading layout.

## Responsive behavior

At a minimum width of 1152px and height of 768px, with unrestricted motion, show
the sticky preview beside four reading chapters. Scroll position changes the
active step; React state updates only when the step changes. Cap desktop code
previews to the available viewport height and keep their scrolling keyboard-accessible.

On smaller screens and with reduced motion, show every example inline after its
chapter. Do not hide content behind a scroll interaction. Use the package’s theme
tokens so both color modes stay consistent with guide pages.

Review desktop at 1440×900, mobile at 390×844, both themes, and reduced motion.
Check sticky boundaries, code overflow, focus visibility, copying, and route links
under a deployment base path.
