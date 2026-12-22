# Stigg marketing site

A responsive recreation of the Stigg marketing homepage built with React 19 and Vite.

## Stack

- React 19 + Vite 6
- GSAP + ScrollTrigger for scroll-linked motion
- Lenis for momentum scrolling, synchronized with GSAP's ticker
- Component-scoped CSS and shared design tokens
- Official Stigg Webflow CDN images and SVG marks catalogued in \`src/data/siteAssets.js\`

The original public marketing site is Webflow-based. This repository retains its existing React/Vite architecture while porting the inspected content and interactions into modular components.

## Development
\`\`\`bash
npm install
npm run dev
\`\`\`

## Production build
\`\`\`bash
npm run build
npm run preview
\`\`\`

Smooth scrolling and scroll animations respect \`prefers-reduced-motion\`.
