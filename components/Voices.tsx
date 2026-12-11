"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { VOICES } from "./content";

export default function Voices() {
  const [i, setI] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!first.current && !reduce) {
      gsap.fromTo(card.current, { rotateY: -100, opacity: 0.2 }, { rotateY: 0, opacity: 1, duration: 1, ease: "expo.out" });
      gsap.fromTo(".quote, .who", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" });
    }
    first.current = false;
    const t = setTimeout(() => setI((x) => (x + 1) % VOICES.length), 6500);
    return () => clearTimeout(t);
  }, [i]);

  const v = VOICES[i];
  return (
    <div className="wrap voices-grid">
      <div className="vstage" data-reveal>
        <div className="vcard deco" ref={card}>
          <img src={v.img} alt={v.name} />
          <div className="deco-line" />
        </div>
      </div>
      <div>
        <h2 className="h2" data-split><span className="split-line"><span>Voices of <em>Appreciation</em></span></span></h2>
        <div className="quote-mark" aria-hidden>“</div>
        <p className="quote">{v.quote}</p>
        <div className="who"><b>{v.name}</b><span>{v.role}</span></div>
        <div className="vthumbs">
          {VOICES.map((x, k) => (
            <button key={x.name} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={x.name}>
              <img src={x.img} alt="" /><span>{x.name.replace(/^(Smt|Sri)\.\s*/, "")}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
