"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import { ArrowDown, MoveUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ComingSoonExperience() {
  const root = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [signal, setSignal] = useState(0);
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const ctx = gsap.context(() => {
      gsap.from(".cs-topline > *, .cs-hero-kicker, .cs-title-line, .cs-hero-bottom", {
        y: 42, opacity: 0, duration: 1, stagger: .1, ease: "power4.out", delay: .15
      });
      gsap.to(".cs-hero-mark", {
        yPercent: 18, rotate: -4, ease: "none",
        scrollTrigger: { trigger: ".cs-hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.utils.toArray<HTMLElement>(".cs-reveal").forEach((el) => {
        gsap.from(el, { y: 65, opacity: 0, duration: 1, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 82%" } });
      });
      gsap.to(".cs-orbit", { rotate: 360, duration: 28, repeat: -1, ease: "none" });
      gsap.to(".cs-marquee-track", { xPercent: -25, ease: "none",
        scrollTrigger: { trigger: ".cs-marquee", start: "top bottom", end: "bottom top", scrub: 1 } });
    }, node);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScroll(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); ctx.revert(); };
  }, []);

  const trackPointer = (event: ReactPointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 });
  };

  return <main ref={root} className="coming-soon">
    <div className="cs-grain" aria-hidden="true"/>
    <div className="cs-progress"><span style={{ transform: `scaleX(${scroll})` }}/></div>
    <header className="cs-topline">
      <Link href="/" className="cs-logo" aria-label="BRIPP home"><img src="/12-10-26-BRIPP%20brand%20media/Untitled%20design%20(1)/bripp-logo-1x1.svg" alt="BRIPP"/></Link>
      <span>INDEPENDENT LABEL / KARACHI</span>
      <span className="cs-top-index">PRE-LAUNCH TRANSMISSION&nbsp; / &nbsp;001</span>
    </header>

    <section className="cs-hero" onPointerMove={trackPointer} onPointerDown={() => setSignal(v => v + 1)}>
      <div className="cs-hero-grid" aria-hidden="true"/>
      <div className="cs-hero-glow" style={{ left: `${pointer.x}%`, top: `${pointer.y}%` }} aria-hidden="true"/>
      <div className="cs-hero-kicker"><span>NOT HERE TO BLEND IN.</span><span>24° 51' N&nbsp; / &nbsp;67° 00' E</span></div>
      <div className="cs-hero-center">
        <div className="cs-title-line"><span className="cs-small-label">A NEW INDEPENDENT LABEL</span><span className="cs-status"><i/> TRANSMISSION ACTIVE</span></div>
        <h1 className="cs-title"><span>COMING</span><em>SOON</em></h1>
        <div className="cs-hero-mark" aria-hidden="true">B<span>®</span></div>
        <div className="cs-hero-bottom">
          <p>WE'RE BUILDING SOMETHING<br/>WORTH THE WAIT.</p>
          <button className="cs-scroll" onClick={() => document.getElementById("signal")?.scrollIntoView({ behavior: "smooth" })}>SCROLL TO DISCOVER <ArrowDown size={15}/></button>
          <span className="cs-scroll-hint">SCROLL / MOVE / INTERACT</span>
        </div>
      </div>
      <span className="cs-hero-corner cs-corner-left">BRIPP® / EST. 2026</span>
      <span className="cs-hero-corner cs-corner-right">BUILT DIFFERENT.</span>
      {signal > 0 && <span key={signal} className="cs-click-flash" style={{ left: `${pointer.x}%`, top: `${pointer.y}%` }}>SIGNAL {String(signal).padStart(3,"0")}</span>}
    </section>

    <section className="cs-statement" id="signal">
      <div className="cs-section-meta"><span>01 / THE POINT OF VIEW</span><span>FORM FOLLOWS FEELING</span></div>
      <div className="cs-statement-copy cs-reveal">
        <p className="cs-eyebrow">THIS IS NOT JUST ANOTHER DROP.</p>
        <h2>MADE TO<br/><i>MAKE</i> A MARK<span>.</span></h2>
        <p className="cs-description">An independent expression of form, movement and identity. Thoughtfully put together in Karachi. Made for those who move differently.</p>
      </div>
      <div className="cs-orbit-wrap" aria-hidden="true"><div className="cs-orbit"><span>BRIPP®</span></div><div className="cs-orbit-core">B</div></div>
      <span className="cs-side-note">INDEPENDENT BY DESIGN / 001</span>
    </section>

    <section className="cs-marquee" aria-label="Brand statement">
      <div className="cs-marquee-track"><span>BUILT DIFFERENT</span><b>✳</b><span>BUILT DIFFERENT</span><b>✳</b><span>BUILT DIFFERENT</span><b>✳</b><span>BUILT DIFFERENT</span><b>✳</b></div>
    </section>

    <section className="cs-final">
      <div className="cs-final-top cs-reveal"><span>02 / STAY IN THE LOOP</span><span>THE FIRST SIGNAL IS ONLY THE BEGINNING</span></div>
      <div className="cs-final-content cs-reveal">
        <p className="cs-eyebrow">THE WAIT WON'T BE LONG.</p>
        <h2>DON'T<br/><i>BLINK.</i></h2>
        <p>Follow the build. Catch the first release. Be there when BRIPP goes live.</p>
        <a className="cs-cta" href="https://www.instagram.com/" target="_blank" rel="noreferrer">FOLLOW THE TRANSMISSION <MoveUpRight size={17}/></a>
      </div>
      <footer className="cs-footer"><Link href="/" className="cs-footer-logo"><img src="/12-10-26-BRIPP%20brand%20media/Untitled%20design%20(1)/bripp-logo-1x1.svg" alt="BRIPP"/></Link><span>© BRIPP 2026</span><span>KARACHI, PAKISTAN</span><span>END OF TRANSMISSION / 001</span></footer>
    </section>
  </main>;
}
