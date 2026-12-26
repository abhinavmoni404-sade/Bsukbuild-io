import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { AgencyIcon } from '../components/AgencyIcon';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { useContent } from '../context/ContentContext';
import { useSeo } from '../hooks/useSeo';

export function ServicesPage() {
  useSeo({
    title: 'Services — BsukMedia Social Media Marketing Agency',
    description:
      'Explore all nine BsukMedia services: social media management, Instagram marketing, reels creation, Meta Ads, SEO, Google Ads, influencer marketing, growth strategy, and branding.',
  });

  const { services } = useContent();
  const published = services.filter((s) => s.published);

  return (
    <div className="bg-white text-[#0A1E38]">
      <section className="py-20 lg:py-24 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-4">
            Our Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0A1E38]">
            We create. We connect. We grow.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#334E6F] leading-relaxed">
            Complete social media marketing solutions designed to help your brand stand out in a
            competitive digital world. Hire us for a focused capability or combine services into
            one cohesive roadmap.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-5">
          {published.map((service) => (
            <article
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 rounded-xl border border-[#D5E6F9] hover:border-[#1677DF] transition-colors bg-white"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F3F8FE] text-[#1677DF] flex items-center justify-center">
                    <AgencyIcon name={service.iconName} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-[#1677DF] tabular-nums">
                    Service {service.index}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0A1E38]">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#334E6F] leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A7494] mb-3">
                  Key Deliverables
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#0A1E38]">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#1677DF] shrink-0" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-start lg:justify-center">
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#1677DF] text-white text-xs font-semibold hover:bg-[#0F5EB5] transition-colors whitespace-nowrap"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
