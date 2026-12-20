import { motion } from 'framer-motion'
import { Gauge, Route } from 'lucide-react'
import './AIIntelligence.css'

const capabilities = [
  {
    number: '01',
    title: 'Intelligent range estimation',
    description:
      'The planned AI model combines solar energy generation, vehicle load information, driver driving patterns, weather, road conditions and other relevant energy-consumption factors to estimate available driving range.',
    benefit: 'More informed journey planning / Greater energy awareness',
    status: 'Planned / under development',
  },
  {
    number: '02',
    title: 'Adaptive route planning',
    description:
      'Using the estimated range from capability 01, the planned system evaluates possible routes against current route and road conditions, expected solar generation, route energy requirements and available charging stations. It is intended to recommend a more energy-efficient route, not necessarily the shortest.',
    benefit: 'Energy-aware route recommendations / Not shortest-distance only',
    status: 'Planned / under development',
  },
]

const rangeInputs = [
  { label: 'Solar energy generation', tone: 'green' },
  { label: 'Vehicle load information', tone: 'red' },
  { label: 'Driver driving patterns', tone: 'neutral' },
  { label: 'Weather conditions', tone: 'green' },
  { label: 'Road conditions', tone: 'red' },
  { label: 'Energy consumption factors', tone: 'neutral' },
]

function RangeEstimationDiagram() {
  return (
    <div className="range-visual">
      <div className="range-visual-heading">
        <span>MODEL INPUTS</span>
        <span>PLANNED ANALYSIS</span>
      </div>

      <div className="range-visual-flow">
        <div className="range-inputs">
          {rangeInputs.map(({ label, tone }) => (
            <div className={`range-input range-input--${tone}`} key={label}>
              <span aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="range-flow" aria-hidden="true">
          <span className="range-flow-dot" />
        </div>

        <div className="range-output">
          <span className="range-output-icon">
            <Gauge size={28} strokeWidth={1} />
          </span>
          <span className="range-output-eyebrow">ESTIMATED OUTPUT</span>
          <strong>Available driving range</strong>
          <span className="range-output-status">CONCEPT MODEL</span>
        </div>
      </div>

      <span className="range-visual-label">INPUTS COMBINED / RANGE ESTIMATION</span>
    </div>
  )
}

function AdaptiveRouteDiagram() {
  return (
    <div className="route-visual">
      <div className="route-visual-header">
        <div className="route-visual-heading">
          <div>
            <span>ROUTE ANALYSIS</span>
            <strong>Possible routes / compared</strong>
          </div>
          <Route size={18} strokeWidth={1.2} aria-hidden="true" />
        </div>
        <div className="route-range-input">
          <span>RANGE INPUT / 01</span>
          <strong>Estimated remaining range</strong>
        </div>
      </div>

      <svg
        className="route-map"
        viewBox="0 0 640 190"
        preserveAspectRatio="none"
        role="presentation"
      >
        <path
          className="route-line route-line--alternate"
          d="M30 148 C117 143 147 61 252 74 S422 156 610 42"
        />
        <path
          className="route-line route-line--efficient"
          d="M30 148 C126 148 145 116 242 126 S418 82 610 42"
        />
        <circle className="route-node route-node--start" cx="30" cy="148" r="6" />
        <circle className="route-node route-node--end" cx="610" cy="42" r="6" />
        <g className="route-station" transform="translate(242 126)">
          <circle className="route-station-ring" r="13" />
          <path d="M-4 -6 V-1 M4 -6 V-1 M-6 -1 H6 V2 C6 6 3 8 0 8 C-3 8 -6 6 -6 2 Z M0 8 V11" />
        </g>
        <g className="route-station" transform="translate(418 82)">
          <circle className="route-station-ring" r="13" />
          <path d="M-4 -6 V-1 M4 -6 V-1 M-6 -1 H6 V2 C6 6 3 8 0 8 C-3 8 -6 6 -6 2 Z M0 8 V11" />
        </g>
      </svg>

      <div className="route-comparison">
        <span className="route-comparison-efficient">
          <span aria-hidden="true" />
          ENERGY-EFFICIENT OPTION / INTENDED
        </span>
        <span className="route-comparison-alternate">
          <span aria-hidden="true" />
          ALTERNATE ROUTE
        </span>
      </div>

      <div className="route-inputs">
        <span>CURRENT ROAD CONDITIONS</span>
        <span>EXPECTED SOLAR GENERATION</span>
        <span>POSSIBLE-ROUTE ENERGY NEEDS</span>
        <span>CHARGING STATION AVAILABILITY</span>
      </div>
    </div>
  )
}

function AIIntelligence({ reducedMotion }) {
  return (
    <section
      className="ai-intelligence"
      id="ai-intelligence"
      aria-labelledby="ai-intelligence-title"
    >
      <motion.div
        className="ai-intelligence-heading"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reducedMotion ? 0 : 0.55 }}
      >
        <div>
          <p className="ai-intelligence-kicker">EV1 / AI INTELLIGENCE</p>
          <h2 id="ai-intelligence-title">
            Intelligence for <span>a more informed journey.</span>
          </h2>
        </div>
        <p className="ai-intelligence-intro">
          Planned AI-assisted concepts for energy awareness and route decisions.
          Both capabilities are under development.
        </p>
      </motion.div>

      <div className="ai-capabilities-heading">
        <span>PLANNED CAPABILITIES</span>
        <span>01 → 02 / RANGE ESTIMATE INFORMS ROUTING</span>
      </div>

      <div className="ai-intelligence-grid">
        {capabilities.map(({ number, title, description, benefit, status }, index) => (
          <motion.article
            className="ai-capability"
            key={title}
            initial={{
              opacity: 0,
              x: reducedMotion ? 0 : (index === 0 ? -14 : 14),
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: reducedMotion ? 0 : 0.55,
              delay: reducedMotion ? 0 : index * 0.09,
            }}
          >
            <div className="ai-capability-topline">
              <span>{number}</span>
              <span className="ai-capability-status">
                <span aria-hidden="true" />
                {status}
              </span>
            </div>

            <div className="ai-capability-visual" aria-hidden="true">
              {index === 0 ? <RangeEstimationDiagram /> : <AdaptiveRouteDiagram />}
            </div>

            <div className="ai-capability-copy">
              <h3>{title}</h3>
              <p>{description}</p>
              <p className="ai-capability-benefit">
                <span>INTENDED BENEFIT</span>
                {benefit}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="ai-intelligence-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <span>AI INTELLIGENCE / CONCEPT STUDY</span>
        <span>CAPABILITIES UNDER DEVELOPMENT</span>
      </motion.div>
    </section>
  )
}

export default AIIntelligence
