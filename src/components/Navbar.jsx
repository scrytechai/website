import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { HiMoon, HiSun } from 'react-icons/hi2'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'AI Edge', href: '#ai-edge' },
  { label: 'Agentic', href: '#agentic' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]

function ThemeToggle({ theme, themeMode, onThemeChange }) {
  const nextMode = theme === 'day' ? 'night' : 'day'
  const ThemeIcon = theme === 'day' ? HiSun : HiMoon
  const currentLabel = theme === 'day' ? 'day' : 'night'
  const nextLabel = nextMode === 'day' ? 'day' : 'night'
  const modeDescription = themeMode === 'auto' ? 'automatic' : 'manual'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => onThemeChange(nextMode)}
      aria-label={`Current theme: ${currentLabel} (${modeDescription}). Switch to ${nextLabel} mode.`}
      title={`Switch to ${nextLabel} mode`}
    >
      <ThemeIcon size={20} aria-hidden="true" />
    </button>
  )
}

export default function Navbar({ theme, themeMode, onThemeChange }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Intersection Observer for active nav item
  useEffect(() => {
    const sections = navItems.map(i => document.querySelector(i.href))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection('#' + entry.target.id)
        })
      },
      { threshold: 0.35 }
    )
    sections.forEach(s => s && observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Close menu on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNavClick = useCallback((href) => {
    setMobileOpen(false)
    setTimeout(() => {
      const el = document.querySelector(href)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        el.setAttribute('tabindex', '-1')
        el.focus({ preventScroll: true })
      }
    }, 100)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#102b45]/90 backdrop-blur-2xl border-b border-white/[0.12] shadow-[0_4px_32px_rgba(0,0,0,0.32)]'
            : 'bg-transparent'
        }`}
      >
        <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[72px]">

            {/* Logo */}
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}
              aria-label="ScrytechAI — go to homepage"
              className="flex items-center gap-2 sm:gap-3 group flex-shrink-0"
            >
              <img
                src={`${import.meta.env.BASE_URL}brand/logo-horizontal.png`}
                alt="ScrytechAI"
                className="h-12 sm:h-14 w-auto max-w-[230px] sm:max-w-[270px] object-contain"
              />
            </a>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-0.5 list-none" role="list">
              {navItems.map((item) => {
                const isActive = activeSection === item.href
                return (
                  <li key={item.label}>
                    <button
                      onClick={() => handleNavClick(item.href)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`px-3 lg:px-4 py-2 rounded-xl transition-all duration-200 text-sm font-medium
                        ${isActive
                          ? 'text-white bg-white/[0.08]'
                          : 'text-white/65 hover:text-white hover:bg-white/[0.05]'
                        }`}
                    >
                      {item.label}
                    </button>
                  </li>
                )
              })}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden lg:flex flex-shrink-0 items-center gap-3">
              <ThemeToggle theme={theme} themeMode={themeMode} onThemeChange={onThemeChange} />
              <button
                onClick={() => handleNavClick('#contact')}
                className="btn-primary text-sm py-2.5 px-5"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle theme={theme} themeMode={themeMode} onThemeChange={onThemeChange} />
              <button
                ref={toggleRef}
                onClick={() => setMobileOpen(o => !o)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-menu"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="flex items-center justify-center w-11 h-11 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.08] transition-all"
              >
                {mobileOpen
                  ? <HiX size={22} aria-hidden="true" />
                  : <HiMenuAlt3 size={22} aria-hidden="true" />
                }
              </button>
            </div>

          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="site-mobile-menu fixed top-16 sm:top-[72px] left-0 right-0 z-40 overflow-hidden lg:hidden"
            style={{ background: 'rgba(16,43,69,0.97)', backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(255,255,255,0.12)' }}
          >
            <nav aria-label="Mobile navigation">
              <ul className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1 list-none" role="list">
                {navItems.map((item, i) => {
                  const isActive = activeSection === item.href
                  return (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <button
                        onClick={() => handleNavClick(item.href)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-all font-medium text-base
                          ${isActive ? 'text-white bg-white/[0.08]' : 'text-white/65 hover:text-white hover:bg-white/[0.05]'}`}
                      >
                        {item.label}
                      </button>
                    </motion.li>
                  )
                })}
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.28 }}
                  className="mt-3 pt-3 border-t border-white/[0.08]"
                >
                  <button
                    onClick={() => handleNavClick('#contact')}
                    className="btn-primary w-full justify-center text-sm py-3"
                  >
                    Get Started
                  </button>
                </motion.li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click-outside backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  )
}
