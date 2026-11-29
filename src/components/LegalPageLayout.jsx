import { HiArrowLeft, HiMail } from 'react-icons/hi'

export default function LegalPageLayout({ title, intro, sections }) {
  return (
    <div className="privacy-page min-h-screen px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <header className="max-w-4xl mx-auto flex items-center justify-between gap-4 mb-10 sm:mb-14">
        <a href={import.meta.env.BASE_URL} aria-label="ScrytechAI home">
          <img
            src={`${import.meta.env.BASE_URL}brand/logo-horizontal.png`}
            alt="ScrytechAI"
            className="h-10 sm:h-12 w-auto max-w-[190px] object-contain"
          />
        </a>
        <a
          href={import.meta.env.BASE_URL}
          className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
        >
          <HiArrowLeft size={16} aria-hidden="true" />
          Back to website
        </a>
      </header>

      <main className="max-w-4xl mx-auto">
        <div className="mb-8 sm:mb-10">
          <span className="section-tag mb-4 inline-flex">Legal</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-3">
            {title}
          </h1>
          <p className="text-white/60 text-sm">Last updated: November 29, 2026</p>
        </div>

        <div className="privacy-content glass-card p-5 sm:p-8 lg:p-10">
          <p className="text-white/75 leading-relaxed mb-8">{intro}</p>

          <div className="space-y-8 sm:space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg sm:text-xl font-semibold text-white mb-3">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-white/70 leading-relaxed mb-3 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="brand-divider my-8 sm:my-10" />
          <a
            href="mailto:scrytechai@gmail.com"
            className="inline-flex items-center gap-2 text-brand-blue hover:text-brand-blue-light font-medium transition-colors"
          >
            <HiMail size={18} aria-hidden="true" />
            Questions? Contact ScrytechAI
          </a>
        </div>

        <p className="text-white/45 text-xs text-center mt-8">
          ScrytechAI · Pune, Maharashtra, India
        </p>
      </main>
    </div>
  )
}
