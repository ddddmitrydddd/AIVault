import { useState } from 'react';
import { ArrowUpRight, Bookmark, Check, Plus } from 'lucide-react';
import type { AiApp } from '../types/app';
import { getDomain } from '../utils/catalog';
import { HintTooltip } from './HintTooltip';

interface AppCardProps {
  app: AiApp;
  isSaved: boolean;
  isCompared: boolean;
  note?: string;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onInspect: (app: AiApp) => void;
}

export function AppCard({
  app,
  isSaved,
  isCompared,
  note,
  onToggleSave,
  onToggleCompare,
  onInspect,
}: AppCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const domain = getDomain(app.url);
  const shortMeta = `${app.category} · ${app.freeAllowance}`;

  return (
    <article
      data-testid="app-card"
      className="group flex flex-col bg-[#FFFEFA] border border-[#E5DDD0] rounded-2xl overflow-hidden shadow-[0_1px_6px_rgba(31,26,23,0.03)] hover:shadow-[0_8px_20px_rgba(31,26,23,0.06)] hover:border-[#D3C7B6] transition-all duration-200"
    >
      <button
        type="button"
        onClick={() => onInspect(app)}
        aria-label={`Preview details for ${app.name}`}
        className="relative aspect-[2/1] w-full overflow-hidden border-b border-[#EFE9DF] bg-[#EFE9DF] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#5D3A4E]"
      >
        {!imgFailed ? (
          <img
            src={app.previewImage}
            alt={`${app.name} website preview`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-3 bg-[#EFE9DF] text-[#5E554E]">
            <span className="font-mono text-[10.5px] text-[#887E74] truncate">{domain}</span>
            <span className="font-serif-display text-[14px] font-medium text-[#1F1A17] truncate">
              {app.name}
            </span>
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col p-3.5 gap-2">
        <div className="flex items-start justify-between gap-1.5">
          <button
            type="button"
            onClick={() => onInspect(app)}
            className="min-w-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5D3A4E]"
          >
            <h2 className="font-serif-display text-[15.5px] font-medium leading-snug text-[#1F1A17] group-hover:text-[#5D3A4E] transition-colors truncate">
              {app.name}
            </h2>
            <p className="text-[11.5px] text-[#887E74] truncate" title={shortMeta}>
              {shortMeta}
            </p>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <HintTooltip
              side="top"
              align="right"
              hint={
                isCompared
                  ? 'Queued for side-by-side comparison.'
                  : 'Compare: queue up to 3 tools to compare limits & logins side-by-side.'
              }
            >
              <button
                type="button"
                onClick={() => onToggleCompare(app.id)}
                aria-label={isCompared ? `Remove ${app.name} from compare` : `Compare ${app.name}`}
                aria-pressed={isCompared}
                className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5D3A4E] ${
                  isCompared
                    ? 'opacity-100 border-[#5D3A4E]/40 text-[#5D3A4E] bg-[#F3EBF0]'
                    : 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 border-[#E5DDD0] text-[#5E554E] bg-[#FFFEFA] hover:text-[#1F1A17] hover:border-[#5D3A4E]/40'
                }`}
              >
                {isCompared ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
              </button>
            </HintTooltip>

            <HintTooltip
              side="top"
              align="right"
              hint={isSaved ? 'Remove from Saved vault.' : 'Save to your personal vault.'}
            >
              <button
                type="button"
                onClick={() => onToggleSave(app.id)}
                aria-label={isSaved ? `Remove ${app.name} from saved` : `Save ${app.name}`}
                aria-pressed={isSaved}
                className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5D3A4E] ${
                  isSaved
                    ? 'border-[#5D3A4E] bg-[#5D3A4E] text-[#FFFEFA]'
                    : 'border-[#E5DDD0] bg-[#F7F3EC] text-[#5E554E] hover:text-[#5D3A4E] hover:border-[#5D3A4E]/40'
                }`}
              >
                <Bookmark className="h-3 w-3" fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </HintTooltip>
          </div>
        </div>

        <ul className="border-t border-[#EFE9DF] pt-2 space-y-1 text-[12px] leading-[1.35] text-[#352E2A]">
          {app.points.slice(0, 2).map((pt, idx) => (
            <li key={idx} className="flex items-start gap-1.5 min-w-0">
              <span aria-hidden="true" className="text-[#5D3A4E] select-none shrink-0">
                –
              </span>
              <span className="truncate">{pt}</span>
            </li>
          ))}
        </ul>

        {note && note.trim() !== '' && (
          <p className="text-[11px] italic text-[#5D3A4E] truncate">Note: {note}</p>
        )}

        <div className="mt-auto pt-1 flex items-center justify-between gap-2">
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${app.name} website`}
            className="inline-flex items-center gap-0.5 text-[11.5px] font-medium text-[#5D3A4E] hover:underline truncate"
          >
            <span className="truncate">{domain}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" />
          </a>

          <span className="text-[11px] text-[#887E74] whitespace-nowrap shrink-0">
            {app.hasOptionalPro ? 'Optional Pro' : '100% free'}
          </span>
        </div>
      </div>
    </article>
  );
}
