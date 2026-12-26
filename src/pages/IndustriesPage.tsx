import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AgencyIcon } from '../components/AgencyIcon';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { INDUSTRIES_LIST } from '../data/agencyData';
import { useSeo } from '../hooks/useSeo';

export function IndustriesPage() {
  useSeo({
    title: 'Industries We Serve — BsukMedia',
    description:
      'Tailored social media marketing and digital strategy across hospitality, healthcare, real estate, fashion, retail, education, automotive, travel, fitness, startups, and personal brands.',
  });

  return (
    <div className="bg-white text-[#0A1E38]">
      <section className="py-20 lg:py-24 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-4">
            Industries We Serve
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0A1E38]">
            Your industry. Our creative approach.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#334E6F] leading-relaxed">
            Every sector speaks differently to its audience. We adapt strategy, content structure,
            and advertising plans to fit how your customers discover and trust your brand.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_LIST.map((industry) => (
              <div
                key={industry.name}
                className="p-7 rounded-xl border border-[#D5E6F9] bg-white hover:border-[#1677DF] transition-colors flex flex-col"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F3F8FE] text-[#1677DF] flex items-center justify-center mb-5">
                  <AgencyIcon name={industry.iconName} className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0A1E38]">
                  {industry.name}
                </h2>
                <p className="mt-2.5 text-sm text-[#334E6F] leading-relaxed flex-1">
                  {industry.focus}
                </p>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1677DF] hover:text-[#0F5EB5]"
                >
                  Discuss Your Brand
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
