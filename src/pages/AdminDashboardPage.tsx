import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  Calendar,
  ExternalLink,
  FileText,
  Globe,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  MessageSquareQuote,
  Settings,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import { SERVICES_LIST, type SiteContentConfig } from '../data/agencyData';
import { useSeo } from '../hooks/useSeo';
import { db, FIREBASE_CONFIG_META, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  isValidEmailAddress,
  isValidFirebaseUid,
  isValidPhoneNumber,
  sanitizeEmail,
  sanitizeHttpsUrl,
  sanitizeInstagramUrl,
  sanitizeWhatsAppHref,
} from '../lib/validation';

type AdminTab =
  | 'overview'
  | 'enquiries'
  | 'meetings'
  | 'services'
  | 'testimonials'
  | 'content'
  | 'settings';

interface EnquiryDoc {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  industry: string;
  servicesRequired: string[];
  selectedPackage?: string;
  monthlyBudget: string;
  projectDescription: string;
  status: 'new' | 'in_review' | 'replied' | 'closed';
  internalNotes?: string;
}

interface MeetingDoc {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  preferredDate: string;
  preferredTime: string;
  meetingPurpose: string;
  status: 'pending_verification' | 'confirmed' | 'rescheduled' | 'completed' | 'cancelled';
  adminNote?: string;
}

interface AdminTestimonialDoc {
  id: string;
  clientName: string;
  role: string;
  company: string;
  quote: string;
  published: boolean;
}

interface AdminAccountDoc {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  role: 'owner' | 'admin';
}

const SIDEBAR_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'meetings', label: 'Meeting Requests', icon: Calendar },
  { id: 'services', label: 'Services', icon: FileText },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'content', label: 'Website Content', icon: Globe },
  { id: 'settings', label: 'Account Settings', icon: Settings },
];

export function AdminDashboardPage() {
  useSeo({
    title: 'Admin Dashboard — BsukMedia',
    description: 'Manage BsukMedia enquiries, meeting requests, services, testimonials, and site content.',
    noIndex: true,
  });

  const navigate = useNavigate();
  const { user, authReady, isAdmin, adminRole, checkingAdmin, logout } = useAuth();
  const { siteContent, refreshPublicContent } = useContent();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [loadingData, setLoadingData] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryDoc[]>([]);
  const [meetings, setMeetings] = useState<MeetingDoc[]>([]);
  const [testimonialsDocs, setTestimonialsDocs] = useState<AdminTestimonialDoc[]>([]);
  const [adminsList, setAdminsList] = useState<AdminAccountDoc[]>([]);

  const [enquiryFilter, setEnquiryFilter] = useState<string>('all');

  const [newTestimonial, setNewTestimonial] = useState({
    clientName: '',
    role: '',
    company: '',
    quote: '',
    published: true,
  });

  const [selectedServiceSlug, setSelectedServiceSlug] = useState(SERVICES_LIST[0].slug);
  const [serviceDraft, setServiceDraft] = useState({
    title: SERVICES_LIST[0].title,
    shortDescription: SERVICES_LIST[0].shortDescription,
    fullDescription: SERVICES_LIST[0].fullDescription,
    deliverablesText: SERVICES_LIST[0].deliverables.join('\n'),
    published: true,
    sortOrder: SERVICES_LIST[0].sortOrder,
  });

  const [contentDraft, setContentDraft] = useState<SiteContentConfig>(siteContent);

  const [newAdmin, setNewAdmin] = useState({
    uid: '',
    email: '',
    displayName: '',
  });

  useEffect(() => {
    setContentDraft(siteContent);
  }, [siteContent]);

  useEffect(() => {
    const found = SERVICES_LIST.find((s) => s.slug === selectedServiceSlug);
    if (found) {
      setServiceDraft({
        title: found.title,
        shortDescription: found.shortDescription,
        fullDescription: found.fullDescription,
        deliverablesText: found.deliverables.join('\n'),
        published: found.published,
        sortOrder: found.sortOrder,
      });
    }
  }, [selectedServiceSlug]);

  useEffect(() => {
    if (authReady && !checkingAdmin && !user) {
      navigate('/admin/login', { replace: true });
    }
  }, [authReady, checkingAdmin, user, navigate]);

  const showNotice = (msg: string) => {
    setErrorBanner(null);
    setFeedback(msg);
    setTimeout(() => setFeedback((prev) => (prev === msg ? null : prev)), 4000);
  };

  const reportAdminError = useCallback(
    (err: unknown, operationType: OperationType, path: string, userMessage: string) => {
      try {
        handleFirestoreError(err, operationType, path);
      } catch {
        // Structured diagnostic logged safely inside handleFirestoreError without unhandled rejection.
      }
      setErrorBanner(userMessage);
    },
    [],
  );

  const loadAllAdminData = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoadingData(true);
    setErrorBanner(null);
    try {
      const [enqSnap, mtgSnap, testSnap, admSnap] = await Promise.all([
        getDocs(query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(100))),
        getDocs(query(collection(db, 'meetingRequests'), orderBy('createdAt', 'desc'), limit(100))),
        getDocs(query(collection(db, 'testimonials'), limit(50))),
        getDocs(query(collection(db, 'admins'), limit(25))),
      ]);

      setEnquiries(
        enqSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<EnquiryDoc, 'id'>),
        })),
      );
      setMeetings(
        mtgSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<MeetingDoc, 'id'>),
        })),
      );
      setTestimonialsDocs(
        testSnap.docs.map((d) => ({
          id: d.id,
          clientName: String(d.data().clientName ?? ''),
          role: String(d.data().role ?? ''),
          company: String(d.data().company ?? ''),
          quote: String(d.data().quote ?? ''),
          published: Boolean(d.data().published),
        })),
      );
      setAdminsList(
        admSnap.docs.map((d) => ({
          id: d.id,
          uid: String(d.data().uid ?? d.id),
          email: String(d.data().email ?? ''),
          displayName: String(d.data().displayName ?? ''),
          role: d.data().role === 'owner' ? 'owner' : 'admin',
        })),
      );
    } catch (err) {
      reportAdminError(
        err,
        OperationType.LIST,
        'admin-dashboard-load',
        'Unable to load administrator records. Please check your permissions and reload.',
      );
    } finally {
      setLoadingData(false);
    }
  }, [user, isAdmin, reportAdminError]);

  useEffect(() => {
    if (authReady && !checkingAdmin && user && isAdmin) {
      void loadAllAdminData();
    }
  }, [authReady, checkingAdmin, user, isAdmin, loadAllAdminData]);

  const updateEnquiryStatus = async (id: string, status: EnquiryDoc['status']) => {
    try {
      await updateDoc(doc(db, 'enquiries', id), {
        status,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      showNotice('Enquiry status updated.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.UPDATE,
        `enquiries/${id}`,
        'Could not update enquiry status. Please verify your permissions and try again.',
      );
    }
  };

  const removeEnquiry = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'enquiries', id));
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      showNotice('Enquiry removed.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.DELETE,
        `enquiries/${id}`,
        'Could not delete enquiry. Please try again.',
      );
    }
  };

  const updateMeetingStatus = async (id: string, status: MeetingDoc['status']) => {
    try {
      await updateDoc(doc(db, 'meetingRequests', id), {
        status,
        updatedAt: serverTimestamp(),
      });
      setMeetings((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
      showNotice('Meeting status updated.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.UPDATE,
        `meetingRequests/${id}`,
        'Could not update meeting status. Please try again.',
      );
    }
  };

  const removeMeeting = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'meetingRequests', id));
      setMeetings((prev) => prev.filter((m) => m.id !== id));
      showNotice('Meeting request removed.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.DELETE,
        `meetingRequests/${id}`,
        'Could not delete meeting request. Please try again.',
      );
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);
    const title = serviceDraft.title.trim();
    const shortDescription = serviceDraft.shortDescription.trim();
    if (title.length < 2 || title.length > 120) {
      setErrorBanner('Service title must be between 2 and 120 characters.');
      return;
    }
    if (shortDescription.length < 10 || shortDescription.length > 600) {
      setErrorBanner('Short description must be between 10 and 600 characters.');
      return;
    }
    try {
      const deliverables = serviceDraft.deliverablesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 12);
      if (deliverables.length === 0) {
        setErrorBanner('Provide at least one deliverable.');
        return;
      }
      await setDoc(doc(db, 'services', selectedServiceSlug), {
        slug: selectedServiceSlug,
        title,
        shortDescription,
        fullDescription: serviceDraft.fullDescription.trim().slice(0, 2500),
        deliverables,
        published: serviceDraft.published,
        sortOrder: Number(serviceDraft.sortOrder) || 1,
        updatedAt: serverTimestamp(),
      });
      await refreshPublicContent();
      showNotice('Service content saved and published.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.WRITE,
        `services/${selectedServiceSlug}`,
        'Could not save service update. Please verify field lengths and permissions.',
      );
    }
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);
    if (
      newTestimonial.clientName.trim().length < 2 ||
      newTestimonial.role.trim().length < 2 ||
      newTestimonial.company.trim().length < 2 ||
      newTestimonial.quote.trim().length < 10
    ) {
      setErrorBanner('Client name, role, company, and verified quote (10+ characters) are required.');
      return;
    }
    try {
      await addDoc(collection(db, 'testimonials'), {
        clientName: newTestimonial.clientName.trim().slice(0, 100),
        role: newTestimonial.role.trim().slice(0, 100),
        company: newTestimonial.company.trim().slice(0, 120),
        quote: newTestimonial.quote.trim().slice(0, 1200),
        published: newTestimonial.published,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNewTestimonial({ clientName: '', role: '', company: '', quote: '', published: true });
      await loadAllAdminData();
      await refreshPublicContent();
      showNotice('Verified testimonial saved.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.CREATE,
        'testimonials',
        'Could not save testimonial. Please verify entries and try again.',
      );
    }
  };

  const toggleTestimonialPublished = async (item: AdminTestimonialDoc) => {
    try {
      await updateDoc(doc(db, 'testimonials', item.id), {
        published: !item.published,
        updatedAt: serverTimestamp(),
      });
      setTestimonialsDocs((prev) =>
        prev.map((t) => (t.id === item.id ? { ...t, published: !t.published } : t)),
      );
      await refreshPublicContent();
      showNotice('Testimonial visibility updated.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.UPDATE,
        `testimonials/${item.id}`,
        'Could not update testimonial visibility. Please try again.',
      );
    }
  };

  const removeTestimonial = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      setTestimonialsDocs((prev) => prev.filter((t) => t.id !== id));
      await refreshPublicContent();
      showNotice('Testimonial deleted.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.DELETE,
        `testimonials/${id}`,
        'Could not delete testimonial. Please try again.',
      );
    }
  };

  const handleSaveSiteContent = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);

    const trimmedEmail = contentDraft.contactEmail.trim();
    if (trimmedEmail && !isValidEmailAddress(trimmedEmail)) {
      setErrorBanner('Enter a valid contact email address.');
      return;
    }

    const trimmedPhone = contentDraft.contactWhatsappDisplay.trim();
    if (trimmedPhone && !isValidPhoneNumber(trimmedPhone)) {
      setErrorBanner('Enter a valid WhatsApp display phone number (7 to 15 digits).');
      return;
    }

    const trimmedInstagram = contentDraft.instagramUrl.trim();
    const safeInstagram = trimmedInstagram ? sanitizeInstagramUrl(trimmedInstagram) : '';
    if (trimmedInstagram && !safeInstagram) {
      setErrorBanner('Instagram URL must be a valid HTTPS instagram.com link.');
      return;
    }

    const trimmedCalendly = contentDraft.calendlyUrl.trim();
    const safeCalendly = trimmedCalendly ? sanitizeHttpsUrl(trimmedCalendly) : '';
    if (trimmedCalendly && !safeCalendly) {
      setErrorBanner('Booking URL must start with https:// and contain no spaces or invalid characters.');
      return;
    }

    try {
      await setDoc(doc(db, 'siteContent', 'main'), {
        heroLabel: contentDraft.heroLabel.trim().slice(0, 120),
        heroSupportingText: contentDraft.heroSupportingText.trim().slice(0, 600),
        brandTagline: contentDraft.brandTagline.trim().slice(0, 120),
        brandMessage: contentDraft.brandMessage.trim().slice(0, 200),
        aboutDescription: contentDraft.aboutDescription.trim().slice(0, 1200),
        missionText: contentDraft.missionText.trim().slice(0, 500),
        visionText: contentDraft.visionText.trim().slice(0, 500),
        contactEmail: trimmedEmail.slice(0, 160),
        contactWhatsappDisplay: trimmedPhone.slice(0, 24),
        instagramUrl: safeInstagram.slice(0, 300),
        calendlyUrl: safeCalendly.slice(0, 300),
        updatedAt: serverTimestamp(),
      });
      await refreshPublicContent();
      showNotice('Website content updated.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.WRITE,
        'siteContent/main',
        'Could not update website content. Please verify fields and permissions.',
      );
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);

    if (adminRole !== 'owner') {
      setErrorBanner('Only the primary account owner can authorise additional administrators.');
      return;
    }

    const uid = newAdmin.uid.trim();
    const adminEmail = newAdmin.email.trim();
    const displayName = newAdmin.displayName.trim();

    if (!isValidFirebaseUid(uid)) {
      setErrorBanner('Enter a valid Firebase Auth UID (letters, numbers, hyphen, or underscore).');
      return;
    }
    if (!isValidEmailAddress(adminEmail)) {
      setErrorBanner('Enter a valid administrator email address.');
      return;
    }
    if (displayName.length < 1 || displayName.length > 100) {
      setErrorBanner('Enter a display name between 1 and 100 characters.');
      return;
    }
    try {
      await setDoc(doc(db, 'admins', uid), {
        uid,
        email: adminEmail.slice(0, 160),
        displayName: displayName.slice(0, 100),
        role: 'admin',
        createdAt: serverTimestamp(),
      });
      setNewAdmin({ uid: '', email: '', displayName: '' });
      await loadAllAdminData();
      showNotice('Administrator added to Firestore access directory.');
    } catch (err) {
      reportAdminError(
        err,
        OperationType.CREATE,
        `admins/${uid}`,
        'Could not add administrator. Ensure you are signed in as the verified owner account.',
      );
    }
  };

  if (!authReady || checkingAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FAFE]">
        <div className="flex items-center gap-3 text-sm text-[#334E6F]">
          <Loader2 className="w-5 h-5 text-[#1677DF] animate-spin" aria-hidden="true" />
          <span>Verifying administrator session...</span>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FAFE] px-6">
        <div className="max-w-md w-full bg-white border border-[#D5E6F9] rounded-2xl p-8 text-center">
          <ShieldAlert className="w-10 h-10 text-[#1677DF] mx-auto mb-4" aria-hidden="true" />
          <h1 className="font-display text-2xl font-bold text-[#0A1E38]">Access Denied</h1>
          <p className="mt-2 text-sm text-[#5A7494]">
            Only authorised BsukMedia administrators may access this dashboard.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              to="/admin/login"
              className="px-5 py-2.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5]"
            >
              Return to Admin Sign In
            </Link>
            <Link
              to="/"
              className="px-5 py-2.5 border border-[#D5E6F9] text-sm font-semibold text-[#0A1E38] rounded-lg hover:border-[#1677DF]"
            >
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const filteredEnquiries =
    enquiryFilter === 'all' ? enquiries : enquiries.filter((e) => e.status === enquiryFilter);

  const newEnquiryCount = enquiries.filter((e) => e.status === 'new').length;
  const pendingMeetingsCount = meetings.filter((m) => m.status === 'pending_verification').length;
  const publishedTestimonialsCount = testimonialsDocs.filter((t) => t.published).length;

  return (
    <div className="min-h-screen bg-[#F7FAFE] flex">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-[#D5E6F9] flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-6 border-b border-[#E8F2FC] flex items-center justify-between">
          <Link to="/" aria-label="BsukMedia Home" className="inline-flex items-center">
            <img
              src="/bsukmedia-logo.png"
              alt="BsukMedia"
              width={945}
              height={153}
              className="h-6 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 text-[#5A7494]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto" aria-label="Admin navigation">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#1677DF] text-white'
                    : 'text-[#334E6F] hover:bg-[#F3F8FE] hover:text-[#1677DF]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E8F2FC] space-y-3">
          <div className="text-xs">
            <p className="font-semibold text-[#0A1E38] truncate">{user.displayName || 'Admin'}</p>
            <p className="text-[#5A7494] truncate">{user.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#D5E6F9] rounded-lg text-xs font-semibold text-[#0A1E38] hover:border-[#1677DF] hover:text-[#1677DF]"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              Site
            </Link>
            <button
              type="button"
              onClick={logout}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#D5E6F9] rounded-lg text-xs font-semibold text-[#0A1E38] hover:border-[#1677DF] hover:text-[#1677DF]"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-[#D5E6F9] px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 rounded-lg border border-[#D5E6F9] text-[#0A1E38]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-lg font-bold text-[#0A1E38] capitalize">
              {SIDEBAR_ITEMS.find((i) => i.id === tab)?.label}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => void loadAllAdminData()}
            disabled={loadingData}
            className="px-4 py-2 text-xs font-semibold border border-[#D5E6F9] rounded-lg text-[#1677DF] hover:bg-[#F3F8FE] disabled:opacity-60 whitespace-nowrap"
          >
            {loadingData ? 'Refreshing...' : 'Refresh Data'}
          </button>
        </header>

        <main className="flex-1 p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {feedback && (
            <div className="px-4 py-3 rounded-lg bg-[#1677DF] text-white text-sm font-medium">
              {feedback}
            </div>
          )}
          {errorBanner && (
            <div className="px-4 py-3 rounded-lg bg-[#F3F8FE] border border-[#0A3A75]/30 text-[#0A1E38] text-sm">
              {errorBanner}
            </div>
          )}

          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { label: 'Total Enquiries', value: enquiries.length },
                  { label: 'New Enquiries', value: newEnquiryCount },
                  { label: 'Pending Meetings', value: pendingMeetingsCount },
                  { label: 'Published Testimonials', value: publishedTestimonialsCount },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white border border-[#D5E6F9] rounded-xl p-6"
                  >
                    <p className="text-xs font-semibold text-[#5A7494]">{stat.label}</p>
                    <p className="mt-2 font-display text-3xl font-extrabold text-[#1677DF] tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-[#D5E6F9] rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-base font-bold text-[#0A1E38]">
                      Recent Enquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab('enquiries')}
                      className="text-xs font-semibold text-[#1677DF]"
                    >
                      View all
                    </button>
                  </div>
                  {enquiries.length === 0 ? (
                    <p className="text-sm text-[#5A7494]">No enquiries submitted yet.</p>
                  ) : (
                    <ul className="divide-y divide-[#E8F2FC]">
                      {enquiries.slice(0, 5).map((enq) => (
                        <li key={enq.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                          <div className="min-w-0">
                            <p className="font-semibold text-[#0A1E38] truncate">{enq.businessName}</p>
                            <p className="text-xs text-[#5A7494] truncate">{enq.fullName}</p>
                          </div>
                          <span className="text-xs font-medium text-[#1677DF] whitespace-nowrap">
                            {enq.status.replace('_', ' ')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-white border border-[#D5E6F9] rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-base font-bold text-[#0A1E38]">
                      Meeting Requests
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab('meetings')}
                      className="text-xs font-semibold text-[#1677DF]"
                    >
                      View all
                    </button>
                  </div>
                  {meetings.length === 0 ? (
                    <p className="text-sm text-[#5A7494]">No meeting requests yet.</p>
                  ) : (
                    <ul className="divide-y divide-[#E8F2FC]">
                      {meetings.slice(0, 5).map((m) => (
                        <li key={m.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                          <div className="min-w-0">
                            <p className="font-semibold text-[#0A1E38] truncate">{m.businessName}</p>
                            <p className="text-xs text-[#5A7494] tabular-nums">
                              {m.preferredDate} · {m.preferredTime}
                            </p>
                          </div>
                          <span className="text-xs font-medium text-[#1677DF] whitespace-nowrap">
                            {m.status.replace('_', ' ')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'enquiries' && (
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {['all', 'new', 'in_review', 'replied', 'closed'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setEnquiryFilter(status)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold capitalize transition-colors ${
                      enquiryFilter === status
                        ? 'bg-[#1677DF] text-white'
                        : 'bg-white border border-[#D5E6F9] text-[#334E6F]'
                    }`}
                  >
                    {status.replace('_', ' ')}
                  </button>
                ))}
              </div>

              {filteredEnquiries.length === 0 ? (
                <div className="bg-white border border-[#D5E6F9] rounded-xl p-10 text-center text-sm text-[#5A7494]">
                  No enquiries match this filter.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredEnquiries.map((enq) => (
                    <div key={enq.id} className="bg-white border border-[#D5E6F9] rounded-xl p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#0A1E38]">
                            {enq.businessName}{' '}
                            <span className="text-sm font-normal text-[#5A7494]">
                              — {enq.fullName}
                            </span>
                          </h3>
                          <p className="mt-1 text-xs text-[#5A7494] flex flex-wrap items-center gap-2">
                            <span>{enq.email}</span>
                            <span>·</span>
                            <span className="tabular-nums">{enq.whatsapp}</span>
                            <span>·</span>
                            <span>{enq.industry}</span>
                            <span>·</span>
                            <span>{enq.monthlyBudget}</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label="Update enquiry status"
                            value={enq.status}
                            onChange={(e) =>
                              void updateEnquiryStatus(
                                enq.id,
                                e.target.value as EnquiryDoc['status'],
                              )
                            }
                            className="px-3 py-1.5 text-xs font-semibold border border-[#D5E6F9] rounded-lg bg-[#F7FAFE] text-[#0A1E38]"
                          >
                            <option value="new">New</option>
                            <option value="in_review">In Review</option>
                            <option value="replied">Replied</option>
                            <option value="closed">Closed</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => void removeEnquiry(enq.id)}
                            aria-label="Delete enquiry"
                            className="p-2 border border-[#D5E6F9] rounded-lg text-[#5A7494] hover:text-[#1677DF] hover:border-[#1677DF]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-[#334E6F] leading-relaxed">
                        {enq.projectDescription}
                      </p>

                      <div className="pt-3 border-t border-[#E8F2FC] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5A7494]">
                        <p>
                          Services: <span className="text-[#0A1E38]">{enq.servicesRequired?.join(', ')}</span>
                          {enq.selectedPackage ? ` · Package: ${enq.selectedPackage}` : ''}
                        </p>
                        <div className="flex items-center gap-4">
                          {sanitizeEmail(enq.email) && (
                            <a
                              href={`mailto:${sanitizeEmail(enq.email)}`}
                              className="font-semibold text-[#1677DF] hover:underline"
                            >
                              Email
                            </a>
                          )}
                          {sanitizeWhatsAppHref(enq.whatsapp) && (
                            <a
                              href={sanitizeWhatsAppHref(enq.whatsapp)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-[#1677DF] hover:underline"
                            >
                              WhatsApp
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'meetings' && (
            <div className="space-y-4">
              {meetings.length === 0 ? (
                <div className="bg-white border border-[#D5E6F9] rounded-xl p-10 text-center text-sm text-[#5A7494]">
                  No meeting requests submitted yet.
                </div>
              ) : (
                meetings.map((m) => (
                  <div key={m.id} className="bg-white border border-[#D5E6F9] rounded-xl p-6 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0A1E38]">
                          {m.businessName}{' '}
                          <span className="text-sm font-normal text-[#5A7494]">— {m.fullName}</span>
                        </h3>
                        <p className="mt-1 text-xs text-[#5A7494] flex flex-wrap gap-2">
                          <span className="font-semibold text-[#1677DF] tabular-nums">
                            {m.preferredDate} · {m.preferredTime}
                          </span>
                          <span>·</span>
                          <span>{m.email}</span>
                          <span>·</span>
                          <span className="tabular-nums">{m.whatsapp}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label="Update meeting status"
                          value={m.status}
                          onChange={(e) =>
                            void updateMeetingStatus(
                              m.id,
                              e.target.value as MeetingDoc['status'],
                            )
                          }
                          className="px-3 py-1.5 text-xs font-semibold border border-[#D5E6F9] rounded-lg bg-[#F7FAFE] text-[#0A1E38]"
                        >
                          <option value="pending_verification">Pending Verification</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="rescheduled">Rescheduled</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => void removeMeeting(m.id)}
                          aria-label="Delete meeting request"
                          className="p-2 border border-[#D5E6F9] rounded-lg text-[#5A7494] hover:text-[#1677DF]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-[#334E6F]">{m.meetingPurpose}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'services' && (
            <form
              onSubmit={handleSaveService}
              className="bg-white border border-[#D5E6F9] rounded-xl p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="font-display text-lg font-bold text-[#0A1E38]">
                  Manage Agency Services
                </h2>
                <select
                  value={selectedServiceSlug}
                  onChange={(e) => setSelectedServiceSlug(e.target.value)}
                  className="px-4 py-2 text-sm border border-[#D5E6F9] rounded-lg bg-[#F7FAFE]"
                >
                  {SERVICES_LIST.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.index}. {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                    Service Title
                  </label>
                  <input
                    required
                    maxLength={120}
                    value={serviceDraft.title}
                    onChange={(e) => setServiceDraft((s) => ({ ...s, title: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                </div>
                <div className="flex items-end gap-4 pb-2">
                  <label className="inline-flex items-center gap-2 text-sm text-[#0A1E38]">
                    <input
                      type="checkbox"
                      checked={serviceDraft.published}
                      onChange={(e) =>
                        setServiceDraft((s) => ({ ...s, published: e.target.checked }))
                      }
                      className="accent-[#1677DF]"
                    />
                    Visible on Public Site
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  required
                  maxLength={600}
                  value={serviceDraft.shortDescription}
                  onChange={(e) =>
                    setServiceDraft((s) => ({ ...s, shortDescription: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                  Deliverables (one per line)
                </label>
                <textarea
                  rows={5}
                  required
                  maxLength={2000}
                  value={serviceDraft.deliverablesText}
                  onChange={(e) =>
                    setServiceDraft((s) => ({ ...s, deliverablesText: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5]"
              >
                Save Service Update
              </button>
            </form>
          )}

          {tab === 'testimonials' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddTestimonial}
                className="bg-white border border-[#D5E6F9] rounded-xl p-6 space-y-4"
              >
                <h2 className="font-display text-lg font-bold text-[#0A1E38]">
                  Add Verified Client Testimonial
                </h2>
                <p className="text-xs text-[#5A7494]">
                  Store approved client quotes here for future publication.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    required
                    maxLength={100}
                    placeholder="Client full name"
                    value={newTestimonial.clientName}
                    onChange={(e) =>
                      setNewTestimonial((t) => ({ ...t, clientName: e.target.value }))
                    }
                    className="px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                  <input
                    required
                    maxLength={100}
                    placeholder="Role / Title"
                    value={newTestimonial.role}
                    onChange={(e) => setNewTestimonial((t) => ({ ...t, role: e.target.value }))}
                    className="px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                  <input
                    required
                    maxLength={120}
                    placeholder="Company name"
                    value={newTestimonial.company}
                    onChange={(e) => setNewTestimonial((t) => ({ ...t, company: e.target.value }))}
                    className="px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  maxLength={1200}
                  placeholder="Verified client quote"
                  value={newTestimonial.quote}
                  onChange={(e) => setNewTestimonial((t) => ({ ...t, quote: e.target.value }))}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5]"
                >
                  Save Testimonial
                </button>
              </form>

              <div className="space-y-3">
                {testimonialsDocs.map((t) => (
                  <div
                    key={t.id}
                    className="bg-white border border-[#D5E6F9] rounded-xl p-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm text-[#0A1E38] font-medium">&ldquo;{t.quote}&rdquo;</p>
                      <p className="mt-2 text-xs text-[#5A7494]">
                        {t.clientName} · {t.role} · {t.company}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void toggleTestimonialPublished(t)}
                        className={`px-3 py-1 text-xs font-semibold rounded-lg ${
                          t.published ? 'bg-[#1677DF] text-white' : 'bg-[#F3F8FE] text-[#334E6F]'
                        }`}
                      >
                        {t.published ? 'Published' : 'Draft'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void removeTestimonial(t.id)}
                        className="text-xs text-[#5A7494] hover:text-[#1677DF]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'content' && (
            <form
              onSubmit={handleSaveSiteContent}
              className="bg-white border border-[#D5E6F9] rounded-xl p-6 space-y-5"
            >
              <h2 className="font-display text-lg font-bold text-[#0A1E38]">
                Website Copy &amp; Booking Integration
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                    Hero Top Label
                  </label>
                  <input
                    maxLength={120}
                    value={contentDraft.heroLabel}
                    onChange={(e) => setContentDraft((c) => ({ ...c, heroLabel: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                    Brand Tagline
                  </label>
                  <input
                    maxLength={120}
                    value={contentDraft.brandTagline}
                    onChange={(e) =>
                      setContentDraft((c) => ({ ...c, brandTagline: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                  Hero Supporting Copy
                </label>
                <textarea
                  rows={3}
                  maxLength={600}
                  value={contentDraft.heroSupportingText}
                  onChange={(e) =>
                    setContentDraft((c) => ({ ...c, heroSupportingText: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                    Mission Statement
                  </label>
                  <textarea
                    rows={2}
                    maxLength={500}
                    value={contentDraft.missionText}
                    onChange={(e) =>
                      setContentDraft((c) => ({ ...c, missionText: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                    Vision Statement
                  </label>
                  <textarea
                    rows={2}
                    maxLength={500}
                    value={contentDraft.visionText}
                    onChange={(e) =>
                      setContentDraft((c) => ({ ...c, visionText: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    maxLength={160}
                    value={contentDraft.contactEmail}
                    onChange={(e) =>
                      setContentDraft((c) => ({ ...c, contactEmail: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                    WhatsApp Display Number
                  </label>
                  <input
                    maxLength={24}
                    value={contentDraft.contactWhatsappDisplay}
                    onChange={(e) =>
                      setContentDraft((c) => ({ ...c, contactWhatsappDisplay: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5A7494] mb-1">
                  Calendly / Google Calendar Appointment URL (Optional HTTPS)
                </label>
                <input
                  type="url"
                  maxLength={300}
                  placeholder="https://calendly.com/your-agency/discovery"
                  value={contentDraft.calendlyUrl}
                  onChange={(e) => setContentDraft((c) => ({ ...c, calendlyUrl: e.target.value }))}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5]"
              >
                Save Website Content
              </button>
            </form>
          )}

          {tab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#D5E6F9] rounded-xl p-6 space-y-2 text-sm">
                <h2 className="font-display text-lg font-bold text-[#0A1E38] mb-3">
                  Signed-In Administrator
                </h2>
                <p>
                  <span className="text-[#5A7494]">Email:</span>{' '}
                  <strong className="text-[#0A1E38]">{user.email}</strong>
                </p>
                <p>
                  <span className="text-[#5A7494]">UID:</span>{' '}
                  <code className="text-xs bg-[#F3F8FE] px-2 py-0.5 rounded">{user.uid}</code>
                </p>
                <p>
                  <span className="text-[#5A7494]">Access Level:</span>{' '}
                  <strong className="text-[#1677DF] uppercase">{adminRole}</strong>
                </p>
                <p className="text-xs text-[#5A7494] pt-2">
                  Firebase Project: {FIREBASE_CONFIG_META.projectId} · Database:{' '}
                  {FIREBASE_CONFIG_META.databaseId}
                </p>
              </div>

              {adminRole === 'owner' ? (
                <form
                  onSubmit={handleAddAdmin}
                  className="bg-white border border-[#D5E6F9] rounded-xl p-6 space-y-4"
                >
                  <h2 className="font-display text-lg font-bold text-[#0A1E38]">
                    Authorise Additional Administrator
                  </h2>
                  <p className="text-xs text-[#5A7494]">
                    Add a team member&apos;s Firebase Auth UID to grant server-enforced administrator
                    access in Cloud Firestore Security Rules. Only the primary owner account can
                    manage administrator records.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      required
                      maxLength={128}
                      placeholder="Firebase Auth UID"
                      value={newAdmin.uid}
                      onChange={(e) => setNewAdmin((a) => ({ ...a, uid: e.target.value }))}
                      className="px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                    />
                    <input
                      required
                      type="email"
                      maxLength={160}
                      placeholder="Admin email"
                      value={newAdmin.email}
                      onChange={(e) => setNewAdmin((a) => ({ ...a, email: e.target.value }))}
                      className="px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                    />
                    <input
                      required
                      maxLength={100}
                      placeholder="Display name"
                      value={newAdmin.displayName}
                      onChange={(e) => setNewAdmin((a) => ({ ...a, displayName: e.target.value }))}
                      className="px-3.5 py-2.5 text-sm border border-[#D5E6F9] rounded-lg"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5]"
                  >
                    Grant Admin Access
                  </button>

                  {adminsList.length > 0 && (
                    <ul className="pt-4 border-t border-[#E8F2FC] space-y-2 text-xs text-[#334E6F]">
                      {adminsList.map((adm) => (
                        <li key={adm.id} className="flex items-center justify-between gap-2">
                          <span>
                            <strong>{adm.displayName}</strong> · {adm.email}
                          </span>
                          <span className="text-[#1677DF] font-semibold uppercase">{adm.role}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </form>
              ) : (
                <div className="bg-white border border-[#D5E6F9] rounded-xl p-6 space-y-3">
                  <h2 className="font-display text-lg font-bold text-[#0A1E38]">
                    Administrator Directory
                  </h2>
                  <p className="text-xs text-[#5A7494]">
                    Only the primary owner account can grant, edit, or revoke administrator access.
                  </p>
                  {adminsList.length > 0 && (
                    <ul className="pt-3 border-t border-[#E8F2FC] space-y-2 text-xs text-[#334E6F]">
                      {adminsList.map((adm) => (
                        <li key={adm.id} className="flex items-center justify-between gap-2">
                          <span>
                            <strong>{adm.displayName}</strong> · {adm.email}
                          </span>
                          <span className="text-[#1677DF] font-semibold uppercase">{adm.role}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
