import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Expand,
  Gem,
  Link2,
  RotateCcw,
  Shuffle,
  Undo2,
  X,
} from 'lucide-react';
import type { AiApp, AppCategory, DeckMode } from '../types/app';
import {
  ALL_CATEGORIES,
  buildDeckOrder,
  getComplementaryTools,
  getCreativePrompt,
  getDomain,
} from '../utils/catalog';
import { HintTooltip } from './HintTooltip';

interface CuratedDeckViewProps {
  apps: readonly AiApp[];
  allApps: readonly AiApp[];
  allAppsCount: number;
  hasActiveFilters: boolean;
  savedIds: ReadonlySet<string>;
  onToggleSave: (id: string) => void;
  onSavePair: (apps: AiApp[]) => void;
  onInspect: (app: AiApp) => void;
  onResetFilters: () => void;
}

export function CuratedDeckView({
  apps,
  allApps,
  allAppsCount,
  hasActiveFilters,
  savedIds,
  onToggleSave,
  onSavePair,
  onInspect,
  onResetFilters,
}: CuratedDeckViewProps) {
  const [deckCategory, setDeckCategory] = useState<AppCategory | 'All'>('All');
  const [noLoginOnly, setNoLoginOnly] = useState(false);
  const [deckMode, setDeckMode] = useState<DeckMode>('curated');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [sessionSavedCount, setSessionSavedCount] = useState(0);
  const [showPartner, setShowPartner] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const deckApps = useMemo(
    () =>
      buildDeckOrder(apps, {
        category: deckCategory,
        noLoginOnly,
        mode: deckMode,
        shuffleSeed,
      }),
    [apps, deckCategory, noLoginOnly, deckMode, shuffleSeed]
  );

  useEffect(() => {
    setCursor(0);
    setHistory([]);
  }, [deckApps.length, deckCategory, noLoginOnly, deckMode, shuffleSeed]);

  const currentApp = deckApps.length > 0 ? deckApps[cursor % deckApps.length] : null;

  const partnerTools = useMemo(
    () => (currentApp ? getComplementaryTools(allApps, currentApp, 1) : []),
    [allApps, currentApp]
  );
  const partnerTool = partnerTools[0] ?? null;

  useEffect(() => {
    setImgFailed(false);
    setShowPartner(false);
  }, [currentApp?.id]);

  const advance = () => {
    if (deckApps.length === 0) return;
    setHistory((prev) => [...prev.slice(-24), cursor]);
    setReviewedCount((n) => n + 1);
    setCursor((i) => (i + 1) % deckApps.length);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prevIdx = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setCursor(prevIdx);
  };

  const handleSaveAndNext = () => {
    if (!currentApp) return;
    if (!savedIds.has(currentApp.id)) {
      onToggleSave(currentApp.id);
      setSessionSavedCount((n) => n + 1);
    }
    advance();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'j') {
        e.preventDefault();
        advance();
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveAndNext();
      } else if (e.key.toLowerCase() === 'z' || e.key === 'Backspace') {
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!currentApp) {
    return (
      <div className="mx-auto max-w-lg my-12 p-8 bg-[#FFFEFA] border border-[#E5DDD0] rounded-2xl text-center space-y-3">
        <h1 className="font-serif-display text-[22px] text-[#1F1A17]">No tools match this deck</h1>
        <p className="text-[13.5px] text-[#5E554E]">
          Try switching category focus, disabling no-login-only, or resetting filters.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {deckCategory !== 'All' && (
            <button
              type="button"
              onClick={() => setDeckCategory('All')}
              className="px-4 py-2 text-[12.5px] font-medium rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#1F1A17] hover:border-[#5D3A4E] cursor-pointer"
            >
              All categories
            </button>
          )}
          {noLoginOnly && (
            <button
              type="button"
              onClick={() => setNoLoginOnly(false)}
              className="px-4 py-2 text-[12.5px] font-medium rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#1F1A17] hover:border-[#5D3A4E] cursor-pointer"
            >
              Allow sign-up tools
            </button>
          )}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-4 py-2 text-[12.5px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] hover:bg-[#4A2D3E] cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>
    );
  }

  const domain = getDomain(currentApp.url);
  const isSaved = savedIds.has(currentApp.id);
  const isPairSaved = partnerTool ? isSaved && savedIds.has(partnerTool.id) : false;
  const cardNum = (cursor % deckApps.length) + 1;
  const creativePrompt = getCreativePrompt(currentApp);

  return (
    <section aria-label="Curated Daily Deck" className="mx-auto max-w-xl py-1 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-serif-display text-[21px] font-medium text-[#1F1A17] leading-tight">
            Daily Deck
          </h1>
          <p className="text-[12px] text-[#5E554E]">
            {deckMode === 'gems' ? 'Hidden Gems · ' : ''}
            <span className="font-mono text-[#1F1A17]">
              {deckApps.length.toLocaleString()}
            </span>{' '}
            {deckApps.length === allAppsCount ? 'free AI tools' : 'matching tools'} · Card{' '}
            <span className="font-mono">{cardNum}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <label htmlFor="deck-category-focus" className="sr-only">
            Deck category focus
          </label>
          <select
            id="deck-category-focus"
            value={deckCategory}
            onChange={(e) => setDeckCategory(e.target.value as AppCategory | 'All')}
            className="h-8 px-2.5 text-[11.5px] bg-[#FFFEFA] text-[#1F1A17] border border-[#E5DDD0] rounded-full focus:outline-none focus:border-[#5D3A4E] cursor-pointer"
          >
            <option value="All">All categories</option>
            {ALL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <HintTooltip
            side="bottom"
            align="center"
            hint="Hidden Gems: surfaces indie open spaces and 100%-free tools deep inside the 1,000-tool vault."
          >
            <button
              type="button"
              onClick={() => setDeckMode((m) => (m === 'curated' ? 'gems' : 'curated'))}
              aria-pressed={deckMode === 'gems'}
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium rounded-full border transition-colors cursor-pointer ${
                deckMode === 'gems'
                  ? 'bg-[#5D3A4E] text-[#FFFEFA] border-[#5D3A4E]'
                  : 'bg-[#FFFEFA] text-[#5E554E] border-[#E5DDD0] hover:text-[#1F1A17]'
              }`}
            >
              <Gem className="h-3 w-3" />
              Gems
            </button>
          </HintTooltip>

          <HintTooltip
            side="bottom"
            align="center"
            hint="Only show tools you can use immediately without creating an account."
          >
            <button
              type="button"
              onClick={() => setNoLoginOnly((v) => !v)}
              aria-pressed={noLoginOnly}
              className={`px-2.5 py-1 text-[11.5px] font-medium rounded-full border transition-colors cursor-pointer ${
                noLoginOnly
                  ? 'bg-[#5D3A4E] text-[#FFFEFA] border-[#5D3A4E]'
                  : 'bg-[#FFFEFA] text-[#5E554E] border-[#E5DDD0] hover:text-[#1F1A17]'
              }`}
            >
              No login
            </button>
          </HintTooltip>

          <HintTooltip
            side="bottom"
            align="right"
            hint="Randomize the order of the current deck."
          >
            <button
              type="button"
              onClick={() => setShuffleSeed((s) => s + 1)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#1F1A17] hover:border-[#5D3A4E] transition-colors cursor-pointer"
            >
              <Shuffle className="h-3 w-3 text-[#5D3A4E]" />
              Shuffle
            </button>
          </HintTooltip>

          {cursor > 0 && (
            <button
              type="button"
              onClick={() => {
                setCursor(0);
                setHistory([]);
              }}
              aria-label="Restart deck"
              title="Restart deck"
              className="p-1.5 rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#5E554E] hover:text-[#1F1A17] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      <article
        data-testid="deck-profile-card"
        className="bg-[#FFFEFA] border border-[#E5DDD0] rounded-3xl overflow-hidden shadow-[0_12px_32px_rgba(31,26,23,0.06)]"
      >
        <div className="aspect-[16/9] max-h-[225px] w-full overflow-hidden bg-[#EFE9DF] border-b border-[#EFE9DF]">
          {!imgFailed ? (
            <img
              src={currentApp.previewImage}
              alt={`${currentApp.name} live interface preview`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-mono text-[13px] text-[#887E74]">
              {domain}
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <h2 className="font-serif-display text-[22px] font-medium text-[#1F1A17] leading-tight truncate">
                {currentApp.name}
              </h2>
              <p className="text-[12px] text-[#5E554E] truncate">
                {currentApp.category} · {currentApp.modality} · {currentApp.accountRequired} ·{' '}
                {currentApp.hasOptionalPro ? 'Optional Pro' : '100% Free'}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {partnerTool && (
                <HintTooltip
                  side="top"
                  align="right"
                  hint="Two-Tool Chemistry: pair this app with a complementary free tool from another category."
                >
                  <button
                    type="button"
                    onClick={() => setShowPartner((v) => !v)}
                    aria-expanded={showPartner}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11.5px] font-medium rounded-full border transition-colors cursor-pointer ${
                      showPartner
                        ? 'bg-[#5D3A4E] text-[#FFFEFA] border-[#5D3A4E]'
                        : 'bg-[#F7F3EC] text-[#5D3A4E] border-[#E5DDD0] hover:border-[#5D3A4E]'
                    }`}
                  >
                    <Link2 className="h-3 w-3" />
                    Pair it
                  </button>
                </HintTooltip>
              )}

              <button
                type="button"
                onClick={() => onInspect(currentApp)}
                aria-label={`Inspect ${currentApp.name} details`}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11.5px] font-medium rounded-full border border-[#E5DDD0] bg-[#F7F3EC] text-[#1F1A17] hover:border-[#5D3A4E] cursor-pointer"
              >
                <Expand className="h-3 w-3 text-[#5D3A4E]" />
                Details
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="border-t border-[#EFE9DF] pt-2.5 space-y-0.5">
              <p className="text-[11px] font-medium text-[#887E74]">What makes it stand out</p>
              <p className="font-serif-display text-[15px] leading-snug text-[#1F1A17]">
                {currentApp.points[0] ?? currentApp.name}
              </p>
            </div>

            <div className="border-t border-[#EFE9DF] pt-2.5 space-y-0.5">
              <p className="text-[11px] font-medium text-[#887E74]">Free tier reality</p>
              <p className="text-[12.5px] leading-snug text-[#332C28]">
                <span className="font-medium text-[#5D3A4E]">{currentApp.freeAllowance}</span>
                {currentApp.points[1] ? ` — ${currentApp.points[1]}` : ''}
              </p>
            </div>

            <div className="border-t border-[#EFE9DF] pt-2.5 space-y-0.5">
              <p className="text-[11px] font-medium text-[#887E74]">Try this creative angle</p>
              <p className="text-[12.5px] leading-snug text-[#332C28]">{creativePrompt}</p>
            </div>
          </div>

          {showPartner && partnerTool && (
            <div
              data-testid="deck-partner-box"
              className="rounded-2xl border border-[#D3C7B6] bg-[#F7F3EC] p-3 flex items-center justify-between gap-2.5"
            >
              <button
                type="button"
                onClick={() => onInspect(partnerTool)}
                className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
              >
                <img
                  src={partnerTool.previewImage}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-9 w-14 rounded-lg object-cover border border-[#E5DDD0] shrink-0 bg-[#EFE9DF]"
                />
                <div className="min-w-0">
                  <div className="text-[10.5px] font-medium text-[#5D3A4E]">
                    Complementary {partnerTool.modality} partner
                  </div>
                  <div className="font-serif-display text-[14px] font-medium text-[#1F1A17] truncate">
                    {partnerTool.name}
                  </div>
                  <div className="text-[11px] text-[#5E554E] truncate">
                    {partnerTool.points[0] ?? partnerTool.freeAllowance}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSavePair([currentApp, partnerTool]);
                  setSessionSavedCount((n) => n + 1);
                }}
                className={`px-3 py-1.5 text-[11.5px] font-medium rounded-full border shrink-0 transition-colors cursor-pointer ${
                  isPairSaved
                    ? 'bg-[#5D3A4E] text-[#FFFEFA] border-[#5D3A4E]'
                    : 'bg-[#FFFEFA] text-[#5D3A4E] border-[#E5DDD0] hover:border-[#5D3A4E]'
                }`}
              >
                {isPairSaved ? 'Pair saved' : 'Save pair'}
              </button>
            </div>
          )}

          <div className="border-t border-[#EFE9DF] pt-2.5 flex items-center justify-between gap-3">
            <a
              href={currentApp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[#5D3A4E] hover:underline"
            >
              <span>Visit {domain}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <span className="text-[11px] text-[#887E74]">
              {isSaved ? 'In your Saved vault' : 'Keys: S Save · ← Pass · Z Undo'}
            </span>
          </div>
        </div>
      </article>

      <div className="flex items-center justify-center gap-3.5 sm:gap-5 pt-0.5">
        <HintTooltip side="top" align="center" hint="Step back to the previous card (Z).">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            aria-label="Go back to previous tool"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#5E554E] hover:text-[#1F1A17] hover:border-[#5D3A4E]/40 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <Undo2 className="h-4 w-4" />
          </button>
        </HintTooltip>

        <HintTooltip side="top" align="center" hint="Skip for now and show the next tool (←).">
          <button
            type="button"
            onClick={advance}
            aria-label={`Pass ${currentApp.name} and show next`}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#5E554E] shadow-sm hover:border-[#1F1A17]/30 hover:text-[#1F1A17] hover:scale-105 transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </HintTooltip>

        <a
          href={currentApp.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${currentApp.name} website`}
          className="inline-flex h-10 items-center gap-1.5 px-5 rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[12.5px] font-medium text-[#1F1A17] hover:border-[#5D3A4E] transition-colors"
        >
          Open site
          <ArrowUpRight className="h-3.5 w-3.5 text-[#5D3A4E]" />
        </a>

        <HintTooltip side="top" align="center" hint="Bookmark to your Saved vault and advance (S).">
          <button
            type="button"
            onClick={handleSaveAndNext}
            aria-label={`Save ${currentApp.name} to vault and show next`}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5D3A4E] text-[#FFFEFA] shadow-md hover:bg-[#4A2D3E] hover:scale-105 transition-all cursor-pointer"
          >
            {isSaved ? <Check className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}
          </button>
        </HintTooltip>
      </div>

      <p className="text-center text-[11px] font-mono text-[#887E74]">
        Reviewed {reviewedCount} · Saved {sessionSavedCount} this session
      </p>
    </section>
  );
}
