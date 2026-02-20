export function About({ simpleLanguage }) {
  return (
    <section id="about" aria-labelledby="about-heading">
      <h2 id="about-heading">{simpleLanguage ? 'What We Do' : 'Our Commitment'}</h2>
      <p className="about-text">
        {simpleLanguage ? (
          <>
            We want everyone to use this site. That includes people who cannot see well,
            cannot hear well, have trouble moving, or think differently. We follow rules
            that make the web easier for everyone.
          </>
        ) : (
          <>
            We believe the web should be accessible to everyone—people who are blind
            or have low vision, deaf or hard of hearing, have motor disabilities,
            cognitive differences, or any other condition. This site follows{' '}
            <abbr title="Web Content Accessibility Guidelines">WCAG</abbr> 2.1
            Level AA standards and strives for AAA where possible.
          </>
        )}
      </p>
    </section>
  )
}
