"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;
    const raf = (t: number) => lenis?.raf(t * 1000);
    if (lenis) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0); }

    // Anchor clicks: land exactly on one section under the sticky header
    const headerH = () => document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 0;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - headerH();
      if (lenis) lenis.scrollTo(Math.max(0, top), { duration: 1.2, force: true });
      else window.scrollTo({ top, behavior: "auto" });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      if (reduce) return;
      // heading lines
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((h) => {
        gsap.from(h.querySelectorAll(".split-line > span"), {
          yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.08,
          scrollTrigger: { trigger: h, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 34, opacity: 0, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });
      // 3D coin (90 years) turns with scroll
      gsap.fromTo(".coin", { rotateY: -38, rotateX: 8 }, { rotateY: 38, rotateX: -6, ease: "none", scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: 0.8 } });
      // rays spin with scroll
      gsap.utils.toArray<HTMLElement>("[data-spin]").forEach((r) => {
        gsap.to(r, { rotate: 70, ease: "none", scrollTrigger: { trigger: r.closest("section"), start: "top bottom", end: "bottom top", scrub: 1 } });
      });
      // counters
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count); const o = { v: 0 };
        gsap.to(o, { v: end, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString("en-IN") + (el.dataset.suffix ?? ""); } });
      });
      gsap.from(".stat", { scale: 0.9, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".stats", start: "top 85%", once: true } });
      // events deal in
      gsap.from(".ecard", { scale: 0.9, opacity: 0, duration: 1.1, stagger: 0.14, ease: "expo.out", scrollTrigger: { trigger: ".cards", start: "top 85%", once: true } });
      // awards rows
      const tt = gsap.timeline({ scrollTrigger: { trigger: ".trophies", start: "top 85%", once: true } });
      tt.from(".trophy", { scale: 0.9, opacity: 0, duration: 0.8, stagger: 0.08, ease: "expo.out" })
        .from(".trophy .medal img", { rotateY: 180, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0.1)
        .from(".trophy h3, .trophy p", { y: 14, opacity: 0, duration: 0.45, stagger: 0.03, ease: "power3.out" }, 0.15);
      gsap.fromTo(".dancer", { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "#awards", start: "top bottom", end: "center center", scrub: 0.8 } });
      // leaders flip from emblem to portrait as the section arrives
      gsap.fromTo(".pflip", { rotateY: 180 }, { rotateY: 0, ease: "power2.inOut", stagger: 0.12, scrollTrigger: { trigger: "#members", start: "top 80%", end: "top 10%", scrub: 0.9 } });
      // contact image settle
      gsap.fromTo(".cimg img", { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "#contact", start: "top bottom", end: "bottom bottom", scrub: 0.8 } });
    });

    // active nav
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav a"));
    const triggers = links.map((a) => {
      const el = document.getElementById(a.getAttribute("href")!.slice(1));
      return el ? ScrollTrigger.create({ trigger: el, start: "top 50%", end: "bottom 50%",
        onToggle: (st) => st.isActive && links.forEach((l) => l.classList.toggle("active", l === a)) }) : null;
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      triggers.forEach((t) => t?.kill());
      ctx.revert();
      if (lenis) { gsap.ticker.remove(raf); lenis.destroy(); }
    };
  }, []);
  return null;
}
