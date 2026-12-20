import { motion } from 'framer-motion'
import './SmartLoadMonitoring.css'

function SmartLoadMonitoring({ reducedMotion }) {
  return (
    <section
      className="smart-load-monitoring"
      id="smart-load-monitoring"
      aria-labelledby="smart-load-title"
    >
      <motion.div
        className="load-heading"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reducedMotion ? 0 : 0.55 }}
      >
        <div>
          <p className="load-kicker">EV1 / SMART LOAD MONITORING</p>
          <h2 id="smart-load-title">
            A more informed view of <span>every load.</span>
          </h2>
        </div>
        <p className="load-status">
          <span aria-hidden="true" />
          UNDER DEVELOPMENT
        </p>
      </motion.div>

      <div className="load-layout">
        <motion.figure
          className="load-visual"
          initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.7 }}
          aria-labelledby="load-visual-caption"
        >
          <div className="load-grid" aria-hidden="true" />
          <div className="load-visual-glow" aria-hidden="true" />
          <svg
            className="load-concept-illustration"
            viewBox="0 0 800 800"
            role="img"
            aria-labelledby="load-concept-title load-concept-description"
          >
            <title id="load-concept-title">
              Concept illustration of an EV1 wheel and suspension assembly
            </title>
            <desc id="load-concept-description">
              An abstract wheel, suspension and load-distribution diagram.
              Green indicators represent a sensing concept, not installed hardware.
            </desc>
            <defs>
              <linearGradient id="load-concept-signal" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#91b29a" stopOpacity="0.08" />
                <stop offset="0.52" stopColor="#91b29a" stopOpacity="0.8" />
                <stop offset="1" stopColor="#bf3d49" stopOpacity="0.72" />
              </linearGradient>
              <radialGradient id="load-concept-glow">
                <stop offset="0" stopColor="#91b29a" stopOpacity="0.55" />
                <stop offset="1" stopColor="#91b29a" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g className="load-diagram-heading" aria-hidden="true">
              <text x="92" y="84">WHEEL / SUSPENSION ASSEMBLY</text>
              <text x="708" y="84" textAnchor="end">CONCEPT / NOT TO SCALE</text>
            </g>

            <g className="load-structure" aria-hidden="true">
              <path className="load-chassis-line" d="M210 190 H590" />
              <path className="load-chassis-detail" d="M245 207 H555" />
              <path className="load-mount-line" d="M535 191 V250 M565 191 V270" />
              <path className="load-suspension-strut" d="M526 247 L493 378" />
              <path className="load-suspension-strut-inner" d="M514 251 L481 374" />
              <path
                className="load-spring"
                d="M508 256 L490 265 L516 277 L480 289 L506 301 L470 313 L496 325 L460 337 L486 349 L458 361"
              />
              <path className="load-axle-line" d="M155 520 H645" />
            </g>

            <g className="load-wheel-assembly" aria-hidden="true">
              <circle className="load-wheel-shadow" cx="400" cy="500" r="180" />
              <circle className="load-wheel-tire" cx="400" cy="500" r="164" />
              <circle className="load-wheel-sidewall" cx="400" cy="500" r="143" />
              <circle className="load-wheel-rim" cx="400" cy="500" r="104" />
              <g className="load-wheel-spokes" transform="translate(400 500)">
                <path d="M0 -88 V-22 M0 22 V88 M-88 0 H-22 M22 0 H88" />
                <path d="M-62 -62 L-16 -16 M16 16 L62 62 M62 -62 L16 -16 M-16 16 L-62 62" />
              </g>
              <circle className="load-wheel-hub" cx="400" cy="500" r="25" />
              <circle className="load-wheel-hub-center" cx="400" cy="500" r="8" />
            </g>

            <g className="load-suspension-linkages" aria-hidden="true">
              <path className="load-control-arm" d="M550 322 L520 410" />
              <path className="load-control-arm" d="M560 600 L520 570" />
              <path className="load-knuckle" d="M520 410 L530 480 L520 570" />
            </g>

            <g className="load-sensing-concept" aria-hidden="true">
              <circle className="load-sensing-glow" cx="480" cy="315" r="88" />
              <circle className="load-sensing-ring" cx="480" cy="315" r="47" />
              <circle className="load-sensing-ring load-sensing-ring--inner" cx="480" cy="315" r="28" />
              <circle className="load-sensing-node" cx="480" cy="315" r="5" />
              <path className="load-signal-path" d="M482 315 C454 358 428 390 400 416" />
              <path className="load-callout-line" d="M521 288 H590 V260" />
              <circle className="load-callout-node" cx="521" cy="288" r="3" />
              <text className="load-callout-title" x="600" y="252">SENSING CONCEPT</text>
              <text className="load-callout-caption" x="600" y="270">ABSTRACT / UNDER DEVELOPMENT</text>
            </g>

            <g className="load-distribution" aria-hidden="true">
              <text className="load-distribution-title" x="130" y="655">LOAD DISTRIBUTION / ABSTRACT</text>
              <path className="load-distribution-track" d="M140 682 H660" />
              <path className="load-distribution-highlight" d="M210 682 H590" />
              <circle className="load-distribution-node" cx="210" cy="682" r="5" />
              <circle className="load-distribution-node load-distribution-node--center" cx="400" cy="682" r="5" />
              <circle className="load-distribution-node load-distribution-node--rear" cx="590" cy="682" r="5" />
              <text className="load-distribution-label" x="210" y="710" textAnchor="middle">FRONT</text>
              <text className="load-distribution-label" x="400" y="710" textAnchor="middle">BALANCE</text>
              <text className="load-distribution-label" x="590" y="710" textAnchor="middle">REAR</text>
            </g>
          </svg>
          <div className="load-visual-index" aria-hidden="true">
            <span>EV1 / LOAD AWARENESS</span>
            <span>CONCEPT STUDY / 01</span>
          </div>
          <figcaption className="load-visual-caption" id="load-visual-caption">
            <span>LOAD CONDITIONS / CONCEPT VISUALIZATION</span>
            <span className="load-visual-state">
              <span aria-hidden="true" />
              UNDER DEVELOPMENT
            </span>
          </figcaption>
        </motion.figure>

        <motion.div
          className="load-copy"
          initial={{ opacity: 0, x: reducedMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
        >
          <div className="load-copy-index">
            <span>01</span>
            <p>INTELLIGENT LOAD-AWARENESS CONCEPT</p>
          </div>

          <h3>A clearer picture of how the EV1 carries its load.</h3>
          <p className="load-description">
            EV1 is being designed with an intelligent load-awareness concept
            intended to monitor vehicle load conditions through
            suspension-related sensing.
          </p>
          <p className="load-description">
            This awareness is intended to support better-informed load
            distribution decisions and safer, more efficient vehicle operation.
          </p>

          <div className="load-suspension-flow">
            <p>CONCEPTUAL RELATIONSHIP</p>
            <ol className="load-flow">
              <li className="load-flow-step">
                <span>01</span>
                <strong>Load conditions</strong>
              </li>
              <li className="load-flow-step">
                <span>02</span>
                <strong>Suspension-related sensing</strong>
              </li>
              <li className="load-flow-step">
                <span>03</span>
                <strong>Load awareness</strong>
              </li>
            </ol>
          </div>

          <ol className="load-detail-grid" aria-label="Intended benefits">
            <li>
              <span>01</span>
              <p>Improved awareness of vehicle loading</p>
            </li>
            <li>
              <span>02</span>
              <p>Better-informed load distribution decisions</p>
            </li>
            <li>
              <span>03</span>
              <p>Support for safer, more efficient operation</p>
            </li>
          </ol>

          <p className="load-development-note">
            <span aria-hidden="true" />
            Capability under development
          </p>
        </motion.div>
      </div>

      <motion.div
        className="load-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <span>EV1 / PLANNED TECHNOLOGY</span>
        <span>LOAD CONDITIONS / CONTINUOUS DEVELOPMENT</span>
      </motion.div>
    </section>
  )
}

export default SmartLoadMonitoring
