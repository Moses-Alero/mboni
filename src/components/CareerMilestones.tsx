// ---------------------------------------------------------------------------
// CareerMilestones.tsx — Editorial career timeline with scroll-driven motion
// Design System v1.0 compliant
// ---------------------------------------------------------------------------
import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface Milestone {
  value: string;
  title: string;
  description: string;
  animateCounter?: boolean;
  counterTarget?: number;
  counterSuffix?: string;
}

interface CareerMilestonesProps {
  label: string;
  heading: string;
  description: string;
  milestones: Milestone[];
  ctaText: string;
  ctaHref: string;
}

// ---------------------------------------------------------------------------
// Airplane SVG icon — sleek silhouette, gold
// ---------------------------------------------------------------------------
function Airplane({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--color-gold)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8l-8.2-1.8c-.5-.1-.8.2-.7.7L6 12l-4 4 2.5.5L7 20l1.5-3.5L12 18l3.5 1.5c.5.2.9-.1.7-.7L14.5 13" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Counter — animates from 0 to target
// ---------------------------------------------------------------------------
function Counter({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v: number) => Math.round(v));
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const controls = animate(count, target, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
    });
    const unsub = rounded.on("change", (v: number) => {
      setDisplay(`${v.toLocaleString()}${suffix}`);
    });
    return () => {
      controls.stop();
      unsub();
    };
  }, [target, suffix, count, rounded]);

  return <span>{display}</span>;
}

// ---------------------------------------------------------------------------
// CareerMilestones — main export
// ---------------------------------------------------------------------------
export default function CareerMilestones({
  label,
  heading,
  description,
  milestones,
  ctaText,
  ctaHref,
}: CareerMilestonesProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 50%"],
  });

  // Which milestones are active
  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v: number) => {
      if (v <= 0) {
        setActiveIndex(-1);
        return;
      }
      const idx = Math.min(
        Math.floor(v * milestones.length),
        milestones.length - 1,
      );
      setActiveIndex(idx);
    });
    return unsub;
  }, [scrollYProgress, milestones.length]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        backgroundColor: "var(--color-bg-primary)",
        paddingTop: "3rem",
        paddingBottom: "var(--spacing-vertical-desktop)",
        overflow: "hidden",
      }}
    >
      {/* ================================================================ */}
      {/* Faint grid background overlay                                     */}
      {/* ================================================================ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Soft radial gradient behind timeline */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "900px",
          height: "400px",
          background:
            "radial-gradient(ellipse at center, rgba(201,165,106,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div className="container-wide" style={{ position: "relative", zIndex: 1 }}>
        {/* ============================================================ */}
        {/* Header                                                       */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: "6rem", maxWidth: "640px" }}
        >
          {/* Label */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.8125rem",
              fontWeight: 500,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              margin: 0,
              marginBottom: "1rem",
            }}
          >
            {label}
          </p>

          {/* Heading */}
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "var(--color-ink)",
              margin: 0,
              marginBottom: "1.5rem",
            }}
          >
            {heading}
          </h2>

          {/* Description */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.125rem",
              fontWeight: 400,
              lineHeight: 1.7,
              color: "var(--color-ink-secondary)",
              margin: 0,
              maxWidth: "480px",
            }}
          >
            {description}
          </p>
        </motion.div>

        {/* ============================================================ */}
        {/* Timeline                                                     */}
        {/* ============================================================ */}
        <div ref={timelineRef} style={{ position: "relative" }}>
          {/* Milestone columns */}
          <div
            className="timeline-grid"
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${milestones.length}, 1fr)`,
            }}
          >
            {milestones.map((milestone, i) => {
              const isActive = i <= activeIndex;
              const isLast = i === milestones.length - 1;

              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    borderRight: isLast
                      ? "none"
                      : "1px solid var(--color-divider)",
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      padding: "0 2rem 0 2rem",
                    }}
                  >
                    {/* ================================================ */}
                    {/* Value — large number or title                     */}
                    {/* ================================================ */}
                    <motion.div
                      animate={{
                        opacity: isActive ? 1 : 0.35,
                        y: isActive ? 0 : 8,
                      }}
                      transition={{
                        duration: 0.6,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(2.5rem, 4vw, 4rem)",
                        fontWeight: 500,
                        lineHeight: 0.95,
                        color: "var(--color-gold)",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {milestone.animateCounter &&
                      milestone.counterTarget !== undefined ? (
                        isActive ? (
                          <Counter
                            target={milestone.counterTarget}
                            suffix={milestone.counterSuffix}
                          />
                        ) : (
                          "0"
                        )
                      ) : (
                        milestone.value
                      )}
                    </motion.div>

                    {/* ================================================ */}
                    {/* Title                                             */}
                    {/* ================================================ */}
                    <motion.h3
                      animate={{
                        opacity: isActive ? 1 : 0.4,
                        y: isActive ? 0 : 6,
                      }}
                      transition={{
                        duration: 0.5,
                        delay: 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.5rem",
                        fontWeight: 500,
                        lineHeight: 1.2,
                        color: "var(--color-ink)",
                        margin: 0,
                        marginBottom: "0.75rem",
                      }}
                    >
                      {milestone.title}
                    </motion.h3>

                    {/* ================================================ */}
                    {/* Description                                       */}
                    {/* ================================================ */}
                    <motion.p
                      animate={{
                        opacity: isActive ? 1 : 0.3,
                        y: isActive ? 0 : 6,
                      }}
                      transition={{
                        duration: 0.5,
                        delay: 0.2,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.9375rem",
                        fontWeight: 400,
                        lineHeight: 1.7,
                        color: "var(--color-ink-secondary)",
                        margin: 0,
                        maxWidth: "300px",
                      }}
                    >
                      {milestone.description}
                    </motion.p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* CTA — editorial text link                                    */}
        {/* ============================================================ */}
        <motion.a
          href={ctaHref}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.3,
          }}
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
            marginTop: "5rem",
            cursor: "pointer",
          }}
        >
          <motion.span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            {ctaText}
            <motion.span
              whileHover={{ x: 4 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontSize: "1.1em", lineHeight: 1 }}
            >
              &rarr;
            </motion.span>
          </motion.span>
        </motion.a>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          section {
            padding-bottom: var(--spacing-vertical-tablet) !important;
          }
        }
        @media (max-width: 768px) {
          section {
            padding-bottom: var(--spacing-vertical-mobile) !important;
          }
          .timeline-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .timeline-grid > div {
            border-right: none !important;
            border-bottom: 1px solid var(--color-divider);
            padding-bottom: 3rem !important;
          }
          .timeline-grid > div:last-child {
            border-bottom: none !important;
            padding-bottom: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
