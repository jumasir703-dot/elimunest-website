import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  Check,
  ClipboardCheck,
  MessageSquare,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { COMMUNICATION_ADDON, CORE_MODULES, CoreModule } from '../data/platformData';

interface ModulesSectionProps {
  onRequestDemo: () => void;
}

function ModuleIcon({ id }: { id: CoreModule['id'] }) {
  switch (id) {
    case 'admission':
      return <UserPlus className="h-5 w-5" />;
    case 'timetable':
      return <CalendarClock className="h-5 w-5" />;
    case 'attendance':
      return <ClipboardCheck className="h-5 w-5" />;
    case 'exams':
      return <BarChart3 className="h-5 w-5" />;
    case 'finance':
      return <Wallet className="h-5 w-5" />;
  }
}

export function ModulesSection({ onRequestDemo }: ModulesSectionProps) {
  return (
    <section
      id="modules"
      className="border-b border-[#DCE6F0] bg-[#F4F8FA] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0047B3]">
              Unified School Modules
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#06234B] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Five essential school modules included in every annual plan.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Whether your school is on Basic, Standard, or Premium, your staff gets complete
              access to Admission, Timetable, Attendance, Exams &amp; Grades, and Finance &amp;
              Accounting—with Communication available as an add-on priced separately.
            </p>
          </div>

          <a
            href="#pricing"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#0047B3] underline-offset-4 hover:text-[#00874B] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Compare Annual Plans</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORE_MODULES.map((mod) => (
            <article
              key={mod.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE6F0] bg-white"
            >
              <div>
                <div className="h-1 w-full bg-gradient-to-r from-[#0047B3] to-[#00874B]" />
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0047B3] to-[#00874B] text-white">
                      <ModuleIcon id={mod.id} />
                    </div>
                    <span className="text-xs font-medium text-[#00874B]">
                      Included in all plans
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#06234B]">
                    {mod.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#0047B3]">{mod.tagline}</p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#DCE6F0] bg-[#F9FCFD] px-6 py-4">
                <ul className="space-y-2 text-xs text-slate-700">
                  {mod.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00874B]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          {/* 6th Card: Separate Paid Communication Add-on */}
          <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#06234B] bg-gradient-to-br from-[#06234B] via-[#084272] to-[#006D46] text-white">
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#86EFAC]">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-[#86EFAC]">
                  {COMMUNICATION_ADDON.badge}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {COMMUNICATION_ADDON.name}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#BFDBFE]">
                {COMMUNICATION_ADDON.headline}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-100">
                {COMMUNICATION_ADDON.description}
              </p>

              <ul className="mt-4 space-y-2 text-xs text-slate-100">
                {COMMUNICATION_ADDON.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#86EFAC]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/15 px-6 py-4">
              <button
                type="button"
                onClick={onRequestDemo}
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#00A859] px-4 py-2 text-xs font-semibold text-white hover:bg-[#008F4B] transition-colors cursor-pointer"
              >
                <span>Request Communication Add-on Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
