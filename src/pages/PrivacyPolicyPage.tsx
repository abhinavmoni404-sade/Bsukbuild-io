import { useContent } from '../context/ContentContext';
import { useSeo } from '../hooks/useSeo';

export function PrivacyPolicyPage() {
  useSeo({
    title: 'Privacy Policy — BsukMedia',
    description: 'How BsukMedia collects, stores, and protects contact enquiries and meeting requests.',
  });

  const { siteContent } = useContent();

  return (
    <div className="bg-white text-[#0A1E38] py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-3">
          Legal
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0A1E38]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs text-[#5A7494]">Last updated: 2026</p>

        <div className="mt-10 space-y-8 text-sm sm:text-base text-[#334E6F] leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry or request a discovery meeting on BsukMedia, we collect
              the contact details you voluntarily provide, including your full name, business name,
              email address, WhatsApp number, industry, selected services, preferred scheduling
              details, and project description.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              Information submitted through our website is used strictly to review your marketing
              requirements, respond to enquiries, coordinate discovery meetings, and prepare
              customised service proposals. We do not sell, rent, or trade your contact details to
              unrelated third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              3. Data Security &amp; Access Controls
            </h2>
            <p>
              Enquiries and meeting requests are stored securely in Cloud Firestore with strict
              access rules. Public visitors cannot view, list, or modify any other visitor&apos;s
              submissions. Only authorised BsukMedia administrators verified via Google Sign-In
              may review incoming enquiries and meeting requests.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              4. Third-Party Links
            </h2>
            <p>
              Our website includes optional links to external services such as WhatsApp, Instagram,
              or connected scheduling platforms. Interactions on those third-party services are
              governed by their respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A1E38] mb-2">
              5. Your Choices &amp; Contact
            </h2>
            <p>
              To request deletion or correction of an enquiry you submitted, please email us at{' '}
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
