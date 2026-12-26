import { Link } from 'react-router-dom';
import { ArrowRight, Check, Instagram, Mail } from 'lucide-react';
import { AgencyIcon } from '../components/AgencyIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useContent } from '../context/ContentContext';
import {
  AGENCY_CONTACT,
  getWhatsAppUrl,
  INDUSTRIES_LIST,
  PRICING_PLANS,
  PROCESS_STEPS,
  WHY_CHOOSE_ITEMS,
} from '../data/agencyData';
import { useSeo } from '../hooks/useSeo';

export function HomePage() {
  useSeo({
    title: 'BsukMedia — Social Media Marketing Agency',
    description:
      'Clean, strategy-first social media marketing agency helping businesses grow through social media management, Instagram marketing, reels creation, Meta & Google ads, SEO, and branding.',
  });

  const { siteContent, services } = useContent();
  const visibleServices = services.filter((s) => s.published);

  return (
    <div className="bg-white text-[#0A1E38]">
      {/* 1. HOME / HERO */}
      <section className="bg-white border-b border-[#E8F2FC]">
        <div className="max-w-5xl mx-auto px-6 py-24 sm:py-32 lg:py-36 text-center">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1677DF] mb-6">
            {siteContent.heroLabel}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1E38]">
            Your Brand. <span className="text-[#1677DF]">Our Creativity.</span> Unlimited
            Possibilities.
          </h1>

          <p className="mt-7 text-base sm:text-lg text-[#334E6F] leading-relaxed max-w-2xl mx-auto">
            {siteContent.heroSupportingText}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5] transition-colors whitespace-nowrap"
            >
              Let&apos;s Grow Together
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-white text-[#0A1E38] text-sm font-semibold rounded-lg border border-[#D5E6F9] hover:border-[#1677DF] hover:text-[#1677DF] transition-colors whitespace-nowrap"
            >
              Explore Our Services
            </Link>
          </div>

          <p className="mt-10 text-xs font-semibold tracking-[0.14em] uppercase text-[#5A7494]">
            Strategy <span className="text-[#1677DF] mx-1.5">×</span> Creativity{' '}
            <span className="text-[#1677DF] mx-1.5">×</span> Growth
          </p>
        </div>
      </section>

      {/* 2. ABOUT US */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
                About Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1E38] leading-[1.14]">
                Your business deserves to be seen.
              </h2>
              <p className="mt-5 text-base text-[#334E6F] leading-relaxed">
                {siteContent.aboutDescription}
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1677DF] hover:text-[#0F5EB5] transition-colors"
                >
                  Get to Know Us
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-7 rounded-xl border border-[#D5E6F9] bg-white">
                <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[#1677DF] mb-3">
                  Mission
                </h3>
                <p className="text-sm text-[#334E6F] leading-relaxed">
                  {siteContent.missionText}
                </p>
              </div>
              <div className="p-7 rounded-xl border border-[#D5E6F9] bg-white">
                <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[#1677DF] mb-3">
                  Vision
                </h3>
                <p className="text-sm text-[#334E6F] leading-relaxed">
                  {siteContent.visionText}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-[#E8F2FC] grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                index: '01',
                title: 'Strategy',
                copy: 'Marketing built around your business objectives.',
              },
              {
                index: '02',
                title: 'Creativity',
                copy: 'Content that captures attention and communicates your brand.',
              },
              {
                index: '03',
                title: 'Growth',
                copy: 'Digital strategies designed to create meaningful opportunities.',
              },
            ].map((pillar) => (
              <div key={pillar.title}>
                <span className="text-xs font-bold text-[#1677DF] tabular-nums">{pillar.index}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0A1E38]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#334E6F] leading-relaxed">{pillar.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="py-20 lg:py-28 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
                Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1E38] leading-[1.14]">
                We create. We connect. We grow.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#334E6F] max-w-md leading-relaxed">
              Complete social media marketing solutions designed to help your brand stand out in a
              competitive digital world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="group border border-[#D5E6F9] rounded-xl p-7 bg-white hover:border-[#1677DF] transition-colors duration-150 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#F3F8FE] text-[#1677DF] flex items-center justify-center">
                    <AgencyIcon name={service.iconName} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-[#5A7494] tabular-nums">
                    {service.index}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#0A1E38]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-[#334E6F] leading-relaxed">
                  {service.shortDescription}
                </p>

                <ul className="mt-5 pt-5 border-t border-[#E8F2FC] space-y-2 text-xs text-[#334E6F] flex-1">
                  {service.deliverables.slice(0, 4).map((del) => (
                    <li key={del} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#1677DF] shrink-0" aria-hidden="true" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1677DF] hover:text-[#0F5EB5] transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
              Why Choose Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1E38] leading-[1.14]">
              More than marketing. A creative growth partner.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.index} className="pt-6 border-t border-[#D5E6F9]">
                <span className="text-xs font-bold text-[#1677DF] tabular-nums">{item.index}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0A1E38]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#334E6F] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR PROCESS */}
      <section className="py-20 lg:py-28 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
                Our Process
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1E38] leading-[1.14]">
                Your journey to a stronger digital presence.
              </h2>
            </div>
            <Link
              to="/process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1677DF] hover:text-[#0F5EB5] whitespace-nowrap"
            >
              View Full Process
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-7 rounded-xl border border-[#D5E6F9] bg-white"
              >
                <span className="text-xs font-bold tracking-wider text-[#1677DF] tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0A1E38]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#334E6F] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES WE SERVE */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
                Industries We Serve
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1E38] leading-[1.14]">
                Your industry. Our creative approach.
              </h2>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1677DF] hover:text-[#0F5EB5] whitespace-nowrap"
            >
              Explore All Industries
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES_LIST.map((industry) => (
              <div
                key={industry.name}
                className="p-5 rounded-xl bg-white border border-[#D5E6F9] hover:border-[#1677DF] transition-colors flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-lg bg-[#F3F8FE] text-[#1677DF] flex items-center justify-center shrink-0">
                  <AgencyIcon name={industry.iconName} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0A1E38] leading-snug">
                    {industry.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#5A7494] leading-relaxed">
                    {industry.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRICING & PACKAGES */}
      <section className="py-20 lg:py-28 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
              Pricing &amp; Packages
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1E38]">
              Find the right marketing solution.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#334E6F]">
              Every proposal is scoped around your channels, goals, and content requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-xl p-8 flex flex-col border ${
                  plan.featured
                    ? 'bg-[#1677DF] text-white border-[#1677DF]'
                    : 'bg-white text-[#0A1E38] border-[#D5E6F9]'
                }`}
              >
                <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
                <p
                  className={`mt-2 text-sm font-medium ${
                    plan.featured ? 'text-white/90' : 'text-[#1677DF]'
                  }`}
                >
                  {plan.subtitle}
                </p>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    plan.featured ? 'text-white/85' : 'text-[#334E6F]'
                  }`}
                >
                  {plan.description}
                </p>

                <ul
                  className={`mt-6 pt-6 border-t space-y-2.5 text-sm flex-1 ${
                    plan.featured ? 'border-white/25 text-white' : 'border-[#E8F2FC] text-[#334E6F]'
                  }`}
                >
                  {plan.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.featured ? 'text-white' : 'text-[#1677DF]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/contact?package=${encodeURIComponent(plan.name)}`}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold transition-colors ${
                    plan.featured
                      ? 'bg-white text-[#1677DF] hover:bg-[#F3F8FE]'
                      : 'bg-[#1677DF] text-white hover:bg-[#0F5EB5]'
                  }`}
                >
                  Get a Custom Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQS */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E8F2FC]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
              FAQs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1E38]">
              Clear answers before we begin.
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* 9. CONTACT US */}
      <section className="py-16 bg-[#F7FAFE]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-xl bg-white border border-[#D5E6F9] hover:border-[#1677DF] transition-colors flex items-start gap-4"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#1677DF] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[#5A7494]">WhatsApp</p>
                <p className="mt-1 text-sm font-bold text-[#0A1E38] tabular-nums">
                  {siteContent.contactWhatsappDisplay}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${siteContent.contactEmail}`}
              className="p-6 rounded-xl bg-white border border-[#D5E6F9] hover:border-[#1677DF] transition-colors flex items-start gap-4"
            >
              <Mail className="w-5 h-5 text-[#1677DF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#5A7494]">Email</p>
                <p className="mt-1 text-sm font-bold text-[#0A1E38] break-all">
                  {siteContent.contactEmail}
                </p>
              </div>
            </a>

            <a
              href={siteContent.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-xl bg-white border border-[#D5E6F9] hover:border-[#1677DF] transition-colors flex items-start gap-4"
            >
              <Instagram className="w-5 h-5 text-[#1677DF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#5A7494]">Instagram</p>
                <p className="mt-1 text-sm font-bold text-[#0A1E38]">
                  @{AGENCY_CONTACT.instagramHandle}
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
