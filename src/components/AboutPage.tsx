// ---------------------------------------------------------------------------
// AboutPage.tsx — Story/chapter format biography
// Follows layout spec: /DesignSystem/AboutLayout.md
// ---------------------------------------------------------------------------
import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

// =========================================================================
// Types
// =========================================================================
interface StampData { code: string; label: string; note1: string; note2: string; }
interface VisaData { title: string; meta: string; }
interface LocketData { name: string; role: string; }
interface HobbyData { icon: string; label: string; }
interface ChapterData {
  badge: string;
  title: string;
  paragraph: string;
  stamp: StampData;
  visas?: VisaData[];
  lockets?: LocketData[];
  hobbies?: HobbyData[];
}

interface AboutPageProps {
  eyebrow: string;
  headline1: string;
  headline2: string;
  subline: string;
  chapters: ChapterData[];
}

// =========================================================================
// Hobby SVG icons
// =========================================================================
const HOBBY_ICONS: Record<string, JSX.Element> = {
  plane: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-brass)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8l-8.2-1.8c-.5-.1-.8.2-.7.7L6 12l-4 4 2.5.5L7 20l1.5-3.5L12 18l3.5 1.5c.5.2.9-.1.7-.7L14.5 13" /></svg>,
  swim: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-brass)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 16c-3 0-6 2-6 2M19 16c-3 0-6 2-6 2M6 12c2-1 5-1 7 0M6 12c-2 0-3 1-3 2M17 12c-2-1-5-1-7 0M17 12c2 0 3 1 3 2" /><circle cx="9" cy="8" r="1.5" /><circle cx="15" cy="8" r="1.5" /></svg>,
  read: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-brass)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /><line x1="8" y1="7" x2="16" y2="7" /><line x1="8" y1="11" x2="14" y2="11" /></svg>,
  photo: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-brass)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>,
};

// =========================================================================
// Passport Stamp
// =========================================================================
function Stamp({ data, index }: { data: StampData; index: number }) {
  const rotation = index % 2 === 0 ? -2.5 : 2;
  return (
    <motion.div
      className="reveal-item"
      whileHover={{ rotate: 0, scale: 1.04, boxShadow: "0 8px 24px rgba(30,51,80,0.12)" }}
      transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        border: "1.5px dashed var(--color-stamp)",
        borderRadius: "10px",
        padding: "1.3rem 1.2rem",
        background: "rgba(30,51,80,0.03)",
        maxWidth: "280px",
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <div style={{ fontFamily: "var(--font-body)", fontSize: "1.4rem", fontWeight: 600, color: "var(--color-stamp)", lineHeight: 1 }}>{data.code}</div>
      <div style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--color-stamp-soft)", marginTop: "0.2rem" }}>{data.label}</div>
      <div style={{ height: "1px", background: "var(--color-stamp)", opacity: 0.25, margin: "0.8rem 0" }} />
      <div style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", color: "var(--color-ink-soft)", lineHeight: 1.6 }}>
        {data.note1}<br />{data.note2}
      </div>
    </motion.div>
  );
}

// =========================================================================
// Visa Card
// =========================================================================
function VisaCard({ data }: { data: VisaData }) {
  return (
    <motion.div
      className="reveal-item"
      whileHover={{ y: -3, boxShadow: "0 6px 20px rgba(0,0,0,0.06)" }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        flex: 1,
        minWidth: "220px",
        background: "var(--color-paper-deep)",
        borderRadius: "8px",
        padding: "1.4rem 1.3rem",
        borderLeft: "3px solid var(--color-brass)",
      }}
    >
      <div style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 600, color: "var(--color-ink)", marginBottom: "0.3rem" }}>{data.title}</div>
      <div style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-ink-soft)" }}>{data.meta}</div>
    </motion.div>
  );
}

// =========================================================================
// Locket Card
// =========================================================================
function LocketCard({ data }: { data: LocketData }) {
  return (
    <motion.div
      className="reveal-item"
      whileHover={{ y: -4, borderColor: "var(--color-brass)", boxShadow: "0 6px 20px rgba(0,0,0,0.06)" }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        flex: 1,
        minWidth: "150px",
        textAlign: "center",
        padding: "1.6rem 1rem",
        border: "1px solid var(--color-rule)",
        borderRadius: "50% / 18%",
        background: "var(--color-paper-deep)",
      }}
    >
      <div style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-ink)", marginBottom: "0.3rem" }}>{data.name}</div>
      <div style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-brass)" }}>{data.role}</div>
    </motion.div>
  );
}

// =========================================================================
// Hobby Pill
// =========================================================================
function HobbyPill({ data }: { data: HobbyData }) {
  return (
    <motion.div
      className="reveal-item"
      whileHover={{ y: -3, scale: 1.03, borderColor: "var(--color-brass)", color: "var(--color-stamp)" }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        border: "1px solid var(--color-rule)",
        borderRadius: "100px",
        padding: "0.55rem 1.1rem 0.55rem 0.8rem",
        fontFamily: "var(--font-body)",
        fontSize: "0.72rem",
        color: "var(--color-ink-soft)",
        cursor: "default",
      }}
    >
      <motion.span
        whileHover={{ rotate: [-8, 8, 0] }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        style={{ display: "flex", alignItems: "center" }}
      >
        {HOBBY_ICONS[data.icon] || null}
      </motion.span>
      {data.label}
    </motion.div>
  );
}

// =========================================================================
// AboutPage
// =========================================================================
export default function AboutPage({
  eyebrow, headline1, headline2, subline, chapters,
}: AboutPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll progress
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const unsub = smoothProgress.on("change", (v: number) => {
      (window as any).__aboutPct = v * 100;
    });
    return unsub;
  }, [smoothProgress]);

  // Scroll reveal observer
  useEffect(() => {
    const els = document.querySelectorAll(".reveal-item");
    if (!els.length) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      els.forEach(el => el.classList.add("revealed"));
      return;
    }
    let cascadeIndex = 0;
    let lastTriggerY = -1000;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const rect = entry.boundingClientRect;
        if (Math.abs(rect.top - lastTriggerY) > 40) cascadeIndex = 0;
        else cascadeIndex++;
        lastTriggerY = rect.top;
        (entry.target as HTMLElement).style.transitionDelay = `${cascadeIndex * 0.09}s`;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} style={{ position: "relative", backgroundColor: "var(--color-paper)" }}>
      {/* Paper grain texture overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1000,
          pointerEvents: "none",
          mixBlendMode: "multiply" as any,
          opacity: 0.035,
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #000 1px, transparent 1px), radial-gradient(circle at 70% 60%, #000 1px, transparent 1px), radial-gradient(circle at 40% 80%, #000 1px, transparent 1px)",
          backgroundSize: "80px 80px, 100px 100px, 60px 60px",
        }}
      />

      {/* Side progress rail */}
      <div className="progress-rail" style={{ position: "fixed", left: "2.2rem", top: "50%", transform: "translateY(-50%)", zIndex: 200 }}>
        <div style={{ position: "relative", width: "2px", height: "220px", background: "var(--color-rule)" }}>
          {/* Fill bar — updated via JS */}
          <div id="rail-fill" style={{ position: "absolute", bottom: 0, left: 0, width: "100%", background: "linear-gradient(180deg, var(--color-brass-soft), var(--color-brass))", transition: "height 0.1s linear", height: "0%" }} />
          {/* Dots at ~2%, 34%, 63%, 98% */}
          {["2%", "34%", "63%", "98%"].map((top, i) => (
            <div
              key={i}
              className="rail-dot"
              data-threshold={[2, 34, 63, 98][i]}
              style={{
                position: "absolute",
                top,
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                border: "1.5px solid var(--color-rule)",
                background: "var(--color-paper)",
                transition: "all 0.35s cubic-bezier(.34,1.56,.64,1)",
              }}
            />
          ))}
        </div>
      </div>

      <div className="about-wrap" style={{ maxWidth: "var(--about-max-w)", margin: "0 auto", padding: "0 6vw", position: "relative", zIndex: 1 }}>
        {/* ============================================================ */}
        {/* HERO                                                          */}
        {/* ============================================================ */}
        <section style={{ padding: "18vh 0 8vh", position: "relative" }}>
          <div className="reveal-item">
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-brass)", display: "flex", alignItems: "center", gap: "0.8rem", margin: "0 0 1.5rem" }}>
              <span style={{ display: "inline-block", width: "26px", height: "1px", background: "var(--color-brass)", flexShrink: 0 }} />
              {eyebrow}
            </p>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem, 4.6vw, 3.6rem)", fontWeight: 500, lineHeight: 1.15, color: "var(--color-ink)", maxWidth: "18ch", margin: "0 0 1.8rem" }}>
              {headline1} <em style={{ fontStyle: "italic", color: "var(--color-stamp)", fontWeight: 500 }}>{headline2}</em>
            </h1>
            <p style={{ fontFamily: "var(--font-body)", fontStyle: "italic", fontSize: "1.15rem", fontWeight: 400, lineHeight: 1.8, color: "var(--color-ink-soft)", maxWidth: "52ch", margin: 0 }}>{subline}</p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* CHAPTERS                                                      */}
        {/* ============================================================ */}
        {chapters.map((ch, ci) => (
          <section
            key={ci}
            style={{ padding: "10vh 0", borderTop: "1px solid var(--color-rule)", position: "relative" }}
          >
            {/* Chapter head */}
            <div className="reveal-item" style={{ display: "flex", alignItems: "baseline", gap: "1.2rem", marginBottom: "3rem" }}>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", fontWeight: 500, color: "var(--color-brass)", border: "1px solid var(--color-brass)", borderRadius: "4px", padding: "0.3rem 0.7rem", whiteSpace: "nowrap" }}>{ch.badge}</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem, 3vw, 2.3rem)", fontWeight: 500, color: "var(--color-ink)", margin: 0 }}>{ch.title}</h2>
            </div>

            {/* Chapter body */}
            <div className="chapter-body" style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "5vw", alignItems: "start" }}>
              <div className="reveal-item">
                <p style={{ fontFamily: "var(--font-body)", fontSize: "1.08rem", fontWeight: 400, lineHeight: 1.9, color: "var(--color-ink)", margin: 0 }} dangerouslySetInnerHTML={{ __html: ch.paragraph }} />
              </div>
              <div className="reveal-item">
                <Stamp data={ch.stamp} index={ci} />
              </div>
            </div>

            {/* Extra rows */}
            {ch.visas && ch.visas.length > 0 && (
              <div className="visa-row" style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", marginTop: "3rem" }}>
                {ch.visas.map((v, vi) => <VisaCard key={vi} data={v} />)}
              </div>
            )}

            {ch.lockets && ch.lockets.length > 0 && (
              <div className="locket-row" style={{ display: "flex", gap: "1.4rem", flexWrap: "wrap", marginTop: "3rem" }}>
                {ch.lockets.map((l, li) => <LocketCard key={li} data={l} />)}
              </div>
            )}

            {ch.hobbies && ch.hobbies.length > 0 && (
              <div className="hobby-row" style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", marginTop: "2.4rem" }}>
                {ch.hobbies.map((h, hi) => <HobbyPill key={hi} data={h} />)}
              </div>
            )}
          </section>
        ))}

      </div>

      {/* Reveal CSS */}
      <style>{`
        .reveal-item {
          opacity: 0;
          transform: translateY(34px) scale(0.98);
          will-change: transform, opacity;
        }
        .reveal-item.revealed {
          transition: opacity 0.9s cubic-bezier(.16,1,.3,1), transform 0.9s cubic-bezier(.16,1,.3,1);
          opacity: 1;
          transform: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal-item { opacity: 1; transform: none; transition: none; }
        }
        @media (max-width: 1000px) {
          .progress-rail { display: none !important; }
        }
        @media (max-width: 900px) {
          .chapter-body { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Progress rail JS */}
      <script dangerouslySetInnerHTML={{ __html: `
        (function() {
          function updateRail() {
            const pct = (window.__aboutPct || 0);
            const fill = document.getElementById('rail-fill');
            if (fill) fill.style.height = pct + '%';
            document.querySelectorAll('.rail-dot').forEach(dot => {
              const threshold = parseFloat(dot.dataset.threshold || '0');
              const active = pct >= threshold - 2;
              dot.style.background = active ? 'var(--color-brass)' : 'var(--color-paper)';
              dot.style.borderColor = active ? 'var(--color-brass)' : 'var(--color-rule)';
              dot.style.transform = active ? 'translate(-50%, -50%) scale(1.3)' : 'translate(-50%, -50%) scale(1)';
            });
            requestAnimationFrame(updateRail);
          }
          requestAnimationFrame(updateRail);
        })();
      `}} />
    </div>
  );
}
