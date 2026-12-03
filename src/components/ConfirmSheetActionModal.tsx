import { useEffect } from 'react';
import { X, FileSpreadsheet } from 'lucide-react';

interface ConfirmSheetActionModalProps {
  open: boolean;
  title: string;
  description: string;
  details?: Array<{ label: string; value: string }>;
  confirmLabel: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmSheetActionModal({
  open,
  title,
  description,
  details,
  confirmLabel,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmSheetActionModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, isLoading, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-sheet-action-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isLoading) onCancel();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <FileSpreadsheet className="w-5 h-5 text-[#0066CC] shrink-0" aria-hidden="true" />
            <h3
              id="confirm-sheet-action-title"
              className="text-base font-semibold text-slate-900"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            disabled={isLoading}
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">{description}</p>

          {details && details.length > 0 && (
            <dl className="bg-slate-50 border border-slate-200 rounded-lg divide-y divide-slate-200 text-xs">
              {details.map((item) => (
                <div key={item.label} className="px-3.5 py-2.5 flex items-start justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">{item.label}</dt>
                  <dd className="text-slate-900 font-medium text-right break-words">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              disabled={isLoading}
              onClick={onCancel}
              className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={onConfirm}
              className="px-4 py-2 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors disabled:opacity-60"
            >
              {isLoading ? 'Saving...' : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
