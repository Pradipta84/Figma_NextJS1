import { z } from 'zod'

export const newsletterSchema = z.object({
    email: z.string().email({ message: 'Please enter a valid email address' }),
})

export const contactSchema = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
    email: z.string().email({ message: 'Please enter a valid email address' }),
    phone: z.string().min(10, { message: 'Phone number must be at least 10 digits' }),
})

export type NewsletterFormValues = z.infer<typeof newsletterSchema>
export type ContactFormValues = z.infer<typeof contactSchema>
