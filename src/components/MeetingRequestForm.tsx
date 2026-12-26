import React, { useRef, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { AlertCircle, Calendar, CheckCircle2, ExternalLink, Loader2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { db } from '../lib/firebase';
import {
  isValidEmailAddress,
  isValidPhoneNumber,
  isValidUpcomingDate,
  sanitizeHttpsUrl,
  SUBMISSION_COOLDOWN_MS,
  TIME_SLOTS,
} from '../lib/validation';

export function MeetingRequestForm() {
  const { siteContent } = useContent();
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [meetingPurpose, setMeetingPurpose] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const lastSubmittedAtRef = useRef<number>(0);

  const todayStr = new Date().toISOString().split('T')[0];
  const safeCalendlyUrl = sanitizeHttpsUrl(siteContent.calendlyUrl);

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
        `Please wait ${Math.ceil(remainingMs / 1000)} seconds before submitting another meeting request.`,
      );
      return;
    }

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!businessName.trim()) {
      setErrorMsg('Please enter your business name.');
      return;
    }
    if (!isValidEmailAddress(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!isValidPhoneNumber(whatsapp)) {
      setErrorMsg('Please enter a valid WhatsApp number (7 to 15 digits).');
      return;
    }
    if (!isValidUpcomingDate(preferredDate)) {
      setErrorMsg('Please choose a valid upcoming meeting date within the next 12 months.');
      return;
    }
    if (!(TIME_SLOTS as readonly string[]).includes(preferredTime)) {
      setErrorMsg('Please select a preferred time window.');
      return;
    }
    if (meetingPurpose.trim().length < 5) {
      setErrorMsg('Please describe the purpose of the meeting.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'meetingRequests'), {
        fullName: fullName.trim().slice(0, 120),
        businessName: businessName.trim().slice(0, 140),
        email: email.trim().slice(0, 160),
        whatsapp: whatsapp.trim().slice(0, 24),
        preferredDate,
        preferredTime,
        meetingPurpose: meetingPurpose.trim().slice(0, 1200),
        status: 'pending_verification',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      lastSubmittedAtRef.current = Date.now();
      setSubmitted(true);
      setFullName('');
      setBusinessName('');
      setEmail('');
      setWhatsapp('');
      setPreferredDate('');
      setPreferredTime('');
      setMeetingPurpose('');
    } catch {
      setErrorMsg(
        'Could not submit your meeting request right now. Please try again or reach us on WhatsApp.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="border border-[#1677DF]/30 bg-[#F3F8FE] rounded-2xl p-8 sm:p-10 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#1677DF] mx-auto mb-4" aria-hidden="true" />
        <h3 className="font-display text-2xl font-bold text-[#0A1E38]">
          Request Submitted — Awaiting Confirmation
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#334E6F] max-w-md mx-auto leading-relaxed">
          Your meeting request has been logged for review. Meetings are confirmed only after our
          team verifies availability and sends confirmation via email or WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 px-6 py-2.5 bg-white border border-[#D5E6F9] text-sm font-semibold text-[#1677DF] rounded-lg hover:border-[#1677DF] transition-colors"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {safeCalendlyUrl && (
        <div className="p-4 rounded-xl bg-[#F3F8FE] border border-[#D5E6F9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-sm text-[#0A1E38]">
            <p className="font-semibold">Prefer live calendar scheduling?</p>
            <p className="text-xs text-[#5A7494]">
              Check real-time availability using our connected scheduling link.
            </p>
          </div>
          <a
            href={safeCalendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#1677DF] text-white text-xs font-semibold rounded-lg hover:bg-[#0F5EB5] transition-colors whitespace-nowrap"
          >
            Open Scheduler
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      <p className="text-xs text-[#5A7494] leading-relaxed">
        Submit your preferred slot below. Your request is reviewed manually by our team and is not
        confirmed until availability is verified. Compatible with Google Calendar and Calendly
        booking links.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="mtg-website">Website</label>
          <input
            id="mtg-website"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="mtg-name" className="block text-xs font-semibold text-[#0A1E38] mb-2">
              Full Name *
            </label>
            <input
              id="mtg-name"
              type="text"
              required
              maxLength={120}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF]"
            />
          </div>
          <div>
            <label htmlFor="mtg-business" className="block text-xs font-semibold text-[#0A1E38] mb-2">
              Business Name *
            </label>
            <input
              id="mtg-business"
              type="text"
              required
              maxLength={140}
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Company or brand name"
              className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="mtg-email" className="block text-xs font-semibold text-[#0A1E38] mb-2">
              Email *
            </label>
            <input
              id="mtg-email"
              type="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF]"
            />
          </div>
          <div>
            <label htmlFor="mtg-whatsapp" className="block text-xs font-semibold text-[#0A1E38] mb-2">
              WhatsApp Number *
            </label>
            <input
              id="mtg-whatsapp"
              type="tel"
              required
              maxLength={24}
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF] tabular-nums"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="mtg-date" className="block text-xs font-semibold text-[#0A1E38] mb-2">
              Preferred Date *
            </label>
            <input
              id="mtg-date"
              type="date"
              required
              min={todayStr}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] focus:outline-none focus:border-[#1677DF] tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="mtg-time" className="block text-xs font-semibold text-[#0A1E38] mb-2">
              Preferred Time *
            </label>
            <select
              id="mtg-time"
              required
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] focus:outline-none focus:border-[#1677DF]"
            >
              <option value="">Select a time slot</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="mtg-purpose" className="block text-xs font-semibold text-[#0A1E38] mb-2">
            Meeting Purpose *
          </label>
          <textarea
            id="mtg-purpose"
            required
            rows={3}
            maxLength={1200}
            value={meetingPurpose}
            onChange={(e) => setMeetingPurpose(e.target.value)}
            placeholder="Share what you would like to discuss during the discovery call."
            className="w-full px-4 py-3 rounded-lg border border-[#D5E6F9] bg-white text-sm text-[#0A1E38] placeholder:text-[#5A7494]/60 focus:outline-none focus:border-[#1677DF] resize-y"
          />
        </div>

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
              Sending Request...
            </>
          ) : (
            <>
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Request Meeting
            </>
          )}
        </button>
      </form>
    </div>
  );
}
