import { ArrowUpRight, Bookmark, CopyPlus, Dices, Plus, RefreshCw, Sparkles, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { AiApp, ProjectStack } from '../types/app';
import {
  buildBriefStack,
  CREATIVE_BRIEFS,
  getDomain,
  pickStackAppAlternative,
} from '../utils/catalog';
import { HintTooltip } from './HintTooltip';

interface StacksViewProps {
  stacks: readonly ProjectStack[];
  customStacks: readonly ProjectStack[];
  savedApps: readonly AiApp[];
  allApps: readonly AiApp[];
  appsById: ReadonlyMap<string, AiApp>;
  onInspect: (app: AiApp) => void;
  onSaveStackApps: (apps: AiApp[]) => void;
  onCreateCustomStack: (title: string, appsOverride?: readonly AiApp[], goalOverride?: string) => void;
  onDeleteCustomStack: (id: string) => void;
  onExploreAll: () => void;
}

export function StacksView({
  stacks,
  customStacks,
  savedApps,
  allApps,
  appsById,
  onInspect,
  onSaveStackApps,
  onCreateCustomStack,
  onDeleteCustomStack,
  onExploreAll,
}: StacksViewProps) {
  const [newStackTitle, setNewStackTitle] = useState('');
  const [savedStackNotice, setSavedStackNotice] = useState<string | null>(null);
  const [briefIndex, setBriefIndex] = useState(0);
  const [briefRemixSeed, setBriefRemixSeed] = useState(0);
  const [briefSavedNotice, setBriefSavedNotice] = useState(false);
  const [blueprintOverrides, setBlueprintOverrides] = useState<Record<string, string[]>>({});

  const activeBrief = CREATIVE_BRIEFS[briefIndex % CREATIVE_BRIEFS.length];
  const briefSlots = useMemo(
    () => buildBriefStack(allApps, activeBrief, briefRemixSeed),
    [allApps, activeBrief, briefRemixSeed]
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStackTitle.trim() || savedApps.length === 0) return;
    onCreateCustomStack(newStackTitle);
    setNewStackTitle('');
  };

  const handleSaveAll = (stack: ProjectStack, resolvedIds: readonly string[]) => {
    const resolved = resolvedIds
      .map((id) => appsById.get(id))
      .filter((a): a is AiApp => Boolean(a));
    if (resolved.length === 0) return;
    onSaveStackApps(resolved);
    setSavedStackNotice(stack.id);
    setTimeout(() => setSavedStackNotice(null), 1600);
  };

  const handleSwapStackTool = (stack: ProjectStack, idx: number) => {
    const currentIds = blueprintOverrides[stack.id] ?? stack.appIds;
    const alt = pickStackAppAlternative(allApps, currentIds, idx);
    if (!alt) return;
    const nextIds = currentIds.map((id, i) => (i === idx ? alt.id : id));
    setBlueprintOverrides((prev) => ({ ...prev, [stack.id]: nextIds }));
  };

  const handleForkStack = (stack: ProjectStack, resolvedIds: readonly string[]) => {
    const resolved = resolvedIds
      .map((id) => appsById.get(id))
      .filter((a): a is AiApp => Boolean(a));
    if (resolved.length === 0) return;
    onCreateCustomStack(`${stack.title} (Remix)`, resolved, stack.goal);
    onSaveStackApps(resolved);
  };

  const handleSaveBriefStack = () => {
    const apps = briefSlots.map((s) => s.app);
    if (apps.length === 0) return;
    onCreateCustomStack(activeBrief.title, apps, activeBrief.challenge);
    onSaveStackApps(apps);
    setBriefSavedNotice(true);
    setTimeout(() => setBriefSavedNotice(false), 1600);
  };

  const renderStackCard = (stack: ProjectStack, isCustom: boolean) => {
    const resolvedIds = isCustom ? stack.appIds : blueprintOverrides[stack.id] ?? stack.appIds;

    return (
      <article
        key={stack.id}
        data-testid={isCustom ? 'custom-stack-card' : 'project-stack-card'}
        className="flex flex-col bg-[#FFFEFA] border border-[#E5DDD0] rounded-2xl p-5 gap-3.5 shadow-[0_2px_10px_rgba(31,26,23,0.03)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h2 className="font-serif-display text-[17.5px] font-medium text-[#1F1A17]">
              {stack.title}
            </h2>
            <p className="text-[12.5px] leading-relaxed text-[#5E554E]">{stack.goal}</p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <HintTooltip
              side="top"
              align="right"
              hint="Bookmark every tool in this workflow to your Saved vault in one click."
            >
              <button
                type="button"
                onClick={() => handleSaveAll(stack, resolvedIds)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium rounded-full border border-[#E5DDD0] bg-[#F7F3EC] text-[#5D3A4E] hover:border-[#5D3A4E] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Bookmark className="h-3 w-3" />
                {savedStackNotice === stack.id ? 'Saved!' : `Save ${resolvedIds.length}`}
              </button>
            </HintTooltip>

            {!isCustom && (
              <HintTooltip
                side="top"
                align="right"
                hint="Fork this blueprint into Your Saved Stacks with any swapped tools kept."
              >
                <button
                  type="button"
                  onClick={() => handleForkStack(stack, resolvedIds)}
                  aria-label={`Fork ${stack.title} to your stacks`}
                  className="p-1.5 rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#5E554E] hover:text-[#5D3A4E] hover:border-[#5D3A4E] cursor-pointer"
                >
                  <CopyPlus className="h-3.5 w-3.5" />
                </button>
              </HintTooltip>
            )}

            {isCustom && (
              <button
                type="button"
                onClick={() => onDeleteCustomStack(stack.id)}
                aria-label={`Delete stack ${stack.title}`}
                className="p-1.5 rounded-full text-[#887E74] hover:text-[#1F1A17] hover:bg-[#EFE9DF] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <ol className="space-y-1 text-[12px] text-[#352E2A] border-y border-[#EFE9DF] py-2.5">
          {stack.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="font-mono text-[11px] text-[#5D3A4E] shrink-0">0{i + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {resolvedIds.map((id, idx) => {
            const app = appsById.get(id);
            if (!app) return null;
            return (
              <div
                key={`${app.id}-${idx}`}
                className="flex items-center justify-between gap-2 p-2 rounded-xl border border-[#E5DDD0] bg-[#F7F3EC]/70 hover:border-[#5D3A4E]/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onInspect(app)}
                  className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
                >
                  <img
                    src={app.previewImage}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-8 w-12 rounded-lg object-cover border border-[#E5DDD0] shrink-0 bg-[#EFE9DF]"
                  />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-medium text-[#1F1A17] truncate">
                      {app.name}
                    </div>
                    <div className="font-mono text-[10px] text-[#887E74] truncate">
                      {getDomain(app.url)}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-0.5 shrink-0">
                  {!isCustom && (
                    <HintTooltip
                      side="top"
                      align="right"
                      hint="Swap this slot for an alternative free tool in the same discipline."
                    >
                      <button
                        type="button"
                        onClick={() => handleSwapStackTool(stack, idx)}
                        aria-label={`Swap ${app.name} in ${stack.title}`}
                        className="p-1.5 rounded-full text-[#887E74] hover:text-[#5D3A4E] cursor-pointer"
                      >
                        <RefreshCw className="h-3 w-3" />
                      </button>
                    </HintTooltip>
                  )}

                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${app.name} website`}
                    className="p-1.5 rounded-full text-[#5E554E] hover:text-[#5D3A4E]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </article>
    );
  };

  return (
    <section aria-label="Curated free project stacks" className="space-y-6 py-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E5DDD0]">
        <div>
          <h1 className="font-serif-display text-[22px] font-medium text-[#1F1A17]">
            Project Stacks
          </h1>
          <p className="text-[13px] text-[#5E554E]">
            Multi-tool workflows from the 1,000-tool vault. Draw a creative brief, remix blueprints, or bundle your Saved tools.
          </p>
        </div>
        <button
          type="button"
          onClick={onExploreAll}
          className="text-[12.5px] font-medium text-[#5D3A4E] hover:underline cursor-pointer"
        >
          Browse all 1,000 tools
        </button>
      </div>

      <article
        data-testid="creative-brief-card"
        className="rounded-2xl border border-[#D3C7B6] bg-[#FFFEFA] p-5 space-y-4 shadow-[0_4px_16px_rgba(31,26,23,0.04)]"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 text-[11.5px] font-medium text-[#5D3A4E]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Creative Brief Roulette · {activeBrief.timebox}</span>
            </div>
            <h2 className="font-serif-display text-[19px] font-medium text-[#1F1A17]">
              {activeBrief.title}
            </h2>
            <p className="text-[13px] leading-relaxed text-[#5E554E]">{activeBrief.challenge}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <HintTooltip
              side="bottom"
              align="center"
              hint="Draw a fresh creative or study challenge with a newly matched 3-tool kit."
            >
              <button
                type="button"
                onClick={() => {
                  setBriefIndex((i) => (i + 1) % CREATIVE_BRIEFS.length);
                  setBriefRemixSeed(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-full border border-[#E5DDD0] bg-[#F7F3EC] text-[#1F1A17] hover:border-[#5D3A4E] transition-colors cursor-pointer"
              >
                <Dices className="h-3.5 w-3.5 text-[#5D3A4E]" />
                Draw brief
              </button>
            </HintTooltip>

            <HintTooltip
              side="bottom"
              align="center"
              hint="Keep this challenge but deal 3 different free tools from the vault."
            >
              <button
                type="button"
                onClick={() => setBriefRemixSeed((s) => s + 1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#5E554E] hover:text-[#1F1A17] hover:border-[#5D3A4E] transition-colors cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Remix tools
              </button>
            </HintTooltip>

            <button
              type="button"
              onClick={handleSaveBriefStack}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] hover:bg-[#4A2D3E] transition-colors cursor-pointer"
            >
              <Bookmark className="h-3.5 w-3.5" />
              {briefSavedNotice ? 'Brief saved!' : 'Save as stack'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {briefSlots.map((slot, idx) => (
            <div
              key={`${slot.role}-${slot.app.id}`}
              className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl border border-[#E5DDD0] bg-[#F7F3EC]/80"
            >
              <button
                type="button"
                onClick={() => onInspect(slot.app)}
                className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
              >
                <img
                  src={slot.app.previewImage}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-9 w-13 rounded-lg object-cover border border-[#E5DDD0] shrink-0 bg-[#EFE9DF]"
                />
                <div className="min-w-0">
                  <div className="text-[10.5px] font-medium text-[#5D3A4E] truncate">
                    0{idx + 1}. {slot.role}
                  </div>
                  <div className="font-serif-display text-[13.5px] font-medium text-[#1F1A17] truncate">
                    {slot.app.name}
                  </div>
                  <div className="font-mono text-[10px] text-[#887E74] truncate">
                    {slot.app.freeAllowance}
                  </div>
                </div>
              </button>

              <a
                href={slot.app.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${slot.app.name} website`}
                className="p-1.5 rounded-full text-[#5E554E] hover:text-[#5D3A4E] shrink-0"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </article>

      <form
        onSubmit={handleCreate}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-[#E5DDD0] bg-[#FFFEFA]"
      >
        <div className="space-y-0.5">
          <p className="text-[13px] font-medium text-[#1F1A17]">
            Build a custom stack from your Saved vault ({savedApps.length}{' '}
            {savedApps.length === 1 ? 'tool' : 'tools'})
          </p>
          <p className="text-[12px] text-[#887E74]">
            {savedApps.length === 0
              ? 'Bookmark tools in Discover or Daily Deck first, then bundle them here.'
              : 'Name your workflow below to save a reusable stack locally.'}
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto min-w-0 sm:shrink-0">
          <label htmlFor="custom-stack-name" className="sr-only">
            New stack name
          </label>
          <input
            id="custom-stack-name"
            type="text"
            value={newStackTitle}
            onChange={(e) => setNewStackTitle(e.target.value)}
            disabled={savedApps.length === 0}
            placeholder="e.g. Biology Thesis Kit"
            className="flex-1 min-w-0 sm:w-52 h-9 px-3 text-[12.5px] bg-[#F7F3EC] text-[#1F1A17] placeholder:text-[#887E74] border border-[#E5DDD0] rounded-full focus:outline-none focus:border-[#5D3A4E] disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={savedApps.length === 0 || !newStackTitle.trim()}
            className="inline-flex items-center gap-1 h-9 px-4 text-[12px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] hover:bg-[#4A2D3E] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Save stack
          </button>
        </div>
      </form>

      {customStacks.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-[13px] font-semibold text-[#5E554E]">
            Your Saved Stacks ({customStacks.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {customStacks.map((stack) => renderStackCard(stack, true))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h2 className="text-[13px] font-semibold text-[#5E554E]">
          Curated Blueprints ({stacks.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {stacks.map((stack) => renderStackCard(stack, false))}
        </div>
      </div>
    </section>
  );
}
