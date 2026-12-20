import { motion } from 'framer-motion'
import './SolarAssistedMobility.css'

function SolarAssistedMobility({ reducedMotion }) {
  return (
    <section
      className="solar-mobility"
      id="solar-assisted-mobility"
      aria-labelledby="solar-mobility-title"
    >
      <motion.div
        className="solar-heading"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reducedMotion ? 0 : 0.55 }}
      >
        <div>
          <p className="solar-kicker">EV1 / SOLAR-ASSISTED MOBILITY</p>
          <h2 id="solar-mobility-title">
            Energy gathered from <span>the journey above.</span>
          </h2>
        </div>
        <p className="solar-status">
          <span aria-hidden="true" />
          UNDER DEVELOPMENT
        </p>
      </motion.div>

      <div className="solar-layout">
        <motion.figure
          className="solar-visual"
          initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.75 }}
          aria-labelledby="solar-visual-caption"
        >
          <div className="solar-grid" aria-hidden="true" />
          <div className="solar-light" aria-hidden="true" />
          <div className="solar-visual-index" aria-hidden="true">
            <span>EV1 / ROOFTOP ASSEMBLY</span>
            <span>CONCEPT / NOT TO SCALE</span>
          </div>
          <svg
            className="solar-roof-diagram"
            viewBox="0 0 960 640"
            role="img"
            aria-labelledby="solar-roof-title solar-roof-description"
          >
            <title id="solar-roof-title">
              Concept visualization of the EV1 flat rooftop solar assembly
            </title>
            <desc id="solar-roof-description">
              A flat, roof-integrated solar panel array shown on a technical
              roof assembly. The green animated path represents intended
              supplementary energy flow only, not installed wiring or measured
              performance.
            </desc>
            <defs>
              <linearGradient id="solar-roof-metal" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#303638" />
                <stop offset="0.55" stopColor="#151a1c" />
                <stop offset="1" stopColor="#0b0e10" />
              </linearGradient>
              <linearGradient id="solar-panel-surface" x1="0" x2="0.9" y1="0" y2="1">
                <stop offset="0" stopColor="#17363b" />
                <stop offset="0.5" stopColor="#0a1a1e" />
                <stop offset="1" stopColor="#10282c" />
              </linearGradient>
              <linearGradient id="solar-energy-gradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#91b29a" stopOpacity="0.28" />
                <stop offset="0.6" stopColor="#91b29a" />
                <stop offset="1" stopColor="#bf3d49" />
              </linearGradient>
              <radialGradient id="solar-energy-glow">
                <stop offset="0" stopColor="#91b29a" stopOpacity="0.5" />
                <stop offset="1" stopColor="#91b29a" stopOpacity="0" />
              </radialGradient>
              <clipPath id="solar-panel-clip">
                <path d="M194 226 L557 153 L747 253 L384 326 Z" />
              </clipPath>
            </defs>

            <g className="solar-roof-shell" aria-hidden="true">
              <path className="solar-roof-shadow" d="M145 230 L570 145 L800 262 L375 347 Z" />
              <path className="solar-roof-front" d="M145 230 L375 347 V375 L145 257 Z" />
              <path className="solar-roof-side" d="M375 347 L800 262 V290 L375 375 Z" />
              <path className="solar-roof-top" d="M145 230 L570 145 L800 262 L375 347 Z" />
              <path className="solar-roof-seam" d="M165 232 L375 339 L782 258" />
              <path className="solar-roof-edge" d="M145 230 L375 347 L800 262" />
            </g>

            <g className="solar-panel-array" aria-hidden="true">
              <path className="solar-panel-underlay" d="M194 226 L557 153 L747 253 L384 326 Z" />
              <g clipPath="url(#solar-panel-clip)">
                <path className="solar-panel-fill" d="M194 226 L557 153 L747 253 L384 326 Z" />
                <path className="solar-cell-grid" d="
                  M267 211 L457 311
                  M339 197 L529 297
                  M412 182 L602 282
                  M484 168 L674 268
                  M242 251 L605 178
                  M289 276 L652 203
                  M337 301 L700 228
                " />
                <path className="solar-cell-highlight" d="M212 229 L556 160 L728 251" />
              </g>
              <path className="solar-panel-frame" d="M194 226 L557 153 L747 253 L384 326 Z" />
            </g>

            <g className="solar-technical-callouts" aria-hidden="true">
              <path className="solar-callout-line" d="M370 181 H488 L520 165" />
              <circle className="solar-callout-node" cx="520" cy="165" r="3" />
              <text className="solar-callout-title" x="184" y="185">FLAT / ROOF-INTEGRATED</text>
              <text className="solar-callout-caption" x="184" y="204">PANEL ARRAY / CONCEPT</text>
              <text className="solar-callout-caption solar-callout-caption--right" x="775" y="185" textAnchor="end">
                HORIZONTAL SURFACE
              </text>
            </g>

            <g className="solar-energy-concept" aria-hidden="true">
              <path className="solar-energy-track" d="M716 245 C775 292 769 355 720 394 C679 427 644 444 620 484" />
              <path className="solar-energy-flow" d="M716 245 C775 292 769 355 720 394 C679 427 644 444 620 484" />
              <circle className="solar-energy-origin" cx="716" cy="245" r="5" />
              <circle className="solar-energy-aura" cx="620" cy="484" r="30" />
              <circle className="solar-energy-node" cx="620" cy="484" r="6" />
              <path className="solar-energy-label-line" d="M620 484 V500 H565" />
              <text className="solar-energy-label" x="565" y="522">SUPPLEMENTARY ENERGY</text>
              <text className="solar-energy-sub-label" x="565" y="540">INTENDED SUPPORT FOR EV1 OPERATION</text>
            </g>
          </svg>
          <figcaption className="solar-visual-caption" id="solar-visual-caption">
            <span>FLAT PANEL ARRAY / ROOFTOP INTEGRATION</span>
            <span>CONCEPT UNDER DEVELOPMENT</span>
          </figcaption>
        </motion.figure>

        <motion.div
          className="solar-copy"
          initial={{ opacity: 0, x: reducedMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
        >
          <div className="solar-copy-index">
            <span>01</span>
            <p>SUPPLEMENTARY ENERGY</p>
          </div>

          <h3>Solar designed as an additional source of electrical energy.</h3>

          <p className="solar-description">
            EV1 is being designed with flat, horizontally integrated rooftop
            solar panels. This concept is intended to contribute supplementary
            energy for vehicle operation and support greater awareness of the
            vehicle&apos;s energy use.
          </p>

          <p className="solar-description solar-description--boundary">
            Solar assistance is planned as supplementary energy, not as a
            replacement for battery charging. The concept remains under
            development, with performance not yet established.
          </p>

          <div className="solar-flow">
            <div>
              <span>ROOFTOP</span>
              <strong>Solar input</strong>
            </div>
            <span className="solar-flow-line" aria-hidden="true" />
            <div>
              <span>EV1 SYSTEM</span>
              <strong>Energy support</strong>
            </div>
          </div>

          <p className="solar-development-note">
            <span aria-hidden="true" />
            Solar integration under development
          </p>
        </motion.div>
      </div>

      <motion.div
        className="solar-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <span>EV1 / PLANNED TECHNOLOGY</span>
        <span>SOLAR ASSISTANCE / CONTINUOUS DEVELOPMENT</span>
      </motion.div>
    </section>
  )
}

export default SolarAssistedMobility
