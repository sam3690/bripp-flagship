"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import PixelLoader from "@/components/PixelLoader";
import TransmissionField from "@/components/TransmissionField";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const looks = [
  { n:"01", title:"THE EVERYDAY", line:"CORE FORM / STUDY 001", image:"/12-10-26-BRIPP brand media/BRIPP_Instagram_Feed_1080.png", note:"A considered uniform. No unnecessary noise." },
  { n:"02", title:"THE OUTSIDER", line:"GRAPHIC STUDIES / STUDY 002", image:"/12-10-26-BRIPP brand media/Gemini_Generated_Image_g6l7dxg6l7dxg6l7 (1).jpeg", note:"Graphic expression with a point of view." },
  { n:"03", title:"THE AFTER HOURS", line:"OBJECTS IN MOTION / STUDY 003", image:"/12-10-26-BRIPP brand media/Gemini_Generated_Image_ngfp83ngfp83ngfp.jpeg", note:"Built for movement. Made to be noticed." },
  { n:"04", title:"THE NEW CLASSIC", line:"CORE FORM / STUDY 004", image:"/12-10-26-BRIPP brand media/BRIPP_Instagram_Feed_1080.png", note:"Familiar forms, seen from another angle." }
];

const products = [
  { name:"FORM / 001", type:"HEAVYWEIGHT TEE", image:"/designpics/IMG_2928.jpeg", tag:"CORE FORMS" },
  { name:"STUDY / 002", type:"GRAPHIC TEE", image:"/designpics/IMG_2929.jpeg", tag:"GRAPHIC STUDIES" },
  { name:"FORM / 003", type:"OVERSIZED HOODIE", image:"/designpics/IMG_2930.webp", tag:"CORE FORMS" },
  { name:"OBJECT / 004", type:"ZIP HOODIE", image:"/designpics/IMG_2931.jpeg", tag:"OBJECTS IN MOTION" },
  { name:"STUDY / 005", type:"LIMITED GRAPHIC", image:"/designpics/IMG_2932.jpeg", tag:"GRAPHIC STUDIES" },
  { name:"FORM / 006", type:"CORE PIECE", image:"/designpics/IMG_2933.jpeg", tag:"CORE FORMS" },
  { name:"STUDY / 007", type:"GRAPHIC PIECE", image:"/designpics/IMG_2934.jpeg", tag:"GRAPHIC STUDIES" },
  { name:"FORM / 008", type:"CORE PIECE", image:"/designpics/IMG_2935.jpeg", tag:"CORE FORMS" },
  { name:"OBJECT / 009", type:"CAPSULE PIECE", image:"/designpics/IMG_2936.jpeg", tag:"OBJECTS IN MOTION" },
  { name:"STUDY / 010", type:"LIMITED PIECE", image:"/designpics/IMG_2937.jpeg", tag:"GRAPHIC STUDIES" }
];

export default function Experience() {
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const runwayTrack = useRef<HTMLDivElement>(null);
  const [activeLook, setActiveLook] = useState(0);
  const [menu, setMenu] = useState(false);
  const [bag, setBag] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useGSAP(() => {
    if (!root.current) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: !reduced, syncTouch: false });
    lenis.on("scroll", () => ScrollTrigger.update());
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker,.hero-title,.hero-bottom", { y: 70, opacity: 0, duration: 1.2, stagger: .14, ease: "power4.out", delay: .15 });
      gsap.to(".hero-photo", { scale: 1.16, yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      gsap.from(".manifesto-big span", { yPercent: 110, stagger: .1, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".manifesto", start: "top 72%" } });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 851px) and (prefers-reduced-motion: no-preference)", () => {
        const track = runwayTrack.current;
        if (!track) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".runway",
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: self => setActiveLook(Math.min(looks.length - 1, Math.floor(self.progress * looks.length)))
          }
        });
      });
      gsap.utils.toArray<HTMLElement>(".product-tile").forEach((el, i) => {
        gsap.from(el, { y: 55, opacity: 0, duration: .8, delay: i * .04, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });
      gsap.from(".capsule-panel", { clipPath: "inset(0 0 100% 0)", duration: 1.15, ease: "power4.inOut", scrollTrigger: { trigger: ".capsule", start: "top 72%" } });
      gsap.from(".closing-logo", { scale: .75, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".closing", start: "top 72%" } });
    }, root);

    return () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
  }, { scope: root, dependencies: [reduced] });

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    setMenu(false);
    setBag(false);
  };
  const moveRail = (direction: number) => {
    rail.current?.scrollBy({ left: direction * Math.min(460, rail.current.clientWidth * .78), behavior: reduced ? "auto" : "smooth" });
  };
  const moveRunway = (direction: number) => {
    const track = runwayTrack.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const center = track.scrollLeft + track.clientWidth / 2;
    let current = 0;
    let nearest = Number.POSITIVE_INFINITY;
    slides.forEach((slide, index) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(slideCenter - center);
      if (distance < nearest) { nearest = distance; current = index; }
    });
    const next = Math.max(0, Math.min(slides.length - 1, current + direction));
    const target = slides[next];
    track.scrollTo({
      left: target.offsetLeft + target.offsetWidth / 2 - track.clientWidth / 2,
      behavior: reduced ? "auto" : "smooth"
    });
    if (next > 0 && next <= looks.length) setActiveLook(next - 1);
  };
  const syncRunwayLook = () => {
    const track = runwayTrack.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    const slides = Array.from(track.children).slice(1, looks.length + 1) as HTMLElement[];
    let nearestIndex = 0;
    let nearest = Number.POSITIVE_INFINITY;
    slides.forEach((slide, index) => {
      const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
      if (distance < nearest) { nearest = distance; nearestIndex = index; }
    });
    setActiveLook(nearestIndex);
  };

  return <div ref={root} className="site-shell">\n    <PixelLoader />
    <div className="grain" aria-hidden="true" />
    <header className="topbar">
      <a className="wordmark" href="#top" aria-label="BRIPP home"><img src="12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg" alt="BRIPP" /></a><span className="top-meta">INDEPENDENT LABEL / KARACHI</span>
      <nav className="desktop-nav"><button onClick={() => jump("collection")}>COLLECTION</button><button onClick={() => jump("runway")}>THE RUNWAY</button><button onClick={() => jump("capsule")}>GRAPHIC STUDIES</button></nav>
      <div className="nav-actions"><button className="bag-button" onClick={() => setBag(!bag)} aria-label="Open bag"><ShoppingBag size={17}/><sup>00</sup></button><button className="menu-button" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></div>
    </header>
    {menu && <div className="menu-overlay"><button onClick={() => jump("collection")}>COLLECTION ↗</button><button onClick={() => jump("runway")}>THE RUNWAY ↗</button><button onClick={() => jump("capsule")}>GRAPHIC STUDIES ↗</button></div>}
    {bag && <div className="bag-panel"><button className="bag-close" onClick={() => setBag(false)}><X/></button><span className="eyebrow">YOUR SELECTION / 00</span><h3>NOTHING<br/><i>IN HERE.</i></h3><p>Product releases will appear here as collections take shape.</p><button className="text-link" onClick={() => jump("collection")}>EXPLORE THE COLLECTION <ArrowUpRight size={15}/></button></div>}

    <main>
      <section className="hero" id="top">
        <div className="hero-photo" role="img" aria-label="Editorial streetwear campaign portrait"/><div className="hero-shade"/>
        <div className="hero-vertical">INDEPENDENT BY DESIGN</div>
        <div className="hero-kicker"><span>BRIPP / VOL. 001</span><span>24° 51' N — 67° 00' E</span></div>
        <div className="hero-content"><p className="eyebrow">AN INDEPENDENT STUDY IN FORM & IDENTITY</p><h1 className="hero-title">BUILT<br/><i>DIFFERENT.</i></h1><div className="hero-bottom"><p>Not a uniform. A point of view.<br/>Clothing for your own frequency.</p><button className="round-link" onClick={() => jump("runway")}>ENTER THE RUNWAY <ArrowDown size={14}/></button></div></div>
        <div className="hero-edge">BUILT DIFFERENT® — EST. 2026</div>
      </section>

      <section className="manifesto" id="point-of-view">
        <div className="section-meta"><span>001 / THE POINT OF VIEW</span><span>FORM FOLLOWS NO ONE.</span></div>
        <div className="manifesto-layout"><div className="manifesto-big"><p><span>FORM IS</span></p><p><span>NEVER</span></p><p className="outline"><span>STILL.</span></p></div><div className="manifesto-copy"><span className="eyebrow">A LIVING STUDY / 001</span><p>BRIPP exists somewhere between structure and instinct. We make room for individuality through considered forms, graphic expression and details that carry a point of view.</p><p>Different isn't a trend. It's the starting point.</p></div></div>
        <div className="manifesto-marquee"><span>NO TEMPLATE / NO PERMISSION / NO BORROWED IDENTITY / NO TEMPLATE / NO PERMISSION / NO BORROWED IDENTITY /</span></div>
      </section>

      <section className="runway" id="runway">
        <div className="runway-track" ref={runwayTrack} onScroll={syncRunwayLook}>
          <article className="runway-intro"><span className="eyebrow">002 / THE BRIPP RUNWAY</span><h2>WALK<br/><i>YOUR OWN.</i></h2><p>Four visual directions.<br/>One independent point of view.</p><span className="runway-hint"><ArrowRight size={15}/> SCROLL TO MOVE THROUGH THE LOOKS</span></article>
          {looks.map((look, i) => <article className="runway-look" key={look.n} aria-label={look.title}>
            <img src={look.image} alt={look.title + " editorial concept image"}/>
            <div className="runway-look-shade"/>
            <div className="runway-look-top"><span>BRIPP / LOOK {look.n}</span><span>{look.line}</span></div>
            <div className="runway-look-bottom"><div><span>{look.note}</span><h3>{look.title}</h3></div><button onClick={() => { setActiveLook(i); jump("collection"); }}>EXPLORE THIS DIRECTION <ArrowUpRight size={16}/></button></div>
            <span className="runway-look-index">{look.n} / 04</span>
          </article>)}
          <article className="runway-outro"><span className="eyebrow">THE NEXT CHAPTER IS YOURS</span><h2>FIND<br/><i>YOUR FORM.</i></h2><button className="round-link" onClick={() => jump("collection")}>DISCOVER THE PIECES <ArrowDown size={14}/></button></article>
        </div>
        <div className="runway-mobile-controls"><span>SWIPE TO EXPLORE <b>{String(activeLook + 1).padStart(2, "0")}</b> / 04</span><div><button onClick={() => moveRunway(-1)} aria-label="Previous runway slide"><ArrowLeft/></button><button onClick={() => moveRunway(1)} aria-label="Next runway slide"><ArrowRight/></button></div></div>
      </section>

      <section className="collection" id="collection">
        <div className="collection-head"><div><span className="eyebrow">003 / SELECTED PIECES</span><h2>THE<br/><i>COLLECTION.</i></h2></div><p>Objects to wear.<br/>Ideas in physical form.</p></div>
        <div className="collection-toolbar"><span>SCROLL / SWIPE TO EXPLORE</span><div><button onClick={() => moveRail(-1)} aria-label="Scroll products left"><ArrowLeft/></button><button onClick={() => moveRail(1)} aria-label="Scroll products right"><ArrowRight/></button></div></div>
        <div className="product-rail" ref={rail}>
          {products.map((product, i) => <article className="product-tile" key={product.name}>
            <div className="product-image"><img src={product.image} alt={product.type + " concept image"}/><span className="product-number">0{i + 1}</span><span className="product-open">VIEW STUDY ↗</span></div>
            <div className="product-info"><div><span>{product.tag}</span><h3>{product.name}</h3></div><p>{product.type}</p></div>
          </article>)}
        </div>
        <div className="collection-foot"><span>01 — 05 / VISUAL PRODUCT STUDIES</span><span>PRODUCT PHOTOGRAPHY & RELEASE DETAILS COMING SOON</span></div>
      </section>

      <section className="capsule" id="capsule"><div className="capsule-panel"><div className="capsule-photo"/><div className="capsule-shade"/><div className="capsule-content"><span className="eyebrow">004 / GRAPHIC STUDIES — SERIES 01</span><p>CULTURE. REIMAGINED.</p><h2>BEYOND<br/><i>THE FRAME.</i></h2><div className="capsule-bottom"><p>Limited graphic expressions.<br/>Independent visual worlds.</p><span>CAPSULE SERIES / IN DEVELOPMENT</span></div></div><div className="capsule-stamp">BRIPP<br/>GRAPHIC<br/>STUDIES</div></div><div className="capsule-note"><span>NOT THE WHOLE STORY.</span><p>Graphic capsules are one expression of BRIPP, not the definition of the label. Every release has its own point of view.</p></div></section>

      <section className="closing"><TransmissionField/><div className="closing-top"><span>BRIPP / END OF TRANSMISSION</span><span>KARACHI — EVERYWHERE</span></div><div className="closing-center"><p>YOUR FORM.<br/>YOUR TERMS.</p><span className="closing-signal-hint">MOVE TO DISTORT <i>·</i> CLICK TO TRANSMIT</span><h2 className="closing-logo"><img src="https://raw.githubusercontent.com/sam3690/bripp-flagship/bripp-brand-system-website/12-10-26-BRIPP%20brand%20media/BRIPP%20Logo.png" alt="BRIPP" /></h2><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">FOLLOW THE MOVEMENT <ArrowUpRight size={16}/></a></div><footer><span>© BRIPP 2026</span><span>BUILT DIFFERENT.</span><button onClick={() => jump("top")}>BACK TO TOP ↑</button></footer></section>
    </main>
  </div>;
}
