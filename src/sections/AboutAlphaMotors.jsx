import { motion } from 'framer-motion'
import './AboutAlphaMotors.css'

const approachAreas = [
  {
    number: '01',
    title: 'Intelligent vehicle systems',
    description: 'Exploring systems intended to make journeys more informed.',
  },
  {
    number: '02',
    title: 'Energy-aware mobility',
    description: 'Considering energy use and availability in commercial mobility.',
  },
  {
    number: '03',
    title: 'Smart load monitoring',
    description: 'Developing load awareness to support considered vehicle operation.',
  },
  {
    number: '04',
    title: 'Solar-assisted energy',
    description: 'Exploring rooftop solar as a supplementary energy concept.',
  },
  {
    number: '05',
    title: 'Vehicle-to-vehicle energy exchange',
    description: 'A planned concept for energy sharing between compatible EVs.',
  },
]

function AboutAlphaMotors({ reducedMotion }) {
  return (
    <section
      className="about-alpha"
      id="about-alpha-motors"
      aria-labelledby="about-alpha-title"
    >
      <motion.div
        className="about-alpha-masthead"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reducedMotion ? 0 : 0.55 }}
      >
        <div className="about-alpha-heading">
          <p className="about-alpha-kicker">ABOUT ALPHA MOTORS</p>
          <h2 id="about-alpha-title">
            Intelligent commercial mobility, <span>built with purpose.</span>
          </h2>
        </div>

        <div className="about-alpha-introduction">
          <img
            className="about-alpha-logo"
            src="/images/branding/alpha-logo.png"
            alt="Alpha Motors"
            loading="lazy"
            decoding="async"
          />
          <p>
            Alpha Motors is an automotive innovation initiative focused on
            developing intelligent electric commercial mobility solutions.
          </p>
        </div>
      </motion.div>

      <motion.figure
        className="about-alpha-visual"
        initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.99 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.7 }}
        aria-labelledby="about-alpha-visual-caption"
      >
        <div className="about-alpha-visual-grid" aria-hidden="true" />
        <picture className="about-alpha-vehicle-picture">
          <source
            media="(max-width: 760px)"
            srcSet="/images/vehicles/EV1_Uncovered_Mobile.png"
          />
          <img
            src="/images/vehicles/ev1-concept.png"
            alt="Alpha Motors EV1 electric commercial vehicle concept in a dark studio"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="about-alpha-visual-wash" aria-hidden="true" />

        <div className="about-alpha-visual-index" aria-hidden="true">
          <span>ALPHA MOTORS / EV1</span>
          <span>CONCEPT IN DEVELOPMENT</span>
        </div>

        <figcaption
          className="about-alpha-visual-caption"
          id="about-alpha-visual-caption"
        >
          <span>ELECTRIC COMMERCIAL VEHICLE CONCEPT</span>
          <span>PROTOTYPE DEVELOPMENT / UNDERWAY</span>
        </figcaption>
      </motion.figure>

      <div className="about-alpha-story">
        <motion.article
          className="about-alpha-vision"
          initial={{ opacity: 0, x: reducedMotion ? 0 : -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <p className="about-alpha-section-label">
            <span>01</span> OUR VISION
          </p>
          <h3>
            A smarter, more energy-aware and sustainable future for commercial
            transportation.
          </h3>
          <p className="about-alpha-vision-note">
            We see intelligent electric mobility as an opportunity to rethink
            how commercial vehicles support the journeys and work around them.
          </p>
        </motion.article>

        <div className="about-alpha-approach">
          <div className="about-alpha-approach-heading">
            <p className="about-alpha-section-label">
              <span>02</span> OUR APPROACH
            </p>
            <p>
              Five connected areas guide our exploration. These concepts are
              planned or under development.
            </p>
          </div>

          <ol className="about-alpha-focus-list">
            {approachAreas.map(({ number, title, description }, index) => (
              <motion.li
                className="about-alpha-focus-item"
                key={number}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  delay: reducedMotion ? 0 : index * 0.05,
                }}
              >
                <span className="about-alpha-focus-number">{number}</span>
                <h4>{title}</h4>
                <p>{description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>

      <motion.article
        className="about-alpha-development"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: reducedMotion ? 0 : 0.5 }}
      >
        <div className="about-alpha-development-heading">
          <p className="about-alpha-section-label">
            <span>03</span> EV1 DEVELOPMENT
          </p>
          <h3>EV1</h3>
        </div>
        <p className="about-alpha-development-copy">
          EV1 is our electric commercial vehicle concept under development.
          Prototype development is underway.
        </p>
        <p className="about-alpha-status">
          <span aria-hidden="true" />
          CONCEPT / PROTOTYPE DEVELOPMENT UNDERWAY
        </p>
      </motion.article>

      <motion.div
        className="about-alpha-statement"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.55 }}
        transition={{ duration: reducedMotion ? 0 : 0.5 }}
      >
        <p className="about-alpha-statement-label">
          ALPHA MOTORS / THE ROAD AHEAD
        </p>
        <h3>
          The future of commercial mobility is <span>intelligent.</span>
        </h3>
        <p className="about-alpha-statement-note">
          Thoughtfully developed for a more informed way forward.
        </p>
      </motion.div>

      <div className="about-alpha-footer">
        <span>ALPHA MOTORS</span>
        <span>INTELLIGENT / ENERGY-AWARE / ELECTRIC</span>
      </div>
    </section>
  )
}

export default AboutAlphaMotors
