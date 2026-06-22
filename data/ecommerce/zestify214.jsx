import { useState, useEffect, useRef } from "react";

const floatingOrbs = [
  { top: "18%", left: "27%", size: 10, color: "#4ade80", delay: 0 },
  { top: "30%", left: "47%", size: 6, color: "#38bdf8", delay: 0.5 },
  { top: "25%", left: "44%", size: 4, color: "#f472b6", delay: 1 },
  { top: "32%", left: "40%", size: 28, color: "conic", delay: 0.2 },
  { top: "29%", left: "31%", size: 8, color: "#a855f7", delay: 0.8 },
  { top: "29%", left: "33%", size: 8, color: "#ec4899", delay: 0.3 },
];

function ConicOrb({ style }) {
  return (
    <div style={{
      width: 28, height: 28, borderRadius: "50%",
      background: "conic-gradient(red, yellow, green, cyan, blue, magenta, red)",
      border: "2px solid rgba(255,255,255,0.5)",
      boxShadow: "0 0 12px 4px rgba(100,255,100,0.4)",
      ...style
    }} />
  );
}

function FloatingDots({ dark = false }) {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 1 }}>
      <div style={{ position: "absolute", top: "12%", left: "24%", width: 10, height: 10, borderRadius: "50%", background: "#4ade80", animation: "floatY 3s ease-in-out infinite" }} />
      <div style={{ position: "absolute", top: "22%", left: "41%", width: 6, height: 6, borderRadius: "50%", background: "#38bdf8", animation: "floatY 4s ease-in-out infinite 0.5s" }} />
      <div style={{ position: "absolute", top: "18%", left: "43%", width: 4, height: 4, borderRadius: "50%", background: "#f472b6", animation: "floatY 3.5s ease-in-out infinite 1s" }} />
      <ConicOrb style={{ position: "absolute", top: "26%", left: "44%", animation: "floatY 4s ease-in-out infinite 0.2s" }} />
      <div style={{ position: "absolute", top: "28%", left: "30%", width: 8, height: 8, borderRadius: "50%", background: "#a855f7", animation: "floatY 3.2s ease-in-out infinite 0.8s" }} />
      <div style={{ position: "absolute", top: "28%", left: "32%", width: 8, height: 8, borderRadius: "50%", background: "#ec4899", animation: "floatY 3.8s ease-in-out infinite 0.3s" }} />
    </div>
  );
}
 

const TESTIMONIALS = [
  {
    stars: 5, name: "Sarah M.", role: "Fitness Coach",
    text: "Zestify completely changed my morning routine. The cold-pressed quality is unmatched — I can taste the freshness in every sip.",
    accent: "#fff",
  },
  {
    stars: 5, name: "James K.", role: "Nutritionist",
    text: "As a nutritionist, I'm very picky about juice brands. Zestify ticks all boxes: no sugar, real ingredients, exceptional taste.",
    accent: "#fff",
  },
  {
    stars: 5, name: "Priya L.", role: "Yoga Instructor",
    text: "The Mango Freshpop is my absolute favourite. Pure bliss in a can. I recommend it to all my students after class.",
    accent: "#fef08a",
  },
];

const FAQS = [
  { q: "Are Zestify juices 100% natural?", a: "Yes! Every ingredient is sourced from certified natural farms with zero additives or preservatives." },
  { q: "How long do the juices stay fresh?", a: "Our cold-pressed juices stay fresh for up to 5 days refrigerated, or 30 days if kept sealed and frozen." },
  { q: "Do you ship nationwide?", a: "Absolutely — we ship across the entire country with insulated cold packaging to ensure freshness." },
  { q: "What is cold-pressing?", a: "Cold-pressing uses hydraulic pressure to extract juice without heat, preserving vitamins, enzymes, and natural flavors." },
  { q: "Can I subscribe for regular deliveries?", a: "Yes! Our subscription plans let you get weekly or bi-weekly deliveries with 15% off every order." },
];

function Stars({ count }) {
  return <span style={{ color: "#f59e0b", fontSize: 18, letterSpacing: 2 }}>{"★".repeat(count)}</span>;
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 40px", height: 60,
      background: scrolled ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: scrolled ? "1px solid #e5e7eb" : "none",
      transition: "all 0.3s",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 900, fontSize: 20, letterSpacing: -0.5 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#a3e635,#16a34a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌿</div>
        Zestify
      </div>
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", background: "#f3f4f6", borderRadius: 999, padding: "8px 20px", gap: 8, width: 320 }}>
          <span style={{ color: "#9ca3af" }}>🔍</span>
          <span style={{ color: "#9ca3af", fontSize: 14 }}>Search for drinks...</span>
          <div style={{ marginLeft: "auto", width: 28, height: 28, borderRadius: "50%", background: "#a3e635", display: "flex", alignItems: "center", justifyContent: "center" }}>🔍</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 14, fontWeight: 500 }}>
        {["Home", "Products", "About", "Contact"].map(n => (
          <a key={n} href="#" style={{ textDecoration: "none", color: "#111", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = "#16a34a"}
            onMouseLeave={e => e.target.style.color = "#111"}>{n}</a>
        ))}
        <span style={{ fontSize: 20, cursor: "pointer" }}>👤</span>
        <div style={{ position: "relative", cursor: "pointer" }}>
          <span style={{ fontSize: 20 }}>🛒</span>
          <span style={{ position: "absolute", top: -6, right: -6, background: "#ef4444", color: "#fff", borderRadius: "50%", width: 16, height: 16, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>4</span>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  return (
    <section style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f7f9e8 0%, #e8f5e9 40%, #f0fdf4 70%, #fefce8 100%)", display: "flex", alignItems: "center", paddingTop: 60, position: "relative", overflow: "hidden" }}>
      {/* Blurry bg blobs */}
      <div style={{ position: "absolute", top: "20%", right: "5%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(163,230,53,0.35) 0%, transparent 70%)", filter: "blur(40px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "20%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,114,182,0.25) 0%, transparent 70%)", filter: "blur(40px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "50%", right: "30%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(251,191,36,0.2) 0%, transparent 70%)", filter: "blur(30px)", pointerEvents: "none" }} />
      <FloatingDots />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px", display: "flex", alignItems: "center", width: "100%", gap: 60 }}>
        <div style={{ flex: 1, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: "all 0.8s cubic-bezier(.22,1,.36,1)" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
            {["Natural", "Organic", "Vitamin", "Cold Drink"].map(t => (
              <span key={t} style={{ border: "1px solid #d1d5db", borderRadius: 999, padding: "4px 14px", fontSize: 12, color: "#374151", background: "rgba(255,255,255,0.7)" }}>{t}</span>
            ))}
          </div>
          <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(56px,8vw,96px)", fontWeight: 900, lineHeight: 0.95, letterSpacing: -2, color: "#111", margin: "0 0 24px" }}>
            FRESH<br />COLD<br />DRINK
          </h1>
          <p style={{ color: "#6b7280", fontSize: 15, lineHeight: 1.6, maxWidth: 340, marginBottom: 36 }}>
            Premium cold drinks made from natural ingredients. No preservatives, no additives, just pure refreshment.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <button style={{ background: "#a3e635", color: "#111", border: "none", borderRadius: 999, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s", boxShadow: "0 4px 20px rgba(163,230,53,0.4)" }}
              onMouseEnter={e => { e.target.style.transform = "scale(1.05)"; e.target.style.boxShadow = "0 8px 30px rgba(163,230,53,0.5)"; }}
              onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 4px 20px rgba(163,230,53,0.4)"; }}>
              Order Now →
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ display: "flex" }}>
                {["🍊", "🫐", "🍓"].map((e, i) => (
                  <div key={i} style={{ width: 28, height: 28, borderRadius: "50%", background: "#fff", border: "2px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, marginLeft: i ? -8 : 0 }}>{e}</div>
                ))}
              </div>
              <span style={{ fontSize: 13, color: "#6b7280" }}>12k+ happy customers</span>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", position: "relative", opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(40px)", transition: "all 1s cubic-bezier(.22,1,.36,1) 0.3s" }}>
          <div style={{ width: 340, height: 400, borderRadius: 32, background: "linear-gradient(135deg, #ec4899, #f59e0b, #a3e635)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.15)" }}>
            <div style={{ fontSize: 160, filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))", animation: "floatY 4s ease-in-out infinite" }}>🥤</div>
            <div style={{ position: "absolute", top: 20, right: -10, background: "#fff", borderRadius: 12, padding: "10px 16px", boxShadow: "0 8px 30px rgba(0,0,0,0.15)", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 2 }}>TODAY'S PICK</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#111" }}>$59.00</div>
              <Stars count={5} />
            </div>
            <div style={{ position: "absolute", bottom: 20, left: -10, background: "#a3e635", borderRadius: 999, padding: "8px 16px", fontSize: 12, fontWeight: 700, boxShadow: "0 4px 15px rgba(163,230,53,0.4)" }}>
              🌿 No Sugar Added
            </div>
          </div>
        </div>
      </div>
      {/* Marquee */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.85)", padding: "10px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", gap: 40, animation: "marquee 20s linear infinite", whiteSpace: "nowrap", fontSize: 11, fontWeight: 700, color: "#fff", letterSpacing: 2 }}>
          {Array(6).fill(["NO SUGAR ADDED", "100% NATURAL", "VITAMIN RICH", "COLD DRINK", "FRESH AND COOL", "PREMIUM QUALITY"]).flat().map((t, i) => (
            <span key={i}>{t} <span style={{ color: "#a3e635" }}>•</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedSection() {
  return (
    <section style={{ background: "#f8f9f2", padding: "80px 40px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0.04, backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 40, alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#9ca3af", marginBottom: 16 }}>• FEATURED JUICES</div>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(36px,5vw,56px)", fontWeight: 900, lineHeight: 1, letterSpacing: -1, color: "#111", margin: "0 0 20px" }}>
            PURE<br />FRESHNESS.<br />ZERO<br />COMPROMISES.
          </h2>
          <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.7, marginBottom: 28 }}>Give into our refreshing lineup of all natural alt links to power your day.</p>
          <button style={{ border: "2px solid #111", background: "transparent", borderRadius: 999, padding: "12px 28px", fontWeight: 700, fontSize: 14, cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.target.style.background = "#111"; e.target.style.color = "#fff"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#111"; }}>
            Learn More →
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[{ e: "🍬", bg: "#fce7f3" }, { e: "⚡", bg: "#111", dark: true }, { e: "🌸", bg: "#fef3c7" }, { e: "🍊", bg: "#fed7aa" }].map((c, i) => (
            <div key={i} style={{ background: c.bg, borderRadius: 16, height: 140, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, transition: "transform 0.3s", cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
              {c.e}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { icon: "🌱", title: "100% Natural", desc: "Every ingredient sourced from certified natural farms with zero additives." },
            { icon: "🎨", title: "All Flavours", desc: "Explore our vibrant lineup of all natural drink flavours." },
            { icon: "⭐", title: "Exceptional Quality", desc: "Rigorous quality checks on every single batch we produce." },
            { icon: "💚", title: "Honest Pricing", desc: "Premium quality, always at a fair and transparent price point." },
          ].map((f, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 14, padding: "16px 20px", display: "flex", gap: 14, alignItems: "flex-start", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateX(4px)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.04)"; }}>
              <span style={{ fontSize: 22 }}>{f.icon}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: "#9ca3af", lineHeight: 1.5 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  return (
    <section style={{ background: "#f8f9f2", padding: "80px 40px", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 80px 1.5fr", gap: 0, alignItems: "start" }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#9ca3af", marginBottom: 16 }}>• FEATURED COLD DRINKS — OUR SIGNATURE PREMIUM BLENDS</div>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(28px,3vw,40px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: -1, color: "#111", margin: "0 0 20px" }}>
            REAL INGREDIENTS.<br />COLD DRINKS.<br />NO SUGAR.<br />NO SHORTCUTS.
          </h2>
          <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.7, marginBottom: 28, maxWidth: 340 }}>Able to power your body and support your health, every single bottle seamlessly integrates into the life you love to live.</p>
          <button style={{ background: "#a3e635", color: "#111", border: "none", borderRadius: 999, padding: "13px 28px", fontWeight: 700, fontSize: 14, cursor: "pointer", boxShadow: "0 4px 15px rgba(163,230,53,0.4)", transition: "all 0.2s" }}>
            Learn More →
          </button>
          <div style={{ marginTop: 40, background: "#fff", borderRadius: 16, padding: 20 }}>
            <div style={{ fontSize: 48, textAlign: "center", marginBottom: 10 }}>🥫</div>
            <div style={{ textAlign: "center", fontWeight: 700, fontSize: 14 }}>Fresh. Cold. Premium.</div>
            <div style={{ textAlign: "center", color: "#9ca3af", fontSize: 12 }}>Straight from nature to you.</div>
          </div>
        </div>
        <div style={{ writingMode: "vertical-rl", textOrientation: "mixed", transform: "rotate(180deg)", fontFamily: "'Georgia', serif", fontWeight: 900, fontSize: "clamp(20px,3vw,36px)", letterSpacing: 4, color: "#111", display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
          FEATURED PRODUCTS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {PRODUCTS.map((p, i) => (
            <div key={i} style={{ background: p.bg, borderRadius: 16, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateX(-4px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ width: 60, height: 60, borderRadius: 12, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>{p.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "#9ca3af" }}>{p.flavor}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 800, fontSize: 18 }}>{p.price}</div>
                <button style={{ background: "#111", color: "#fff", border: "none", borderRadius: 8, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", marginTop: 6 }}>+ Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section style={{ background: "#0a0a0a", padding: "80px 40px", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 40 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, color: "#6b7280", marginBottom: 12 }}>• VISUAL COLLECTION</div>
            <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(36px,5vw,64px)", fontWeight: 900, lineHeight: 1, color: "#fff", margin: 0 }}>
              THE CROWD<br />FAVORITES
            </h2>
            <p style={{ color: "#6b7280", fontSize: 13, marginTop: 16, maxWidth: 240 }}>Discover our most loved cold drinks, crafted with premium ingredients and loved by thousands.</p>
          </div>
          <button style={{ background: "#a3e635", color: "#111", border: "none", borderRadius: 999, padding: "12px 24px", fontWeight: 700, fontSize: 14, cursor: "pointer", transition: "all 0.2s", alignSelf: "flex-start" }}>
            View All →
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr", gridTemplateRows: "auto auto auto", gap: 12 }}>
          <div style={{ background: "#e0f2fe", borderRadius: 16, padding: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, minHeight: 160, transition: "transform 0.3s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>🫐</div>
          <div style={{ background: "#fff", borderRadius: 16, padding: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, minHeight: 160, transition: "transform 0.3s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>⚡</div>
          <div style={{ background: "#fff", borderRadius: 16, padding: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, gridRow: "1 / 3", minHeight: 330, transition: "transform 0.3s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>🍊</div>
          <div style={{ background: "#ffe4e6", borderRadius: 16, padding: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, minHeight: 160, transition: "transform 0.3s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>🍓</div>
          <div style={{ background: "#fff", borderRadius: 16, padding: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, minHeight: 160, transition: "transform 0.3s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>🍓</div>
          <div style={{ background: "#f0fdf4", borderRadius: 16, padding: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, minHeight: 160, transition: "transform 0.3s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>🥒</div>
          <div style={{ background: "#f3e8ff", borderRadius: 16, padding: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, transition: "transform 0.3s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>🍇</div>
          <div style={{ background: "#fef9c3", borderRadius: 16, padding: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, gridColumn: "2 / 4", transition: "transform 0.3s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>🍋</div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [active, setActive] = useState(1);
  return (
    <section style={{ background: "#f8f9f2", padding: "80px 40px", position: "relative", overflow: "hidden" }}>
      <FloatingDots />
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: 3, color: "#9ca3af", marginBottom: 12 }}>• CUSTOMER LOVE</div>
        <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(36px,5vw,64px)", fontWeight: 900, letterSpacing: -2, color: "#111", margin: "0 0 48px" }}>LOVED BY THOUSANDS</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background: "#fff", borderRadius: 20, padding: 28, textAlign: "left",
              border: i === 2 ? "2px solid #a3e635" : "1px solid #e5e7eb",
              boxShadow: active === i ? "0 8px 40px rgba(0,0,0,0.1)" : "0 2px 10px rgba(0,0,0,0.04)",
              transition: "all 0.3s", cursor: "pointer",
              transform: active === i ? "translateY(-4px)" : "translateY(0)",
            }}
              onMouseEnter={() => setActive(i)}>
              <Stars count={t.stars} />
              <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: "16px 0 20px", fontStyle: "italic" }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#a3e635,#16a34a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🥤</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28, display: "flex", gap: 8, justifyContent: "center" }}>
          {[0, 1].map(i => (
            <div key={i} style={{ height: 8, borderRadius: 4, background: i === 1 ? "#111" : "#d1d5db", width: i === 1 ? 32 : 8, transition: "all 0.3s" }} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ background: "#f8f9f2", padding: "80px 40px", position: "relative", overflow: "hidden" }}>
      <FloatingDots />
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: 3, color: "#9ca3af", marginBottom: 12 }}>• FAQ</div>
        <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(36px,5vw,60px)", fontWeight: 900, letterSpacing: -1, color: "#111", margin: "0 0 12px" }}>GOT QUESTIONS?</h2>
        <p style={{ color: "#9ca3af", fontSize: 14, marginBottom: 40 }}>Everything you need to know about Zestify and our products.</p>
        <div style={{ textAlign: "left" }}>
          {FAQS.map((f, i) => (
            <div key={i} style={{ borderTop: "1px solid #e5e7eb", cursor: "pointer" }} onClick={() => setOpen(open === i ? null : i)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0" }}>
                <span style={{ fontWeight: 600, fontSize: 15 }}>{f.q}</span>
                <span style={{ fontSize: 20, color: "#9ca3af", transition: "transform 0.3s", transform: open === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
              </div>
              {open === i && <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.7, marginTop: 0, marginBottom: 16 }}>{f.a}</p>}
            </div>
          ))}
          <div style={{ borderTop: "1px solid #e5e7eb" }} />
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  return (
    <section style={{ background: "#0a0a0a", padding: "80px 40px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "30%", left: "5%", width: 100, height: 100, borderRadius: "50%", background: "radial-gradient(circle, rgba(163,230,53,0.15) 0%, transparent 70%)", filter: "blur(20px)" }} />
      <div style={{ position: "absolute", top: "20%", right: "8%", width: 24, height: 24, borderRadius: "50%", background: "#5a6a2a", animation: "floatY 4s ease-in-out infinite" }} />
      <FloatingDots />
      <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 32 }}>
        <div>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(28px,4vw,50px)", fontWeight: 900, color: "#fff", margin: "0 0 12px", letterSpacing: -1 }}>
            STAY FRESH GET<br />EXCLUSIVE OFFERS
          </h2>
          <p style={{ color: "#6b7280", fontSize: 13 }}>Join 12,000+ juice lovers getting weekly deals and new flavour alerts.</p>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="hello@zestify.com" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 999, padding: "14px 24px", color: "#fff", fontSize: 14, width: 280, outline: "none" }} />
          <button style={{ background: "#a3e635", color: "#111", border: "none", borderRadius: 999, padding: "14px 28px", fontWeight: 700, fontSize: 14, cursor: "pointer", whiteSpace: "nowrap" }}>Subscribe →</button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#050505", padding: "60px 40px 32px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 900, fontSize: 20, color: "#fff", marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#a3e635,#16a34a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌿</div>
              Zestify
            </div>
            <p style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.7 }}>Find your perfect flavor match in our vibrant collection of fresh juices. Made for every taste, bottled just for you.</p>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              {["📘", "📸", "👥"].map((e, i) => (
                <div key={i} style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer", transition: "background 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(163,230,53,0.2)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}>{e}</div>
              ))}
            </div>
          </div>
          {[
            { title: "PRODUCTS", links: ["Cold Juices", "Detox Drinks", "Smoothies", "Immunity Shots", "Palate Packs"] },
            { title: "COMPANY", links: ["Home", "About", "Our Products", "Services", "Order"] },
            { title: "CONTACT", links: ["+1 (234) 567-890", "hello@zestify.com", "Mon–Fri 9am–6pm", "Live Chat", "Help Center"] },
          ].map((col, i) => (
            <div key={i}>
              <div style={{ fontSize: 11, letterSpacing: 2, color: "#9ca3af", marginBottom: 20, fontWeight: 600 }}>{col.title}</div>
              {col.links.map(l => (
                <div key={l} style={{ fontSize: 13, color: "#6b7280", marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#a3e635"}
                  onMouseLeave={e => e.target.style.color = "#6b7280"}>{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", fontSize: 12, color: "#4b5563" }}>
          <span>© 2025 Zestify. All rights reserved.</span>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map(l => (
              <a key={l} href="#" style={{ color: "#4b5563", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#a3e635"}
                onMouseLeave={e => e.target.style.color = "#4b5563"}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", overflowX: "hidden" }}>
      <style>{`
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #a3e635; border-radius: 3px; }
      `}</style>
      <NavBar />
      <HeroSection />
      <FeaturedSection />
      <FeaturedProducts />
      <GallerySection />
      <TestimonialsSection />
      <FAQSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
