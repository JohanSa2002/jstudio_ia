# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server at http://localhost:3000
npm run build     # Production build
npm run lint      # Run ESLint
```

No test suite is configured.

## Stack

- **Next.js 16** (App Router) with React 19 and TypeScript
- **Tailwind CSS v4** — no config file; uses `@tailwindcss/postcss` plugin
- **Three.js** — used for full-screen WebGL background shader
- **Radix UI Slot** + **class-variance-authority** — for composable, variant-based components
- `cn()` helper in [lib/utils.ts](lib/utils.ts) combines `clsx` + `tailwind-merge`

## Architecture

All routes live under [app/](app/) using the Next.js App Router. The single page at [app/page.tsx](app/page.tsx) renders a full-screen animated WebGL background with a centered hero section.

### Component layout

- [components/ui/web-gl-shader.tsx](components/ui/web-gl-shader.tsx) — `"use client"` component. Creates a Three.js `WebGLRenderer` on a full-screen `<canvas>` using `RawShaderMaterial` with custom GLSL shaders (chromatic-aberration sine-wave effect). Manages its own resize listener and animation loop; cleans up in `useEffect` return.

- [components/ui/liquid-glass-button.tsx](components/ui/liquid-glass-button.tsx) — `"use client"` component. Exports three button primitives:
  - `Button` — standard CVA button with `default | destructive | cool | outline | secondary | ghost | link` variants
  - `LiquidButton` — glass-morphism button using an SVG `<filter>` (`feTurbulence` + `feDisplacementMap`) applied via `backdropFilter: url("#container-glass")`. Sizes include `xl` and `xxl`.
  - `MetalButton` — press-animated metallic button with color variants (`default | primary | success | error | gold | bronze`), using inline `transform` / `boxShadow` state for the press effect.

### Important conventions

- The `@/` path alias maps to the project root (e.g., `@/lib/utils`, `@/components/ui/...`).
- New UI components belong in [components/ui/](components/ui/).
- Fonts are loaded via `next/font/google` (Geist Sans + Geist Mono) in [app/layout.tsx](app/layout.tsx) and exposed as CSS variables `--font-geist-sans` / `--font-geist-mono`.
- Before writing any Next.js-specific code, check `node_modules/next/dist/docs/` — this project uses Next.js 16, which may differ from training-data conventions (per AGENTS.md).
