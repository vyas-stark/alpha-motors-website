import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import AIIntelligence from './AIIntelligence.jsx'
import SmartLoadMonitoring from './SmartLoadMonitoring.jsx'
import SolarAssistedMobility from './SolarAssistedMobility.jsx'
import V2VEnergyExchange from './V2VEnergyExchange.jsx'
import './TechnologyShowcase.css'

const technologyAreas = [
  {
    number: '01',
    title: 'AI intelligence',
    summary: 'Range estimation / Adaptive route planning',
    status: 'Planned capabilities',
    href: '#ai-intelligence',
  },
  {
    number: '02',
    title: 'Smart load monitoring',
    summary: 'Load awareness / Safer, more efficient operation',
    status: 'Under development',
    href: '#smart-load-monitoring',
  },
  {
    number: '03',
    title: 'Solar-assisted mobility',
    summary: 'Rooftop integration / Supplementary energy',
    status: 'Under development',
    href: '#solar-assisted-mobility',
  },
  {
    number: '04',
    title: 'V2V energy exchange',
    summary: 'Compatible vehicles / Planned payment or reward',
    status: 'Concept under development',
    href: '#v2v-energy-exchange',
  },
]

function TechnologyShowcase({ reducedMotion }) {
  return (
    <section
      className="technology-showcase"
      id="technology"
      aria-labelledby="technology-title"
    >
      <div className="technology-overview">
        <motion.div
          className="technology-overview-heading"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.65 }}
        >
          <div className="technology-overview-copy">
            <p className="technology-kicker">ALPHA MOTORS / EV1 TECHNOLOGY</p>
            <h2 id="technology-title">
              Intelligence in <span>motion.</span>
            </h2>
            <p className="technology-intro">
              Four developing ideas for clearer journeys, more informed operation
              and energy with greater purpose.
            </p>
          </div>

          <div className="technology-overview-aside">
            <div className="technology-orbit" aria-hidden="true">
              <span className="technology-orbit-ring technology-orbit-ring--outer" />
              <span className="technology-orbit-ring technology-orbit-ring--inner" />
              <span className="technology-orbit-core" />
              <span className="technology-orbit-label">EV1</span>
            </div>
            <p className="technology-development-status">
              <span aria-hidden="true" />
              CONCEPT SYSTEMS / UNDER DEVELOPMENT
            </p>
          </div>
        </motion.div>

        <nav className="technology-index" aria-label="Explore EV1 technologies">
          {technologyAreas.map(({ number, title, summary, status, href }, index) => (
            <motion.a
              className="technology-index-item"
              href={href}
              key={number}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : index * 0.07,
              }}
            >
              <span className="technology-index-topline">
                <span>{number} / 04</span>
                <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
              </span>
              <span className="technology-index-title">{title}</span>
              <span className="technology-index-summary">{summary}</span>
              <span className="technology-index-status">{status}</span>
            </motion.a>
          ))}
        </nav>
      </div>

      <AIIntelligence reducedMotion={reducedMotion} />
      <SmartLoadMonitoring reducedMotion={reducedMotion} />
      <SolarAssistedMobility reducedMotion={reducedMotion} />
      <V2VEnergyExchange reducedMotion={reducedMotion} />
    </section>
  )
}

export default TechnologyShowcase
