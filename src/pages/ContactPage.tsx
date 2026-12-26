import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Instagram, Mail, Send } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { MeetingRequestForm } from '../components/MeetingRequestForm';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useContent } from '../context/ContentContext';
import { AGENCY_CONTACT, getWhatsAppUrl } from '../data/agencyData';
import { useSeo } from '../hooks/useSeo';

export function ContactPage() {
  useSeo({
    title: 'Contact BsukMedia — Start Your Social Media Project',
    description:
      'Connect with BsukMedia via WhatsApp, submit a detailed marketing enquiry, or request a discovery meeting to discuss your brand goals.',
  });

  const [searchParams] = useSearchParams();
  const { siteContent } = useContent();

  const initialPackage = searchParams.get('package') || '';
  const initialService = searchParams.get('service') || '';
  const initialTab = searchParams.get('tab') === 'meeting' ? 'meeting' : 'enquiry';

  const [activeTab, setActiveTab] = useState<'enquiry' | 'meeting'>(initialTab);

  return (
    <div className="bg-white text-[#0A1E38]">
      <section className="py-20 lg:py-24 bg-[#F7FAFE] border-b border-[#E8F2FC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1677DF] mb-4">
              Contact Us
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0A1E38]">
              Let&apos;s talk about your brand.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#334E6F] leading-relaxed">
              Choose the channel that works best for you—chat directly on WhatsApp, send your
              project brief, or request a discovery call.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-7 rounded-2xl bg-[#1677DF] text-white">
              <WhatsAppIcon className="w-7 h-7 mb-4" />
              <h2 className="font-display text-xl font-bold">Chat on WhatsApp</h2>
              <p className="mt-2 text-sm text-white/85 leading-relaxed">
                Start a direct conversation with our team using a pre-filled enquiry message.
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-[#1677DF] text-sm font-bold rounded-lg hover:bg-[#F3F8FE] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                Open WhatsApp
              </a>
              <p className="mt-3 text-xs text-white/80 tabular-nums text-center">
                {siteContent.contactWhatsappDisplay}
              </p>
            </div>

            <div className="p-7 rounded-2xl border border-[#D5E6F9] bg-white space-y-5">
              <h2 className="font-display text-lg font-bold text-[#0A1E38]">Direct Details</h2>

              <a
                href={`mailto:${siteContent.contactEmail}`}
                className="flex items-start gap-3 text-sm text-[#334E6F] hover:text-[#1677DF] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#1677DF] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#5A7494]">Email</p>
                  <p className="break-all font-medium text-[#0A1E38]">{siteContent.contactEmail}</p>
                </div>
              </a>

              <a
                href={siteContent.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-[#334E6F] hover:text-[#1677DF] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#1677DF] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#5A7494]">Instagram</p>
                  <p className="font-medium text-[#0A1E38]">@{AGENCY_CONTACT.instagramHandle}</p>
                </div>
              </a>

              <div className="pt-4 border-t border-[#E8F2FC] text-xs text-[#5A7494] leading-relaxed">
                Serving ambitious businesses across India and international markets.
              </div>
            </div>
          </div>

          {/* Right: Enquiry & Meeting Request Forms */}
          <div className="lg:col-span-8">
            <div className="border border-[#D5E6F9] rounded-2xl p-6 sm:p-10 bg-white">
              <div
                role="tablist"
                aria-label="Contact form type"
                className="inline-flex p-1 rounded-xl bg-[#F3F8FE] border border-[#E8F2FC] mb-8"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'enquiry'}
                  onClick={() => setActiveTab('enquiry')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    activeTab === 'enquiry'
                      ? 'bg-[#1677DF] text-white'
                      : 'text-[#334E6F] hover:text-[#1677DF]'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  Project Enquiry
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'meeting'}
                  onClick={() => setActiveTab('meeting')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    activeTab === 'meeting'
                      ? 'bg-[#1677DF] text-white'
                      : 'text-[#334E6F] hover:text-[#1677DF]'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  Book a Meeting
                </button>
              </div>

              {activeTab === 'enquiry' ? (
                <EnquiryForm
                  initialPackage={initialPackage}
                  initialService={initialService}
                />
              ) : (
                <MeetingRequestForm />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
