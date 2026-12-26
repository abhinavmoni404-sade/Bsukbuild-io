import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/agencyData';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D5E6F9] border-t border-b border-[#D5E6F9]">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677DF]"
            >
              <span className="flex items-baseline gap-4">
                <span className="text-xs font-semibold text-[#1677DF] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-base sm:text-lg font-semibold text-[#0A1E38] group-hover:text-[#1677DF] transition-colors">
                  {item.question}
                </span>
              </span>
              <span className="w-8 h-8 rounded-lg border border-[#D5E6F9] flex items-center justify-center text-[#1677DF] shrink-0 group-hover:border-[#1677DF] transition-colors">
                {isOpen ? (
                  <Minus className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Plus className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen && (
              <p className="pb-6 pl-9 pr-4 text-sm sm:text-base text-[#334E6F] leading-relaxed max-w-3xl">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
