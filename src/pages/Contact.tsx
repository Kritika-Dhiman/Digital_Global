import { useState, useEffect, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';
import { useGoogleSheets } from '../context/GoogleSheetsContext';
import { GoogleSheetsLinkPanel } from '../components/GoogleSheetsLinkPanel';
import { ConfirmSheetActionModal } from '../components/ConfirmSheetActionModal';
import { AppendEnquiryResult } from '../services/googleSheetsApi';

interface FormState {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  interest?: string;
  message?: string;
}

const INTEREST_OPTIONS = [
  'Large Format Printers / HP DesignJet Plotters',
  'HP Latex Signage Printers',
  'Office & Multifunction Printers (Konica Minolta bizhub)',
  'Production Printing Solutions',
  'Printing Paper, Media & Consumables',
  'Printer Installation, Maintenance or AMC',
  'General Equipment Consultation',
];

export function Contact() {
  const [searchParams] = useSearchParams();
  const prefilledProduct = searchParams.get('product') || '';
  const { needsAuth, linkedSheet, isSheetBusy, saveEnquiryToLinkedSheet } = useGoogleSheets();

  const [form, setForm] = useState<FormState>({
    name: '',
    companyName: '',
    email: '',
    phone: '',
    interest: prefilledProduct || INTEREST_OPTIONS[0],
    message: prefilledProduct
      ? `I would like to request information and a quotation for ${prefilledProduct}.`
      : '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [savedResult, setSavedResult] = useState<AppendEnquiryResult | null>(null);

  useEffect(() => {
    if (prefilledProduct) {
      setForm((prev) => ({
        ...prev,
        interest: prefilledProduct,
        message:
          prev.message ||
          `I would like to request information and a quotation for ${prefilledProduct}.`,
      }));
    }
  }, [prefilledProduct]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/[^\d]/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.interest.trim()) {
      nextErrors.interest = 'Please select or enter a product or service of interest.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief description of your requirement.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    if (needsAuth) {
      setSubmitError(
        'Please sign in with Google in the Google Sheets box above so your enquiry can be saved directly to your sheet.'
      );
      return;
    }

    if (!linkedSheet) {
      setSubmitError(
        'Please link an existing Google Sheet or create a new Enquiries Sheet above before submitting.'
      );
      return;
    }

    setConfirmSaveOpen(true);
  };

  const handleConfirmSaveToSheet = async () => {
    setSubmitError(null);
    try {
      const result = await saveEnquiryToLinkedSheet({
        source: 'Contact Page',
        name: form.name,
        companyName: form.companyName,
        email: form.email,
        phone: form.phone,
        interest: form.interest,
        message: form.message,
      });
      setConfirmSaveOpen(false);
      setSavedResult(result);
    } catch (err) {
      setConfirmSaveOpen(false);
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not save the enquiry to Google Sheets. Please try again.'
      );
    }
  };

  const resetForm = () => {
    setForm({
      name: '',
      companyName: '',
      email: '',
      phone: '',
      interest: INTEREST_OPTIONS[0],
      message: '',
    });
    setErrors({});
    setSubmitError(null);
    setSavedResult(null);
  };

  const whatsappSummary = `Hello Digital Global, my name is ${form.name || 'a prospective client'}${
    form.companyName ? ` from ${form.companyName}` : ''
  }. I am interested in: ${form.interest}. ${form.message}`;

  return (
    <>
      <SEO
        title="Contact Us & Request a Quote — Digital Global | New Delhi"
        description="Enquire about printing equipment, large-format plotters, consumables, or AMC services with Digital Global in Sant Nagar, East of Kailash, New Delhi."
      />

      {/* Page Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-medium text-slate-500 mb-2">
            Enquiries &amp; Quotations
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Contact Digital Global
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Share your printing requirements, equipment model interest, or servicing needs. Our
            team in {COMPANY_CONFIG.locationShort} will review your request and get back to you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Request a Quote or Consultation
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Complete the form below or message us directly on WhatsApp for faster coordination.
              </p>

              <div className="mt-5">
                <GoogleSheetsLinkPanel />
              </div>

              {savedResult ? (
                <div className="mt-6 p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#0066CC] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-slate-900">
                        Enquiry Saved to Google Sheets
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Thank you, <strong>{form.name}</strong>. Your enquiry regarding{' '}
                        <strong>{form.interest}</strong> has been appended directly to{' '}
                        <strong>{savedResult.title}</strong> ({savedResult.updatedRange}).
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                    <a
                      href={savedResult.spreadsheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors"
                    >
                      <span>Open Google Sheet</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={buildWhatsAppUrl(whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#0066CC] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Details on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-white rounded-lg transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Company Name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.companyName}
                        onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                        placeholder="Organisation / firm name"
                        className="w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Product or Service Interested In <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="contact-interest"
                      value={
                        INTEREST_OPTIONS.includes(form.interest) ? form.interest : 'custom'
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val !== 'custom') {
                          setForm({ ...form, interest: val });
                        }
                      }}
                      className="w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                    >
                      {!INTEREST_OPTIONS.includes(form.interest) && form.interest && (
                        <option value="custom">{form.interest}</option>
                      )}
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.interest && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.interest}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Requirement Details / Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your print volume, media size (A3, A1, A0, roll width), or servicing requirements..."
                      className="w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSheetBusy}
                      className="px-6 py-3 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066CC]"
                    >
                      {isSheetBusy ? 'Saving...' : 'Submit Enquiry'}
                    </button>

                    <a
                      href={buildWhatsAppUrl(whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-[#0066CC] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Or message on WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Business Contact Info + Google Maps Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Business Contact Details
              </h2>

              <dl className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
  <MapPin
    className="w-5 h-5 text-[#0066CC] shrink-0 mt-0.5"
    aria-hidden="true"
  />

  <div>
    <dt className="font-semibold text-slate-900">
      Office Locations
    </dt>

    <dd className="mt-2 space-y-3 text-slate-600 leading-relaxed">
      {COMPANY_CONFIG.locations.map((location) => (
        <div key={location.id}>
          <p className="font-semibold text-slate-800">
            {location.name}
          </p>
          <p>
            {location.address}
            <br />
            {location.locality}, {location.city} —{' '}
            {location.postalCode}, {location.country}
          </p>
        </div>
      ))}
    </dd>
  </div>
</div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#0066CC] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-slate-900">Phone</dt>
                    <dd className="mt-1">
                      <a
                        href={COMPANY_CONFIG.contact.phoneHref}
                        className="text-slate-700 hover:text-[#0066CC] transition-colors"
                      >
                        {COMPANY_CONFIG.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0066CC] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-slate-900">Email</dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${COMPANY_CONFIG.contact.email}`}
                        className="text-slate-700 hover:text-[#0066CC] transition-colors break-all"
                      >
                        {COMPANY_CONFIG.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0066CC] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-slate-900">Business Hours</dt>
                    <dd className="mt-1 text-slate-600">{COMPANY_CONFIG.contact.businessHours}</dd>
                  </div>
                </div>
              </dl>

              <div className="pt-5 border-t border-slate-200">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#0066CC] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Start WhatsApp Business Chat</span>
                </a>
              </div>
            </div>

            {/* Google Maps Integration Placeholder */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
              {COMPANY_CONFIG.maps.isConfigured && COMPANY_CONFIG.maps.embedUrl ? (
                <iframe
                  title="Digital Global Location Map"
                  src={COMPANY_CONFIG.maps.embedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Google Maps Integration Placeholder
                    </h3>
                    <MapPin className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Area: <strong className="text-slate-800">{COMPANY_CONFIG.maps.areaLabel}</strong>.
                    Add your verified Google Maps embed URL inside{' '}
                    <code className="text-slate-800">src/config/company.ts</code> to render an
                    interactive storefront pin here.
                  </p>
                  <a
                    href={COMPANY_CONFIG.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0066CC] hover:text-[#0052A3]"
                  >
                    <span>Open Sant Nagar, East of Kailash in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <ConfirmSheetActionModal
        open={confirmSaveOpen}
        title="Save Enquiry to Google Sheet?"
        description="Confirm adding this enquiry as a new row in your linked Google Sheet."
        details={[
          { label: 'Spreadsheet', value: linkedSheet?.title || 'Linked Google Sheet' },
          { label: 'Sheet Tab', value: linkedSheet?.sheetName || 'First Tab' },
          { label: 'Enquirer', value: form.name },
          { label: 'Product / Service', value: form.interest },
        ]}
        confirmLabel="Confirm & Save to Sheet"
        isLoading={isSheetBusy}
        onConfirm={handleConfirmSaveToSheet}
        onCancel={() => setConfirmSaveOpen(false)}
      />
    </>
  );
}
