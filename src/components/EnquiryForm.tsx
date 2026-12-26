import React, { useEffect, useRef, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { SERVICE_TITLES } from '../data/agencyData';
import { db } from '../lib/firebase';
import {
  BUDGET_OPTIONS,
  INDUSTRY_OPTIONS,
  isValidEmailAddress,
  isValidPhoneNumber,
  SUBMISSION_COOLDOWN_MS,
} from '../lib/validation';

const PACKAGE_OPTIONS = ['', 'Starter', 'Growth', 'Custom'] as const;

interface EnquiryFormProps {
  initialPackage?: string;
  initialService?: string;
}

export function EnquiryForm({ initialPackage = '', initialService = '' }: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [industry, setIndustry] = useState('');
  const [servicesRequired, setServicesRequired] = useState<string[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<string>(
    PACKAGE_OPTIONS.includes(initialPackage as (typeof PACKAGE_OPTIONS)[number])
      ? initialPackage
      : '',
  );
  const [monthlyBudget, setMonthlyBudget] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const lastSubmittedAtRef = useRef<number>(0);

  useEffect(() => {
    if (
      initialPackage &&
      PACKAGE_OPTIONS.includes(initialPackage as (typeof PACKAGE_OPTIONS)[number])
    ) {
      setSelectedPackage(initialPackage);
    }
  }, [initialPackage]);

  useEffect(() => {
    if (initialService && SERVICE_TITLES.includes(initialService)) {
      setServicesRequired((prev) =>
        prev.includes(initialService) ? prev : [...prev, initialService],
      );
    }
  }, [initialService]);

  const toggleService = (service: string) => {
    setServicesRequired((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service],
    );
  };

  const validate = (): string | null => {
    if (fullName.trim().length < 2) return 'Please enter your full name (at least 2 characters).';
    if (businessName.trim().length < 1) return 'Please enter your business or brand name.';
    if (!isValidEmailAddress(email)) {
      return 'Please enter a valid email address.';
    }
    if (!isValidPhoneNumber(whatsapp)) {
      return 'Please enter a valid WhatsApp phone number (7 to 15 digits).';
    }
    if (!(INDUSTRY_OPTIONS as readonly string[]).includes(industry)) {
      return 'Please select your industry.';
    }
    if (servicesRequired.length === 0) return 'Please select at least one service you are interested in.';
    if (!(BUDGET_OPTIONS as readonly string[]).includes(monthlyBudget)) {
      return 'Please select your approximate monthly marketing budget.';
    }
    if (projectDescription.trim().length < 10) {
      return 'Please share a brief project description (at least 10 characters).';
    }
    if (!consentAccepted) {
      return 'Please confirm your consent so we can respond to your enquiry.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (companyWebsite.trim().length > 0) {
      // Silently ignore automated bot submissions caught by the honeypot field.
      setSubmitted(true);
      return;
    }

    const remainingMs = SUBMISSION_COOLDOWN_MS - (Date.now() - lastSubmittedAtRef.current);
    if (lastSubmittedAtRef.current > 0 && remainingMs > 0) {
      setErrorMsg(
        `Please wait ${Math.ceil(remainingMs / 1000)} seconds before submitting another enquiry.`,
      );
      return;
    }

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        fullName: fullName.trim().slice(0, 120),
        businessName: businessName.trim().slice(0, 140),
        email: email.trim().slice(0, 160),
        whatsapp: whatsapp.trim().slice(0, 24),
        industry,
        servicesRequired: servicesRequired
          .filter((s) => SERVICE_TITLES.includes(s))
          .slice(0, 9),
        selectedPackage: selectedPackage || '',
        monthlyBudget,
        projectDescription: projectDescription.trim().slice(0, 2500),
        consentAccepted: true,
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'enquiries'), payload);
      lastSubmittedAtRef.current = Date.now();
      setSubmitted(true);
      setFullName('');
      setBusinessName('');
      setEmail('');
      setWhatsapp('');
      setIndustry('');
      setServicesRequired([]);
      setMonthlyBudget('');
      setProjectDescription('');
      setConsentAccepted(false);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to submit your enquiry right now.';
      if (message.toLowerCase().includes('permission')) {
        setErrorMsg(
          'Your enquiry could not be saved due to database permissions. Please check your entries or contact us directly on WhatsApp.',
        );
      } else {
        setErrorMsg(
          'We could not submit your enquiry right now. Please try again or reach us via WhatsApp.',
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="border border-[#1677DF]/30 bg-[#F3F8FE] rounded-2xl p-8 sm:p-10 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#1677DF] mx-auto mb-4" aria-hidden="true" />
        <h3 className="font-display text-2xl font-bold text-[#0A1E38]">
          Enquiry Received
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#334E6F] max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to BsukMedia. Your project details have been saved securely,
          and our team will follow up via email or WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 px-6 py-2.5 bg-white border border-[#D5E6F9] text-sm font-semibold text-[#1677DF] rounded-lg hover:border-[#1677DF] transition-colors"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enq-website">Website</label>
        <input
          id="enq-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>
      {selectedPackage && (
        <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-lg bg-[#F3F8FE] border border-[#D5E6F9] text-sm">
          <span className="text-[#0A1E38]">
            Selected package: <strong className="text-[#1677DF]">{selectedPackage}</strong>
          </span>
          <button
            type="button"
            onClick={() => setSelectedPackage('')}
            className="text-xs font-semibold text-[#1677DF] hover:underline"
          >
            Clear
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-semibold text-[#0A1E38] mb-2">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            maxLength={120}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="enq-business" className="block text-xs font-semibold text-[#0A1E38] mb-2">
            Business Name *
          </label>
          <input
            id="enq-business"
            type="text"
            required
            maxLength={140}
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Your company or brand"
            className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enq-email" className="block text-xs font-semibold text-[#0A1E38] mb-2">
            Email *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="enq-whatsapp" className="block text-xs font-semibold text-[#0A1E38] mb-2">
            WhatsApp Number *
          </label>
          <input
            id="enq-whatsapp"
            type="tel"
            required
            maxLength={24}
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF] transition-colors tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enq-industry" className="block text-xs font-semibold text-[#0A1E38] mb-2">
            Industry *
          </label>
          <select
            id="enq-industry"
            required
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] focus:outline-none focus:border-[#1677DF] transition-colors"
          >
            <option value="">Select your industry</option>
            {INDUSTRY_OPTIONS.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-budget" className="block text-xs font-semibold text-[#0A1E38] mb-2">
            Monthly Marketing Budget *
          </label>
          <select
            id="enq-budget"
            required
            value={monthlyBudget}
            onChange={(e) => setMonthlyBudget(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] focus:outline-none focus:border-[#1677DF] transition-colors"
          >
            <option value="">Select budget range</option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="block text-xs font-semibold text-[#0A1E38] mb-2.5">
          Services Required (Select all that apply) *
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {SERVICE_TITLES.map((service) => {
            const active = servicesRequired.includes(service);
            return (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                aria-pressed={active}
                className={`px-3.5 py-2.5 rounded-lg border text-left text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#1677DF] border-[#1677DF] text-white'
                    : 'bg-white border-[#D5E6F9] text-[#334E6F] hover:border-[#1677DF] hover:text-[#1677DF]'
                }`}
              >
                {service}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="enq-package" className="block text-xs font-semibold text-[#0A1E38] mb-2">
          Preferred Package (Optional)
        </label>
        <select
          id="enq-package"
          value={selectedPackage}
          onChange={(e) => setSelectedPackage(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] focus:outline-none focus:border-[#1677DF] transition-colors"
        >
          <option value="">Not sure yet</option>
          <option value="Starter">Starter</option>
          <option value="Growth">Growth</option>
          <option value="Custom">Custom</option>
        </select>
      </div>

      <div>
        <label htmlFor="enq-desc" className="block text-xs font-semibold text-[#0A1E38] mb-2">
          Project Description *
        </label>
        <textarea
          id="enq-desc"
          required
          rows={4}
          maxLength={2500}
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Tell us about your brand, your goals, and the social media challenges you want to solve."
          className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF] transition-colors resize-y"
        />
      </div>

      <label className="flex items-start gap-3 text-xs text-[#334E6F] leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-[#1677DF] rounded border-[#D5E6F9]"
        />
        <span>
          I agree to BsukMedia storing and using these details solely to respond to my marketing
          enquiry in accordance with the Privacy Policy.
        </span>
      </label>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-lg border border-[#0A3A75]/25 bg-[#F3F8FE] text-sm text-[#0A1E38]"
        >
          <AlertCircle className="w-4 h-4 text-[#1677DF] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5] disabled:opacity-60 transition-colors"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            Submit Enquiry
            <Send className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
