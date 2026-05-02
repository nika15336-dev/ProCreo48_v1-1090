import { useEffect, useRef } from "react";

// Scroll reveal hook
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    const elements = document.querySelectorAll(".scroll-reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ── NAVBAR ────────────────────────────────────────────────
function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        borderBottom: "1px solid #1a1a1a",
        background: "rgba(10,10,10,0.92)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 800,
              fontSize: "20px",
              color: "#fff",
              letterSpacing: "-0.02em",
            }}
          >
            ProCreo
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 500,
              fontSize: "13px",
              color: "#FF2D55",
              background: "rgba(255,45,85,0.12)",
              border: "1px solid rgba(255,45,85,0.25)",
              padding: "2px 8px",
              borderRadius: "2px",
            }}
          >
            48
          </span>
        </div>

        {/* Nav Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
          }}
        >
          {["Services", "Why Us", "Pricing", "Process"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                color: "#A0A0A0",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#A0A0A0")}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="#contact" className="btn-primary" style={{ padding: "10px 24px", fontSize: "14px" }}>
          Start Now →
        </a>
      </div>
    </nav>
  );
}

// ── HERO ──────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      style={{
        paddingTop: "140px",
        paddingBottom: "100px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          opacity: 0.25,
          pointerEvents: "none",
        }}
      />
      {/* Pink glow top-right */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(255,45,85,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ maxWidth: "760px" }}>
          {/* Tag */}
          <div className="animate-fade-up" style={{ marginBottom: "24px" }}>
            <span className="tag">⚡ 48h delivery · Built for paid traffic</span>
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-up-delay-1"
            style={{
              fontSize: "clamp(48px, 7vw, 80px)",
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              marginBottom: "24px",
            }}
          >
            A creative for media buyers and affiliate teams —
            <br />
            <span style={{ color: "#FF2D55" }}>ready in 48 hours.</span>
            <br />
            No conference calls. Ready to launch.
          </h1>

          {/* Subheadline */}
          <p
            className="animate-fade-up-delay-2"
            style={{
              fontSize: "18px",
              color: "#A0A0A0",
              maxWidth: "520px",
              marginBottom: "40px",
              lineHeight: 1.6,
            }}
          >
            Static images, landing pages, and video banners — ready to upload to your ad account within 48 hours of receiving the brief.{" "}
            <span style={{ color: "#fff", fontWeight: 500 }}>We work with online gambling, betting, nutra, crypto, and fintech. No endless calls — just results.</span>
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-up-delay-3"
            style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}
          >
            <a href="#contact" className="btn-primary">
              Order Creatives →
            </a>
            <a href="#services" className="btn-outline">
              See Services
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="animate-fade-up-delay-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            marginTop: "80px",
            background: "#222",
            borderRadius: "6px",
            overflow: "hidden",
            border: "1px solid #222",
            maxWidth: "700px",
          }}
        >
          {[
            { num: "48h", label: "Average delivery time" },
            { num: "3", label: "Services. Built for performance" },
            { num: "100%", label: "Creatives built for high CTR, strong conversions, and scalable performance" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: "#111",
                padding: "28px 24px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 800,
                  fontSize: "32px",
                  color: "#FF2D55",
                  marginBottom: "6px",
                  lineHeight: 1,
                }}
              >
                {stat.num}
              </div>
              <div style={{ fontSize: "13px", color: "#666" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── ABOUT ─────────────────────────────────────────────────
function About() {
  return (
    <section
      id="about"
      style={{
        padding: "100px 0",
        borderTop: "1px solid #1a1a1a",
        background: "#0d0d0d",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
        >
          {/* Left */}
          <div className="scroll-reveal">
            <span className="section-label">About ProCreo|48</span>
            <h2
              style={{
                fontSize: "clamp(36px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                marginBottom: "24px",
                lineHeight: 1.1,
              }}
            >
              Every media buyer knows how hard it is to find creatives
              <span style={{ color: "#FF2D55" }}> that actually work.</span>
            </h2>
          </div>

          {/* Right */}
          <div className="scroll-reveal">
            <p style={{ fontSize: "17px", color: "#A0A0A0", marginBottom: "32px", lineHeight: 1.7 }}>
              A creative for media buyers and affiliate teams — ready in 48 hours.{" "}
              <span style={{ color: "#fff" }}>
                No conference calls. Ready to launch.
              </span>
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                {
                  title: "Fast turnaround",
                  desc: "First batch in 48 hours. No waiting weeks to start testing.",
                },
                {
                  title: "Built for campaigns",
                  desc: "Every creative is made with CTR, CVR, and traffic source in mind.",
                },
                {
                  title: "Simple process",
                  desc: "Submit brief → we build → revisions → ready to launch. That's it.",
                },
              ].map((item) => (
                <div key={item.title} style={{ display: "flex", gap: "16px" }}>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "4px",
                      background: "rgba(255,45,85,0.12)",
                      border: "1px solid rgba(255,45,85,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "2px",
                    }}
                  >
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        background: "#FF2D55",
                        borderRadius: "50%",
                      }}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 700,
                        fontSize: "15px",
                        color: "#fff",
                        marginBottom: "4px",
                      }}
                    >
                      {item.title}
                    </div>
                    <div style={{ fontSize: "14px", color: "#777" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── SERVICES ──────────────────────────────────────────────
function Services() {
  const services = [
    {
      number: "01",
      title: "Static Creatives",
      tag: "Push · Display · Native",
      desc: "Banner ads built to stop the scroll and drive clicks. Every format, every size — optimized for CTR from day one.",
      points: ["Multiple size sets per brief", "Hook-first design", "Split-test ready batches"],
      icon: "◼",
    },
    {
      number: "02",
      title: "Landing Pages",
      tag: "Conversion · Presell · Direct",
      desc: "Pages that present your product and convert traffic — not impress your boss. Built fast, built to test.",
      points: ["Mobile-first", "Presell & direct response formats", "Fast loading, campaign-ready"],
      icon: "⬛",
    },
    {
      number: "03",
      title: "Video Banners",
      tag: "Attention · Engagement · CTR",
      desc: "Video banners for cold traffic.",
      points: ["Short animations, GIF banners, and longer video ads.", "Formats for Facebook, TikTok, ADS networks, and the Google Display Network."],
      icon: "▶",
    },
  ];

  return (
    <section id="services" style={{ padding: "100px 0", borderTop: "1px solid #1a1a1a" }}>
      <div className="container">
        <div className="scroll-reveal" style={{ marginBottom: "60px" }}>
          <span className="section-label">What we offer</span>
          <h2
            style={{
              fontSize: "clamp(36px, 4vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              maxWidth: "500px",
            }}
          >
            Three services.
            <span style={{ color: "#FF2D55" }}> Zero fluff.</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {services.map((s, i) => (
            <div
              key={s.number}
              className="card scroll-reveal"
              style={{
                animationDelay: `${i * 0.1}s`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Top accent line */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: "linear-gradient(90deg, #FF2D55, transparent)",
                }}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "20px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px",
                    color: "#FF2D55",
                    letterSpacing: "0.1em",
                  }}
                >
                  {s.number}
                </span>
                <span style={{ fontSize: "20px", color: "#333" }}>{s.icon}</span>
              </div>

              <h3
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 800,
                  fontSize: "22px",
                  marginBottom: "8px",
                  letterSpacing: "-0.02em",
                }}
              >
                {s.title}
              </h3>

              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  color: "#FF2D55",
                  letterSpacing: "0.08em",
                  marginBottom: "16px",
                  textTransform: "uppercase",
                }}
              >
                {s.tag}
              </div>

              <p style={{ fontSize: "14px", color: "#888", lineHeight: 1.6, marginBottom: "24px" }}>
                {s.desc}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {s.points.map((p) => (
                  <div key={p} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ color: "#FF2D55", fontSize: "12px", marginTop: "2px" }}>→</span>
                    <span style={{ fontSize: "13px", color: "#777" }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── WHY US ────────────────────────────────────────────────
function WhyUs() {
  const reasons = [
    {
      title: "48h turnaround",
      desc: "First delivery in under 2 days. No waiting, no bottlenecks.",
    },
    {
      title: "Tailored to your traffic",
      desc: "Push, display, native, in-page — we design for the placement, not for the portfolio.",
    },
    {
      title: "Built for real campaigns",
      desc: "We think in CVR and CTR. Not Behance awards.",
    },
    {
      title: "Dead-simple workflow",
      desc: "Brief → creatives → revisions → launch. 4 steps, no project manager required.",
    },
    {
      title: "Built for performance verticals",
      desc: "Nutra, betting, gambling, fintech, crypto — we know what converts in your vertical.",
    },
    {
      title: "Always ready to scale",
      desc: "We adapt creative production to your required scale.",
    },
  ];

  return (
    <section
      id="why-us"
      style={{
        padding: "100px 0",
        borderTop: "1px solid #1a1a1a",
        background: "#0d0d0d",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "start",
          }}
        >
          {/* Left */}
          <div className="scroll-reveal" style={{ position: "sticky", top: "100px" }}>
            <span className="section-label">Why ProCreo|48</span>
            <h2
              style={{
                fontSize: "clamp(36px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: "24px",
              }}
            >
              We're not a design studio —
              <br />
              <span style={{ color: "#FF2D55" }}>we're your performance partner.</span>
            </h2>
            <p style={{ fontSize: "16px", color: "#777", lineHeight: 1.7 }}>
              We focus on CTR and conversions — not just pretty designs.
            </p>
            <div style={{ marginTop: "40px" }}>
              <a href="#contact" className="btn-primary">
                Work with us →
              </a>
            </div>
          </div>

          {/* Right grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            {reasons.map((r, i) => (
              <div
                key={r.title}
                className="card scroll-reveal"
                style={{ padding: "24px" }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "2px",
                    background: "#FF2D55",
                    marginBottom: "16px",
                  }}
                />
                <div
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    fontSize: "15px",
                    color: "#fff",
                    marginBottom: "8px",
                  }}
                >
                  {r.title}
                </div>
                <div style={{ fontSize: "13px", color: "#666", lineHeight: 1.6 }}>
                  {r.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── WHO IT'S FOR ──────────────────────────────────────────
function WhoItsFor() {
  const audiences = [
    {
      role: "Media Buyers",
      pain: "Tired of searching for creatives that actually convert?",
      solution: "Get a batch ready in 48h. Keep testing, keep scaling.",
      icon: "📊",
    },
    {
      role: "Affiliate Teams",
      pain: "Need a constant flow of fresh creatives across offers?",
      solution: "We become your creative engine — fast, reliable, on-demand.",
      icon: "🔁",
    },
    {
      role: "Product Teams",
      pain: "Want to launch faster without building an internal creative team?",
      solution: "Skip the hiring. Get production-ready assets from day one.",
      icon: "🚀",
    },
    {
      role: "Brands",
      pain: "Need reliable creatives to scale paid traffic with confidence?",
      solution: "We deliver assets that hold up at scale across placements.",
      icon: "📈",
    },
  ];

  return (
    <section id="who" style={{ padding: "100px 0", borderTop: "1px solid #1a1a1a" }}>
      <div className="container">
        <div className="scroll-reveal" style={{ marginBottom: "60px" }}>
          <span className="section-label">Who it's for</span>
          <h2
            style={{
              fontSize: "clamp(36px, 4vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              maxWidth: "500px",
            }}
          >
            Built for people who
            <span style={{ color: "#FF2D55" }}> run real traffic.</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "20px",
          }}
        >
          {audiences.map((a) => (
            <div key={a.role} className="card scroll-reveal" style={{ padding: "36px" }}>
              <div style={{ marginBottom: "20px" }}>
                <span
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: "18px",
                    color: "#fff",
                  }}
                >
                  {a.role}
                </span>
              </div>
              <p
                style={{
                  fontSize: "15px",
                  color: "#A0A0A0",
                  fontStyle: "italic",
                  lineHeight: 1.6,
                  marginBottom: "16px",
                  borderLeft: "2px solid #FF2D55",
                  paddingLeft: "16px",
                }}
              >
                "{a.pain}"
              </p>
              <p style={{ fontSize: "14px", color: "#777", lineHeight: 1.6 }}>
                → {a.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── PRICING ───────────────────────────────────────────────
function Pricing() {
  const plans = [
    {
      name: "Starter Pack",
      items: "5 Static Creatives",
      price: "$119",
      desc: "Perfect for testing a new offer or angle. 5 banners, multiple sizes, ready to deploy.",
      badge: null,
      cta: "Order Now",
    },
    {
      name: "Scale Pack",
      items: "10 Static Creatives",
      price: "$199",
      desc: "Full creative set for active campaigns. Enough variety to test angles, formats, and hooks.",
      badge: "Most Popular",
      cta: "Order Now",
    },
    {
      name: "Landing Page",
      items: "1 Landing Page",
      price: "$350",
      desc: "Conversion-focused presell or direct-response page. Mobile-first, fast load, campaign-ready.",
      badge: null,
      cta: "Order Now",
    },
    {
      name: "Video Banner",
      items: "1 Video Creative",
      price: "from $100",
      desc: "Animated or motion graphic banner for push, native, or display. Built to grab attention fast.",
      badge: null,
      cta: "Order Now",
    },
  ];

  return (
    <section
      id="pricing"
      style={{
        padding: "100px 0",
        borderTop: "1px solid #1a1a1a",
        background: "#0d0d0d",
      }}
    >
      <div className="container">
        <div className="scroll-reveal" style={{ marginBottom: "60px" }}>
          <span className="section-label">Pricing</span>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(36px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}
            >
              Choose your volume.
              <br />
              <span style={{ color: "#FF2D55" }}>We handle the rest.</span>
            </h2>
            <p style={{ fontSize: "15px", color: "#666", maxWidth: "260px", textAlign: "right" }}>
              No retainer required. No minimum commitment. Test one creative or run a full batch.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="card scroll-reveal"
              style={{
                position: "relative",
                border: plan.badge ? "1px solid rgba(255,45,85,0.4)" : "1px solid #222",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {plan.badge && (
                <div
                  style={{
                    position: "absolute",
                    top: "-1px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "#FF2D55",
                    color: "#fff",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "4px 12px",
                    borderRadius: "0 0 4px 4px",
                  }}
                >
                  {plan.badge}
                </div>
              )}

              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  color: "#FF2D55",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "12px",
                }}
              >
                {plan.name}
              </div>

              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 800,
                  fontSize: "20px",
                  color: "#fff",
                  marginBottom: "8px",
                }}
              >
                {plan.items}
              </div>

              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 800,
                  fontSize: "28px",
                  color: "#FF2D55",
                  marginBottom: "16px",
                  lineHeight: 1,
                }}
              >
                {(plan as any).price}
              </div>

              <p
                style={{
                  fontSize: "13px",
                  color: "#666",
                  lineHeight: 1.6,
                  flex: 1,
                  marginBottom: "24px",
                }}
              >
                {plan.desc}
              </p>

              <a href="#contact" className="btn-outline" style={{ textAlign: "center", justifyContent: "center", fontSize: "13px", padding: "11px 20px" }}>
                {plan.cta} →
              </a>
            </div>
          ))}
        </div>

        <div
          className="scroll-reveal"
          style={{
            marginTop: "32px",
            padding: "20px 28px",
            background: "#111",
            border: "1px solid #1a1a1a",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              background: "#FF2D55",
              borderRadius: "50%",
              flexShrink: 0,
            }}
          />
          <span style={{ fontSize: "14px", color: "#777" }}>
            Need a custom volume deal?{" "}
            <a href="#contact" style={{ color: "#FF2D55", textDecoration: "none" }}>
              Get in touch
            </a>{" "}
            and we'll put together a package for your team.
          </span>
        </div>

        {/* Retainers */}
        <div className="scroll-reveal" style={{ marginTop: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
            <span className="section-label" style={{ margin: 0 }}>Retainers</span>
            <div style={{ flex: 1, height: "1px", background: "#1a1a1a" }} />
            <span style={{ fontSize: "13px", color: "#555" }}>Best value for ongoing campaigns</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {[
              {
                name: "Retainer Essential",
                price: "$499/month",
                items: "10 Static Creatives + 1 Landing Page",
                desc: "A steady monthly supply of creatives and a conversion-ready landing page. Ideal for teams running consistent traffic.",
                badge: null,
              },
              {
                name: "Retainer Pro",
                price: "$999/month",
                items: "20 Static Creatives + 2 Landing Pages + 1 Video Banner (up to 30 sec)",
                desc: "Full creative coverage for scaling campaigns. Static ads, landing pages, and a video banner — everything you need to test and push volume.",
                badge: "Best Value",
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className="card"
                style={{
                  position: "relative",
                  border: plan.badge ? "1px solid rgba(255,45,85,0.4)" : "1px solid #222",
                  display: "flex",
                  flexDirection: "column",
                  background: plan.badge ? "#131313" : "#161616",
                }}
              >
                {plan.badge && (
                  <div
                    style={{
                      position: "absolute",
                      top: "-1px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "#FF2D55",
                      color: "#fff",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "10px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "4px 12px",
                      borderRadius: "0 0 4px 4px",
                    }}
                  >
                    {plan.badge}
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px",
                      color: "#FF2D55",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {plan.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 800,
                      fontSize: "26px",
                      color: "#FF2D55",
                      lineHeight: 1,
                    }}
                  >
                    {plan.price}
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#fff",
                    marginBottom: "12px",
                  }}
                >
                  {plan.items}
                </div>

                <p style={{ fontSize: "13px", color: "#666", lineHeight: 1.6, flex: 1, marginBottom: "24px" }}>
                  {plan.desc}
                </p>

                <a href="#contact" className="btn-outline" style={{ textAlign: "center", justifyContent: "center", fontSize: "13px", padding: "11px 20px" }}>
                  Get Started →
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

// ── PROCESS ───────────────────────────────────────────────
function Process() {
  const steps = [
    {
      num: "01",
      title: "Submit Brief",
      desc: "Tell us about the offer, traffic source, and format. Takes 5 minutes.",
    },
    {
      num: "02",
      title: "We Create",
      desc: "Our team gets to work immediately. First delivery in 48 hours.",
    },
    {
      num: "03",
      title: "Revisions",
      desc: "Review, request changes, align on the final version.",
    },
    {
      num: "04",
      title: "Ready to Launch",
      desc: "Export files, upload, and start testing. Campaign-ready from day one.",
    },
  ];

  return (
    <section id="process" style={{ padding: "100px 0", borderTop: "1px solid #1a1a1a" }}>
      <div className="container">
        <div className="scroll-reveal" style={{ marginBottom: "60px" }}>
          <span className="section-label">How it works</span>
          <h2
            style={{
              fontSize: "clamp(36px, 4vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            4 steps.
            <span style={{ color: "#FF2D55" }}> That's it.</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0",
            position: "relative",
          }}
        >
          {/* Connector line */}
          <div
            style={{
              position: "absolute",
              top: "28px",
              left: "12%",
              right: "12%",
              height: "1px",
              background: "linear-gradient(90deg, #FF2D55, #333, #FF2D55)",
            }}
          />

          {steps.map((step, i) => (
            <div key={step.num} className="scroll-reveal" style={{ padding: "0 20px", textAlign: "center" }}>
              {/* Number circle */}
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: i === 0 || i === 3 ? "#FF2D55" : "#161616",
                  border: i === 0 || i === 3 ? "none" : "1px solid #333",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 28px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 500,
                    fontSize: "14px",
                    color: i === 0 || i === 3 ? "#fff" : "#FF2D55",
                  }}
                >
                  {step.num}
                </span>
              </div>

              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                  fontSize: "17px",
                  color: "#fff",
                  marginBottom: "12px",
                }}
              >
                {step.title}
              </div>
              <div style={{ fontSize: "14px", color: "#666", lineHeight: 1.6 }}>
                {step.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FINAL CTA ─────────────────────────────────────────────
function FinalCTA() {
  return (
    <section
      id="contact"
      style={{
        padding: "120px 0",
        borderTop: "1px solid #1a1a1a",
        background: "#0A0A0A",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Pink glow */}
      <div
        style={{
          position: "absolute",
          bottom: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(255,45,85,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ textAlign: "center", position: "relative" }}>
        <div className="scroll-reveal">
          <span className="section-label" style={{ display: "block", marginBottom: "24px" }}>
            Ready to launch
          </span>
          <h2
            style={{
              fontSize: "clamp(40px, 6vw, 72px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              marginBottom: "24px",
              maxWidth: "700px",
              margin: "0 auto 24px",
            }}
          >
            Stop wasting time searching
            <br />
            for creatives{" "}
            <span style={{ color: "#FF2D55" }}>that work.</span>
          </h2>

          <p
            style={{
              fontSize: "18px",
              color: "#A0A0A0",
              marginBottom: "48px",
              maxWidth: "440px",
              margin: "0 auto 48px",
            }}
          >
            Your competitors are already testing.
            <br />
            <span style={{ color: "#FF2D55" }}>Don't fall behind.</span>
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://t.me/ProCreo48"
              className="btn-primary"
              style={{ fontSize: "16px", padding: "16px 40px" }}
            >
              Order on Telegram →
            </a>
            <a
              href="mailto:hello@procreо48.com"
              className="btn-outline"
              style={{ fontSize: "16px", padding: "16px 40px" }}
            >
              Send a brief
            </a>
          </div>

          {/* Social proof */}
          <div
            style={{
              display: "flex",
              gap: "40px",
              justifyContent: "center",
              marginTop: "60px",
              flexWrap: "wrap",
            }}
          >
            {[
              "48h first delivery",
              "Revisions included",
              "Campaign-ready files",
            ].map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13px",
                  color: "#666",
                }}
              >
                <span style={{ color: "#FF2D55" }}>✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #1a1a1a",
        padding: "40px 0",
        background: "#080808",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 800,
              fontSize: "18px",
              color: "#fff",
            }}
          >
            ProCreo
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px",
              color: "#FF2D55",
              background: "rgba(255,45,85,0.1)",
              border: "1px solid rgba(255,45,85,0.2)",
              padding: "2px 7px",
              borderRadius: "2px",
            }}
          >
            48
          </span>
        </div>

        <div style={{ fontSize: "13px", color: "#444" }}>
          © 2024 ProCreo|48. Built for performance marketers.
        </div>

        <div style={{ display: "flex", gap: "24px" }}>
          {["Telegram", "Email"].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                fontSize: "13px",
                color: "#555",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FF2D55")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ── PAGE ──────────────────────────────────────────────────
export default function Home() {
  useScrollReveal();

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0A" }}>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <WhoItsFor />
      <Pricing />
      <Process />
      <FinalCTA />
      <Footer />
    </div>
  );
}
