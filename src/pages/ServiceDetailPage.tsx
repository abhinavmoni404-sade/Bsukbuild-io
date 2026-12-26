import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AgencyIcon } from '../components/AgencyIcon';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useContent } from '../context/ContentContext';
import { getWhatsAppUrl } from '../data/agencyData';
import { useSeo } from '../hooks/useSeo';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { services } = useContent();

  const service = services.find((s) => s.slug === slug);
  const related = services.filter((s) => s.slug !== slug && s.published).slice(0, 3);

  useSeo({
    title: service
      ? `${service.title} — BsukMedia`
      : 'Service Not Found — BsukMedia',
    description: service
      ? service.shortDescription
      : 'Explore BsukMedia social media marketing services.',
  });

  if (!service) {
    return (
      <section className="max-w-3xl mx-auto px-6 py-28 text-center">
        <h1 className="font-display text-3xl font-bold text-[#0A1E38]">Service Not Found</h1>
        <p className="mt-3 text-[#334E6F]">
          The requested service page could not be found. Browse our full list of marketing
          capabilities below.
        </p>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5] transition-colors"
        >
          View All Services
        </Link>
      </section>
    );
  }

  return (
    <div className="bg-white text-[#0A1E38]">
      <section className="py-16 lg:py-24 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#1677DF] hover:text-[#0F5EB5] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#1677DF] text-white flex items-center justify-center">
                  <AgencyIcon name={service.iconName} className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold tracking-wider uppercase text-[#1677DF] tabular-nums">
                  Service {service.index}
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0A1E38] leading-[1.08]">
                {service.title}
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#334E6F] leading-relaxed max-w-2xl">
                {service.fullDescription}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5] transition-colors"
                >
                  Request a Custom Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppUrl(
                    `Hello BsukMedia! I would like to learn more about your ${service.title} service.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white border border-[#D5E6F9] text-[#0A1E38] text-sm font-semibold rounded-lg hover:border-[#1677DF] hover:text-[#1677DF] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white border border-[#D5E6F9] rounded-2xl p-7">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#5A7494] mb-4">
                Key Deliverables
              </h2>
              <ul className="space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#0A1E38]">
                    <Check className="w-4 h-4 text-[#1677DF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
              How We Work
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0A1E38] mb-8">
              Structured execution built for consistency.
            </h2>
            <div className="divide-y divide-[#D5E6F9] border-t border-b border-[#D5E6F9]">
              {service.approach.map((step, i) => (
                <div key={step} className="py-5 flex items-start gap-4">
                  <span className="text-xs font-bold text-[#1677DF] tabular-nums mt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm sm:text-base text-[#334E6F] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-8 rounded-2xl bg-[#F7FAFE] border border-[#D5E6F9]">
              <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-4">
                Ideal For
              </h2>
              <ul className="space-y-2.5 text-sm text-[#334E6F]">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#1677DF] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7FAFE] border-t border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A1E38] mb-8">
            Related Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.slug}`}
                className="group p-6 rounded-2xl bg-white border border-[#D5E6F9] hover:border-[#1677DF] transition-colors"
              >
                <span className="text-xs font-bold text-[#1677DF] tabular-nums">{item.index}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0A1E38] group-hover:text-[#1677DF] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#334E6F] line-clamp-2">{item.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
