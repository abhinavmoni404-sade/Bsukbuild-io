import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { PRICING_PLANS } from '../data/agencyData';
import { useSeo } from '../hooks/useSeo';

export function PricingPage() {
  useSeo({
    title: 'Pricing & Packages — BsukMedia',
    description:
      'Explore Starter, Growth, and Custom social media marketing packages from BsukMedia. Request a tailored quote aligned with your business goals.',
  });

  return (
    <div className="bg-white text-[#0A1E38]">
      <section className="py-20 lg:py-24 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-4">
            Pricing &amp; Packages
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0A1E38]">
            Find the right marketing solution.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#334E6F] leading-relaxed">
            Every brand has unique channels, creative needs, and markets. Select a package below to
            open the enquiry form pre-filled for your custom quote.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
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
                <h2 className="font-display text-2xl font-bold">{plan.name}</h2>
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
                  className={`mt-6 pt-6 border-t space-y-3 text-sm flex-1 ${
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

          <p className="mt-8 text-center text-xs text-[#5A7494]">
            Custom proposals reflect actual scope, ad spend management needs, and content volume.
            We never advertise fixed guarantees.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F7FAFE] border-t border-[#E8F2FC]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-display text-3xl font-bold text-[#0A1E38] text-center mb-12">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
