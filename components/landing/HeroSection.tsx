import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

import { newsletterSchema, type NewsletterFormValues } from '../../lib/schemas'

const HeroSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
  })

  const onSubmit = async (data: NewsletterFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log(data)
    setIsSubmitted(true)
    reset()
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="w-full lg:pr-12">
            <motion.h1
              className="text-5xl md:text-7xl font-bold text-brand-midnight mb-6 leading-tight font-heading"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              Transform Your Digital Presence
            </motion.h1>

            <motion.p
              className="text-xl text-neutral-600 mb-10 leading-relaxed"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We build premium digital experiences that engage, convert, and inspire.
              Join hundreds of satisfied clients who have elevated their brand.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-lg relative">
                <div className="relative group">
                  {/* RGB Glow Effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-tilt"></div>

                  {/* Border Container */}
                  <div className="relative p-[3px] rounded-full overflow-hidden bg-white">
                    {/* Spinning RGB Gradient */}
                    <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#ff0000,#ffff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)] animate-[spin_2s_linear_infinite]" />

                    {/* Input Wrapper */}
                    <div className="relative flex items-center bg-white rounded-full w-full">
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="Enter your email address"
                        className={`w-full px-8 py-5 rounded-full bg-transparent border-0 focus:ring-0 text-neutral-600 placeholder:text-neutral-400 text-lg ${errors.email ? 'placeholder:text-red-400' : ''}`}
                      />
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="absolute right-2.5 top-2.5 bottom-2.5 bg-brand-primary text-white px-8 rounded-full font-bold hover:bg-brand-secondary transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/25 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2 group z-10"
                      >
                        {isSubmitting ? (
                          <span className="animate-spin">⟳</span>
                        ) : (
                          <>
                            Start <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm mt-2 text-left pl-6 absolute -bottom-6">
                    {errors.email.message}
                  </p>
                )}
                {isSubmitted && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-green-600 text-sm mt-2 text-left pl-6 absolute -bottom-6 flex items-center gap-1"
                  >
                    <CheckCircle2 size={14} /> Thanks for subscribing!
                  </motion.p>
                )}
              </form>

              <div className="mt-12 flex items-center gap-4 text-sm text-neutral-500">
                <div className="flex -space-x-4">
                  {[
                    '/Honda-Logo-svg-1@2x.png',
                    '/Hero-MotoCorp-svg-1@2x.png',
                    '/TVS-Motor-Company-Logo-1@2x.png'
                  ].map((logo, i) => (
                    <div key={i} className="w-14 h-14 rounded-full bg-white border-4 border-white shadow-sm ring-1 ring-black/5 overflow-hidden relative flex items-center justify-center z-10 hover:z-20 transition-all hover:scale-110">
                      <Image
                        src={logo}
                        alt="Trusted Partner"
                        fill
                        className="object-contain p-2.5"
                      />
                    </div>
                  ))}
                </div>
                <p className="font-medium">Trusted by 500+ companies worldwide</p>
              </div>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative z-10 rounded-3xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 p-[3px] overflow-hidden bg-white">
              {/* Spinning Border */}
              <div
                className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#ff0000,#ffff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)] animate-spin"
                style={{ animationDuration: '4s' }}
              />

              {/* Image Wrapper */}
              <div className="relative h-full w-full rounded-[20px] overflow-hidden bg-white">
                <Image
                  src="/Hero-Image@2x.png"
                  alt="Digital Experience"
                  width={800}
                  height={600}
                  className="w-full h-auto max-h-[550px] object-cover"
                  priority
                />
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-3xl" />
      </div>
    </section>
  )
}

export default HeroSection
