import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EventCards from "@/components/Events";
import Voices from "@/components/Voices";
import Motion from "@/components/Motion";
import L from "@/components/L";
import { AWARDS, CONTACT, LEADERS, NAV, STATS, WAYS } from "@/components/content";
import { Arrow, Down, Mail, Phone, Pin } from "@/components/Icons";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="about" className="light frame">
          <div className="wrap about-grid">
            <div className="coin-wrap">
              <div className="fx" aria-hidden><div className="rays" data-spin /></div>
              <div className="coin"><img src="/m/s-90-years.webp" alt="90+ years of The Indian Fine Arts Society" /></div>
            </div>
            <div className="about-copy">
              <h2 className="h2" data-split><L>A Legacy of</L><L><em>Classical</em></L><L><em>Excellence</em></L></h2>
              <p className="lead" data-reveal>Founded on 14 January 1932 by Sri B.V. Gopalakrishna Rao and Violin Maestro Sri T. Chowdiah, the Society has served music, dance and drama for over nine decades.</p>
              <p className="lead" data-reveal>A non-profit without its own auditorium, it relies on donors and sponsors to keep these traditions alive.</p>
              <div className="chips" data-reveal>
                <span>Annual Music Festival</span><span>Tyagaraja Aradhana</span><span>Composer Commemorations</span>
              </div>
              <div className="about-photo deco" data-reveal><img src="/m/3.webp" alt="Carnatic concert on the Society's stage" /><div className="deco-line" /></div>
            </div>
            <div className="stats">
              {STATS.map((s) => (
                <div className="stat deco" key={s.label}>
                  <img src={s.icon} alt="" />
                  <div><b data-count={s.n} data-suffix={s.suffix}>{s.n.toLocaleString("en-IN")}{s.suffix}</b><p>{s.label}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="events" className="dark frame events">
          <div className="fx" aria-hidden><div className="rays" data-spin /></div>
          <div className="wrap events-in">
            <div className="row-head">
              <h2 className="h2" data-split><L>Upcoming <em>Events</em></L></h2>
              <a className="btn ghost" href="/annual-music-festival-2026.pdf" target="_blank" rel="noopener" data-reveal>Festival Brochure <Down /></a>
            </div>
            <EventCards />
          </div>
        </section>

        <section id="awards" className="sand frame">
          <div className="wrap awards-in">
            <div className="row-head">
              <h2 className="h2" data-split><L>Awards &amp; <em>Recognitions</em></L></h2>
              <p className="lead" data-reveal style={{ maxWidth: "46ch" }}>Conferred at the Annual Music Festival, honouring artistes who keep India&apos;s classical arts vibrant.</p>
            </div>
            <div className="trophies">
              {AWARDS.map((a) => (
                <article className="trophy deco" key={a.name}>
                  <div className="fx" aria-hidden><div className="rays" /></div>
                  <div className="medal"><img src={a.icon} alt="" /></div>
                  <div><h3>{a.name}</h3><p>{a.text}</p></div>
                </article>
              ))}
              <div className="dancer-stage deco">
                <div className="fx" aria-hidden><div className="rays" data-spin /></div>
                <img className="dancer" src="/m/s-footer.webp" alt="Bharatanatyam dancer" />
              </div>
            </div>
          </div>
        </section>

        <section id="members" className="dark frame">
          <div className="wrap members-in">
            <div className="row-head">
              <h2 className="h2" data-split><L>Guided by <em>Vision.</em></L><L>Strengthened by <em>Tradition.</em></L></h2>
              <p className="lead" data-reveal style={{ maxWidth: "40ch" }}>Our office bearers uphold the Society&apos;s founding ideals and cultural mission.</p>
            </div>
            <div className="people">
              {LEADERS.map((p) => (
                <div className="person" key={p.name}>
                  <div className="pflip">
                    <div className="side front deco"><img src={p.img} alt={p.name} /></div>
                    <div className="side back deco"><div className="rays" aria-hidden /><img src="/m/p-logo-final.webp" alt="" /></div>
                  </div>
                  <div><h3>{p.name}</h3><p>{p.role}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="voices" className="light frame">
          <Voices />
        </section>

        <section id="contact" className="dark">
          <div className="wrap contact-grid">
            <div className="support">
              <h2 className="h2" data-split><L>Support the</L><L><em>Annual Music Festival</em></L></h2>
              <p className="lead" data-reveal>Align your organisation with over 90 years of cultural excellence.</p>
              <div className="ways">
                {WAYS.map((w) => (
                  <a className="way deco" key={w.name} href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Sponsorship - " + w.name)}`}>
                    <img src={w.icon} alt="" />
                    <b>{w.name}</b>
                  </a>
                ))}
              </div>
              <div className="cta-row" data-reveal>
                <a className="btn" href={`mailto:${CONTACT.email}?subject=Sponsorship%20-%20Annual%20Music%20Festival`}>Sponsor Now <Arrow /></a>
                <a className="btn ghost" href="/annual-music-festival-2026.pdf" target="_blank" rel="noopener">Download Brochure <Down /></a>
              </div>
            </div>
            <div className="cinfo">
              <p className="ccard"><Pin /><span>{CONTACT.address}</span></p>
              <a className="ccard" href={`mailto:${CONTACT.email}`}><Mail /><span>{CONTACT.email}</span></a>
              <div className="ccard"><Phone /><span>{CONTACT.phones.map((ph) => (<a key={ph} href={`tel:${ph.replace(/\s/g, "")}`}>{ph}</a>))}</span></div>
            </div>
            <div className="cimg deco">
              <img src="/m/Gemini_Generated_Image_spj4zjspj4zjspj4.webp" alt="Veena artiste" />
              <div className="deco-line" />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <a href="#home" className="brand">
            <img src="/m/p-logo-final.webp" alt="The Indian Fine Arts Society logo" width={52} height={52} />
            <span>The Indian Fine Arts Society<small>(Regd.) · Estd 1932</small></span>
          </a>
          <nav aria-label="Footer">{NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}</nav>
          <p className="copy">© {new Date().getFullYear()} The Indian Fine Arts Society</p>
        </div>
      </footer>
      <Motion />
    </>
  );
}
