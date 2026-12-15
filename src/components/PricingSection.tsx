import { useMemo, useState } from 'react';
import { Check, MessageSquare } from 'lucide-react';
import {
  COMMUNICATION_ADDON,
  COMPARISON_ROWS,
  PRICING_TIERS,
  PlanTierId,
} from '../data/platformData';

interface PricingSectionProps {
  onSelectPlan: (tierId: PlanTierId, learners: number) => void;
  onRequestDemo: () => void;
}

export function PricingSection({ onSelectPlan, onRequestDemo }: PricingSectionProps) {
  const [learnerEstimate, setLearnerEstimate] = useState<number>(580);

  const recommendedTier = useMemo(() => {
    if (learnerEstimate <= 450) return PRICING_TIERS[0];
    if (learnerEstimate <= 700) return PRICING_TIERS[1];
    return PRICING_TIERS[2];
  }, [learnerEstimate]);

  const effectivePerLearnerSh = Math.round(
    recommendedTier.priceSh / Math.max(learnerEstimate, 1)
  );

  return (
    <section id="pricing" className="border-b border-[#DCE6F0] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#0047B3]">
            Transparent Annual Pricing
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#06234B] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Three straightforward packages billed per year.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Every tier includes full access to Admission, Timetable, Attendance, Exams &amp; Grades,
            and Finance &amp; Accounting. The Communication module (Bulk SMS &amp; parent alerts) is
            offered as an optional add-on priced separately, and custom volume discounts are
            available upon request.
          </p>
        </div>

        {/* Interactive Learner Capacity & Annual Cost Estimator */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#DCE6F0] bg-[#F4F8FA]">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#0047B3] via-[#007D82] to-[#00874B]" />
          <div className="grid grid-cols-1 items-center gap-8 p-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="learner-slider" className="font-medium text-[#06234B]">
                  Active Enrolled Learners
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={50}
                    max={5000}
                    value={learnerEstimate}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        setLearnerEstimate(Math.max(1, Math.min(5000, val)));
                      }
                    }}
                    aria-label="Enter active enrolled learners"
                    className="w-24 rounded-lg border border-[#DCE6F0] bg-white px-2.5 py-1 text-right font-mono text-sm font-semibold text-[#06234B] tabular-nums"
                  />
                  <span className="text-xs text-slate-500">learners</span>
                </div>
              </div>
              <input
                id="learner-slider"
                type="range"
                min={50}
                max={2500}
                step={10}
                value={Math.min(learnerEstimate, 2500)}
                onChange={(e) => setLearnerEstimate(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[#00874B]"
              />
              <div className="flex justify-between font-mono text-xs text-slate-500 tabular-nums">
                <span>50</span>
                <span>450 (Basic)</span>
                <span>700 (Standard)</span>
                <span>1,500+</span>
                <span>2,500+</span>
              </div>
            </div>

            <div className="border-t border-[#DCE6F0] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-xs font-medium text-slate-500">Recommended Annual Package</p>
              <div className="mt-1 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-bold text-[#06234B]">
                  {recommendedTier.name}
                </h3>
                <span className="font-mono text-2xl font-bold text-[#00874B] tabular-nums">
                  SH {recommendedTier.priceSh.toLocaleString('en-KE')}
                  <span className="text-xs font-normal text-slate-500"> / year</span>
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                <span>Band: {recommendedTier.learnerRange}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#0047B3]">
                  ~SH {effectivePerLearnerSh} per learner / year
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(recommendedTier.id, learnerEstimate)}
                className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#06234B] via-[#0047B3] to-[#00874B] px-4 py-2 text-sm font-medium text-white hover:opacity-95 transition-opacity cursor-pointer"
              >
                Get Started with {recommendedTier.name}
              </button>
            </div>
          </div>
        </div>

        {/* 3 Annual Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const isRecommended = tier.id === recommendedTier.id;
            const isGradientFeatured = tier.featured;

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl p-7 transition-colors ${
                  isGradientFeatured
                    ? 'border border-[#06234B] bg-gradient-to-br from-[#06234B] via-[#084272] to-[#006D46] text-white'
                    : isRecommended
                      ? 'border-2 border-[#00874B] bg-white text-[#06234B]'
                      : 'border border-[#DCE6F0] bg-white text-[#06234B]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        isGradientFeatured ? 'text-[#86EFAC]' : 'text-[#0047B3]'
                      }`}
                    >
                      {tier.learnerRange}
                    </span>
                  </div>

                  <p
                    className={`mt-1 text-xs ${
                      isGradientFeatured ? 'text-slate-200' : 'text-slate-500'
                    }`}
                  >
                    {tier.targetAudience}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-b border-current/15 pb-6">
                    <span className="font-mono text-3xl font-bold tracking-tight tabular-nums">
                      SH {tier.priceSh.toLocaleString('en-KE')}
                    </span>
                    <span
                      className={`text-sm ${
                        isGradientFeatured ? 'text-slate-200' : 'text-slate-500'
                      }`}
                    >
                      / {tier.billingCycle}
                    </span>
                  </div>

                  <p
                    className={`mt-5 text-sm leading-relaxed ${
                      isGradientFeatured ? 'text-slate-100' : 'text-slate-600'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm">
                    {tier.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isGradientFeatured ? 'text-[#86EFAC]' : 'text-[#00874B]'
                          }`}
                        />
                        <span className={isGradientFeatured ? 'text-slate-100' : 'text-slate-700'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <p
                    className={`mb-2 text-xs font-medium ${
                      isGradientFeatured ? 'text-[#BFDBFE]' : 'text-slate-600'
                    }`}
                  >
                    {tier.addOnNote}
                  </p>

                  {tier.volumeDiscountNote && (
                    <p className="mb-3 text-xs font-medium text-[#0047B3]">
                      {tier.volumeDiscountNote}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      onSelectPlan(
                        tier.id,
                        tier.id === 'basic' ? 400 : tier.id === 'standard' ? 600 : 1000
                      )
                    }
                    className={`inline-flex min-h-11 w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isGradientFeatured
                        ? 'bg-[#00A859] text-white hover:bg-[#008F4B]'
                        : 'bg-[#00874B] text-white hover:bg-[#006F3D]'
                    }`}
                  >
                    Get Started with {tier.name}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Separate Add-On Callout: Communication Module */}
        <div className="mt-8 flex flex-col justify-between gap-6 rounded-xl border border-[#CFE2EC] bg-[#F4F8FA] p-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0047B3] to-[#00874B] text-white">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#0047B3]">
                <span>{COMMUNICATION_ADDON.name}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#00874B]">Priced Separately</span>
              </div>
              <p className="mt-1 font-display text-base font-bold text-[#06234B]">
                Bulk SMS, fee reminders, and exam alerts as a flexible add-on.
              </p>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                Add parent communication onto any Basic, Standard, or Premium license and pay only
                for the messaging bundle your school needs.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestDemo}
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-[#0047B3] bg-white px-4 py-2 text-sm font-semibold text-[#0047B3] hover:bg-[#EDF4FA] transition-colors cursor-pointer whitespace-nowrap"
          >
            Request Add-on Pricing
          </button>
        </div>

        {/* Concrete Feature Comparison Matrix */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#DCE6F0] bg-[#F4F8FA] p-6">
          <h3 className="font-display text-lg font-bold text-[#06234B]">
            Detailed Plan Limits &amp; Module Access
          </h3>
          <div className="mt-4 overflow-x-auto border-t border-[#DCE6F0]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCE6F0] text-xs font-semibold text-slate-500">
                  <th className="py-3.5 pr-4">Capability / Module</th>
                  <th className="py-3.5 pr-4">Basic (0–450)</th>
                  <th className="py-3.5 pr-4">Standard (451–700)</th>
                  <th className="py-3.5">Premium (701+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE6F0]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability} className="hover:bg-white/70">
                    <td className="py-3.5 pr-4 font-medium text-[#06234B]">{row.capability}</td>
                    <td className="py-3.5 pr-4 text-slate-600 tabular-nums">{row.basic}</td>
                    <td className="py-3.5 pr-4 text-slate-600 tabular-nums">{row.standard}</td>
                    <td className="py-3.5 font-medium text-[#00874B] tabular-nums">
                      {row.premium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
