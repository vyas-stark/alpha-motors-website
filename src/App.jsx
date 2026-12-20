import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react'
import EV1Unveiling from './sections/EV1Unveiling.jsx'
import EV1ProductSpecifications from './sections/EV1ProductSpecifications.jsx'
import TechnologyShowcase from './sections/TechnologyShowcase.jsx'
import AboutAlphaMotors from './sections/AboutAlphaMotors.jsx'
import ContactAlphaMotors from './sections/ContactAlphaMotors.jsx'
import './App.css'

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Alpha Motors home" onClick={closeMenu}>
        <img src="/images/branding/alpha-logo.png" alt="Alpha Motors" />
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav
        className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        <a href="#home" onClick={closeMenu}>EV1</a>
        <a href="#technology" onClick={closeMenu}>Technology</a>
        <a className="nav-cta" href="#technology" onClick={closeMenu}>
          Discover what&apos;s next <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}

function Hero({ reducedMotion }) {
  const duration = reducedMotion ? 0 : 0.8
  const sceneLightRef = useRef(null)

  useEffect(() => {
    const sceneLight = sceneLightRef.current
    if (!sceneLight || reducedMotion) return undefined

    const lightContext = gsap.context(() => {
      gsap.to(sceneLight, {
        xPercent: 12,
        scaleX: 1.14,
        opacity: 0.68,
        duration: 7,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    })

    return () => lightContext.revert()
  }, [reducedMotion])

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: reducedMotion ? 0 : 0.1 }}
        >
          <span className="eyebrow-line" />
          The next era of electric
        </motion.p>
        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: reducedMotion ? 0 : 0.2 }}
        >
          THE FUTURE IS
          <br />
          <span>UNDER WRAPS.</span>
        </motion.h1>
        <motion.div
          className="hero-model"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration, delay: reducedMotion ? 0 : 0.4 }}
        >
          <span className="model-rule" />
          <span>ALPHA MOTORS</span>
          <span className="model-divider">/</span>
          <span className="model-name">EV1</span>
        </motion.div>
      </div>

      <motion.div
        className="vehicle-scene"
        initial={{
          opacity: 0,
          y: reducedMotion ? 0 : 14,
          scale: reducedMotion ? 1 : 1.015,
        }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 1.2, delay: reducedMotion ? 0 : 0.25 }}
      >
        <div className="scene-glow" ref={sceneLightRef} aria-hidden="true" />
        <picture className="vehicle-image">
          <source
            media="(max-width: 760px)"
            srcSet="/images/vehicles/EV1_Covered_Mobile.png"
          />
          <img
            className="vehicle-image-content"
            src="/images/vehicles/EV1_Covered_Desktop.png"
            alt="The Alpha Motors EV1, concealed beneath a deep-red cover in a dramatic reveal studio"
            width="1672"
            height="941"
            fetchPriority="high"
          />
        </picture>
      </motion.div>

      <div className="hero-bottom">
        <motion.p
          className="launch-status"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: reducedMotion ? 0 : 0.6 }}
        >
          <span className="status-dot" />
          LAUNCHING SOON
        </motion.p>
        <a className="scroll-cue" href="#unveiling">
          <span>Scroll to discover</span>
          <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
        </a>
        <span className="hero-edition">A NEW KIND OF ELECTRIC</span>
      </div>
    </section>
  )
}

function App() {
  const reducedMotion = useReducedMotion() ?? false

  return (
    <main>
      <div className="landing" id="top">
        <Navigation />
        <Hero reducedMotion={reducedMotion} />
      </div>
      <EV1Unveiling reducedMotion={reducedMotion} />
      <EV1ProductSpecifications reducedMotion={reducedMotion} />
      <TechnologyShowcase reducedMotion={reducedMotion} />
      <AboutAlphaMotors reducedMotion={reducedMotion} />
      <ContactAlphaMotors reducedMotion={reducedMotion} />
      <footer className="site-footer">
        <span>ALPHA MOTORS</span>
        <span>THE FUTURE IS UNDER WRAPS.</span>
        <a href="#top" aria-label="Back to top">
          Back to top <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </footer>
    </main>
  )
}

export default App
