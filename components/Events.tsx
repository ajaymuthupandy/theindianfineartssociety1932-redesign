"use client";
import { useState } from "react";
import { EVENTS, VENUE } from "./content";
import { Clock, Pin, Arrow } from "./Icons";

export default function EventCards() {
  const [flipped, setFlipped] = useState<number | null>(null);
  return (
    <div className="cards">
      {EVENTS.map((e, i) => (
        <article key={e.title} className={`ecard${flipped === i ? " flipped" : ""}`} onClick={() => setFlipped(flipped === i ? null : i)}>
          <div className="inner">
            <div className="side front deco">
              <img src={e.img} alt={e.title} />
              <div className="meta">
                <div className="date"><b>{e.day}</b><span>{e.mon}</span></div>
                <h3>{e.title}</h3>
              </div>
            </div>
            <div className="side back deco">
              <h3>{e.title}</h3>
              {e.note && <p>{e.note}</p>}
              <p><Pin />{VENUE}</p>
              <p><Clock />{e.day} {e.mon} · {e.time}</p>
              <a href="#contact" className="btn" onClick={(ev) => ev.stopPropagation()}>Enquire <Arrow /></a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
