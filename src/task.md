# Tasks - NavYug V2 (Sprint 1)

## Design Tokens & Spacing Configuration
- [x] Create design tokens under `src/styles/` (`tokens.css`, `colors.css`, `spacing.css`, `motion.css`, `typography.css`)
- [x] Refactor `globals.css` to load style sheets and support `prefers-reduced-motion` overrides
- [x] Create `src/config/experience.ts` to manage experience configurations
- [x] Verify build compilation and style imports

## Global Providers & Navigation
- [x] Create global `LenisProvider.tsx` smooth scroll container
- [x] Create global `MotionProvider.tsx` mouse coordinates and render loop context in `src/motion/providers/`
- [x] Create `ExperienceTier.ts` under `src/motion/utils/` to detect hardware performance tiers
- [x] Refactor root layout to nest both providers
- [x] Increase navbar layout height to 72px and update toggler switches accessibility properties
- [x] Add menu link growing underlines expanding `0 -> 100%` on hover/active states

## Centralized Motion Stage Layer
- [x] Create motion utils: `lerp.ts`, `clamp.ts`
- [x] Create `PointerEngine.ts` velocity and spring math helper in `src/motion/scene/`
- [x] Create composite `Scene.tsx` coordinator layout stage container in `src/motion/scene/`
- [x] Create `<GridLayer />` background guidelines and dots component in `src/motion/layers/`
- [x] Create canvas `<ParticleLayer />` for Swiss grid particles (supporting cross, dot, square modes) in `src/motion/layers/`
- [x] Create `<CursorLayer />` custom pointer component (scoped to Home layout) in `src/motion/layers/`
- [x] Create Intersection Observer `useReveal.ts` hook and `ScrollReveal.tsx` wrapper

## Interactive Typographic Hero & Future-proofing
- [x] Refactor `page.tsx` homepage structure to mount `Scene` as the container wrapper
- [x] Refactor `Hero.tsx` typography hierarchy
- [x] Apply GPU-accelerated tilts and translations bound to mouse vectors from the provider
- [x] Initialize placeholder files for `StudioBoard.tsx`, `data.ts`, `types.ts`, and objects (`Browser.tsx`, `Figma.tsx`, `Analytics.tsx`, `Mobile.tsx`, `AI.tsx`) in `src/components/home/StudioBoard/`
- [x] Verify performance budgets and build compiles
