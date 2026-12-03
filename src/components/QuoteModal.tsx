import { useState, useEffect, FormEvent } from 'react';
import { X, CheckCircle2, MessageCircle, ExternalLink, AlertCircle } from 'lucide-react';
import { Product } from '../data/products';
import { buildWhatsAppUrl } from '../config/company';
import { useGoogleSheets } from '../context/GoogleSheetsContext';
import { GoogleSheetsLinkPanel } from './GoogleSheetsLinkPanel';
import { ConfirmSheetActionModal } from './ConfirmSheetActionModal';
import { AppendEnquiryResult } from '../services/googleSheetsApi';

interface QuoteModalProps {
  product: Product | null;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export function QuoteModal({ product, onClose }: QuoteModalProps) {
  const { needsAuth, linkedSheet, isSheetBusy, saveEnquiryToLinkedSheet } = useGoogleSheets();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [savedResult, setSavedResult] = useState<AppendEnquiryResult | null>(null);

  useEffect(() => {
    if (product) {
      setSavedResult(null);
      setErrors({});
      setSubmitError(null);
      setConfirmSaveOpen(false);
      setMessage(
        `Please share product availability, configuration options, and pricing for ${product.name}.`
      );
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !confirmSaveOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, confirmSaveOpen, onClose]);

  if (!product) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid business email.';
    }
    if (!phone.trim() || phone.replace(/[^\d]/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact number.';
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
        'Please sign in with Google above so this enquiry is saved directly to your Google Sheet.'
      );
      return;
    }

    if (!linkedSheet) {
      setSubmitError(
        'Please link an existing Google Sheet or create a new Enquiries Sheet above first.'
      );
      return;
    }

    setConfirmSaveOpen(true);
  };

  const handleConfirmSave = async () => {
    setSubmitError(null);
    try {
      const result = await saveEnquiryToLinkedSheet({
        source: 'Product Quote Modal',
        name,
        companyName: company,
        email,
        phone,
        interest: product.name,
        message,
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

  const whatsappText = `Hello Digital Global, I am ${name || 'enquiring'} (${
    company || 'Business Enquiry'
  }) regarding ${product.name}. ${message}`;

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget && !confirmSaveOpen) onClose();
        }}
      >
        <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
            <div>
              <p className="text-xs font-medium text-slate-500">Product Quote Enquiry</p>
              <h2 id="quote-modal-title" className="text-lg font-semibold text-slate-900">
                {product.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quote modal"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto space-y-4">
            <GoogleSheetsLinkPanel compact />

            {savedResult ? (
              <div className="py-2 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0066CC] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      Enquiry Saved to Google Sheets
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Thank you, {name}. Your request for <strong>{product.name}</strong> has been
                      appended to <strong>{savedResult.title}</strong> ({savedResult.updatedRange}).
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={savedResult.spreadsheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors"
                    >
                      <span>Open Google Sheet</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href={buildWhatsAppUrl(whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#0066CC] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="modal-company"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Company / Organisation
                    </label>
                    <input
                      id="modal-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-message"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Requirement Details
                  </label>
                  <textarea
                    id="modal-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={buildWhatsAppUrl(whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0066CC] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire via WhatsApp instead</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSheetBusy}
                      className="px-5 py-2.5 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors disabled:opacity-60"
                    >
                      {isSheetBusy ? 'Saving...' : 'Submit Enquiry'}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <ConfirmSheetActionModal
        open={confirmSaveOpen}
        title="Save Enquiry to Google Sheet?"
        description="Confirm adding this product enquiry as a new row in your linked Google Sheet."
        details={[
          { label: 'Spreadsheet', value: linkedSheet?.title || 'Linked Google Sheet' },
          { label: 'Sheet Tab', value: linkedSheet?.sheetName || 'First Tab' },
          { label: 'Enquirer', value: name },
          { label: 'Product', value: product.name },
        ]}
        confirmLabel="Confirm & Save to Sheet"
        isLoading={isSheetBusy}
        onConfirm={handleConfirmSave}
        onCancel={() => setConfirmSaveOpen(false)}
      />
    </>
  );
}
