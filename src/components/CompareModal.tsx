import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { AiApp } from '../types/app';
import { getDomain } from '../utils/catalog';

interface CompareModalProps {
  apps: AiApp[];
  isOpen: boolean;
  onRemove: (id: string) => void;
  onInspect: (app: AiApp) => void;
  onClose: () => void;
}

export function CompareModal({
  apps,
  isOpen,
  onRemove,
  onInspect,
  onClose,
}: CompareModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || apps.length === 0) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/45 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#FFFEFA] border border-[#E5DDD0] rounded-2xl shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#EFE9DF] bg-[#FFFEFA] px-5 py-4">
          <div>
            <h2 id="compare-title" className="font-serif-display text-[18px] font-medium text-[#1F1A17]">
              Side-by-side comparison ({apps.length})
            </h2>
            <p className="text-[12px] text-[#887E74]">
              Compare free limits, account rules, formats, and specs directly.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="p-1.5 rounded-full text-[#5E554E] hover:text-[#1F1A17] hover:bg-[#EFE9DF] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`grid grid-cols-1 ${
            apps.length === 2 ? 'md:grid-cols-2' : apps.length >= 3 ? 'md:grid-cols-3' : ''
          } divide-y md:divide-y-0 md:divide-x divide-[#EFE9DF]`}
        >
          {apps.map((app) => (
            <div key={app.id} className="p-5 flex flex-col gap-3.5">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#EFE9DF]">
                <img
                  src={app.previewImage}
                  alt={`${app.name} website preview`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspect(app);
                    }}
                    className="font-serif-display text-[17px] font-medium text-[#1F1A17] hover:text-[#5D3A4E] text-left cursor-pointer truncate block"
                  >
                    {app.name}
                  </button>
                  <span className="font-mono text-[11px] text-[#887E74]">
                    {getDomain(app.url)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(app.id)}
                  className="text-[11.5px] text-[#887E74] hover:text-[#1F1A17] cursor-pointer shrink-0"
                >
                  Remove
                </button>
              </div>

              <dl className="space-y-1.5 text-[12px] border-y border-[#EFE9DF] py-3">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#887E74]">Category</dt>
                  <dd className="text-[#1F1A17] font-medium text-right">{app.category}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#887E74]">Format</dt>
                  <dd className="font-mono text-[#1F1A17] text-right">{app.modality}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#887E74]">Free limit</dt>
                  <dd className="font-mono text-[#1F1A17] text-right">{app.freeAllowance}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#887E74]">Account</dt>
                  <dd className="font-mono text-[#1F1A17] text-right">{app.accountRequired}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#887E74]">Plan</dt>
                  <dd className="font-mono text-[#1F1A17] text-right">
                    {app.hasOptionalPro ? 'Optional Pro' : '100% Free'}
                  </dd>
                </div>
              </dl>

              <ul className="space-y-1.5 text-[12.5px] leading-relaxed text-[#352E2A]">
                {app.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#5D3A4E]">
                      –
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[12.5px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] hover:bg-[#4A2D3E] transition-colors"
              >
                Open {app.name}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
