// ---------------------------------------------------------------------------
// PortfolioPage.tsx — Aviation career portfolio, instrument-panel aesthetic
// Spec: Career Portfolio design spec
// ---------------------------------------------------------------------------
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// =========================================================================
// Types
// =========================================================================
interface Milestone { year: string; title: string; desc: string; }
interface Aircraft { code: string; name: string; desc: string; }
interface PortfolioPageProps {
  eyebrow: string;
  headline1: string;
  headline2: string;
  subhead: string;
  stats: { value: string; label: string }[];
  stripLabel: string;
  stripDate: string;
  timelineHeading: string;
  timelineSub: string;
  milestones: Milestone[];
  fleetHeading: string;
  aircraft: Aircraft[];
  quote: string;
  quoteAttr: string;
  footerLeft: string;
  footerRight: string;
}

// =========================================================================
// Compass SVG
// =========================================================================
function CompassRing() {
  return (
    <div className="compass-ring" style={{ position: "absolute", top: "-40px", right: "-80px", width: "320px", height: "320px", opacity: 0.5, pointerEvents: "none", zIndex: 0 }}>
      <svg viewBox="0 0 320 320" style={{ width: "100%", height: "100%" }}>
        <circle cx="160" cy="160" r="155" stroke="var(--color-gold)" strokeWidth="0.5" fill="none" />
        <circle cx="160" cy="160" r="140" stroke="var(--color-gold)" strokeWidth="0.5" fill="none" opacity="0.5" />
        <circle cx="160" cy="160" r="125" stroke="var(--color-gold)" strokeWidth="0.3" fill="none" opacity="0.3" />
        {/* Tick marks */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
          <line key={deg} x1="160" y1="15" x2="160" y2="28" stroke="var(--color-gold)" strokeWidth="1" transform={`rotate(${deg} 160 160)`} />
        ))}
        <line x1="160" y1="15" x2="160" y2="35" stroke="var(--color-gold)" strokeWidth="1.5" />
        <line x1="160" y1="285" x2="160" y2="305" stroke="var(--color-gold)" strokeWidth="1.5" />
        <line x1="15" y1="160" x2="35" y2="160" stroke="var(--color-gold)" strokeWidth="1.5" />
        <line x1="285" y1="160" x2="305" y2="160" stroke="var(--color-gold)" strokeWidth="1.5" />
        {/* Diamond needle */}
        <polygon points="160,50 168,155 160,165 152,155" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" opacity="0.7" />
        <circle cx="160" cy="160" r="3" fill="var(--color-gold)" />
      </svg>
    </div>
  );
}

// =========================================================================
// Altitude path SVG
// =========================================================================
function AltitudePath({ milestones, progress }: { milestones: Milestone[]; progress: number }) {
  const h = milestones.length * 140;
  const w = 180;
  const pad = 60;

  // Build smooth path top-to-bottom
  const topY = 60;
  let d = `M ${pad} ${topY}`;
  milestones.forEach((_, i) => {
    const y = topY + i * 140;
    const x1 = pad + (i % 2 === 0 ? 80 : 40);
    const x2 = pad + (i % 2 === 0 ? 120 : 60);
    if (i > 0) {
      const prevY = topY + (i - 1) * 140;
      d += ` C ${x1} ${prevY + 40}, ${x2} ${y - 40}, ${pad + 90} ${y}`;
    }
    d += ` L ${pad + 100} ${y}`;
  });

  const totalLen = 1200;
  const drawLen = totalLen * Math.min(progress, 1);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "100%", overflow: "visible" }}>
      {/* Grid lines */}
      {[0, 1, 2].map(i => (
        <line key={i} x1="0" y1={topY + i * 140} x2={w} y2={topY + i * 140} stroke="rgba(237,231,218,0.08)" strokeWidth="1" />
      ))}
      <text x="8" y={topY + 5} fill="rgba(237,231,218,0.4)" fontFamily="'IBM Plex Mono',monospace" fontSize="10">FL350</text>
      <text x="8" y={topY + 145} fill="rgba(237,231,218,0.4)" fontFamily="'IBM Plex Mono',monospace" fontSize="10">FL180</text>
      <text x="8" y={h - 10} fill="rgba(237,231,218,0.4)" fontFamily="'IBM Plex Mono',monospace" fontSize="10">GND</text>

      {/* Path */}
      <motion.path
        d={d}
        fill="none"
        stroke="var(--color-gold-bright)"
        strokeWidth="1.5"
        strokeDasharray={totalLen}
        strokeDashoffset={totalLen - drawLen}
        style={{ transition: "stroke-dashoffset 0.05s linear" }}
      />

      {/* Waypoint markers */}
      {milestones.map((_, i) => {
        const y = topY + i * 140;
        const x = pad + 100;
        const active = progress > (i / milestones.length);
        return (
          <g key={i} opacity={active ? 1 : 0.2} style={{ transition: "opacity 0.4s ease" }}>
            <circle cx={x} cy={y} r="6" fill="var(--color-navy)" stroke="var(--color-gold-bright)" strokeWidth="1.5" />
          </g>
        );
      })}
    </svg>
  );
}

// =========================================================================
// Scroll reveal
// =========================================================================
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal-item");
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) { els.forEach(el => el.classList.add("revealed")); return; }

    let cascade = 0;
    let lastY = -1000;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const rect = entry.boundingClientRect;
        if (Math.abs(rect.top - lastY) > 40) cascade = 0; else cascade++;
        lastY = rect.top;
        (entry.target as HTMLElement).style.transitionDelay = `${cascade * 0.09}s`;
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// =========================================================================
// PortfolioPage
// =========================================================================
export default function PortfolioPage({
  eyebrow, headline1, headline2, subhead, stats, stripLabel, stripDate,
  timelineHeading, timelineSub, milestones, fleetHeading, aircraft,
  quote, quoteAttr, footerLeft, footerRight,
}: PortfolioPageProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [timelineProgress, setTimelineProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 90%", "end 10%"],
  });

  useEffect(() => {
    let prev = 0;
    const u = scrollYProgress.on("change", (v: number) => {
      // Smooth damp to slow the movement
      const smoothed = prev + (v - prev) * 0.15;
      prev = smoothed;
      setTimelineProgress(Math.min(smoothed, 1));
    });
    return u;
  }, [scrollYProgress]);

  useReveal();

  return (
    <div style={{ backgroundColor: "var(--color-bg)", fontFamily: "var(--font-body)" }}>
      <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "0 40px" }} className="page-wrap">
        {/* ============================================================ */}
        {/* HERO                                                          */}
        {/* ============================================================ */}
        <section style={{ padding: "110px 0 0", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div className="reveal-item">
              <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(36px,5vw,64px)", fontWeight: 500, lineHeight: 1.05, color: "var(--color-ink)", maxWidth: "900px", margin: "0 0 1.5rem" }}>
                {headline1}<br /><span style={{ color: "var(--color-gold)", fontWeight: 400 }}>{headline2}</span>
              </h1>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "clamp(15px,2vw,19px)", fontWeight: 400, lineHeight: 1.6, color: "var(--color-ink-soft)", maxWidth: "520px", margin: "0 0 0" }}>{subhead}</p>
            </div>
          </div>
        </section>

        {/* Stat panel */}
        <div className="reveal-item" style={{ background: "var(--color-bg-panel)", padding: "56px 48px", marginTop: "60px" }}>
          <div className="stat-grid" style={{ display: "grid", gridTemplateColumns: `repeat(${stats.length},1fr)`, gap: "2rem", textAlign: "center" }}>
            {stats.map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,4vw,3.5rem)", fontWeight: 400, color: "var(--color-gold)", lineHeight: 1, marginBottom: "0.5rem" }}>{s.value}</div>
                <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--color-ink-soft)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Instrument strip */}
        <div className="reveal-item" style={{ borderTop: "1px solid var(--color-line)", padding: "14px 0", display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-ink-soft)" }}>{stripLabel}</span>
          <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-ink-soft)" }}>{stripDate}</span>
        </div>

        {/* ============================================================ */}
        {/* FLIGHT PROFILE                                                */}
        {/* ============================================================ */}
        <section ref={timelineRef} style={{ background: "var(--color-navy)", margin: "80px -40px 0", padding: "120px 40px" }}>
          <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
            <div className="reveal-item" style={{ marginBottom: "4rem" }}>
              <p style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "12px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-gold-bright)", margin: "0 0 1rem" }}>FLIGHT PROFILE</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(30px,5vw,52px)", fontWeight: 500, lineHeight: 1.1, color: "var(--color-cream)", maxWidth: "640px", margin: "0 0 1rem" }}>{timelineHeading}</h2>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "16px", fontWeight: 400, lineHeight: 1.6, color: "var(--color-cream-soft)", maxWidth: "640px", margin: 0 }}>{timelineSub}</p>
            </div>

            <div className="profile-grid" style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: "3rem", alignItems: "start" }}>
              {/* Altitude chart */}
              <div style={{ height: milestones.length * 140, position: "relative" }} className="altitude-col">
                <AltitudePath milestones={milestones} progress={timelineProgress} />
              </div>

              {/* Milestones */}
              <div>
                {milestones.map((m, i) => (
                  <div key={i} className="reveal-item" style={{ height: "140px", display: "flex", flexDirection: "column", justifyContent: "center", borderBottom: "1px solid rgba(237,231,218,0.08)" }}>
                    <p style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "11px", fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-gold-bright)", margin: "0 0 0.5rem" }}>{m.year}</p>
                    <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.35rem", fontWeight: 500, lineHeight: 1.2, color: "var(--color-cream)", margin: "0 0 0.4rem" }}>{m.title}</h3>
                    <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "14px", fontWeight: 400, lineHeight: 1.5, color: "var(--color-cream-soft)", margin: 0 }}>{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FLEET GRID                                                    */}
        {/* ============================================================ */}
        <section style={{ padding: "120px 0" }}>
          <h2 className="reveal-item" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(30px,5vw,52px)", fontWeight: 500, color: "var(--color-ink)", margin: "0 0 3rem" }}>{fleetHeading}</h2>
          <div className="fleet-grid reveal-item" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", background: "var(--color-line)", gap: "1px" }}>
            {aircraft.map((a, i) => (
              <div key={i} style={{ background: "var(--color-bg)", padding: "2rem 1.8rem", transition: "background 0.3s ease", cursor: "default" }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--color-bg-panel)")}
                onMouseLeave={e => (e.currentTarget.style.background = "var(--color-bg)")}
              >
                <p style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--color-gold)", margin: "0 0 0.5rem" }}>{a.code}</p>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.15rem", fontWeight: 500, color: "var(--color-ink)", margin: "0 0 0.5rem" }}>{a.name}</h3>
                <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "13px", fontWeight: 400, lineHeight: 1.5, color: "var(--color-ink-soft)", margin: 0 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/* PULL-QUOTE                                                    */}
        {/* ============================================================ */}
        <section className="reveal-item" style={{ background: "var(--color-bg-panel)", padding: "60px 0", margin: "0 -40px" }}>
          <div style={{ maxWidth: "820px", margin: "0 auto", padding: "0 40px", textAlign: "center" }}>
            <blockquote style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: "clamp(1.5rem,3.5vw,2.5rem)", fontWeight: 400, lineHeight: 1.35, color: "var(--color-ink)", margin: "0 0 2rem", padding: 0, border: "none" }}>
              "{quote}"
            </blockquote>
            <p style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "12px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-ink-soft)", margin: 0 }}>{quoteAttr}</p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FOOTER                                                        */}
        {/* ============================================================ */}
      </div>

      {/* Reveal CSS */}
      <style>{`
        .reveal-item { opacity: 0; transform: translateY(22px); will-change: transform, opacity; }
        .reveal-item.revealed { transition: opacity 0.9s ease-out, transform 0.9s ease-out; opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) { .reveal-item { opacity: 1; transform: none; transition: none; } }
        @media (max-width: 900px) {
          .profile-grid { grid-template-columns: 70px 1fr !important; }
          .fleet-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 700px) {
          .page-wrap { padding: 0 24px !important; }
          .stat-grid { grid-template-columns: 1fr !important; }
          .stat-grid > div { border-bottom: 1px solid var(--color-line); padding-bottom: 1.5rem; }
          .stat-grid > div:last-child { border-bottom: none; padding-bottom: 0; }
          .profile-grid { grid-template-columns: 1fr !important; }
          .altitude-col { display: none !important; }
          .fleet-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
