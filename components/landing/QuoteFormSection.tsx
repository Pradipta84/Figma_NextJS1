import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Phone, Mail, User } from 'lucide-react'
import { useState } from 'react'

import { contactSchema, type ContactFormValues } from '../../lib/schemas'

const QuoteFormSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log(data)
    setIsSubmitted(true)
    reset()
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section className="w-full py-24 bg-white relative overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-20 relative z-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-brand-midnight mb-6 font-heading leading-tight">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-neutral-600 mb-10 leading-relaxed max-w-lg">
              Get in touch with us today and let's build something amazing together.
              Fill out the form and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-6 max-w-md">
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 font-medium">Call Us</p>
                  <p className="font-bold text-brand-midnight text-lg">+1 (555) 000-0000</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 font-medium">Email Us</p>
                  <p className="font-bold text-brand-midnight text-lg">hello@newtech.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-neutral-100 relative"
          >
            {isSubmitted ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm rounded-3xl z-20 text-center p-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6"
                >
                  <CheckCircle2 size={40} />
                </motion.div>
                <h3 className="text-2xl font-bold text-brand-midnight mb-2">Message Sent!</h3>
                <p className="text-neutral-600">We'll be in touch shortly.</p>
              </div>
            ) : null}

            <h3 className="text-2xl font-bold text-brand-midnight mb-8">Request a Quote</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                  <input
                    {...register('name')}
                    type="text"
                    placeholder="Your name"
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border bg-neutral-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-brand-primary/20 ${errors.name ? 'border-red-500' : 'border-neutral-200 focus:border-brand-primary'
                      }`}
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="your.email@example.com"
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border bg-neutral-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-brand-primary/20 ${errors.email ? 'border-red-500' : 'border-neutral-200 focus:border-brand-primary'
                      }`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                  <input
                    {...register('phone')}
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border bg-neutral-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-brand-primary/20 ${errors.phone ? 'border-red-500' : 'border-neutral-200 focus:border-brand-primary'
                      }`}
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold hover:bg-brand-secondary transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="animate-spin">⟳</span>
                  ) : (
                    <>
                      Submit Request <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-center text-neutral-500 mt-4">
                By submitting this form you agree to our{' '}
                <a href="#" className="text-brand-primary hover:underline">Terms of Service</a> and{' '}
                <a href="#" className="text-brand-primary hover:underline">Privacy Policy</a>.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default QuoteFormSection
