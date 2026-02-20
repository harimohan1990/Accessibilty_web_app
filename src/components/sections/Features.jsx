import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FEATURES, BENEFITS } from '../../constants'

export function Features({ simpleLanguage, announce }) {
  const sectionTitle = simpleLanguage ? 'What This Site Can Do' : 'Accessibility Features'
  const featureCount = FEATURES.length
  const announcedRef = useRef(false)

  useEffect(() => {
    if (announce && !announcedRef.current) {
      announcedRef.current = true
      announce(
        simpleLanguage
          ? `${sectionTitle}. ${featureCount} features. Each feature is listed below.`
          : `${sectionTitle} section. ${featureCount} features available. Each feature is listed below with a clear description.`
      )
    }
  }, [announce, sectionTitle, featureCount, simpleLanguage])

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      aria-describedby="features-intro"
      role="region"
    >
      <h2 id="features-heading">{sectionTitle}</h2>
      <p id="features-intro" className="visually-hidden">
        {featureCount} features available. Each feature is listed below with a clear description.
      </p>
      <div className="features-grid" role="list" aria-label={`${sectionTitle} list`}>
        {FEATURES.map((feature, i) => {
          const description = simpleLanguage ? feature.simple : feature.description
          const headingId = `feature-heading-${i}`
          const descId = `feature-desc-${i}`

          return (
            <motion.article
              key={feature.title}
              className="feature-card"
              role="listitem"
              aria-labelledby={headingId}
              aria-describedby={descId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3 id={headingId}>{feature.title}</h3>
              <p id={descId}>{description}</p>
            </motion.article>
          )
        })}
      </div>
      <div className="features-benefits" role="complementary" aria-labelledby="benefits-heading">
        <h3 id="benefits-heading" className="benefits-heading">
          {simpleLanguage ? 'Why This Helps' : 'Benefits of These Features'}
        </h3>
        <ul className="benefits-list">
          {(simpleLanguage ? BENEFITS.simple : BENEFITS.full).map((benefit, i) => (
            <li key={i}>{benefit}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
