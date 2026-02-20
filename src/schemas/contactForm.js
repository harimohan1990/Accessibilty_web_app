import { z } from 'zod'

export function createContactSchema(simpleLanguage) {
  return z.object({
    name: z.string().min(1, simpleLanguage ? 'Enter your name.' : 'Name is required.'),
    email: z
      .string()
      .min(1, simpleLanguage ? 'Enter your email.' : 'Email is required.')
      .email(simpleLanguage ? 'Enter a valid email.' : 'Please enter a valid email address.'),
    message: z.string().min(1, simpleLanguage ? 'Enter a message.' : 'Message is required.'),
  })
}
