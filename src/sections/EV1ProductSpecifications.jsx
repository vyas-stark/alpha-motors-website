import { motion } from 'framer-motion'
import './EV1ProductSpecifications.css'

const conceptDirections = [
  { label: 'Powertrain', value: 'All-electric concept', status: 'Concept direction' },
  { label: 'Solar energy', value: 'Supplementary rooftop solar', status: 'Under development' },
  { label: 'Intelligent systems', value: 'AI and smart load monitoring', status: 'Under development' },
  { label: 'Energy exchange', value: 'Vehicle-to-vehicle', status: 'Under development' },
]

const productionSpecifications = [
  { label: 'Battery capacity', value: 'TO BE ANNOUNCED' },
  { label: 'Driving range', value: 'TO BE ANNOUNCED' },
  { label: 'Motor output', value: 'TO BE ANNOUNCED' },
  { label: 'Payload capacity', value: 'TO BE ANNOUNCED' },
  { label: 'Charging time', value: 'TO BE ANNOUNCED' },
  { label: 'Drive configuration', value: 'TO BE ANNOUNCED' },
]

function EV1ProductSpecifications({ reducedMotion }) {
  return (
    <section
      className="ev1-product-specifications"
      id="ev1-product-specifications"
      aria-labelledby="product-specifications-title"
    >
      <motion.div
        className="product-specifications-heading"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reducedMotion ? 0 : 0.55 }}
      >
        <div>
          <p className="product-specifications-kicker">EV1 / TECHNICAL OVERVIEW</p>
          <h2 id="product-specifications-title">
            A concept taking <span>shape.</span>
          </h2>
        </div>
        <p className="product-specifications-status">
          <span aria-hidden="true" />
          CONCEPT UNDER DEVELOPMENT
        </p>
      </motion.div>

      <div className="product-specifications-layout">
        <motion.figure
          className="product-specifications-visual"
          initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.7 }}
        >
          <picture className="product-specifications-image">
            <source
              media="(max-width: 760px)"
              srcSet="/images/vehicles/EV1_Uncovered_Mobile.png"
              width="1122"
              height="1402"
            />
            <img
              src="/images/vehicles/EV1_Uncovered_Desktop.png"
              alt="Uncovered Alpha Motors EV1 electric utility vehicle concept"
              width="1122"
              height="1402"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div className="product-specifications-image-grid" aria-hidden="true" />
          <figcaption className="product-specifications-image-caption">
            <span>ALPHA MOTORS <span>/</span> EV1</span>
            <span>CONCEPT STUDY / 01</span>
          </figcaption>
        </motion.figure>

        <div className="product-specifications-content">
          <div className="concept-directions">
            <div className="specification-column-heading">
              <span>01</span>
              <h3>Concept direction</h3>
              <span className="specification-heading-status">IN DEVELOPMENT</span>
            </div>

            <div className="concept-directions-grid">
              {conceptDirections.map(({ label, value, status }, index) => (
              <motion.article
                className="concept-direction-card"
                key={label}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  delay: reducedMotion ? 0 : index * 0.06,
                }}
              >
                <div className="concept-direction-label">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{label}</p>
                </div>
                <h4>{value}</h4>
                <span className="concept-direction-status">{status}</span>
              </motion.article>
            ))}
            </div>
          </div>

          <div className="production-specifications">
            <div className="specification-column-heading">
              <span>02</span>
              <h3>Production specifications</h3>
              <span className="specification-heading-status specification-heading-status--pending">
                PENDING
              </span>
            </div>

            <div className="production-specifications-grid">
              {productionSpecifications.map(({ label, value }, index) => (
                <motion.article
                  className="production-specification-card"
                  key={label}
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.4,
                    delay: reducedMotion ? 0 : index * 0.045,
                  }}
                >
                  <p>{label}</p>
                  <h4>{value}</h4>
                  <span className="tba-rule" aria-hidden="true" />
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.p
        className="product-specifications-note"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <span>DEVELOPMENT STATUS</span>
        The EV1 is a concept currently under development. Final production specifications will be announced closer to launch.
      </motion.p>
    </section>
  )
}

export default EV1ProductSpecifications
