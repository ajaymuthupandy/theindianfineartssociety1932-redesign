"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import L from "./L";
import { HERO_IMAGES } from "./content";
import { Arrow } from "./Icons";

export default function Hero() {
  const sec = useRef<HTMLElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [rot, setRot] = useState(0);
  const [faces, setFaces] = useState<[string, string]>([HERO_IMAGES[0], HERO_IMAGES[1]]);
  const state = useRef({ idx: 0, rot: 0 });

  const go = useCallback((next: number) => {
    const s = state.current;
    if (next === s.idx) return;
    const showingFront = (s.rot / 180) % 2 === 0;
    setFaces((f) => (showingFront ? [f[0], HERO_IMAGES[next]] : [HERO_IMAGES[next], f[1]]));
    s.rot += 180; s.idx = next;
    // let the hidden face swap its image before turning
    requestAnimationFrame(() => requestAnimationFrame(() => { setRot(s.rot); setIdx(next); }));
  }, []);

  // auto flip
  useEffect(() => {
    const t = setInterval(() => go((state.current.idx + 1) % HERO_IMAGES.length), 4200);
    return () => clearInterval(t);
  }, [go, idx]);

  // side cards follow the centre flip
  useEffect(() => {
    gsap.fromTo(".side-card img", { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out", delay: 0.35 });
  }, [idx]);

  // entrance + 3D tilt + stage spotlight
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero h1 .split-line > span", { yPercent: 115, duration: 1.2, stagger: 0.09 })
        .from(".hero [data-in]", { y: 26, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.8")
        .from(".tilt", { rotateY: -30, rotateX: 10, z: -200, opacity: 0, duration: 1.5 }, 0.1)
        .from(".badge90", { scale: 0.4, rotate: -40, opacity: 0, duration: 1.2, ease: "back.out(1.6)" }, 0.6);
    }, sec);
    if (reduce) return () => ctx.revert();

    const el = sec.current!; const t = tilt.current!;
    const rx = gsap.quickTo(t, "rotateX", { duration: 0.8, ease: "power3.out" });
    const ry = gsap.quickTo(t, "rotateY", { duration: 0.8, ease: "power3.out" });
    const sp = spot.current!; const rays = el.querySelector<HTMLElement>(".rays")!;
    const sx = gsap.quickTo(sp, "x", { duration: 1.1, ease: "power3.out" });
    const sy = gsap.quickTo(sp, "y", { duration: 1.1, ease: "power3.out" });
    const qx = gsap.quickTo(rays, "x", { duration: 1.6, ease: "power3.out" });
    const qy = gsap.quickTo(rays, "y", { duration: 1.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      rx(((y / r.height) - 0.5) * -12); ry(((x / r.width) - 0.5) * 16);
      sx(x); sy(y);
      qx(((x / r.width) - 0.5) * 60); qy(((y / r.height) - 0.5) * 40);
      gsap.to(sp, { opacity: 1, duration: 0.6, overwrite: "auto" });
    };
    const leave = () => { rx(0); ry(0); qx(0); qy(0); gsap.to(sp, { opacity: 0, duration: 0.8, overwrite: "auto" }); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); ctx.revert(); };
  }, []);

  return (
    <section id="home" ref={sec} className="hero frame">
      <div className="fx" aria-hidden><div className="rays" data-spin /></div>
      <div className="fx" aria-hidden><div className="spot" ref={spot} /></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>
            <L>Preserving the</L>
            <L>Legacy of</L>
            <L><span className="g">Indian Fine Arts</span></L>
          </h1>
          <div className="since" data-in>
            <b>SINCE 1932</b>
            <img src="/m/s-border-2.webp" alt="" />
          </div>
          <div className="cta-row" data-in>
            <a href="#events" className="btn">Upcoming Events <Arrow /></a>
            <a href="#contact" className="btn ghost">Support the Festival</a>
          </div>
        </div>
        <div className="stage">
          <button className="side-card l deco" onClick={() => go((idx - 1 + HERO_IMAGES.length) % HERO_IMAGES.length)} aria-label="Previous image">
            <img src={HERO_IMAGES[(idx - 1 + HERO_IMAGES.length) % HERO_IMAGES.length]} alt="" />
          </button>
          <button className="side-card r deco" onClick={() => go((idx + 1) % HERO_IMAGES.length)} aria-label="Next image">
            <img src={HERO_IMAGES[(idx + 1) % HERO_IMAGES.length]} alt="" />
          </button>
          <div className="tilt" ref={tilt}>
            <div className="halo" />
            <div className="flip deco" style={{ transform: `rotateY(${rot}deg)` }}>
              <div className="face front"><img src={faces[0]} alt="Indian classical artiste" /></div>
              <div className="face back"><img src={faces[1]} alt="" /></div>
            </div>
            <div className="deco-line" style={{ transform: "translateZ(30px)" }} />
            <img className="badge90" src="/m/s-90-years.webp" alt="90+ years" />
          </div>
        </div>
      </div>
    </section>
  );
}
