"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, Text } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ArrowDown, ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const looks = [
  { n:"01", name:"FORM / 001", note:"THE EVERYDAY UNIFORM", image:"https://images.unsplash.com/photo-1523398002811-999ca8데0?auto=format&fit=crop&w=1200&q=85" },
  { n:"02", name:"FORM / 002", note:"VOLUME IN MOTION", image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85" },
  { n:"03", name:"FORM / 003", note:"AFTER HOURS", image:"https://images.unsplash.com/photo-1506629905607-d9c297d5a8?auto=format&fit=crop&w=1200&q=85" }
];

function Sculpture() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * .22 + state.clock.elapsedTime * .055, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * .12, 3, delta);
    if (ring.current) ring.current.rotation.z += delta * .12;
  });
  return <group ref={group}>
    <Float speed={1.15} rotationIntensity={.12} floatIntensity={.22}>
      <mesh scale={[1.05,1.65,.24]} rotation={[0,0,-.12]}>
        <torusKnotGeometry args={[.78,.19,220,24,2,5]} />
        <meshStandardMaterial color="#b8b4ac" metalness={.88} roughness={.22} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI/2.4,0,0]} scale={[1.8,1.8,1.8]}>
        <torusGeometry args={[1.12,.012,12,160]} />
        <meshBasicMaterial color="#dedbd4" transparent opacity={.62} />
      </mesh>
    </Float>
    <pointLight position={[2,2,3]} intensity={28} color="#f1e9dc" />
    <pointLight position={[-3,-1,-2]} intensity={18} color="#8b929b" />
  </group>;
}

function RunwayScene({ progress }: { progress:number }) {
  const cameraTarget = useRef(new THREE.Vector3(0,0,7));
  useFrame(({ camera }, delta) => {
    const p = progress;
    const target = new THREE.Vector3(Math.sin(p * Math.PI * 2) * 1.15, Math.sin(p * Math.PI) * .35, 7.8 - Math.sin(p * Math.PI) * 1.4);
    cameraTarget.current.lerp(target, 1 - Math.exp(-delta * 2.8));
    camera.position.lerp(cameraTarget.current, 1 - Math.exp(-delta * 2.4));
    camera.lookAt(0,0,0);
  });
  return <><ambientLight intensity={.45}/><directionalLight position={[4,6,5]} intensity={2.2}/><Sculpture/><Environment preset="warehouse"/></>;
}

export default function Experience() {
  const root = useRef<HTMLDivElement>(null);
  const [progress,setProgress] = useState(0);
  const [menu,setMenu] = useState(false);
  const [bag,setBag] = useState(0);
  const [active,setActive] = useState(0);
  const [reduced,setReduced] = useState(false);

  useEffect(() => {
    const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setReduced(mq.matches); sync(); mq.addEventListener("change",sync);
    return ()=>mq.removeEventListener("change",sync);
  },[]);

  useGSAP(() => {
    if (!root.current) return;
    const lenis = new Lenis({ duration:1.15, smoothWheel:!reduced, syncTouch:false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick=(time:number)=>lenis.raf(time*1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    const ctx=gsap.context(()=>{
      gsap.from(".hero-copy > *",{y:80,opacity:0,duration:1.15,stagger:.12,ease:"power4.out",delay:.25});
      gsap.to(".hero-image",{scale:1.08,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
      gsap.to(".manifesto-word",{yPercent:-32,ease:"none",scrollTrigger:{trigger:".manifesto",start:"top bottom",end:"bottom top",scrub:1.2}});
      gsap.to(".rotation-pin",{scale:1,rotation:360,ease:"none",scrollTrigger:{trigger:".rotation",start:"top top",end:"bottom bottom",scrub:1}});
      ScrollTrigger.create({trigger:".rotation",start:"top top",end:"bottom bottom",onUpdate:self=>setProgress(self.progress)});
      gsap.from(".collection-title",{y:100,opacity:0,duration:1,ease:"power4.out",scrollTrigger:{trigger:".collection",start:"top 75%"}});
      gsap.utils.toArray<HTMLElement>(".editorial-card").forEach((card,i)=>{
        gsap.fromTo(card,{y:100,rotate:i%2?2:-2,opacity:0},{y:0,rotate:0,opacity:1,duration:1.1,ease:"power3.out",scrollTrigger:{trigger:card,start:"top 82%"}});
        const img=card.querySelector("img");
        if(img) gsap.to(img,{yPercent:-8,ease:"none",scrollTrigger:{trigger:card,start:"top bottom",end:"bottom top",scrub:1}});
      });
      gsap.from(".closing-mark",{scale:.65,opacity:0,duration:1.4,ease:"power3.out",scrollTrigger:{trigger:".closing",start:"top 70%"}});
    },root);
    return ()=>{ctx.revert();gsap.ticker.remove(tick);lenis.destroy();};
  },{scope:root,dependencies:[reduced]});

  const jump=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:reduced?"auto":"smooth"});setMenu(false);};
  return <div ref={root} className="site-shell">
    <div className="grain" aria-hidden="true"/>
    <header className="topbar">
      <a className="wordmark" href="#" aria-label="BRIPP home">BRIPP<span>®</span></a>
      <div className="top-meta">INDEPENDENT FORM / EST. 2026</div>
      <nav className="desktop-nav"><button onClick={()=>jump("rotation")}>THE ROTATION</button><button onClick={()=>jump("collection")}>COLLECTION</button><button onClick={()=>jump("manifesto")}>ABOUT</button></nav>
      <div className="nav-actions"><button className="bag-button" onClick={()=>setBag(v=>v+1)} aria-label="Add demo item to bag"><ShoppingBag size={17}/><sup>{bag.toString().padStart(2,"0")}</sup></button><button className="menu-button" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div>
    </header>
    {menu&&<div className="menu-overlay"><button onClick={()=>jump("rotation")}>THE ROTATION ↗</button><button onClick={()=>jump("collection")}>COLLECTION ↗</button><button onClick={()=>jump("manifesto")}>MANIFESTO ↗</button></div>}

    <main>
      <section className="hero" id="top">
        <div className="hero-image" role="img" aria-label="Editorial fashion campaign model in dark streetwear" />
        <div className="hero-shade"/>
        <div className="hero-kicker"><span>FORM IN MOTION</span><span>24° 51' N / 67° 00' E</span></div>
        <div className="hero-copy"><p className="eyebrow">A STUDY IN INDEPENDENT EXPRESSION</p><h1>BUILT<br/><em>DIFFERENT.</em></h1><div className="hero-bottom"><p>Clothing as form.<br/>Movement as identity.</p><button className="circle-cta" onClick={()=>jump("manifesto")}>EXPLORE <ArrowDown size={15}/></button></div></div>
        <div className="hero-index">BRIPP / DIGITAL FLAGSHIP — 001</div>
      </section>

      <section className="manifesto" id="manifesto">
        <div className="section-label"><span>01 / THE POINT OF VIEW</span><span>NOT MADE TO BLEND IN</span></div>
        <div className="manifesto-wrap"><p className="manifesto-word">FORM IS<br/>NEVER <i>STILL.</i></p><div className="manifesto-aside"><span>BRIPP IS AN EXERCISE IN FORM, FUNCTION AND INDIVIDUALITY.</span><p>We make pieces for people who move on their own terms. Considered silhouettes. Intentional details. No borrowed identity.</p><button className="text-link" onClick={()=>jump("rotation")}>ENTER THE WORLD <ArrowUpRight size={16}/></button></div></div>
      </section>

      <section className="rotation" id="rotation">
        <div className="rotation-sticky">
          <Canvas dpr={[1,1.6]} camera={{position:[0,0,8],fov:38}} gl={{antialias:true,alpha:true,powerPreference:"high-performance"}}>
            <Suspense fallback={null}><RunwayScene progress={progress}/></Suspense>
          </Canvas>
          <div className="rotation-backdrop"/>
          <div className="rotation-heading"><span>02 / THE SIGNATURE EXPERIENCE</span><h2>THE<br/><i>ROTATION.</i></h2><p>Six perspectives. One point of view.<br/>Move through the form.</p></div>
          <div className="rotation-coordinate">CAMERA STUDY — 0{Math.min(6,Math.floor(progress*6)+1)} / 06</div>
          <div className="rotation-progress"><span style={{transform:`scaleX(${Math.max(.001,progress)})`}}/></div>
          <div className="rotation-pin" aria-hidden="true">B</div>
          <div className="rotation-instruction">SCROLL TO MOVE THE CAMERA <span>↓</span></div>
        </div>
      </section>

      <section className="collection" id="collection">
        <div className="collection-head"><div><span className="eyebrow">03 / SELECTED FORMS</span><h2 className="collection-title">TAKE<br/><i>A LOOK.</i></h2></div><p>Objects for everyday movement.<br/>A considered uniform, never a uniform idea.</p></div>
        <div className="editorial-grid">
          <article className="editorial-card card-large"><div className="card-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1500&q=88" alt="Streetwear editorial look"/></div><div className="card-caption"><span>01 — THE EVERYDAY UNIFORM</span><span>EXPLORE FORM ↗</span></div></article>
          <article className="editorial-card card-small"><div className="card-image"><img src="https://images.unsplash.com/photo-1523398002811-999ca8e2?auto=format&fit=crop&w=1200&q=88" alt="Contemporary streetwear silhouette"/></div><div className="card-caption"><span>02 — VOLUME STUDY</span><span>EXPLORE FORM ↗</span></div></article>
          <article className="editorial-card card-small"><div className="card-image"><img src="https://images.unsplash.com/photo-1506629905607-d9c297d5a8?auto=format&fit=crop&w=1200&q=88" alt="Minimal fashion portrait"/></div><div className="card-caption"><span>03 — AFTER HOURS</span><span>EXPLORE FORM ↗</span></div></article>
        </div>
        <div className="collection-foot"><span>THE FIRST STUDY / COMING INTO FORM</span><span>01 — 03</span></div>
      </section>

      <section className="closing">
        <div className="closing-top"><span>04 / THE AFTERIMAGE</span><span>END OF TRANSMISSION</span></div>
        <div className="closing-center"><p>YOUR FORM.<br/>YOUR TERMS.</p><h2 className="closing-mark">BRIPP<span>®</span></h2><a href="https://instagram.com/" target="_blank" rel="noreferrer">FOLLOW THE MOVEMENT <ArrowUpRight size={16}/></a></div>
        <footer><span>© BRIPP 2026</span><span>BUILT DIFFERENT.</span><button onClick={()=>jump("top")}>BACK TO TOP ↑</button></footer>
      </section>
    </main>
  </div>;
}