import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocKey } from '../data/landingContent';

interface LegalModalProps {
  activeDoc: LegalDocKey | null;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;
  const doc = LEGAL_DOCUMENTS[activeDoc];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-7 sm:p-9 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#525252]">
              EvideNow · Updated {doc.updated}
            </p>
            <h2 id="legal-modal-title" className="mt-1.5 text-2xl font-extrabold text-[#101010]">
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${doc.title}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-[#101010] hover:bg-[#F3F4F6] transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="text-base font-extrabold text-[#101010]">{section.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#404040]">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-neutral-200 pt-5 text-right">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#101010] px-5 py-2.5 text-sm font-bold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
