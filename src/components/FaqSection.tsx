import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS, FaqItem } from '../data/platformData';

type FaqCategoryFilter = 'All' | FaqItem['category'];

const FAQ_CATEGORIES: FaqCategoryFilter[] = [
  'All',
  'Pricing & Annual Billing',
  'Modules & Add-ons',
  'System Reliability',
  'Onboarding & Data',
];

export function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="faq" className="border-b border-[#DCE6F0] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[#0047B3]">
              Frequently Asked Questions
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#06234B]"
              style={{ textWrap: 'balance' }}
            >
              Answers on annual pricing, school modules, and reliability.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Review how ElimuNest structures annual licensing across Basic, Standard, and Premium
              plans, core module access, and the separate Communication add-on.
            </p>

            <div className="relative mt-6">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search frequently asked questions"
                className="h-10 w-full rounded-lg border border-[#DCE6F0] bg-white pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="FAQ categories">
              {FAQ_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-[#0047B3] to-[#00874B] text-white'
                      : 'bg-[#EDF4FA] text-[#1E3A5F] hover:bg-[#DCE8F5]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-xl border border-[#DCE6F0] bg-[#F4F8FA] p-8 text-center">
                <p className="text-sm font-medium text-[#06234B]">
                  No FAQ entries matched your search.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Reset your category or search term to view all support questions.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 rounded-lg border border-[#DCE6F0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#06234B] hover:bg-slate-100 cursor-pointer"
                >
                  Show All Questions
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#DCE6F0] border-t border-b border-[#DCE6F0]">
                {filteredFaqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="flex w-full items-start justify-between gap-4 py-1 text-left cursor-pointer"
                      >
                        <div>
                          <span className="block text-xs font-medium text-[#00874B]">
                            {item.category}
                          </span>
                          <span className="mt-1 block font-display text-base font-semibold text-[#06234B]">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`mt-1 h-5 w-5 shrink-0 text-[#0047B3] transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <p className="mt-3 pr-8 text-sm leading-relaxed text-slate-600">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
