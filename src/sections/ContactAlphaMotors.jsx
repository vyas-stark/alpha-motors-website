import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import './ContactAlphaMotors.css'

const enquiryTypes = [
  'Business and industrial enquiries',
  'Technical collaboration',
  'Supplier and component enquiries',
  'General enquiries',
]

const previewNotice =
  'Frontend-only preview. Submissions are not connected, so no message is sent. A secure backend endpoint or approved form service is needed to activate this form.'

function ContactAlphaMotors({ reducedMotion }) {
  const [errors, setErrors] = useState({})
  const [formFeedback, setFormFeedback] = useState({
    message: previewNotice,
    type: 'info',
  })

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    let fieldIsValid = true

    if (name === 'fullName' || name === 'message') {
      fieldIsValid = Boolean(value.trim())
    } else if (name === 'email') {
      fieldIsValid = Boolean(value.trim()) && event.target.validity.valid
    } else if (name === 'enquiryCategory') {
      fieldIsValid = enquiryTypes.includes(value)
    }

    if (!fieldIsValid) return

    setErrors((currentErrors) => {
      if (!currentErrors[name]) return currentErrors

      const nextErrors = { ...currentErrors }
      delete nextErrors[name]
      return nextErrors
    })

    setFormFeedback((currentFeedback) => (
      currentFeedback.type === 'error'
        ? { message: previewNotice, type: 'info' }
        : currentFeedback
    ))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const fullName = String(formData.get('fullName') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const enquiryCategory = String(formData.get('enquiryCategory') || '')
    const message = String(formData.get('message') || '').trim()
    const emailField = form.elements.namedItem('email')
    const nextErrors = {}

    if (!fullName) {
      nextErrors.fullName = 'Enter your full name.'
    }

    if (!email) {
      nextErrors.email = 'Enter your email address.'
    } else if (emailField.validity.typeMismatch) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!enquiryTypes.includes(enquiryCategory)) {
      nextErrors.enquiryCategory = 'Choose an enquiry category.'
    }

    if (!message) {
      nextErrors.message = 'Enter a message.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setFormFeedback({
        message: 'Please correct the highlighted fields. No message was sent.',
        type: 'error',
      })

      const firstInvalidField = form.elements.namedItem(Object.keys(nextErrors)[0])
      if (typeof firstInvalidField?.focus === 'function') {
        firstInvalidField.focus()
      }
      return
    }

    setFormFeedback({
      message:
        'This form is not connected to a submission service. No message was sent. A secure backend endpoint or approved form service is needed to activate submissions.',
      type: 'info',
    })
  }

  return (
    <section
      className="contact-alpha"
      id="contact-alpha-motors"
      aria-labelledby="contact-alpha-title"
    >
      <motion.div
        className="contact-alpha-heading"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reducedMotion ? 0 : 0.55 }}
      >
        <div>
          <p className="contact-alpha-kicker">CONTACT ALPHA MOTORS</p>
          <h2 id="contact-alpha-title">
            Let&apos;s build the future <span>of mobility.</span>
          </h2>
        </div>
        <p className="contact-alpha-intro">
          For business enquiries, technical collaboration and discussions about
          our EV1 development, connect with Alpha Motors.
        </p>
      </motion.div>

      <div className="contact-alpha-layout">
        <motion.aside
          className="contact-alpha-categories"
          initial={{ opacity: 0, x: reducedMotion ? 0 : -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
          aria-label="Enquiry categories"
        >
          <div className="contact-category-heading">
            <span>01</span>
            <p>ENQUIRY ROUTING</p>
          </div>

          <p className="contact-category-intro">
            The form covers these four areas of enquiry.
          </p>

          <ol className="contact-category-list">
            {enquiryTypes.map((category, index) => (
              <li className="contact-category" key={category}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{category}</p>
              </li>
            ))}
          </ol>

          <p className="contact-category-note">
            <span aria-hidden="true" />
            FRONTEND PREVIEW / NOT CONNECTED
          </p>
        </motion.aside>

        <motion.div
          className="contact-alpha-form-wrap"
          initial={{ opacity: 0, x: reducedMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reducedMotion ? 0 : 0.55,
            delay: reducedMotion ? 0 : 0.08,
          }}
        >
          <div className="contact-form-heading">
            <span>02</span>
            <p>CONNECTION REQUEST</p>
          </div>

          <form
            className="contact-alpha-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="contact-form-row">
              <label className="contact-field" htmlFor="contact-full-name">
                <span className="contact-field-label">Full name</span>
                <input
                  id="contact-full-name"
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  placeholder="Your name"
                  maxLength="120"
                  required
                  aria-invalid={errors.fullName ? 'true' : undefined}
                  aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
                  onChange={handleFieldChange}
                />
                {errors.fullName && (
                  <span className="contact-field-error" id="contact-full-name-error">
                    {errors.fullName}
                  </span>
                )}
              </label>

              <label className="contact-field" htmlFor="contact-organisation">
                <span className="contact-field-label">
                  Organisation <em>Optional</em>
                </span>
                <input
                  id="contact-organisation"
                  type="text"
                  name="organisation"
                  autoComplete="organization"
                  placeholder="Company or organisation"
                  maxLength="160"
                  onChange={handleFieldChange}
                />
              </label>
            </div>

            <div className="contact-form-row">
              <label className="contact-field" htmlFor="contact-email">
                <span className="contact-field-label">Email address</span>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="name@organisation.com"
                  maxLength="254"
                  required
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  onChange={handleFieldChange}
                />
                {errors.email && (
                  <span className="contact-field-error" id="contact-email-error">
                    {errors.email}
                  </span>
                )}
              </label>

              <label className="contact-field" htmlFor="contact-enquiry-category">
                <span className="contact-field-label">Enquiry category</span>
                <select
                  id="contact-enquiry-category"
                  name="enquiryCategory"
                  defaultValue=""
                  required
                  aria-invalid={errors.enquiryCategory ? 'true' : undefined}
                  aria-describedby={
                    errors.enquiryCategory ? 'contact-enquiry-category-error' : undefined
                  }
                  onChange={handleFieldChange}
                >
                  <option value="" disabled>Select a category</option>
                  {enquiryTypes.map((category) => (
                    <option value={category} key={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.enquiryCategory && (
                  <span
                    className="contact-field-error"
                    id="contact-enquiry-category-error"
                  >
                    {errors.enquiryCategory}
                  </span>
                )}
              </label>
            </div>

            <label className="contact-field contact-form-message" htmlFor="contact-message">
              <span className="contact-field-label">Message</span>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                maxLength="2000"
                required
                placeholder="Tell us about your enquiry"
                aria-invalid={errors.message ? 'true' : undefined}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                onChange={handleFieldChange}
              />
              {errors.message && (
                <span className="contact-field-error" id="contact-message-error">
                  {errors.message}
                </span>
              )}
            </label>

            <div className="contact-form-actions">
              <p
                className={`contact-form-feedback contact-form-feedback--${formFeedback.type}`}
                role={formFeedback.type === 'error' ? 'alert' : 'status'}
                aria-live={formFeedback.type === 'error' ? 'assertive' : 'polite'}
              >
                {formFeedback.message}
              </p>
              <motion.button
                type="submit"
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
              >
                Submit enquiry
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>

      <motion.div
        className="contact-alpha-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <span>ALPHA MOTORS / CONTACT</span>
        <span>EV1 / FUTURE OPPORTUNITIES</span>
      </motion.div>
    </section>
  )
}

export default ContactAlphaMotors
