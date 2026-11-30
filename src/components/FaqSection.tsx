import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS, FaqCategory } from '../data/blogData';

interface FaqSectionProps {
  onAskExpert: () => void;
}

export function FaqSection({ onAskExpert }: FaqSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    if (selectedCategory === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryChange = (cat: FaqCategory) => {
    setSelectedCategory(cat);
    const nextList = cat === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === cat);
    if (nextList.length > 0 && !nextList.some((item) => item.id === openId)) {
      setOpenId(nextList[0].id);
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-20 lg:py-28 border-t border-slate-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#071D36]/65 mb-3">
              Frequently Asked Questions
            </p>
            <h2
              id="faq-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-[1.08] text-[#071D36] mb-4"
            >
              CONDITION MONITORING{' '}
              <span className="text-[#D4960B]">ANSWERS.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
              Straightforward technical answers on vibration diagnostics, precision laser
              alignment, on-site balancing, oil testing, and plant audit scheduling.
            </p>

            {/* Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter FAQ by topic"
              className="flex flex-wrap gap-1.5 mb-8"
            >
              {FAQ_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#071D36] text-white'
                        : 'bg-[#F4F6F9] text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="pt-6 border-t border-slate-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Have a specific machine issue?
              </p>
              <button
                type="button"
                onClick={onAskExpert}
                className="inline-flex items-center gap-2 text-sm font-display font-bold uppercase tracking-wider text-[#071D36] hover:text-[#D4960B] transition-colors cursor-pointer"
              >
                <span>Speak With Our Engineers</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-8 border-t border-slate-200">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div key={faq.id} className="border-b border-slate-200">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                      className="w-full py-6 text-left flex items-start justify-between gap-6 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B51B] rounded"
                    >
                      <div className="space-y-1.5">
                        <span className="text-xs font-medium text-slate-500 block">
                          <span className="font-mono text-[#D4960B] mr-2 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          {faq.category}
                        </span>
                        <span className="font-display font-bold text-lg sm:text-xl text-[#071D36] group-hover:text-[#0C2A4D] leading-snug block">
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`mt-1 w-8 h-8 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#F5B51B] text-[#071D36]'
                            : 'bg-[#F4F6F9] text-[#071D36] group-hover:bg-[#071D36] group-hover:text-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 sm:pr-12 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
