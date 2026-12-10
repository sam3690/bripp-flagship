# BRIPP — Digital Flagship

A fashion-led immersive storefront built with Next.js, React Three Fiber, Three.js, GSAP ScrollTrigger and Lenis.

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm start
```

Import this repository into Vercel. No environment variables are required for the initial experience.

## Motion architecture
- Lenis smooth-scroll is synchronized with the GSAP ticker.
- ScrollTrigger maps the runway chapter's scroll progress to a 3D camera target.
- The R3F camera eases toward that target using frame-rate-independent damping.
- WebGL is isolated from semantic HTML content and navigation.
- Reduced-motion preferences disable smooth scrolling and simplify the motion experience.

## Asset status
Temporary editorial photography is used for the prototype. Replace it with approved BRIPP campaign imagery and the supplied master wordmark before launch. The official logo must be integrated as an asset, not recreated with a typeface.

## Scope
This is an initial experience implementation, not a production-ready commerce backend. Product data, sizes, inventory, checkout, legal pages, analytics and final brand assets remain to be integrated and tested.