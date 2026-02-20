import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createContactSchema } from '../../schemas/contactForm'
import { AccessibleLoader } from '../accessibility'

export function ContactForm({ simpleLanguage }) {
  const [submitted, setSubmitted] = useState(false)
  const schema = createContactSchema(simpleLanguage)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setFocus,
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onSubmit',
  })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 600))
    setSubmitted(true)
    reset()
  }

  const onError = (validationErrors) => {
    const firstError = Object.keys(validationErrors)[0]
    if (firstError) setFocus(firstError)
  }

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">{simpleLanguage ? 'Contact Us' : 'Get in Touch'}</h2>
      <AccessibleLoader
        loading={isSubmitting}
        label={simpleLanguage ? 'Sending...' : 'Sending your message...'}
        className="form-loader"
      />
      {submitted && (
        <p role="status" className="form-success" aria-live="polite">
          {simpleLanguage ? 'Thanks! Your message was received. (Demo only - nothing was sent.)' : 'Thank you for your message! (This is a demo - no data was sent.)'}
        </p>
      )}
      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="form-errors"
          aria-live="assertive"
          aria-atomic="true"
        >
          <p>{simpleLanguage ? 'Fix these:' : 'Please fix the following errors:'}</p>
          <ul>
            {Object.entries(errors).map(([field, err]) => (
              <li key={field}>
                <button
                  type="button"
                  className="form-error-link"
                  onClick={() => setFocus(field)}
                >
                  {err?.message}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <form
        className="contact-form"
        onSubmit={handleSubmit(onSubmit, onError)}
        aria-describedby="form-instructions"
        noValidate
      >
        <p id="form-instructions" className="form-instructions">
          {simpleLanguage ? 'Fill in all the boxes. The ones with * are required.' : 'All fields marked with an asterisk (*) are required.'}
        </p>
        <div className="form-group">
          <label htmlFor="name">
            Name <span className="required" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
          {errors.name && (
            <span id="name-error" className="field-error" role="alert">
              {errors.name.message}
            </span>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="email">
            Email <span className="required" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          {errors.email && (
            <span id="email-error" className="field-error" role="alert">
              {errors.email.message}
            </span>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="message">
            Message <span className="required" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
            {...register('message')}
          />
          {errors.message && (
            <span id="message-error" className="field-error" role="alert">
              {errors.message.message}
            </span>
          )}
        </div>
        <button type="submit" className="submit-btn" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? (simpleLanguage ? 'Sending...' : 'Sending...') : (simpleLanguage ? 'Send' : 'Send Message')}
        </button>
      </form>
    </section>
  )
}
