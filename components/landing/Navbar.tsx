import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import Link from 'next/link'

const SERVICES_DROPDOWN = [
  { label: 'Web Development', href: '#web-dev', description: 'Custom websites & web apps' },
  { label: 'Mobile Apps', href: '#mobile', description: 'iOS & Android development' },
  { label: 'UI/UX Design', href: '#design', description: 'Beautiful user experiences' },
  { label: 'Consulting', href: '#consulting', description: 'Strategic tech guidance' },
]

const NAV_ITEMS = [
  { label: 'Services', href: '#services', hasDropdown: true },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-white/70 backdrop-blur-xl shadow-lg border-b border-neutral-200/50'
          : 'bg-gradient-to-b from-white/80 to-transparent backdrop-blur-sm'
          }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="relative z-50 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-xl">N</span>
                </div>
                <h2 className="text-2xl font-bold font-heading tracking-tight bg-gradient-to-r from-brand-midnight to-brand-primary bg-clip-text text-transparent">
                  NEWTECH
                </h2>
              </motion.div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="group relative px-4 py-2 text-sm font-semibold text-neutral-700 hover:text-brand-primary transition-all duration-300 flex items-center gap-1"
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${activeDropdown === item.label ? 'rotate-180' : ''
                          }`}
                      />
                    )}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-primary to-brand-secondary transition-all duration-300 group-hover:w-full" />
                  </Link>

                  {/* Dropdown Menu */}
                  {item.hasDropdown && (
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-neutral-200/50 overflow-hidden"
                        >
                          <div className="p-2">
                            {SERVICES_DROPDOWN.map((service, idx) => (
                              <Link
                                key={service.label}
                                href={service.href}
                                className="block p-4 rounded-xl hover:bg-gradient-to-r hover:from-brand-primary/10 hover:to-brand-secondary/10 transition-all duration-300 group"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="w-2 h-2 rounded-full bg-brand-primary mt-2 group-hover:scale-150 transition-transform" />
                                  <div>
                                    <h4 className="font-semibold text-neutral-900 group-hover:text-brand-primary transition-colors">
                                      {service.label}
                                    </h4>
                                    <p className="text-xs text-neutral-600 mt-0.5">
                                      {service.description}
                                    </p>
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}

              <Link href="#contact" className="ml-4">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(21, 90, 218, 0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-sm font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                >
                  <span className="relative z-10">Get Started</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-secondary to-brand-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.button>
              </Link>
            </nav>

            {/* Mobile Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="lg:hidden relative z-50 p-2 rounded-xl hover:bg-neutral-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} className="text-neutral-800" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} className="text-neutral-800" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-40 w-full max-w-sm bg-white shadow-2xl lg:hidden overflow-y-auto"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            >
              <div className="pt-24 px-6 pb-8">
                <nav className="flex flex-col gap-2">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        className="block px-4 py-4 text-lg font-semibold text-neutral-900 hover:bg-gradient-to-r hover:from-brand-primary/10 hover:to-brand-secondary/10 rounded-xl transition-all"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>

                      {item.hasDropdown && (
                        <div className="ml-4 mt-2 space-y-1">
                          {SERVICES_DROPDOWN.map((service) => (
                            <Link
                              key={service.label}
                              href={service.href}
                              className="block px-4 py-2 text-sm text-neutral-600 hover:text-brand-primary hover:bg-neutral-50 rounded-lg transition-all"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {service.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-6"
                  >
                    <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                      <button className="w-full py-4 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all">
                        Get Started
                      </button>
                    </Link>
                  </motion.div>
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
