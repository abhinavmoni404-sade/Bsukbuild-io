import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { useContent } from '../context/ContentContext';
import { WHY_CHOOSE_ITEMS } from '../data/agencyData';
import { useSeo } from '../hooks/useSeo';

export function AboutPage() {
  useSeo({
    title: 'About Us — BsukMedia',
    description:
      'Learn about BsukMedia, our mission, vision, and approach to helping ambitious businesses across India and worldwide strengthen their digital presence.',
  });

  const { siteContent } = useContent();

  return (
    <div className="bg-white text-[#0A1E38]">
      <section className="py-20 lg:py-24 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-4">
            About Us
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0A1E38]">
            We turn brands into experiences.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#334E6F] leading-relaxed">
            {siteContent.aboutDescription}
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 sm:p-10 rounded-xl border border-[#D5E6F9] bg-white">
              <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#1677DF] mb-3">
                Our Mission
              </p>
              <p className="text-base sm:text-lg text-[#0A1E38] leading-relaxed font-medium">
                {siteContent.missionText}
              </p>
            </div>
            <div className="p-8 sm:p-10 rounded-xl bg-[#1677DF] text-white">
              <p className="text-xs font-bold tracking-[0.12em] uppercase text-white/85 mb-3">
                Our Vision
              </p>
              <p className="text-base sm:text-lg text-white leading-relaxed font-medium">
                {siteContent.visionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-[#F7FAFE] border-t border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
              Agency Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1E38]">
              Creative strategies. Powerful content. Meaningful growth.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.index} className="pt-6 border-t border-[#D5E6F9]">
                <span className="text-xs font-bold text-[#1677DF] tabular-nums">{item.index}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0A1E38]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#334E6F] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5] transition-colors"
            >
              Explore Our Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
