import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Plus,
  X,
} from 'lucide-react';
import type { AiApp } from '../types/app';
import {
  formatToolSummaryText,
  getCreativePrompt,
  getDomain,
  isNoSignUp,
} from '../utils/catalog';

interface AppDetailModalProps {
  app: AiApp | null;
  relatedApps: AiApp[];
  complementaryApps: AiApp[];
  isSaved: boolean;
  isCompared: boolean;
  note: string;
  onChangeNote: (id: string, note: string) => void;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onSelectApp: (app: AiApp) => void;
  onClose: () => void;
}

export function AppDetailModal({
  app,
  relatedApps,
  complementaryApps,
  isSaved,
  isCompared,
  note,
  onChangeNote,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onToggleSave,
  onToggleCompare,
  onSelectApp,
  onClose,
}: AppDetailModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [copiedSpec, setCopiedSpec] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setCopiedSpec(false);
  }, [app?.id]);

  useEffect(() => {
    if (!app) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      else if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [app, hasPrev, hasNext, onPrev, onNext, onClose]);

  if (!app) return null;

  const domain = getDomain(app.url);
  const noLogin = isNoSignUp(app);
  const creativePrompt = getCreativePrompt(app);

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard.writeText(formatToolSummaryText(app));
      setCopiedSpec(true);
      setTimeout(() => setCopiedSpec(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/45 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFEFA] border border-[#E5DDD0] rounded-2xl shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 sm:gap-3 border-b border-[#EFE9DF] bg-[#FFFEFA] px-3.5 sm:px-5 py-3 sm:py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="hidden sm:flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                disabled={!hasPrev}
                aria-label="Previous tool"
                className="p-1.5 rounded-full text-[#5E554E] hover:text-[#1F1A17] hover:bg-[#EFE9DF] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={!hasNext}
                aria-label="Next tool"
                className="p-1.5 rounded-full text-[#5E554E] hover:text-[#1F1A17] hover:bg-[#EFE9DF] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="min-w-0">
              <h2
                id="detail-title"
                className="font-serif-display text-[17px] sm:text-[18px] font-medium text-[#1F1A17] truncate"
              >
                {app.name}
              </h2>
              <p className="font-mono text-[11px] text-[#887E74] truncate">{app.url}</p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopySpec}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 text-[11.5px] font-medium rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#5E554E] hover:text-[#1F1A17] cursor-pointer"
            >
              {copiedSpec ? (
                <Check className="h-3.5 w-3.5 text-[#5D3A4E]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedSpec ? 'Copied' : 'Copy'}
            </button>

            <button
              type="button"
              onClick={() => onToggleCompare(app.id)}
              aria-pressed={isCompared}
              aria-label={isCompared ? 'Remove from compare' : 'Add to compare'}
              className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-[12px] font-medium rounded-full border transition-colors cursor-pointer ${
                isCompared
                  ? 'bg-[#F3EBF0] text-[#5D3A4E] border-[#5D3A4E]/40'
                  : 'bg-[#FFFEFA] text-[#5E554E] border-[#E5DDD0] hover:text-[#1F1A17]'
              }`}
            >
              {isCompared ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(app.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? 'Remove from saved' : 'Save tool'}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[12px] font-medium rounded-full border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#F3EBF0] text-[#5D3A4E] border-[#5D3A4E]/40'
                  : 'bg-[#FFFEFA] text-[#5E554E] border-[#E5DDD0] hover:text-[#1F1A17]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-3.5 py-1.5 text-[12px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] hover:bg-[#4A2D3E] transition-colors whitespace-nowrap shrink-0"
            >
              Open<span className="hidden sm:inline"> website</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close app details"
              className="p-1.5 rounded-full text-[#5E554E] hover:text-[#1F1A17] hover:bg-[#EFE9DF] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#EFE9DF]">
            {!imgFailed ? (
              <img
                src={app.previewImage}
                alt={`${app.name} full website preview`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[13px] font-mono text-[#887E74]">
                {domain}
              </div>
            )}
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 border border-[#E5DDD0] rounded-xl bg-[#F7F3EC] overflow-hidden">
            <div className="p-3 border-b border-r border-[#E5DDD0]">
              <dt className="text-[11px] text-[#887E74]">Category · Format</dt>
              <dd className="text-[12.5px] font-medium text-[#1F1A17] mt-0.5">
                {app.category} · {app.modality}
              </dd>
            </div>
            <div className="p-3 border-b sm:border-r border-[#E5DDD0]">
              <dt className="text-[11px] text-[#887E74]">Free allowance</dt>
              <dd className="font-mono text-[12px] text-[#1F1A17] mt-0.5">{app.freeAllowance}</dd>
            </div>
            <div className="p-3 border-b border-r border-[#E5DDD0]">
              <dt className="text-[11px] text-[#887E74]">Sign-up rule</dt>
              <dd className="font-mono text-[12px] text-[#1F1A17] mt-0.5">
                {app.accountRequired} {noLogin ? '(Instant)' : ''}
              </dd>
            </div>
            <div className="p-3 border-b border-[#E5DDD0]">
              <dt className="text-[11px] text-[#887E74]">Pricing · Platform</dt>
              <dd className="font-mono text-[12px] text-[#1F1A17] mt-0.5">
                {app.hasOptionalPro ? 'Optional Pro' : '100% Free'} · {app.kind}
              </dd>
            </div>
            <div className="p-3 col-span-2 sm:col-span-4">
              <dt className="text-[11px] text-[#887E74]">Best for tasks</dt>
              <dd className="text-[12.5px] text-[#1F1A17] mt-0.5">{app.tasks.join(' · ')}</dd>
            </div>
          </dl>

          <div className="space-y-2">
            <h3 className="text-[12px] font-semibold text-[#5E554E]">
              Full breakdown & nutrition facts
            </h3>
            <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#1F1A17]">
              {app.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#5D3A4E] font-medium">
                    –
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E5DDD0] bg-[#F7F3EC]/70 p-3.5 space-y-1">
            <p className="text-[11px] font-medium text-[#5D3A4E]">Creative starter idea</p>
            <p className="text-[13px] leading-snug text-[#1F1A17]">{creativePrompt}</p>
          </div>

          <div className="pt-3 border-t border-[#EFE9DF] space-y-1.5">
            <label htmlFor="tool-personal-note" className="block text-[12px] font-medium text-[#5E554E]">
              Personal project note (saved locally & included in Markdown export)
            </label>
            <input
              id="tool-personal-note"
              type="text"
              value={note}
              onChange={(e) => onChangeNote(app.id, e.target.value)}
              placeholder={`Add a quick reminder for how to use ${app.name}…`}
              className="w-full h-9 px-3 text-[12.5px] bg-[#F7F3EC] text-[#1F1A17] placeholder:text-[#887E74] border border-[#E5DDD0] rounded-xl focus:outline-none focus:border-[#5D3A4E]"
            />
          </div>

          {complementaryApps.length > 0 && (
            <div className="pt-3 border-t border-[#EFE9DF] space-y-2.5">
              <h3 className="text-[12px] font-semibold text-[#5E554E]">
                Pairs well with (cross-discipline workflow partners)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {complementaryApps.map((partner) => (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => onSelectApp(partner)}
                    className="flex items-center justify-between gap-2 p-3 text-left rounded-xl border border-[#E5DDD0] bg-[#F3EBF0]/45 hover:border-[#5D3A4E] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-serif-display text-[13.5px] font-medium text-[#1F1A17] truncate">
                        {partner.name}
                      </div>
                      <div className="font-mono text-[11px] text-[#5D3A4E] truncate">
                        {partner.category} · {partner.modality}
                      </div>
                    </div>
                    <span className="text-[11.5px] font-medium text-[#5D3A4E] shrink-0">
                      Open
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {relatedApps.length > 0 && (
            <div className="pt-3 border-t border-[#EFE9DF] space-y-2.5">
              <h3 className="text-[12px] font-semibold text-[#5E554E]">
                Similar alternatives ({app.category} & {app.modality})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {relatedApps.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectApp(rel)}
                    className="flex items-center justify-between gap-2 p-3 text-left rounded-xl border border-[#E5DDD0] bg-[#F7F3EC]/70 hover:border-[#5D3A4E] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-serif-display text-[13.5px] font-medium text-[#1F1A17] truncate">
                        {rel.name}
                      </div>
                      <div className="font-mono text-[11px] text-[#887E74] truncate">
                        {rel.freeAllowance}
                      </div>
                    </div>
                    <span className="text-[11.5px] font-medium text-[#5D3A4E] shrink-0">
                      Inspect
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
