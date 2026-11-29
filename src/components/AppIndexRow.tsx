import { useState } from 'react';
import { ArrowUpRight, Bookmark, Check, Plus } from 'lucide-react';
import type { AiApp } from '../types/app';
import { formatCardMeta, getDomain } from '../utils/catalog';

interface AppIndexRowProps {
  app: AiApp;
  isSaved: boolean;
  isCompared: boolean;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onInspect: (app: AiApp) => void;
}

export function AppIndexRow({
  app,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onInspect,
}: AppIndexRowProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const domain = getDomain(app.url);

  return (
    <article
      data-testid="app-index-row"
      className="flex flex-col sm:flex-row sm:items-center gap-3.5 px-4 py-3 bg-[#FFFEFA] border-b border-[#EFE9DF] last:border-b-0 hover:bg-[#F7F3EC]/70 transition-colors"
    >
      <button
        type="button"
        onClick={() => onInspect(app)}
        aria-label={`Preview details for ${app.name}`}
        className="flex items-center gap-3.5 min-w-0 sm:w-68 shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5D3A4E]"
      >
        <div className="h-10 w-18 shrink-0 overflow-hidden rounded-lg border border-[#E5DDD0] bg-[#EFE9DF]">
          {!imgFailed ? (
            <img
              src={app.previewImage}
              alt={`${app.name} preview`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center font-mono text-[9px] text-[#887E74]">
              {domain.slice(0, 6)}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <h2 className="font-serif-display text-[15px] font-medium text-[#1F1A17] truncate">
            {app.name}
          </h2>
          <p className="font-mono text-[11px] text-[#887E74] truncate">{domain}</p>
        </div>
      </button>

      <div className="flex-1 min-w-0 space-y-0.5">
        <p className="text-[12.5px] text-[#1F1A17] truncate">{app.points[0]}</p>
        <p className="text-[11.5px] text-[#887E74] truncate">
          {formatCardMeta(app)} · {app.modality} · {app.hasOptionalPro ? 'Optional Pro' : '100% free'}
        </p>
      </div>

      <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
        <button
          type="button"
          onClick={() => onToggleCompare(app.id)}
          aria-label={isCompared ? `Remove ${app.name} from compare` : `Compare ${app.name}`}
          aria-pressed={isCompared}
          className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium border rounded-full transition-colors cursor-pointer ${
            isCompared
              ? 'text-[#5D3A4E] bg-[#F3EBF0] border-[#5D3A4E]/40'
              : 'text-[#5E554E] border-[#E5DDD0] bg-[#FFFEFA] hover:text-[#1F1A17]'
          }`}
        >
          {isCompared ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
          Compare
        </button>

        <button
          type="button"
          onClick={() => onToggleSave(app.id)}
          aria-label={isSaved ? `Remove ${app.name} from saved` : `Save ${app.name}`}
          aria-pressed={isSaved}
          className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
            isSaved
              ? 'text-[#FFFEFA] bg-[#5D3A4E] border-[#5D3A4E]'
              : 'text-[#5E554E] border-[#E5DDD0] bg-[#FFFEFA] hover:text-[#5D3A4E]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${app.name} website`}
          className="inline-flex items-center gap-1 px-3 py-1 text-[11.5px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] hover:bg-[#4A2D3E] transition-colors whitespace-nowrap"
        >
          Open
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </article>
  );
}
