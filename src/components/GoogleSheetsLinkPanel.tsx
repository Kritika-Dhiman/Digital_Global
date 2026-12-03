import { useState, FormEvent } from 'react';
import { FileSpreadsheet, ExternalLink, LogOut, Plus, Link2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useGoogleSheets } from '../context/GoogleSheetsContext';
import { GoogleSignInButton } from './GoogleSignInButton';
import { ConfirmSheetActionModal } from './ConfirmSheetActionModal';

interface GoogleSheetsLinkPanelProps {
  compact?: boolean;
}

export function GoogleSheetsLinkPanel({ compact = false }: GoogleSheetsLinkPanelProps) {
  const {
    user,
    needsAuth,
    isSigningIn,
    linkedSheet,
    isSheetBusy,
    authError,
    signIn,
    signOut,
    linkSpreadsheetByInput,
    selectSheetTab,
    createNewEnquiriesSheet,
    unlinkSheet,
  } = useGoogleSheets();

  const [sheetInput, setSheetInput] = useState('');
  const [isEditingSheet, setIsEditingSheet] = useState(false);
  const [panelError, setPanelError] = useState<string | null>(null);
  const [confirmCreateOpen, setConfirmCreateOpen] = useState(false);

  const handleLinkSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPanelError(null);
    try {
      await linkSpreadsheetByInput(sheetInput);
      setSheetInput('');
      setIsEditingSheet(false);
    } catch (err) {
      setPanelError(err instanceof Error ? err.message : 'Unable to link this Google Sheet.');
    }
  };

  const handleConfirmCreate = async () => {
    setPanelError(null);
    try {
      await createNewEnquiriesSheet('Digital Global — Website Enquiries');
      setConfirmCreateOpen(false);
      setIsEditingSheet(false);
    } catch (err) {
      setConfirmCreateOpen(false);
      setPanelError(err instanceof Error ? err.message : 'Unable to create a new Google Sheet.');
    }
  };

  const showSetupForm = !needsAuth && (!linkedSheet || isEditingSheet);

  return (
    <>
      <div
        className={`bg-slate-50 border border-slate-200 rounded-xl ${
          compact ? 'p-4' : 'p-5'
        } space-y-3`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <FileSpreadsheet
              className="w-5 h-5 text-[#0066CC] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">
                Google Sheets Enquiry Destination
              </p>
              {needsAuth ? (
                <p className="text-xs text-slate-600 mt-0.5">
                  Sign in with Google to save every submitted enquiry directly into your linked
                  spreadsheet.
                </p>
              ) : linkedSheet ? (
                <p className="text-xs text-slate-600 mt-0.5 truncate">
                  Linked to <strong className="text-slate-900">{linkedSheet.title}</strong>
                  {linkedSheet.sheetName ? ` · Tab: ${linkedSheet.sheetName}` : ''}
                </p>
              ) : (
                <p className="text-xs text-slate-600 mt-0.5">
                  Signed in as {user?.email}. Link an existing Google Sheet or create a dedicated
                  Enquiries sheet below.
                </p>
              )}
            </div>
          </div>

          {needsAuth ? (
            <GoogleSignInButton onClick={signIn} disabled={isSigningIn} />
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              {linkedSheet && !isEditingSheet && (
                <>
                  <a
                    href={linkedSheet.spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0066CC] bg-white border border-slate-200 hover:border-[#0066CC] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Open Sheet</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setPanelError(null);
                      setIsEditingSheet(true);
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Change Sheet
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={signOut}
                title={`Sign out ${user?.email || ''}`}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>

        {/* Linked status + optional tab picker when multiple tabs exist */}
        {!needsAuth && linkedSheet && !isEditingSheet && (
          <div className="pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <div className="inline-flex items-center gap-1.5 text-slate-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>All website enquiries will be appended exclusively to this sheet.</span>
            </div>

            {linkedSheet.availableSheets.length > 1 && (
              <div className="flex items-center gap-2">
                <label htmlFor="sheet-tab-select" className="text-slate-600 font-medium">
                  Sheet Tab:
                </label>
                <select
                  id="sheet-tab-select"
                  value={linkedSheet.sheetName}
                  onChange={(e) => selectSheetTab(e.target.value)}
                  className="px-2.5 py-1 text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                >
                  {linkedSheet.availableSheets.map((tab) => (
                    <option key={tab} value={tab}>
                      {tab}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {/* Link existing or create new spreadsheet */}
        {showSetupForm && (
          <div className="pt-3 border-t border-slate-200 space-y-3">
            <form onSubmit={handleLinkSubmit} className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="google-sheet-url-input" className="sr-only">
                Paste Google Sheet URL or Spreadsheet ID
              </label>
              <input
                id="google-sheet-url-input"
                type="text"
                value={sheetInput}
                onChange={(e) => setSheetInput(e.target.value)}
                placeholder="Paste Google Sheet URL or Spreadsheet ID..."
                className="flex-1 px-3.5 py-2 text-xs sm:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
              />
              <button
                type="submit"
                disabled={isSheetBusy || !sheetInput.trim()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0F172A] hover:bg-[#0066CC] rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isSheetBusy ? 'Linking...' : 'Link Existing Sheet'}</span>
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <button
                type="button"
                disabled={isSheetBusy}
                onClick={() => setConfirmCreateOpen(true)}
                className="inline-flex items-center gap-1.5 font-medium text-[#0066CC] hover:text-[#0052A3] disabled:opacity-50"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Create a New &ldquo;Digital Global — Website Enquiries&rdquo; Sheet</span>
              </button>

              {isEditingSheet && linkedSheet && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      unlinkSheet();
                      setIsEditingSheet(false);
                    }}
                    className="text-slate-500 hover:text-red-600 transition-colors"
                  >
                    Unlink Current
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditingSheet(false)}
                    className="text-slate-700 font-medium hover:text-slate-900"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {(authError || panelError) && (
          <div className="flex items-start gap-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{panelError || authError}</span>
          </div>
        )}
      </div>

      <ConfirmSheetActionModal
        open={confirmCreateOpen}
        title="Create New Google Sheet?"
        description="This will create a new spreadsheet in your Google account with pre-formatted columns for Digital Global enquiries and set it as the sole destination for website enquiries."
        details={[
          { label: 'Spreadsheet Name', value: 'Digital Global — Website Enquiries' },
          { label: 'Sheet Tab', value: 'Enquiries' },
          {
            label: 'Columns',
            value: 'Timestamp, Source, Name, Company, Email, Phone, Product/Service, Message',
          },
        ]}
        confirmLabel="Create & Link Sheet"
        isLoading={isSheetBusy}
        onConfirm={handleConfirmCreate}
        onCancel={() => setConfirmCreateOpen(false)}
      />
    </>
  );
}
