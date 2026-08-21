"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search, ShoppingBag, ArrowUpRight, X, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const products = [
  { name: "NX-01 Shell", meta: "Technical Outerwear", price: "€189.95", tone: "ash" },
  { name: "Core Oversized Tee", meta: "Heavyweight Cotton", price: "€59.95", tone: "bone" },
  { name: "Motion Cargo", meta: "Utility / Performance", price: "€129.95", tone: "graphite" },
  { name: "Aero Runner", meta: "Future / Footwear", price: "€169.95", tone: "silver" },
];

const slides = [
  { kicker: "DROP 01", title: "FUTURE FORM", body: "Sculpted silhouettes. Technical layers. Built to move after dark.", index: "01" },
  { kicker: "DROP 02", title: "ZERO SIGNAL", body: "Monochrome essentials engineered for the city at full speed.", index: "02" },
  { kicker: "DROP 03", title: "NIGHT SHIFT", body: "Reflective details, oversized geometry and uncompromising comfort.", index: "03" },
];

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const horizontal = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".hero-word", { yPercent: 120, duration: 1.25, ease: "power4.out", stagger: 0.08 });
      gsap.from(".hero-meta", { y: 24, opacity: 0, duration: 0.9, delay: 0.55, stagger: 0.12, ease: "power3.out" });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 80, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.05, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" }
        });
      });

      if (horizontal.current) {
        const track = horizontal.current.querySelector(".story-track") as HTMLElement;
        const panels = gsap.utils.toArray<HTMLElement>(".story-panel", track);
        gsap.to(panels, {
          xPercent: -100 * (panels.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: horizontal.current,
            pin: true,
            scrub: 1,
            end: () => `+=${window.innerWidth * (panels.length - 1)}`,
          },
        });
      }

      gsap.to(".orb-a", { yPercent: -28, xPercent: 12, scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      gsap.to(".orb-b", { yPercent: 35, xPercent: -8, scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={root} className="site-shell">
      <header className="nav">
        <a href="#" className="brand">NIKLASS<span>®</span></a>
        <nav className="desktop-nav">
          <a href="#drop">New</a><a href="#shop">Men</a><a href="#shop">Women</a><a href="#system">System</a>
        </nav>
        <div className="nav-actions">
          <button aria-label="Search"><Search size={19} /></button>
          <button aria-label="Bag"><ShoppingBag size={19} /></button>
          <button className="menu-btn" onClick={() => setMenuOpen(true)} aria-label="Menu"><Menu size={21} /></button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="menu-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="menu-close" onClick={() => setMenuOpen(false)}><X /></button>
            <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .08 }}>
              {["New", "Men", "Women", "Collections", "About"].map((item, i) => <a key={item} href="#" onClick={() => setMenuOpen(false)}><span>0{i+1}</span>{item}</a>)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="hero">
        <div className="noise" />
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="hero-grid" />
        <div className="hero-top hero-meta"><span>NL / 52.3676° N</span><span>FW.01 — 2026</span></div>
        <div className="hero-title" aria-label="Niklass">
          {"NIKLASS".split("").map((letter, i) => <span className="hero-word" key={i}>{letter}</span>)}
        </div>
        <div className="hero-bottom">
          <p className="hero-meta">ENGINEERED FOR<br/>WHAT&apos;S NEXT.</p>
          <a className="circle-cta hero-meta" href="#drop"><ArrowUpRight size={28}/><span>ENTER</span></a>
          <p className="hero-meta align-right">FUTURE / STREET /<br/>PERFORMANCE</p>
        </div>
      </section>

      <section className="manifesto" id="drop">
        <div className="manifesto-index">[ 01 — MANIFESTO ]</div>
        <h2 className="reveal">WE DON&apos;T FOLLOW<br/>THE FUTURE.<br/><em>WE WEAR IT.</em></h2>
        <div className="manifesto-copy reveal">
          <p>Niklass Clothing sits between movement, technology and modern street culture.</p>
          <a href="#system">Discover the system <ArrowUpRight size={17}/></a>
        </div>
      </section>

      <section ref={horizontal} className="story-section">
        <div className="story-track">
          {slides.map((slide, i) => (
            <article key={slide.title} className={`story-panel story-${i+1}`}>
              <div className="story-art">
                <div className="story-wire" />
                <div className="story-number">{slide.index}</div>
                <div className="story-object object-a" />
                <div className="story-object object-b" />
              </div>
              <div className="story-content">
                <div className="story-kicker">{slide.kicker}</div>
                <h3>{slide.title}</h3>
                <p>{slide.body}</p>
                <a href="#shop">Explore drop <ChevronRight size={18}/></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="system" id="system">
        <div className="system-copy reveal">
          <span>[ THE NIKLASS SYSTEM ]</span>
          <h2>FORM<br/><em>FOLLOWS</em><br/>MOTION.</h2>
          <p>Built around modular layers, engineered comfort and a visual language that shifts from daylight to after-hours.</p>
        </div>
        <div className="system-visual reveal">
          <div className="scanlines" />
          <div className="figure-outline" />
          <div className="hud hud-a">THERMAL / 34.7</div>
          <div className="hud hud-b">MOTION / ACTIVE</div>
          <div className="hud hud-c">N//SYSTEM_01</div>
        </div>
      </section>

      <section className="shop" id="shop">
        <div className="shop-head reveal">
          <div><span>[ 02 — SHOP ]</span><h2>SELECTED<br/>OBJECTS.</h2></div>
          <a href="#">View all products <ArrowUpRight size={18}/></a>
        </div>
        <div className="product-grid">
          {products.map((product, i) => (
            <motion.article className="product-card reveal" key={product.name} whileHover={{ y: -8 }} transition={{ duration: .25 }}>
              <div className={`product-visual ${product.tone}`}>
                <div className="product-shape shape-main" />
                <div className="product-shape shape-shadow" />
                <span>0{i+1}</span>
                <button aria-label={`Add ${product.name} to bag`}>+</button>
              </div>
              <div className="product-info"><div><h3>{product.name}</h3><p>{product.meta}</p></div><strong>{product.price}</strong></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="statement">
        <div className="statement-line" />
        <p className="reveal">NO SEASONS.<br/>NO STATIC IDENTITY.<br/><strong>JUST FORWARD MOTION.</strong></p>
        <div className="ticker" aria-hidden="true"><div>NIKLASS / FUTURE FORM / NIKLASS / FUTURE FORM / NIKLASS / FUTURE FORM /</div></div>
      </section>

      <footer>
        <div className="footer-brand">NIKLASS®</div>
        <div className="footer-grid">
          <div><span>SHOP</span><a href="#">New releases</a><a href="#">Men</a><a href="#">Women</a></div>
          <div><span>INFO</span><a href="#">About</a><a href="#">Shipping</a><a href="#">Returns</a></div>
          <div><span>SOCIAL</span><a href="#">Instagram</a><a href="#">TikTok</a><a href="#">Pinterest</a></div>
          <div className="newsletter"><span>TRANSMISSION</span><p>Get new drop alerts.</p><div><input placeholder="EMAIL ADDRESS"/><button><ArrowUpRight size={18}/></button></div></div>
        </div>
        <div className="legal"><span>© 2026 NIKLASS CLOTHING</span><span>PROTOTYPE / V1.0</span></div>
      </footer>
    </main>
  );
}
