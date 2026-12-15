import { useEffect, useState } from 'react';
import { ArrowRight, Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import { CAMPUS_SLIDES } from '../data/platformData';

interface HeroSectionProps {
  onOpenPortal: () => void;
  onRequestDemo: () => void;
}

const PROOF_METRICS = [
  {
    value: '25+',
    label: 'Partner schools',
    detail: 'Primary, secondary & academy networks',
  },
  {
    value: '12,000+',
    label: 'Active student records',
    detail: 'Managed across term cycles',
  },
  {
    value: '99.98%',
    label: 'Term-time availability',
    detail: 'Measured across consecutive terms',
  },
];

export function HeroSection({ onOpenPortal, onRequestDemo }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CAMPUS_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + CAMPUS_SLIDES.length) % CAMPUS_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % CAMPUS_SLIDES.length);
  };

  return (
    <section
      id="platform"
      className="border-b border-[#0D4A5A] bg-gradient-to-br from-[#06234B] via-[#094375] to-[#007346] text-white"
    >
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#86EFAC]">
              <span>Annual School Licensing</span>
              <span aria-hidden="true">·</span>
              <span>All 5 Core Modules Included</span>
              <span aria-hidden="true">·</span>
              <span>Built for African Schools</span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.15rem, 3.8vw, 3.25rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              One unified school platform for admissions, timetables, exams, and finance.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
              ElimuNest brings together Admission, Timetable, Attendance, Exams &amp; Grades, and
              Finance &amp; Accounting in one annual subscription starting at SH 45,000 per year—with
              parent Communication available as a separate add-on.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestDemo}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#00A859] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#008F4B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Demo
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#pricing"
                className="inline-flex min-h-11 items-center text-sm font-medium text-[#BFDBFE] underline-offset-4 hover:text-white hover:underline whitespace-nowrap shrink-0"
              >
                View Annual Pricing
              </a>

              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex min-h-11 items-center text-sm font-medium text-[#BFDBFE] underline-offset-4 hover:text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Client Login Portal
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
              className="relative flex h-72 w-full flex-col overflow-hidden rounded-xl border border-white/20 bg-[#041A38] sm:h-96 lg:h-full lg:min-h-[410px]"
            >
              {/* Gliding Horizontal Photo Track (Clean Photography, No Text Wordings) */}
              <div
                className="flex h-full w-full transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${activeSlide * 100}%)` }}
              >
                {CAMPUS_SLIDES.map((slide) => {
                  const hasFailed = Boolean(failedSlides[slide.id]);
                  return (
                    <div key={slide.id} className="relative h-full w-full shrink-0">
                      {!hasFailed ? (
                        <img
                          src={slide.imageUrl}
                          alt={slide.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#06234B] via-[#094375] to-[#007346] p-8 text-center">
                          <Building2 className="h-10 w-10 text-[#86EFAC]" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Minimal Slide Controls Without Any Overlaid Wording */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#041731]/65 to-transparent px-4 pt-10 pb-4">
                <div
                  className="pointer-events-auto flex items-center gap-2"
                  role="tablist"
                  aria-label="Select slideshow photo"
                >
                  {CAMPUS_SLIDES.map((slide, idx) => {
                    const active = idx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Show slide ${idx + 1}`}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          active ? 'w-8 bg-[#00A859]' : 'w-4 bg-white/45 hover:bg-white/75'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="pointer-events-auto flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-[#06234B]/75 text-white hover:bg-[#06234B] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-[#06234B]/75 text-white hover:bg-[#06234B] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Metrics Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 rounded-xl border border-white/15 bg-[#041A38]/55 p-6 sm:grid-cols-3 lg:gap-8">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                {metric.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-[#86EFAC]">{metric.label}</span>
              <span className="mt-0.5 text-xs text-slate-200">{metric.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
