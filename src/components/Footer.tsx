import { ArrowUpRight, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onRequestDemo: () => void;
}

const MENU_LINKS = [
  { label: 'Platform Overview', href: '#platform' },
  { label: 'School Modules', href: '#modules' },
  { label: 'Annual Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Live Social Feeds', href: '#community-feeds' },
  { label: 'FAQ', href: '#faq' },
];

const SOCIAL_CHANNELS = [
  {
    name: 'YouTube',
    handle: '@elimunest',
    href: 'https://www.youtube.com/@elimunest',
    ariaLabel: 'ElimuNest on YouTube',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    handle: 'ElimuNest',
    href: 'https://www.facebook.com/elimunest',
    ariaLabel: 'ElimuNest on Facebook',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: 'ElimuNest',
    href: 'https://www.linkedin.com/company/elimunest',
    ariaLabel: 'ElimuNest on LinkedIn',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const PHONE_NUMBERS = [
  { label: '+254 704 267 824', href: 'tel:+254704267824', isMain: true },
  { label: '+254 723 050 006', href: 'tel:+254723050006', isMain: false },
  { label: '+254 732 050 006', href: 'tel:+254732050006', isMain: false },
];

export function Footer({ onRequestDemo }: FooterProps) {
  return (
    <footer className="bg-gradient-to-r from-[#06234B] via-[#07426B] to-[#006B44] pt-14 pb-8 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-4">
            <a
              href="#"
              aria-label="ElimuNest Home"
              className="inline-flex h-11 w-40 items-center justify-center overflow-hidden rounded-lg bg-white px-2"
            >
              <img
                src="/assets/aistudio/ElimuNest_logo_3a9d9c84.png"
                alt="ElimuNest"
                className="h-auto w-36 max-w-none select-none"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-200">
              Customized school management and finance platform built for African primary,
              secondary, and academy networks.
            </p>
            <p className="mt-3 text-xs text-[#86EFAC]">
              Data Protection Act compliant · Annual school licensing
            </p>
          </div>

          {/* Column 2: Ordered Navigation Menu */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#86EFAC]">
              Menu
            </h3>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2.5 text-sm">
              {MENU_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="w-fit text-slate-100 underline-offset-4 transition-colors hover:text-[#86EFAC] hover:underline whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={onRequestDemo}
                className="w-fit text-left text-slate-100 underline-offset-4 transition-colors hover:text-[#86EFAC] hover:underline whitespace-nowrap cursor-pointer"
              >
                Request Demo
              </button>
            </nav>
          </div>

          {/* Column 3: Social Channels */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#86EFAC]">
              Social Channels
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {SOCIAL_CHANNELS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="group flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 transition-colors hover:border-[#86EFAC]/50 hover:bg-white/10"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/10 text-white group-hover:text-[#86EFAC]">
                        {social.icon}
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-semibold text-white">{social.name}</span>
                        <span className="font-mono text-xs text-slate-300">{social.handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#86EFAC]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#86EFAC]">
              Direct Contact
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#86EFAC]" />
                <div className="flex flex-col gap-1.5 font-mono text-sm text-slate-100 tabular-nums">
                  {PHONE_NUMBERS.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className={`w-fit transition-colors hover:text-[#86EFAC] ${
                        phone.isMain ? 'font-semibold text-white' : 'text-slate-200'
                      }`}
                    >
                      {phone.label}
                      {phone.isMain && (
                        <span className="font-sans text-xs font-normal text-[#86EFAC]">
                          {' '}
                          · Main Helpline
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5 border-t border-white/10 pt-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#86EFAC]" />
                <div className="flex flex-col gap-1.5 text-sm text-slate-100">
                  <a
                    href="mailto:info@elimunest.com"
                    className="w-fit transition-colors hover:text-[#86EFAC]"
                  >
                    info@elimunest.com
                  </a>
                  <a
                    href="mailto:onboarding@elimunest.com"
                    className="w-fit transition-colors hover:text-[#86EFAC]"
                  >
                    onboarding@elimunest.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utility Bar */}
        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-slate-200 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ElimuNest Systems Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Basic · Standard · Premium Annual Plans</span>
            <span aria-hidden="true">·</span>
            <a
              href="#"
              className="font-medium text-[#86EFAC] underline-offset-4 hover:underline whitespace-nowrap"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

