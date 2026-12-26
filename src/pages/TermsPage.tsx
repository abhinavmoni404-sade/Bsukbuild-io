import { useContent } from '../context/ContentContext';
import { useSeo } from '../hooks/useSeo';

export function TermsPage() {
  useSeo({
    title: 'Terms & Conditions — BsukMedia',
    description: 'Terms and conditions governing use of the BsukMedia website and marketing enquiry process.',
  });

  const { siteContent } = useContent();

  return (
    <div className="bg-white text-[#0A1E38] py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
          Legal
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0A1E38]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-xs text-[#5A7494]">Last updated: 2026</p>

        <div className="mt-10 space-y-8 text-sm sm:text-base text-[#334E6F] leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the BsukMedia website, you agree to these Terms &amp;
              Conditions. If you do not agree, please discontinue use of the site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              2. Enquiries, Quotes &amp; Meeting Requests
            </h2>
            <p>
              Submitting an enquiry or meeting request does not establish a binding service
              agreement or confirm appointment availability. Proposals, deliverables, timelines, and
              meetings are confirmed only upon written agreement and verified availability.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              3. Intellectual Property
            </h2>
            <p>
              All BsukMedia branding, written copy, and layout designs displayed on this website
              remain the intellectual property of BsukMedia unless explicitly stated otherwise.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              4. Marketing Performance Disclaimer
            </h2>
            <p>
              Social media marketing, paid advertising, and SEO outcomes depend on multiple market,
              creative, budget, and platform variables. BsukMedia makes no guarantees of specific
              follower counts, rankings, or commercial revenue figures.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              5. Contact
            </h2>
            <p>
              Questions regarding these terms may be directed to{' '}
              <a
                href={`mailto:${siteContent.contactEmail}`}
                className="text-[#1677DF] font-semibold hover:underline"
              >
                {siteContent.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
