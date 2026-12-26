import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { collection, doc, getDoc, getDocs, limit, query, where } from 'firebase/firestore';
import {
  DEFAULT_SITE_CONTENT,
  SERVICES_LIST,
  type ServiceItem,
  type SiteContentConfig,
  type TestimonialRecord,
} from '../data/agencyData';
import { db } from '../lib/firebase';
import {
  sanitizeEmail,
  sanitizeHttpsUrl,
  sanitizeInstagramUrl,
} from '../lib/validation';

interface ContentContextValue {
  siteContent: SiteContentConfig;
  services: ServiceItem[];
  testimonials: TestimonialRecord[];
  loadingContent: boolean;
  refreshPublicContent: () => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [siteContent, setSiteContent] = useState<SiteContentConfig>(DEFAULT_SITE_CONTENT);
  const [services, setServices] = useState<ServiceItem[]>(SERVICES_LIST);
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>([]);
  const [loadingContent, setLoadingContent] = useState(true);

  const refreshPublicContent = useCallback(async () => {
    setLoadingContent(true);
    try {
      const [contentSnap, servicesSnap, testimonialsSnap] = await Promise.allSettled([
        getDoc(doc(db, 'siteContent', 'main')),
        getDocs(query(collection(db, 'services'), where('published', '==', true), limit(20))),
        getDocs(query(collection(db, 'testimonials'), where('published', '==', true), limit(20))),
      ]);

      if (contentSnap.status === 'fulfilled' && contentSnap.value.exists()) {
        const data = contentSnap.value.data();
        const safeEmail = sanitizeEmail(data.contactEmail);
        const safeInstagram = sanitizeInstagramUrl(data.instagramUrl);
        const safeCalendly =
          typeof data.calendlyUrl === 'string' && data.calendlyUrl.trim() === ''
            ? ''
            : sanitizeHttpsUrl(data.calendlyUrl);

        setSiteContent((prev) => ({
          ...prev,
          ...(data.heroLabel ? { heroLabel: String(data.heroLabel) } : {}),
          ...(data.heroSupportingText ? { heroSupportingText: String(data.heroSupportingText) } : {}),
          ...(data.brandTagline ? { brandTagline: String(data.brandTagline) } : {}),
          ...(data.brandMessage ? { brandMessage: String(data.brandMessage) } : {}),
          ...(data.aboutDescription ? { aboutDescription: String(data.aboutDescription) } : {}),
          ...(data.missionText ? { missionText: String(data.missionText) } : {}),
          ...(data.visionText ? { visionText: String(data.visionText) } : {}),
          ...(safeEmail ? { contactEmail: safeEmail } : {}),
          ...(data.contactWhatsappDisplay ? { contactWhatsappDisplay: String(data.contactWhatsappDisplay) } : {}),
          ...(safeInstagram ? { instagramUrl: safeInstagram } : {}),
          ...(typeof data.calendlyUrl === 'string' ? { calendlyUrl: safeCalendly } : {}),
        }));
      }

      if (servicesSnap.status === 'fulfilled' && !servicesSnap.value.empty) {
        const overrides = new Map<string, Record<string, unknown>>();
        servicesSnap.value.docs.forEach((d) => {
          overrides.set(String(d.data().slug ?? d.id), d.data());
        });
        setServices(
          SERVICES_LIST.map((base) => {
            const ov = overrides.get(base.slug);
            if (!ov) return base;
            return {
              ...base,
              title: typeof ov.title === 'string' ? ov.title : base.title,
              shortDescription:
                typeof ov.shortDescription === 'string' ? ov.shortDescription : base.shortDescription,
              fullDescription:
                typeof ov.fullDescription === 'string' && ov.fullDescription
                  ? ov.fullDescription
                  : base.fullDescription,
              deliverables: Array.isArray(ov.deliverables)
                ? ov.deliverables.map(String)
                : base.deliverables,
              published: typeof ov.published === 'boolean' ? ov.published : base.published,
              sortOrder: typeof ov.sortOrder === 'number' ? ov.sortOrder : base.sortOrder,
            };
          }).sort((a, b) => a.sortOrder - b.sortOrder),
        );
      }

      if (testimonialsSnap.status === 'fulfilled' && !testimonialsSnap.value.empty) {
        const items: TestimonialRecord[] = testimonialsSnap.value.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            clientName: String(data.clientName ?? ''),
            role: String(data.role ?? ''),
            company: String(data.company ?? ''),
            quote: String(data.quote ?? ''),
            published: Boolean(data.published),
          };
        });
        setTestimonials(items);
      } else {
        setTestimonials([]);
      }
    } catch {
      // Preserve clean default agency content if optional overrides are not present.
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublicContent();
  }, [refreshPublicContent]);

  return (
    <ContentContext.Provider
      value={{
        siteContent,
        services,
        testimonials,
        loadingContent,
        refreshPublicContent,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used inside ContentProvider');
  }
  return ctx;
}
