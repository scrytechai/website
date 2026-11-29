import { HiMail, HiLocationMarker, HiGlobe } from 'react-icons/hi'
import {
  FaLinkedin, FaTwitter, FaGithub, FaInstagram,
} from 'react-icons/fa'

const footerLinks = {
  Services: [
    { label: 'Mobile Development', href: '#services' },
    { label: 'Web Platforms', href: '#services' },
    { label: 'Backend Systems', href: '#services' },
    { label: 'AI & Agentic Solutions', href: '#services' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'AI Transformation Edge', href: '#ai-edge' },
    { label: 'Agentic Way of Working', href: '#agentic' },
    { label: 'Why ScrytechAI', href: '#why-us' },
  ],
  'Engagement': [
    { label: 'Project-Based', href: '#why-us' },
    { label: 'Dedicated Team', href: '#why-us' },
    { label: 'AI Consulting', href: '#why-us' },
    { label: 'Contact Us', href: '#contact' },
  ],
}

const socials = [
  { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
]

export default function Footer() {
  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    }
  }

  return (
    <footer className="site-footer relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0e2841, #143753 55%, #102b45)', borderTop: '1px solid rgba(75,123,245,0.22)' }}>
      {/* Gradient top — decorative */}
      <div className="absolute top-0 left-0 right-0 h-px" aria-hidden="true"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(34,83,210,0.5), rgba(240,156,36,0.5), transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12 mb-12 sm:mb-16">
          {/* Brand column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            {/* Logo */}
            <div className="mb-5 sm:mb-6">
              <img
                src={`${import.meta.env.BASE_URL}brand/image2.png`}
                alt="ScrytechAI"
                className="h-24 sm:h-28 w-auto max-w-[220px] object-contain object-left"
              />
            </div>

            <p className="text-white/55 text-sm leading-relaxed mb-5 sm:mb-6 max-w-sm">
              Empowering businesses with intelligent, AI-driven digital solutions.
              Intelligent. Scalable. Future-Ready.
            </p>

            {/* Contact snippets */}
            <address className="not-italic space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
              {[
                { icon: HiMail, text: 'scrytechai@gmail.com', href: 'mailto:scrytechai@gmail.com' },
                { icon: HiGlobe, text: 'scrytechai.com', href: 'https://scrytechai.com' },
                { icon: HiLocationMarker, text: 'Pune, Maharashtra, India', href: null },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-2.5">
                  <item.icon size={14} className="text-brand-blue/60 flex-shrink-0" aria-hidden="true" />
                  {item.href
                    ? <a href={item.href} className="text-white/55 hover:text-white/75 transition-colors text-sm">{item.text}</a>
                    : <span className="text-white/55 text-sm">{item.text}</span>
                  }
                </div>
              ))}
            </address>

            {/* Socials */}
            <div className="flex items-center gap-2.5 sm:gap-3" role="list" aria-label="Social media links">
              {socials.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={`ScrytechAI on ${social.label}`}
                  role="listitem"
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/50 hover:text-white transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(34,83,210,0.4)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
                >
                  <social.icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer nav links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <nav key={category} aria-label={`${category} links`}>
              <h3 className="text-white font-semibold text-sm mb-4 sm:mb-5 tracking-wide">{category}</h3>
              <ul className="space-y-2.5 sm:space-y-3 list-none">
                {links.map(link => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleScroll(link.href)}
                      className="text-white/55 hover:text-white/80 text-sm transition-colors duration-200 text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="brand-divider mb-6 sm:mb-8" aria-hidden="true" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © 2026 ScrytechAI. All rights reserved. Founded in Pune, India.
          </p>
          <nav aria-label="Legal links">
            <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 list-none">
              {[
                { label: 'Privacy Policy', page: 'privacy-policy' },
                { label: 'Terms of Service', page: 'terms-of-service' },
                { label: 'Cookie Policy', page: 'cookie-policy' },
              ].map(item => (
                <li key={item}>
                  <a
                    href={`${import.meta.env.BASE_URL}?page=${item.page}`}
                    className="text-white/35 hover:text-white/60 text-xs transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
