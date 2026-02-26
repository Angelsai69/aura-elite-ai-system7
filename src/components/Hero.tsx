import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useState, useRef } from "react"
import { useTyping } from "../hooks/useTyping"
import { useAdaptiveMotion } from "../hooks/useAdaptiveMotion"
import LogoStrip from "./LogoStrip"

// Updated: executive, premium, category-defining words
const MORPH_WORDS = [
  "Secure.",
  "Autonomous.",
  "Inevitable.",
  "The Nervous System of the AI Era.",
]

const TYPING_LINES = [
  "Analyzing market opportunities...",
  "Qualifying 847 inbound leads...",
  "Closing pipeline: $2.4M identified",
  "Deploying workflow automation...",
  "Revenue optimization: +340% projected",
]

export default function Hero() {
  const [morphIdx, setMorphIdx] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const typed = useTyping(TYPING_LINES)
  const motion_ = useAdaptiveMotion()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 35, damping: 22 })
  const springY = useSpring(mouseY, { stiffness: 35, damping: 22 })

  useEffect(() => {
    const t = setInterval(() => setMorphIdx(i => (i + 1) % MORPH_WORDS.length), 3200)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (!motion_.parallax) return
    const el = sectionRef.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      mouseX.set((e.clientX - rect.left - rect.width / 2) / rect.width * 28 * motion_.intensity)
      mouseY.set((e.clientY - rect.top - rect.height / 2) / rect.height * 18 * motion_.intensity)
    }
    el.addEventListener("mousemove", onMove)
    return () => el.removeEventListener("mousemove", onMove)
  }, [mouseX, mouseY, motion_])

  return (
    <section
      className="section hero"
      ref={sectionRef}
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        // overflow visible so the AIZA title legs are never clipped
        overflow: "visible",
      }}
    >
      {/* Background — explicitly clipped so orbs don't bleed outside */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        overflow: "hidden", pointerEvents: "none",
      }}>
        <div className="deep-sphere deep-sphere-hero" />
        <motion.div className="orb orb-1" style={motion_.parallax ? { x: springX, y: springY } : {}} />
        <motion.div className="orb orb-2" style={motion_.parallax ? { x: springX, y: springY } : {}} />
        <motion.div className="orb orb-3" style={motion_.parallax ? { x: springX, y: springY } : {}} />
        <div className="grid-overlay" />
        <div className="noise-overlay" />
      </div>

      {/* Hero content — centred, padded so nav doesn't overlap */}
      <motion.div
        className="hero-content"
        style={{ position: "relative", zIndex: 2 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          AI Automation Platform
        </motion.div>

        {/* AIZA — line-height and padding ensure legs of A are never clipped */}
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 40, filter: motion_.blur ? "blur(14px)" : "none" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            lineHeight: 1,          // give descenders room
            paddingBottom: "0.1em", // extra clearance for gradient clip
            display: "block",
            overflow: "visible",
          }}
        >
          AIZA
        </motion.h1>

        {/* Morph line — updated words */}
        <motion.div
          key={morphIdx}
          className="hero-morph"
          initial={{ opacity: 0, y: 10, filter: motion_.blur ? "blur(8px)" : "none" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.55 }}
        >
          {MORPH_WORDS[morphIdx]}
        </motion.div>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span style={{ color: "var(--accent2)" }}>&gt; </span>
          {typed}
          <span className="typing-cursor" />
        </motion.p>

        <motion.button
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          onClick={() => document.documentElement.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
        >
          Explore the Platform <span>→</span>
        </motion.button>
      </motion.div>

      {/* Logo strip pinned to bottom of hero */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 2 }}>
        <LogoStrip />
      </div>

      <div className="hero-scroll-hint" style={{ bottom: "7rem" }}>
        <span>Scroll</span>
        <div className="scroll-arrow" />
      </div>
    </section>
  )
}
