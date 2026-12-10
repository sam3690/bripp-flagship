"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ArrowDown, ArrowUpRight, ArrowLeft, ArrowRight, Menu, ShoppingBag, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const worlds = [
  { id:"01", name:"CORE FORMS", tag:"THE BRIPP UNIFORM", text:"Considered everyday pieces. Built around silhouette, proportion and the details you notice twice.", image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=90", status:"IN DEVELOPMENT" },
  { id:"02", name:"GRAPHIC STUDIES", tag:"A DIFFERENT KIND OF EXPRESSION", text:"Graphic-led apparel, cultural references and limited visual experiments. Each study gets its own world.", image:"https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1800&q=90", status:"CAPSULE SERIES" },
  { id:"03", name:"OBJECTS IN MOTION", tag:"FORM MEETS FUNCTION", text:"Unexpected cuts, construction details and pieces that refuse to sit still.", image:"https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1800&q=90", status:"IN DEVELOPMENT" }
];

const studies = [
  { name:"THE SILHOUETTE", image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1500&q=90" },
  { name:"THE TEXTURE", image:"https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1500&q=90" },
  { name:"THE ATTITUDE", image:"https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1500&q=90" }
];

function Textile({ progress }: { progress:number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime:{value:0}, uProgress:{value:0}, uPointer:{value:new THREE.Vector2()} }), []);
  useFrame((state, delta) => {
    if (mat.current) {
      mat.current.uniforms.uTime.value += delta;
      mat.current.uniforms.uProgress.value = THREE.MathUtils.damp(mat.current.uniforms.uProgress.value, progress, 2.5, delta);
      mat.current.uniforms.uPointer.value.lerp(state.pointer, 1 - Math.exp(-delta * 2));
    }
    if (mesh.current) {
      mesh.current.rotation.y = THREE.MathUtils.damp(mesh.current.rotation.y, state.pointer.x * .18 + progress * .3, 2, delta);
      mesh.current.rotation.z = THREE.MathUtils.damp(mesh.current.rotation.z, state.pointer.x * .08, 2, delta);
    }
  });
  return <mesh ref={mesh} rotation={[-.3,.1,-.1]} scale={[1.2,1.2,1]}>
    <planeGeometry args={[5.8,5.8,100,100]} />
    <shaderMaterial ref={mat} uniforms={uniforms} side={THREE.DoubleSide}
      vertexShader="uniform float uTime; uniform float uProgress; uniform vec2 uPointer; varying vec2 vUv; varying float vFold; void main(){ vUv=uv; vec3 p=position; float a=sin(p.x*1.45+uTime*.42+uProgress*3.2)*.30; float b=cos(p.y*1.1-uTime*.28+uPointer.x*1.8)*.22; float c=sin((p.x+p.y*.55)*3.1+uProgress*5.)*.13; p.z+=a+b+c; p.x+=sin(p.y*1.25+uTime*.2)*.12; vFold=a+b+c; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }"
      fragmentShader="uniform float uTime; varying vec2 vUv; varying float vFold; void main(){ float l=.48+vFold*.52+sin(vUv.x*18.+uTime*.12)*.045; vec3 a=vec3(.13,.13,.125); vec3 b=vec3(.82,.80,.74); vec3 c=mix(a,b,smoothstep(-.38,.62,l)); float e=smoothstep(0.,.08,min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y))); c*=.72+e*.28; gl_FragColor=vec4(c,1.); }" />
  </mesh>;
}

function FormScene({ progress }: { progress:number }) {
  useFrame(({camera,pointer},delta) => {
    camera.position.lerp(new THREE.Vector3(pointer.x*.3,pointer.y*.18,8.5-Math.sin(progress*Math.PI)*.8),1-Math.exp(-delta*1.8));
    camera.lookAt(0,0,0);
  });
  return <><ambientLight intensity={1}/><directionalLight position={[4,5,5]} intensity={2.3} color="#f4eee3"/><directionalLight position={[-4,-2,-3]} intensity={1.1} color="#8e999d"/><Textile progress={progress}/><Environment preset="studio"/></>;
}

export default function Experience() {
  const root=useRef<HTMLDivElement>(null);
  const [progress,setProgress]=useState(0);
  const [activeWorld,setActiveWorld]=useState(0);
  const [activeStudy,setActiveStudy]=useState(0);
  const [menu,setMenu]=useState(false);
  const [bag,setBag]=useState(false);
  const [reduced,setReduced]=useState(false);
  useEffect(()=>{const mq=window.matchMedia("(prefers-reduced-motion: reduce)");const sync=()=>setReduced(mq.matches);sync();mq.addEventListener("change",sync);return()=>mq.removeEventListener("change",sync);},[]);
  useGSAP(()=>{
    if(!root.current)return;
    const lenis=new Lenis({duration:1.2,smoothWheel:!reduced,syncTouch:false});
    lenis.on("scroll",()=>ScrollTrigger.update());
    const tick=(t:number)=>lenis.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
    const ctx=gsap.context(()=>{
      gsap.from(".hero-kicker,.hero-title,.hero-bottom",{y:65,opacity:0,duration:1.15,stagger:.13,ease:"power4.out",delay:.2});
      gsap.to(".hero-photo",{scale:1.13,yPercent:8,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1.2}});
      gsap.from(".manifesto-line span",{yPercent:120,stagger:.12,duration:1,ease:"power4.out",scrollTrigger:{trigger:".manifesto",start:"top 70%"}});
      ScrollTrigger.create({trigger:".form-engine",start:"top top",end:"bottom bottom",onUpdate:s=>setProgress(s.progress)});
      gsap.utils.toArray<HTMLElement>(".world-card").forEach((el,i)=>gsap.from(el,{y:80,opacity:0,rotate:i===1?2:-1,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 85%"}}));
      gsap.from(".capsule-panel",{clipPath:"inset(0 0 100% 0)",duration:1.2,ease:"power4.inOut",scrollTrigger:{trigger:".capsule",start:"top 72%"}});
      gsap.from(".closing-logo",{scale:.72,opacity:0,duration:1.3,ease:"power3.out",scrollTrigger:{trigger:".closing",start:"top 70%"}});
    },root);
    return()=>{ctx.revert();gsap.ticker.remove(tick);lenis.destroy();};
  },{scope:root,dependencies:[reduced]});
  const jump=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:reduced?"auto":"smooth"});setMenu(false);setBag(false);};
  const world=worlds[activeWorld];
  return <div ref={root} className="site-shell">
    <div className="grain" aria-hidden="true"/>
    <header className="topbar">
      <a className="wordmark" href="#top">BRIPP<span>®</span></a><span className="top-meta">INDEPENDENT LABEL / KARACHI</span>
      <nav className="desktop-nav"><button onClick={()=>jump("worlds")}>COLLECTIONS</button><button onClick={()=>jump("point-of-view")}>THE POINT OF VIEW</button><button onClick={()=>jump("capsule")}>GRAPHIC STUDIES</button></nav>
      <div className="nav-actions"><button className="bag-button" onClick={()=>setBag(!bag)} aria-label="Open bag"><ShoppingBag size={17}/><sup>00</sup></button><button className="menu-button" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
    </header>
    {menu&&<div className="menu-overlay"><button onClick={()=>jump("worlds")}>COLLECTIONS ↗</button><button onClick={()=>jump("point-of-view")}>THE POINT OF VIEW ↗</button><button onClick={()=>jump("capsule")}>GRAPHIC STUDIES ↗</button></div>}
    {bag&&<div className="bag-panel"><button className="bag-close" onClick={()=>setBag(false)}><X/></button><span className="eyebrow">YOUR SELECTION / 00</span><h3>NOTHING<br/><i>IN HERE.</i></h3><p>Product releases will appear here as collections take shape.</p><button className="text-link" onClick={()=>jump("worlds")}>EXPLORE THE WORLDS <ArrowUpRight size={15}/></button></div>}
    <main>
      <section className="hero" id="top">
        <div className="hero-photo" role="img" aria-label="Fashion campaign portrait in contemporary streetwear"/><div className="hero-shade"/>
        <div className="hero-vertical">INDEPENDENT BY DESIGN</div>
        <div className="hero-kicker"><span>BRIPP / VOL. 001</span><span>24° 51' N — 67° 00' E</span></div>
        <div className="hero-content"><p className="eyebrow">AN INDEPENDENT STUDY IN FORM & IDENTITY</p><h1 className="hero-title">BUILT<br/><i>DIFFERENT.</i></h1><div className="hero-bottom"><p>Not a uniform. A point of view.<br/>Clothing for your own frequency.</p><button className="round-link" onClick={()=>jump("worlds")}>DISCOVER BRIPP <ArrowDown size={14}/></button></div></div>
        <div className="hero-edge">BUILT DIFFERENT® — EST. 2026</div>
      </section>
      <section className="manifesto" id="point-of-view">
        <div className="section-meta"><span>001 / THE POINT OF VIEW</span><span>FORM FOLLOWS NO ONE.</span></div>
        <div className="manifesto-layout"><div className="manifesto-type"><p className="manifesto-line"><span>FORM IS</span></p><p className="manifesto-line"><span>NEVER</span></p><p className="manifesto-line outline"><span>STILL.</span></p></div><div className="manifesto-copy"><span className="eyebrow">A LIVING STUDY / 001</span><p>BRIPP exists somewhere between structure and instinct. We make room for individuality through considered forms, graphic expression and details that carry a point of view.</p><p>Different isn't a trend. It's the starting point.</p><button className="text-link" onClick={()=>jump("form-engine")}>EXPERIENCE THE FORM <ArrowUpRight size={15}/></button></div></div>
        <div className="manifesto-marquee"><span>NO TEMPLATE / NO PERMISSION / NO BORROWED IDENTITY / NO TEMPLATE / NO PERMISSION / NO BORROWED IDENTITY /</span></div>
      </section>
      <section className="form-engine" id="form-engine"><div className="engine-sticky"><div className="engine-grid"/><Canvas dpr={[1,1.5]} camera={{position:[0,0,8.5],fov:39}} gl={{antialias:true,alpha:true,powerPreference:"high-performance"}}><Suspense fallback={null}><FormScene progress={progress}/></Suspense></Canvas><div className="engine-heading"><span className="eyebrow">002 / THE FORM ENGINE</span><h2>SHAPE<br/><i>YOUR OWN.</i></h2><p>A moving study of surface, structure and light.<br/>The BRIPP world is never one-dimensional.</p></div><div className="engine-counter">LIVE STUDY <strong>0{Math.min(6,Math.floor(progress*6)+1)} <i>/ 06</i></strong></div><div className="engine-footer"><span>SCROLL TO DISTORT THE FORM</span><span>INTERACTIVE / WEBGL</span></div><div className="engine-progress"><span style={{transform:`scaleX(${Math.max(.001,progress)})`}}/></div></div></section>
      <section className="worlds" id="worlds">
        <div className="worlds-head"><div><span className="eyebrow">003 / COLLECTION UNIVERSES</span><h2>MORE THAN<br/><i>ONE WORLD.</i></h2></div><p>Different expressions.<br/>One independent point of view.</p></div>
        <div className="world-tabs" role="tablist" aria-label="Collection universes">{worlds.map((item,i)=><button key={item.id} className={activeWorld===i?"active":""} onClick={()=>setActiveWorld(i)} role="tab" aria-selected={activeWorld===i}><span>{item.id}</span>{item.name}<ArrowUpRight size={15}/></button>)}</div>
        <div className="world-feature"><div className="world-image"><img src={world.image} alt={world.name+" campaign placeholder"}/><span className="image-index">BRIPP / WORLD {world.id}</span></div><div className="world-copy"><div className="world-copy-meta"><span>{world.tag}</span><span>{world.status}</span></div><div><span className="world-number">/ {world.id}</span><h3>{world.name}</h3><p>{world.text}</p></div><button className="world-link" onClick={()=>jump(world.id==="02"?"capsule":"looks")}>ENTER THIS WORLD <ArrowUpRight size={16}/></button></div></div>
        <div className="worlds-foot"><span>THREE DIRECTIONS / ONE LABEL</span><span>SELECT A WORLD TO EXPLORE</span></div>
      </section>
      <section className="looks" id="looks"><div className="looks-head"><span className="eyebrow">004 / THE VISUAL LANGUAGE</span><h2>DETAIL IS<br/><i>THE DIFFERENCE.</i></h2></div><div className="study-stage"><div className="study-image"><img src={studies[activeStudy].image} alt={studies[activeStudy].name}/><span>VISUAL STUDY / 0{activeStudy+1}</span></div><div className="study-copy"><span className="eyebrow">A CLOSER STUDY</span><h3>{studies[activeStudy].name}</h3><p>Silhouette, surface and attitude. The details that make a piece feel like its own.</p><div className="study-controls"><button onClick={()=>setActiveStudy((activeStudy+2)%3)} aria-label="Previous study"><ArrowLeft/></button><span>0{activeStudy+1} <i>/ 03</i></span><button onClick={()=>setActiveStudy((activeStudy+1)%3)} aria-label="Next study"><ArrowRight/></button></div></div></div><div className="study-thumbs">{studies.map((s,i)=><button key={s.name} className={activeStudy===i?"selected":""} onClick={()=>setActiveStudy(i)}><img src={s.image} alt=""/><span>0{i+1} / {s.name}</span></button>)}</div></section>
      <section className="capsule" id="capsule"><div className="capsule-panel"><div className="capsule-photo"/><div className="capsule-shade"/><div className="capsule-content"><span className="eyebrow">005 / GRAPHIC STUDIES — SERIES 01</span><p>CULTURE. REIMAGINED.</p><h2>BEYOND<br/><i>THE FRAME.</i></h2><div className="capsule-bottom"><p>Limited graphic expressions.<br/>Independent visual worlds.</p><span>CAPSULE SERIES / IN DEVELOPMENT</span></div></div><div className="capsule-stamp">BRIPP<br/>GRAPHIC<br/>STUDIES</div></div><div className="capsule-note"><span>NOT THE WHOLE STORY.</span><p>Graphic capsules are one expression of BRIPP, not the definition of the label. Every release has its own point of view.</p></div></section>
      <section className="closing"><div className="closing-top"><span>BRIPP / END OF TRANSMISSION</span><span>KARACHI — EVERYWHERE</span></div><div className="closing-center"><p>YOUR FORM.<br/>YOUR TERMS.</p><h2 className="closing-logo">BRIPP<span>®</span></h2><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">FOLLOW THE MOVEMENT <ArrowUpRight size={16}/></a></div><footer><span>© BRIPP 2026</span><span>BUILT DIFFERENT.</span><button onClick={()=>jump("top")}>BACK TO TOP ↑</button></footer></section>
    </main>
  </div>;
}
