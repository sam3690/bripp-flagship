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

## Commerce foundation
The branch now includes a configurable preorder commerce foundation: product catalogue configuration (`lib/store.ts`), product detail routes, browser-persisted cart, fixed-fee shipping configuration, customer details form and WhatsApp click-to-chat order request. The product catalogue intentionally starts empty and checkout remains disabled until approved product records and a flat delivery fee are configured. WhatsApp opens a prefilled message; the customer must press Send. This is not a payment gateway or an order database.

## Quality checks
Run `npm run lint` and `npm run build` locally after pulling changes. Test the experience and commerce flow on desktop and mobile, including a device without WebGL support and a reduced-motion preference. Verify product variants, cart persistence, fixed delivery fee and the WhatsApp handoff using real catalogue data before public launch. Optimize and self-host approved images before public launch.
