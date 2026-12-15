import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenPortal: () => void;
  onRequestDemo: () => void;
  authenticatedSchoolName: string | null;
}

const NAV_ITEMS = [
  { label: 'Modules', href: '#modules' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({
  onOpenPortal,
  onRequestDemo,
  authenticatedSchoolName,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          aria-label="ElimuNest Home"
          className="flex h-10 w-36 items-center justify-center overflow-hidden shrink-0"
        >
          <img
            src="/assets/aistudio/ElimuNest_logo_3a9d9c84.png"
            alt="ElimuNest"
            className="h-auto w-40 max-w-none select-none"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#1E3A5F]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 underline-offset-4 hover:text-[#00874B] hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onRequestDemo}
            className="py-1 underline-offset-4 hover:text-[#00874B] hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Demo
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPortal}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#0047B3] to-[#00874B] px-4 py-2 text-sm font-medium text-white hover:from-[#003A94] hover:to-[#006F3D] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {authenticatedSchoolName ? 'School Workspace' : 'Client Portal'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE6F0] text-[#06234B] hover:bg-[#F4F8FA] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className="h-[3px] w-full bg-gradient-to-r from-[#0047B3] via-[#007D82] to-[#00874B]" />

      {mobileMenuOpen && (
        <div className="border-b border-[#DCE6F0] bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#1E3A5F] hover:bg-[#F4F8FA] hover:text-[#00874B]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestDemo();
              }}
              className="flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm font-medium text-[#1E3A5F] hover:bg-[#F4F8FA] hover:text-[#00874B] cursor-pointer"
            >
              Request Demo
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPortal();
              }}
              className="mt-2 flex min-h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#0047B3] to-[#00874B] px-4 py-2.5 text-sm font-medium text-white cursor-pointer"
            >
              {authenticatedSchoolName ? 'School Workspace' : 'Client Portal'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
