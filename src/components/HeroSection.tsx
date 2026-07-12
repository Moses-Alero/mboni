// ---------------------------------------------------------------------------
// HeroSection.tsx — Premium editorial hero with Framer Motion
// Design System v1.0 compliant
// ---------------------------------------------------------------------------
import { useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface HeroSectionProps {
  name: string;
  title: string;
  description: string;
  bgUrl: string;
  counter1Target: number;
  counter1Label: string;
  counter2Target: number;
  counter2Label: string;
}

// ---------------------------------------------------------------------------
// Container animation variants
// ---------------------------------------------------------------------------
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

// ---------------------------------------------------------------------------
// Animated character — individual letter stagger
// ---------------------------------------------------------------------------
function CharSpan({
  char,
  index,
}: {
  char: string;
  index: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.65,
        delay: 0.25 + index * 0.03,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ display: "inline-block" }}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

// ---------------------------------------------------------------------------
// Animated heading — single line, character-level stagger
// ---------------------------------------------------------------------------
function StaggerHeading({ text }: { text: string }) {
  const chars = text.split("");

  return (
    <h1 className="hero-heading">
      {chars.map((char, i) => (
        <CharSpan key={i} char={char} index={i} />
      ))}
    </h1>
  );
}

// ---------------------------------------------------------------------------
// Animated counter — counts from 0 to target with Framer Motion
// ---------------------------------------------------------------------------
function AnimatedCounter({
  target,
  suffix = "+",
}: {
  target: number;
  suffix?: string;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v: number) => Math.round(v));
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const controls = animate(count, target, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.7,
    });

    const unsubscribe = rounded.on("change", (v: number) => {
      setDisplay(`${v}${suffix}`);
    });

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [target, suffix, count, rounded]);

  return <span>{display}</span>;
}

// ---------------------------------------------------------------------------
// Scroll indicator — gold capsule with arrow icon
// ---------------------------------------------------------------------------
function ScrollIndicator() {
  // Lock scrolling on mount
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleClick = () => {
    // Unlock scrolling
    document.body.style.overflow = "";

    const lenis = (window as any).__lenis;
    const next = document.getElementById("about-section");

    if (lenis && next) {
      lenis.scrollTo(next, {
        duration: 1.1,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      });
    } else if (next) {
      next.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      className="scroll-capsule"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.8 }}
      whileHover={{ scale: 1.15, borderColor: "var(--color-gold-hover)" }}
      whileTap={{ scale: 0.9 }}
      aria-label="Scroll to learn more"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
    </motion.button>
  );
}

// ---------------------------------------------------------------------------
// HeroSection — main export
// ---------------------------------------------------------------------------
export default function HeroSection({
  name,
  title,
  description,
  bgUrl,
  counter1Target,
  counter1Label,
  counter2Target,
  counter2Label,
}: HeroSectionProps) {
  return (
    <section className="hero-section">
      {/* Background with subtle zoom */}
      <motion.div
        className="hero-bg"
        initial={{ scale: 1 }}
        animate={{ scale: 1.06 }}
        transition={{ duration: 9, ease: "linear", delay: 0.3 }}
      >
        <img src={bgUrl} alt="" aria-hidden="true" />
      </motion.div>

      {/* Dark overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-content-wrapper">
        <div className="container-wide" style={{ width: "100%" }}>
          <div className="hero-grid">
            {/* Left column — text content */}
            <div>
              {/* Small label */}
              <motion.p
                className="hero-label"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0}
              >
                {title}
              </motion.p>

              {/* Heading — character stagger */}
              <StaggerHeading text={name} />

              {/* Description */}
              <motion.p
                className="hero-body"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.5}
              >
                {description}
              </motion.p>

              {/* Stats row */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.65}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "2.5rem",
                  marginBottom: "2.5rem",
                }}
              >
                {/* Counter 1 */}
                <div>
                  <div className="stat-number">
                    <AnimatedCounter target={counter1Target} suffix="k+" />
                  </div>
                  <div className="stat-label">{counter1Label}</div>
                </div>

                {/* Divider */}
                <div
                  style={{
                    width: "1px",
                    height: "3.5rem",
                    background: "rgba(255,255,255,0.2)",
                  }}
                />

                {/* Counter 2 */}
                <div>
                  <div className="stat-number">
                    <AnimatedCounter target={counter2Target} suffix="+" />
                  </div>
                  <div className="stat-label">
                    {counter2Label.split("\n").map((line, i) => (
                      <span key={i}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>


          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  );
}
