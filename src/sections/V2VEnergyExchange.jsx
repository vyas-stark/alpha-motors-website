import { motion } from 'framer-motion'
import './V2VEnergyExchange.css'

function EV1ConceptTruck({ className, transform, mirrored = false }) {
  return (
    <g className={className} transform={transform} aria-hidden="true">
      <path className="v2v-truck-shadow" d="M4 151 H274 L267 161 H12 Z" />
      <path className="v2v-truck-frame" d="M9 112 H270 V134 H9 Z" />
      <path className="v2v-truck-cargo-top" d="M13 44 L27 30 H181 V44 Z" />
      <path className="v2v-truck-cargo" d="M13 44 H181 V115 H13 Z" />
      <path className="v2v-truck-cargo-edge" d="M13 44 V115 H181" />
      <path className="v2v-truck-cargo-line" d="M24 99 H170" />
      <path className="v2v-truck-cab" d="M178 52 L196 32 H236 L255 54 L270 94 V118 H178 Z" />
      <path className="v2v-truck-window" d="M201 40 H232 L248 61 H190 Z" />
      <path className="v2v-truck-door-line" d="M210 66 V111 M210 85 H240" />
      <path className="v2v-truck-step" d="M226 119 H264 V128 H220 Z" />
      <path className="v2v-truck-headlight" d="M265 98 H270 V110 H265 Z" />
      <path className="v2v-truck-bumper" d="M260 119 H273 V128 H259" />
      <g transform={mirrored ? 'translate(188 0) scale(-1 1)' : undefined}>
        <text className="v2v-truck-model" x="94" y="75" textAnchor="middle">EV1</text>
        <text className="v2v-truck-brand" x="94" y="90" textAnchor="middle">ALPHA MOTORS</text>
      </g>

      <g className="v2v-truck-wheel" transform="translate(56 130)">
        <circle className="v2v-truck-tire" r="25" />
        <circle className="v2v-truck-rim" r="16" />
        <path className="v2v-truck-spokes" d="M0 -12 V12 M-12 0 H12 M-8 -8 L8 8 M8 -8 L-8 8" />
        <circle className="v2v-truck-hub" r="4" />
      </g>
      <g className="v2v-truck-wheel" transform="translate(226 130)">
        <circle className="v2v-truck-tire" r="25" />
        <circle className="v2v-truck-rim" r="16" />
        <path className="v2v-truck-spokes" d="M0 -12 V12 M-12 0 H12 M-8 -8 L8 8 M8 -8 L-8 8" />
        <circle className="v2v-truck-hub" r="4" />
      </g>
    </g>
  )
}

function V2VEnergyExchange({ reducedMotion }) {
  return (
    <section
      className="v2v-energy"
      id="v2v-energy-exchange"
      aria-labelledby="v2v-energy-title"
    >
      <motion.div
        className="v2v-heading"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reducedMotion ? 0 : 0.55 }}
      >
        <div>
          <p className="v2v-kicker">EV1 / V2V ENERGY EXCHANGE</p>
          <h2 id="v2v-energy-title">
            Energy that moves <span>with the community.</span>
          </h2>
        </div>
        <p className="v2v-status">
          <span aria-hidden="true" />
          UNDER DEVELOPMENT
        </p>
      </motion.div>

      <div className="v2v-layout">
        <motion.figure
          className="v2v-visual"
          initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.7 }}
          aria-labelledby="v2v-visual-caption"
        >
          <div className="v2v-grid" aria-hidden="true" />
          <div className="v2v-energy-light" aria-hidden="true" />
          <div className="v2v-visual-index" aria-hidden="true">
            <span>EV1 / V2V CONCEPT</span>
            <span>EXCHANGE STATUS / PLANNED</span>
          </div>

          <svg
            className="v2v-diagram"
            viewBox="150 0 900 700"
            role="img"
            aria-labelledby="v2v-diagram-title v2v-diagram-description"
          >
            <title id="v2v-diagram-title">
              Concept visualization of energy sharing between two EV1 vehicles
            </title>
            <desc id="v2v-diagram-description">
              Two EV1 electric commercial vehicle concepts face each other.
              A moving green pulse illustrates a planned energy transfer from
              a source vehicle to a receiving vehicle. A payment or reward is
              shown as a conceptual exchange, not an operating system.
            </desc>
            <defs>
              <linearGradient id="v2v-truck-metal" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#303638" />
                <stop offset="0.5" stopColor="#171c1e" />
                <stop offset="1" stopColor="#0d1012" />
              </linearGradient>
              <linearGradient id="v2v-flow-gradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#91b29a" stopOpacity="0.28" />
                <stop offset="0.52" stopColor="#91b29a" />
                <stop offset="1" stopColor="#91b29a" stopOpacity="0.38" />
              </linearGradient>
              <marker
                id="v2v-flow-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="4"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M0 0 L8 4 L0 8 Z" />
              </marker>
            </defs>

            <g className="v2v-role-labels" aria-hidden="true">
              <text className="v2v-role-title v2v-role-title--source" x="340" y="318" textAnchor="middle">
                ENERGY SOURCE VEHICLE
              </text>
              <text className="v2v-role-note" x="340" y="337" textAnchor="middle">
                COMPATIBLE EV / CONCEPT
              </text>
              <path className="v2v-role-leader v2v-role-leader--source" d="M340 345 V363" />
              <circle className="v2v-role-node v2v-role-node--source" cx="340" cy="363" r="3" />

              <text className="v2v-role-title v2v-role-title--receiver" x="860" y="318" textAnchor="middle">
                ENERGY RECEIVING VEHICLE
              </text>
              <text className="v2v-role-note" x="860" y="337" textAnchor="middle">
                COMPATIBLE EV / CONCEPT
              </text>
              <path className="v2v-role-leader v2v-role-leader--receiver" d="M860 345 V363" />
              <circle className="v2v-role-node v2v-role-node--receiver" cx="860" cy="363" r="3" />
            </g>

            <EV1ConceptTruck
              className="v2v-truck v2v-truck--source"
              transform="translate(165 365) scale(1.28)"
            />
            <EV1ConceptTruck
              className="v2v-truck v2v-truck--receiver"
              transform="translate(1035 365) scale(-1.28 1.28)"
              mirrored
            />

            <g className="v2v-transfer" aria-hidden="true">
              <rect className="v2v-transfer-label-bg" x="520" y="402" width="160" height="42" rx="1" />
              <text className="v2v-transfer-label" x="600" y="419" textAnchor="middle">
                CONCEPTUAL ENERGY
              </text>
              <text className="v2v-transfer-label v2v-transfer-label-secondary" x="600" y="435" textAnchor="middle">
                TRANSFER / PLANNED
              </text>
              <path className="v2v-transfer-track" d="M535 470 H665" />
              <path className="v2v-transfer-flow" d="M535 470 H665" markerEnd="url(#v2v-flow-arrow)" />
              <circle className="v2v-transfer-node v2v-transfer-node--source" cx="535" cy="470" r="5" />
              <circle className="v2v-transfer-node v2v-transfer-node--receiver" cx="665" cy="470" r="5" />
              <motion.circle
                className="v2v-transfer-pulse"
                cx={reducedMotion ? 600 : 535}
                cy="470"
                r="5"
                initial={false}
                animate={reducedMotion
                  ? { cx: 600, opacity: 0.85 }
                  : { cx: [535, 600, 665], opacity: [0.35, 1, 0.35] }}
                transition={{
                  duration: reducedMotion ? 0 : 2.8,
                  repeat: reducedMotion ? 0 : Infinity,
                  ease: 'linear',
                }}
              />
            </g>

            <g className="v2v-reward-indicator" aria-hidden="true">
              <rect x="525" y="535" width="150" height="56" rx="1" />
              <text className="v2v-reward-title" x="600" y="558" textAnchor="middle">
                PAYMENT / REWARD
              </text>
              <text className="v2v-reward-note" x="600" y="576" textAnchor="middle">
                PLANNED CONCEPT
              </text>
            </g>
          </svg>

          <figcaption className="v2v-visual-caption" id="v2v-visual-caption">
            <span>COMPATIBLE ELECTRIC VEHICLES / CONCEPT</span>
            <span>UNDER DEVELOPMENT</span>
          </figcaption>
        </motion.figure>

        <motion.div
          className="v2v-copy"
          initial={{ opacity: 0, x: reducedMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
        >
          <div className="v2v-copy-index">
            <span>01</span>
            <p>SHARED JOURNEY ENERGY</p>
          </div>

          <h3>Compatible vehicles sharing support when it matters.</h3>

          <p className="v2v-description">
            Vehicle-to-vehicle energy exchange is a planned concept through
            which compatible electric vehicles may share electrical energy.
          </p>

          <p className="v2v-description">
            A payment or reward relationship is planned at a high level for a
            future exchange. Its form and operating details remain under
            development.
          </p>

          <div className="v2v-reward-concept">
            <div>
              <span>01</span>
              <p>Share energy</p>
            </div>
            <div>
              <span>02</span>
              <p>Planned payment or reward</p>
            </div>
          </div>

          <p className="v2v-development-note">
            <span aria-hidden="true" />
            Vehicle-to-vehicle exchange under development
          </p>
        </motion.div>
      </div>

      <motion.div
        className="v2v-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <span>EV1 / PLANNED TECHNOLOGY</span>
        <span>ENERGY SHARING / CONTINUOUS DEVELOPMENT</span>
      </motion.div>
    </section>
  )
}

export default V2VEnergyExchange
