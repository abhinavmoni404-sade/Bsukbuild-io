import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { PROCESS_STEPS } from '../data/agencyData';
import { useSeo } from '../hooks/useSeo';

export function ProcessPage() {
  useSeo({
    title: 'Our Process — BsukMedia',
    description:
      'Discover how BsukMedia moves brands from discovery and strategy through creative production, execution, optimization, and sustainable growth.',
  });

  return (
    <div className="bg-white text-[#0A1E38]">
      <section className="py-20 lg:py-24 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-4">
            Our Process
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0A1E38]">
            Your journey to a stronger digital presence.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#334E6F] leading-relaxed">
            Every partnership follows a clear six-stage workflow built to keep strategy,
            execution, and communication tightly aligned.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="divide-y divide-[#D5E6F9] border-t border-b border-[#D5E6F9]">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start"
              >
                <div className="sm:col-span-2">
                  <span className="text-sm font-bold text-[#1677DF] tabular-nums">
                    Step {item.step}
                  </span>
                </div>
                <div className="sm:col-span-7">
                  <h2 className="font-display text-2xl font-bold text-[#0A1E38]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#334E6F] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="sm:col-span-3 sm:text-right">
                  <span className="text-xs font-semibold text-[#5A7494]">{item.output}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5] transition-colors"
            >
              Start With Step 01 — Discovery
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
