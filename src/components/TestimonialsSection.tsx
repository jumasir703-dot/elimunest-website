import { useState } from 'react';
import { TESTIMONIALS } from '../data/platformData';

export function TestimonialsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="testimonials"
      className="border-b border-[#DCE6F0] bg-gradient-to-br from-[#EAF3FA] via-[#EEF7F4] to-[#E3F3EC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#0047B3]">
            Customer Outcomes
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#06234B] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Trusted by school principals, bursars, and academy directors.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Verified operational results across partner schools running Basic, Standard, and
            Premium annual licenses.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => {
            const imgFailed = Boolean(failedImages[item.id]);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#CFE2EC] bg-white"
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#0047B3] to-[#00874B]" />
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="text-xs font-medium text-[#0047B3]">
                      {item.tierUsed}
                    </p>
                    <p className="mt-2 font-display text-base font-semibold text-[#06234B]">
                      {item.outcomeMetric}
                    </p>
                    <blockquote className="mt-4 text-sm leading-relaxed text-slate-600">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-7 flex items-center gap-3.5 border-t border-[#DCE6F0] pt-5">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#DCE6F0] bg-slate-100">
                      {!imgFailed ? (
                        <img
                          src={item.imageUrl}
                          alt={`Portrait of ${item.fullName}, ${item.role} at ${item.institution}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#EDF4FA] font-display text-sm font-semibold text-[#06234B]">
                          {item.initials}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-[#06234B]">
                        {item.fullName}
                      </p>
                      <p className="truncate text-xs text-slate-600">
                        {item.role} · {item.institution}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#00874B] tabular-nums">
                        {item.learnerCountLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
