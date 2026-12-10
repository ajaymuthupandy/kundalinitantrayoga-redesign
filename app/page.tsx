/* eslint-disable @next/next/no-img-element */
import Header from "@/components/Header";
import { Arrow, NAV } from "@/lib/nav";
import Motion from "@/components/Motion";
import Energy from "@/components/Energy";
import PhotoTrail from "@/components/PhotoTrail";
import Classes from "@/components/Classes";

const split = (s: string) => s.split("").map((c, i) => <span key={i} className="ch">{c === " " ? " " : c}</span>);

const CORE = [
  { t: "Yoga Class", d: "A journey to find your center and happiness", img: "class", ic: "i-yoga" },
  { t: "Meditation", d: "Quiet your mind, connect with the breath, live in the moment", img: "circle", ic: "i-meditation" },
  { t: "Sacred Sound Kirtan", d: "Uplift your spirit and awaken your soul", img: "harmonium", ic: "i-kirtan" },
  { t: "Yoga Retreat", d: "Find balance and restore harmony", img: "rest", ic: "i-retreat" },
];

const POSTS = [
  { t: "Ashtanga Yoga", d: "Eight limbs, one path: the discipline beneath every flow.", img: "class" },
  { t: "Tri Sarira", d: "Physical, subtle and causal: the three bodies we practise through.", img: "lecture" },
  { t: "Returning to Zero", d: "Let go of what you hold and begin again, empty and whole.", img: "studio" },
  { t: "Understanding the Three Bodies", d: "How breath and tantra move energy through every layer of being.", img: "hall2" },
];

const I = {
  wa: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z"/></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  pin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>,
  clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  fb: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.5 2 10.5 3.4 10.5 5.9V8H8v3h2.5v11H14V11h2.6l.4-3Z"/></svg>,
  ig: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>,
  yt: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z"/></svg>,
};

export default function Home() {
  return (
    <>
      <Header />
      <Motion />
      <main id="top">
        {/* HERO */}
        <section className="hero frame" id="home" aria-label="Life is Yoga">
          <div className="media">
            <video autoPlay muted loop playsInline preload="metadata" poster="/img/hero-poster.webp"
              disablePictureInPicture disableRemotePlayback aria-hidden="true" tabIndex={-1}>
              <source src="/media/hero.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="shade" />
          <Energy />
          <div className="wrap">
            <h1 aria-label="Life is Yoga">
              <span className="ln" aria-hidden="true">{split("Life is")}</span>
              <span className="ln red" aria-hidden="true">{split("Yoga")}</span>
            </h1>
            <div className="side">
              <div className="cta">
                <a href="#classes" className="btn">Book a Class <Arrow /></a>
                <a href="#classes" className="btn ghost">Teacher Training</a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about frame" id="about" aria-label="Master Ketut Arsana">
          <div className="wrap">
            <div className="tiltbox" data-clip>
              <div className="tilt" data-tilt="5">
                <img src="/img/studio.webp" alt="Master Ketut Arsana teaching in the Kundalini Tantra Yoga shala" />
              </div>
            </div>
            <div className="copy">
              <h2 className="h2" data-lines>
                <span className="ln"><span>Founded by</span></span>
                <span className="ln"><span><em>Master Ketut</em></span></span>
                <span className="ln"><span><em>Arsana</em></span></span>
              </h2>
              <p className="lead" data-reveal>
                Spiritual teacher, holistic healer and yoga master. He created Kundalini Tantra Yoga from the tantric art of
                Balinese living, joined with dynamic, continuous breathing: happiness first, and the right pose found by listening to the body.
              </p>
              <div className="pillars" data-reveal>
                <div className="pillar"><b>3</b><span>Bodies awakened: body, mind &amp; soul</span></div>
                <div className="pillar"><b>4</b><span>Paths: yoga, meditation, kirtan, retreat</span></div>
                <div className="pillar"><b>1</b><span>Goal: growth, self-realisation &amp; oneness</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* PRACTICE */}
        <section className="practice frame" id="practice" aria-label="Our core areas">
          <div className="wrap">
            <div className="top">
              <h2 className="h2" data-lines>
                <span className="ln"><span>Raise. Flow. <em>Balance.</em></span></span>
              </h2>
              <p data-reveal>Tantra and pranayama combined to activate Kundalini energy, with movement, breath work and asanas designed for healing.</p>
            </div>
            <div className="cards">
              {CORE.map((c) => (
                <article className="card" key={c.t} data-tilt="7">
                  <img className="ph" src={`/img/${c.img}.webp`} alt={c.t} />
                  <img className="ic" src={`/img/${c.ic}.png`} alt="" />
                  <div className="tx"><h3>{c.t}</h3><p>{c.d}</p></div>
                  <div className="glare" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GATHERING – photo trail */}
        <section className="gathering frame" id="gathering" aria-label="Laugh, Share, Care retreat">
          <PhotoTrail />
          <div className="wrap">
            <div className="big">
              <h2 data-lines>
                <span className="ln"><span>Laugh,</span></span>
                <span className="ln"><span>Share,</span></span>
                <span className="ln"><span>Care</span></span>
              </h2>
            </div>
          </div>
        </section>

        {/* CLASSES */}
        <section className="classes frame" id="classes" aria-label="Upcoming classes and events">
          <Classes />
        </section>

        {/* JOURNAL */}
        <section className="journal frame" id="journal" aria-label="Recent posts">
          <div className="wrap">
            <div className="top">
              <h2 className="h2" data-lines><span className="ln"><span>From the <em>Journal</em></span></span></h2>
            </div>
            <div className="posts">
              {POSTS.map((p) => (
                <article className="post" key={p.t} tabIndex={0}>
                  <div className="flip">
                    <div className="face"><img src={`/img/${p.img}.webp`} alt={p.t} /><h3>{p.t}</h3></div>
                    <div className="back"><img src="/img/logo-ivory-sm.png" alt="" /><p>{p.d}</p><span>{p.t}</span></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT (last) */}
        <section className="contact" id="contact" aria-label="Connect with us">
          <div className="wrap">
            <div className="col">
              <h2 className="h2" data-lines>
                <span className="ln"><span>Connect</span></span>
                <span className="ln"><span>with <em>us</em></span></span>
              </h2>
              <div className="fill" data-reveal><img src="/img/garden.webp" alt="Meditation in the garden" /></div>
              <div className="clist" data-reveal>
                <a href="https://wa.me/6281805900352" target="_blank" rel="noopener">{I.wa}+62 818 0590 0352</a>
                <a href="mailto:info@kundalinitantrayoga.org">{I.mail}info@kundalinitantrayoga.org</a>
              </div>
            </div>
            <div className="col col2">
              <div className="clist" data-reveal>
                <span style={{ display: "inline-flex", gap: 10 }}>{I.pin}<span>Tirta Tawar Road / Banjar Junjungan<br />5 km north of Ubud main road<br />Ubud, Bali, Indonesia</span></span>
                <a href="https://maps.google.com/?q=Om+Ham+Retreat+Resort+Ubud" target="_blank" rel="noopener" style={{ color: "var(--red)" }}>Get directions →</a>
              </div>
              <div className="news" data-reveal>
                <b>Stay in the loop</b>
                <p>New classes, special offers and more.</p>
                <form action="#">
                  <input type="email" required placeholder="Your email" aria-label="Email address" />
                  <button type="submit">Subscribe</button>
                </form>
              </div>
            </div>
            <div className="cimg" data-clip>
              <img src="/img/hall2.webp" alt="Kundalini Tantra Yoga class at Om Ham Retreat & Resort" />
              <img className="stamp" src="/img/logo-ivory-sm.png" alt="" />
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <a href="#top" className="brand" aria-label="Back to top">
            <img src="/img/logo-ivory-sm.png" alt="Kundalini Tantra Yoga logo" width={50} height={52} />
            <span>Kundalini Tantra Yoga<small style={{ color: "#e8a4a9" }}>© 2026 · Ubud, Bali</small></span>
          </a>
          <nav className="foot-links" aria-label="Footer">
            {NAV.map(([h, l]) => <a key={h} href={h}>{l}</a>)}
          </nav>
          <div className="soc">
            <a href="https://www.facebook.com/profile.php?id=100067210492978" target="_blank" rel="noopener" aria-label="Facebook">{I.fb}</a>
            <a href="https://www.instagram.com/kundalini.tantra.yoga/" target="_blank" rel="noopener" aria-label="Instagram">{I.ig}</a>
            <a href="https://www.youtube.com/@omhamubud5724" target="_blank" rel="noopener" aria-label="YouTube">{I.yt}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
