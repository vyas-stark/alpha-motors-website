import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './EV1Unveiling.css'

gsap.registerPlugin(ScrollTrigger)

function EV1Unveiling({ reducedMotion }) {
  const sectionRef = useRef(null)
  const coverRef = useRef(null)
  const lightRef = useRef(null)
  const revealCaptionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return undefined

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      })

      timeline
        .to(
          coverRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.82, ease: 'none' },
          0.04,
        )
        .fromTo(
          lightRef.current,
          { opacity: 0.12, xPercent: -14, scale: 0.92 },
          { opacity: 0.72, xPercent: 18, scale: 1.08, duration: 0.9, ease: 'none' },
          0.1,
        )
        .fromTo(
          revealCaptionRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.18, ease: 'none' },
          0.78,
        )
    }, section)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <section
      className={`ev1-unveiling${reducedMotion ? ' ev1-unveiling--static' : ''}`}
      id="unveiling"
      ref={sectionRef}
      aria-labelledby="unveiling-title"
    >
      <div className="unveiling-pin">
        <div className="unveiling-topline">
          <span>ALPHA MOTORS <span className="unveiling-separator">/</span> EV1</span>
          <span className="unveiling-scroll-prompt">
            {reducedMotion ? 'EV1 CONCEPT / REVEALED' : 'SCROLL TO UNVEIL'}
          </span>
        </div>

        <div className="unveiling-heading">
          <p className="unveiling-kicker">The moment is almost here</p>
          <h2 id="unveiling-title">MEET THE <span>EV1.</span></h2>
        </div>

        <div className="unveiling-stage">
          <div className="unveiling-light" ref={lightRef} aria-hidden="true" />
          <div className="unveiling-artwork">
            <picture className="unveiling-image unveiling-image--concept">
              <source
                media="(max-width: 760px)"
                srcSet="/images/vehicles/EV1_Uncovered_Mobile.png"
                width="1122"
                height="1402"
              />
              <img
                src="/images/vehicles/EV1_Uncovered_Desktop.png"
                alt="Uncovered Alpha Motors EV1 electric utility vehicle concept in a showroom"
                width="1122"
                height="1402"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <picture className="unveiling-image unveiling-image--cover">
              <source
                media="(max-width: 760px)"
                srcSet="/images/vehicles/EV1_Covered_Mobile.png"
                width="1122"
                height="1402"
              />
              <img
                src="/images/vehicles/EV1_Covered_Desktop.png"
                alt=""
                aria-hidden="true"
                width="1672"
                height="941"
                loading="lazy"
                decoding="async"
                ref={coverRef}
              />
            </picture>
            <div className="unveiling-vignette" aria-hidden="true" />
          </div>
          <div className="unveiling-reveal-caption" ref={revealCaptionRef}>
            <span>EV1 CONCEPT</span>
            <span>THE FUTURE, REVEALED</span>
          </div>
        </div>

        <div className="unveiling-bottomline">
          <span>{reducedMotion ? 'EV1 CONCEPT / REVEALED' : 'SCROLL TO EXPERIENCE THE REVEAL'}</span>
          <span className="unveiling-progress-label">A NEW KIND OF ELECTRIC</span>
        </div>
      </div>
    </section>
  )
}

export default EV1Unveiling
