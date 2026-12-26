import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import type { TestimonialRecord } from '../data/agencyData';

export function TestimonialCarousel({ items }: { items: TestimonialRecord[] }) {
  const [index, setIndex] = useState(0);

  if (items.length === 0) {
    return (
      <div className="border border-[#D5E6F9] rounded-2xl bg-[#F7FAFE] px-8 py-16 text-center max-w-3xl mx-auto">
        <Quote className="w-8 h-8 text-[#1677DF]/40 mx-auto mb-4" aria-hidden="true" />
        <p className="font-display text-xl sm:text-2xl font-semibold text-[#0A1E38]">
          Real experiences from our clients will be featured here.
        </p>
        <p className="mt-3 text-sm text-[#5A7494] max-w-md mx-auto">
          We only publish verified client testimonials approved by our partners.
        </p>
      </div>
    );
  }

  const current = items[index % items.length];

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="border border-[#D5E6F9] rounded-2xl bg-white p-8 sm:p-12">
        <Quote className="w-8 h-8 text-[#1677DF] mb-6" aria-hidden="true" />
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote className="font-display text-xl sm:text-2xl font-semibold text-[#0A1E38] leading-snug">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-[#334E6F]">
              <span className="font-bold text-[#0A1E38]">{current.clientName}</span>
              <span aria-hidden="true">·</span>
              <span>{current.role}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1677DF] font-medium">{current.company}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {items.length > 1 && (
          <div className="mt-8 pt-6 border-t border-[#E8F2FC] flex items-center justify-between">
            <span className="text-xs font-medium text-[#5A7494] tabular-nums">
              {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-lg border border-[#D5E6F9] flex items-center justify-center text-[#0A1E38] hover:border-[#1677DF] hover:text-[#1677DF] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-lg border border-[#D5E6F9] flex items-center justify-center text-[#0A1E38] hover:border-[#1677DF] hover:text-[#1677DF] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
