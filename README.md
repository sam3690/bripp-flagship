# BRIPP — Digital Flagship

A fashion-led, collection-first brand experience built with Next.js, React Three Fiber, Three.js, GSAP ScrollTrigger and Lenis.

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

Import this repository into Vercel. No environment variables are required for the prototype.

## Experience architecture
- Campaign-led hero introducing BRIPP as an independent label.
- Brand point-of-view / manifesto section.
- WebGL Form Engine: a procedural, shader-displaced surface responding to pointer movement and scroll progress. This is an abstract visual study, not a simulated physical garment.
- Selectable collection universes: Core Forms, Graphic Studies and Objects in Motion.
- Interactive visual-study selector.
- Graphic Studies capsule campaign.
- Lenis smooth-scroll synchronized with the GSAP ticker and ScrollTrigger.
- WebGL is separated from semantic HTML content and navigation.
- Reduced-motion preferences disable smooth scrolling and CSS animation intensity.

## Asset status
All editorial photography is temporary stock imagery used to establish layout and art direction. It is not BRIPP product photography and does not represent actual products. Replace it with approved campaign imagery, garment photographs and the supplied master wordmark before launch. The official logo must be integrated as an asset, not recreated with a typeface.

## Important scope boundary
This is an experience prototype, not a production commerce store. Product records, variants, sizing, stock, cart persistence, checkout, payment integration, shipping, returns, legal pages, analytics, final brand assets and end-to-end testing remain to be implemented. The visible bag panel is a visual placeholder and does not add products or process orders.

## Quality checks
Run `npm run build` locally after pulling changes. Test the experience on desktop and mobile, including a device without WebGL support and a reduced-motion preference. Optimize and self-host approved images before public launch.
