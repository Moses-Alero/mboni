// ---------------------------------------------------------------------------
// AboutSection.tsx — About Me with peek carousel
// Design System v1.0 compliant
// ---------------------------------------------------------------------------
import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface AboutSectionProps {
  label: string;
  heading: string;
  paragraphs: string[];
  ctaText: string;
  ctaHref: string;
  images: { url: string; alt: string }[];
}

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------
const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

// ---------------------------------------------------------------------------
// Editorial CTA link
// ---------------------------------------------------------------------------
function EditorialCta({ text, href }: { text: string; href: string }) {
  return (
    <motion.a
      href={href}
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      custom={0.4}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        fontFamily: "var(--font-body)",
        fontSize: "0.8125rem",
        fontWeight: 500,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "var(--color-gold)",
        textDecoration: "none",
        marginTop: "1.5rem",
        cursor: "pointer",
      }}
      whileHover={{ gap: "1rem" }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <span>{text}</span>
      <motion.span style={{ display: "inline-block", fontSize: "1.1em", lineHeight: 1 }}>&rarr;</motion.span>
    </motion.a>
  );
}

// =========================================================================
// Peek Carousel
// =========================================================================
function PeekCarousel({ images }: { images: { url: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef(0);
  const dragActive = useRef(false);

  const SLIDE_WIDTH_PCT = 78; // percent of viewport
  const GAP = 14;

  const centerActive = useCallback((index: number) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vpW = vp.offsetWidth;
    const slideW = vpW * (SLIDE_WIDTH_PCT / 100);
    const offset = index * (slideW + GAP);
    const centerOffset = offset - (vpW - slideW) / 2;
    setTranslateX(-centerOffset);
  }, []);

  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    centerActive(active);
    const onResize = () => centerActive(active);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, centerActive]);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused, images.length]);

  const goTo = (idx: number) => {
    let next = idx;
    if (next < 0) next = images.length - 1;
    if (next >= images.length) next = 0;
    setActive(next);
  };

  // Drag
  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX;
    dragActive.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragActive.current) return;
    const dx = e.clientX - dragStart.current;
    if (Math.abs(dx) > 40) {
      dragActive.current = false;
      goTo(dx > 0 ? active - 1 : active + 1);
    }
  };
  const onPointerUp = () => { dragActive.current = false; };

  // Clamp index for display (handles edge wrapping)
  const slideIndices = images.map((_, i) => i);

  return (
    <div
      style={{ position: "relative", userSelect: "none" }}
      className="peek-carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Viewport */}
      <div ref={viewportRef} style={{ overflow: "hidden", position: "relative" }}>
        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          style={{
            display: "flex",
            gap: `${GAP}px`,
            transform: `translateX(${translateX}px)`,
            transition: "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {slideIndices.map((i) => {
            const isActive = i === active;
            const distance = Math.abs(i - active);
            const isNeighbor = distance === 1 || (active === 0 && i === images.length - 1) || (active === images.length - 1 && i === 0);
            const inactive = !isActive && isNeighbor;

            return (
              <div
                key={i}
                style={{
                  flexShrink: 0,
                  width: `${SLIDE_WIDTH_PCT}%`,
                  aspectRatio: "4/5",
                  transition: "opacity 0.65s ease, filter 0.65s ease, transform 0.65s ease",
                  opacity: isActive ? 1 : inactive ? 0.35 : 0,
                  filter: isActive ? "none" : inactive ? "grayscale(0.7)" : "none",
                  transform: isActive ? "scale(1)" : `scale(0.93)`,
                  overflow: "hidden",
                }}
              >
                <img
                  src={images[i].url}
                  alt={images[i].alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  draggable={false}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "1.25rem" }}>
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: i === active ? "20px" : "7px",
              height: "7px",
              borderRadius: "10px",
              border: "none",
              background: i === active ? "var(--color-gold)" : "var(--color-divider)",
              cursor: "pointer",
              transition: "all 0.4s ease",
              padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// AboutSection — main export
// ---------------------------------------------------------------------------
export default function AboutSection({
  label, heading, paragraphs, ctaText, ctaHref, images,
}: AboutSectionProps) {
  return (
    <section
      id="about-section"
      style={{
        backgroundColor: "var(--color-bg-primary)",
        paddingTop: "110px",
        paddingBottom: "110px",
        overflow: "hidden",
      }}
    >
      <div className="container-wide">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
            gap: "70px",
          }}
          className="about-grid"
        >
          {/* Left — copy */}
          <div>
            <motion.p
              variants={fadeUpVariant} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: "-80px" }} custom={0.05}
              style={{ fontFamily: "var(--font-body)", fontSize: "0.8125rem", fontWeight: 500, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-gold)", margin: "0 0 5px" }}
            >{label}</motion.p>

            <motion.h2
              variants={fadeUpVariant} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: "-80px" }} custom={0.1}
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.25rem,5vw,4rem)", fontWeight: 500, lineHeight: 1.05, letterSpacing: "-0.03em", color: "var(--color-ink)", margin: "0 0 2.5rem", maxWidth: "none" }}
            >{heading.split("\n").map((l,i)=><span key={i} style={{display:"block"}}>{l}</span>)}</motion.h2>

            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: "-80px" }} custom={0.2}
              style={{ maxWidth: "460px" }}
            >
              {paragraphs.map((p,i)=>(
                <p key={i} style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 400, lineHeight: 1.7, color: "var(--color-ink-secondary)", margin: "0 0 " + (i<paragraphs.length-1?"1.5rem":"0") }}>{p}</p>
              ))}
            </motion.div>

            <EditorialCta text={ctaText} href={ctaHref} />
          </div>

          {/* Right — carousel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <PeekCarousel images={images} />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .about-grid { gap: 3rem !important; }
          section#about-section { padding-top: 80px !important; padding-bottom: 80px !important; }
        }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 44px !important; }
          section#about-section { padding-top: 60px !important; padding-bottom: 60px !important; }
        }
      `}</style>
    </section>
  );
}
