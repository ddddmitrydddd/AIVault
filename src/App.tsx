import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, FolderPlus, X } from 'lucide-react';
import rawApps from './data/apps.json';
import type {
  AccessFilter,
  AiApp,
  AppCategory,
  AppModality,
  AppTask,
  MainTab,
  MatchGoal,
  ProjectStack,
  SortMode,
  ViewMode,
} from './types/app';
import {
  buildGoalMatchKit,
  countByCategory,
  createCustomStack,
  exportSavedMarkdown,
  filterApps,
  getComplementaryTools,
  getRelatedApps,
  pickRandomApp,
  pickSlotAlternative,
  PROJECT_STACKS,
  type QuickLens,
} from './utils/catalog';
import { TopBar } from './components/TopBar';
import { FilterBar } from './components/FilterBar';
import { GoalMatcherBar } from './components/GoalMatcherBar';
import { CuratedDeckView } from './components/CuratedDeckView';
import { AppCard } from './components/AppCard';
import { AppIndexRow } from './components/AppIndexRow';
import { StacksView } from './components/StacksView';
import { AppDetailModal } from './components/AppDetailModal';
import { CompareModal } from './components/CompareModal';

const STORAGE_KEY = 'vaultai2:saved-ids:v1';
const NOTES_STORAGE_KEY = 'vaultai2:notes:v1';
const CUSTOM_STACKS_KEY = 'vaultai2:custom-stacks:v1';
const PAGE_SIZE = 60;

const ALL_APPS = rawApps as AiApp[];

function loadSavedIds(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function loadNotes(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function loadCustomStacks(): ProjectStack[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_STACKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [mainTab, setMainTab] = useState<MainTab>('discover');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AppCategory | 'All'>('All');
  const [task, setTask] = useState<AppTask | 'All'>('All');
  const [modality, setModality] = useState<AppModality | 'All'>('All');
  const [access, setAccess] = useState<AccessFilter>('all');
  const [sort, setSort] = useState<SortMode>('curated');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadSavedIds());
  const [notesById, setNotesById] = useState<Record<string, string>>(() => loadNotes());
  const [customStacks, setCustomStacks] = useState<ProjectStack[]>(() => loadCustomStacks());
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isMatcherOpen, setIsMatcherOpen] = useState(false);
  const [matchGoal, setMatchGoal] = useState<MatchGoal>('study');
  const [slotOverrides, setSlotOverrides] = useState<Record<number, AiApp>>({});
  const [copiedMd, setCopiedMd] = useState(false);
  const [savedStackTitle, setSavedStackTitle] = useState('');
  const [showQuickStackInput, setShowQuickStackInput] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [inspectedApp, setInspectedApp] = useState<AiApp | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(savedIds)));
    } catch {
      // ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesById));
    } catch {
      // ignore storage quota errors
    }
  }, [notesById]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_STACKS_KEY, JSON.stringify(customStacks));
    } catch {
      // ignore storage quota errors
    }
  }, [customStacks]);

  useEffect(() => {
    setSlotOverrides({});
  }, [matchGoal, access, modality]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        setMainTab('discover');
        setTimeout(() => searchRef.current?.focus(), 0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const appsById = useMemo(() => new Map(ALL_APPS.map((a) => [a.id, a])), []);
  const counts = useMemo(() => countByCategory(ALL_APPS), []);

  const savedAppsList = useMemo(
    () => ALL_APPS.filter((a) => savedIds.has(a.id)),
    [savedIds]
  );

  const filteredApps = useMemo(
    () =>
      filterApps(ALL_APPS, {
        query,
        category,
        task,
        modality,
        access,
        savedIds,
        sort,
      }),
    [query, category, task, modality, access, savedIds, sort]
  );

  const visibleApps = useMemo(() => filteredApps.slice(0, limit), [filteredApps, limit]);

  const baseMatchedKitSlots = useMemo(
    () =>
      isMatcherOpen
        ? buildGoalMatchKit(ALL_APPS, { goal: matchGoal, access, modality })
        : [],
    [isMatcherOpen, matchGoal, access, modality]
  );

  const matchedKitSlots = useMemo(
    () =>
      baseMatchedKitSlots.map((slot, idx) => ({
        role: slot.role,
        app: slotOverrides[idx] ?? slot.app,
      })),
    [baseMatchedKitSlots, slotOverrides]
  );

  const compareApps = useMemo(
    () =>
      compareIds
        .map((id) => appsById.get(id))
        .filter((a): a is AiApp => Boolean(a)),
    [compareIds, appsById]
  );

  const relatedApps = useMemo(
    () => (inspectedApp ? getRelatedApps(ALL_APPS, inspectedApp, 4) : []),
    [inspectedApp]
  );

  const complementaryApps = useMemo(
    () => (inspectedApp ? getComplementaryTools(ALL_APPS, inspectedApp, 2) : []),
    [inspectedApp]
  );

  const inspectedIndex = useMemo(
    () => (inspectedApp ? filteredApps.findIndex((a) => a.id === inspectedApp.id) : -1),
    [inspectedApp, filteredApps]
  );

  const hasActiveFilters =
    query.trim() !== '' ||
    category !== 'All' ||
    task !== 'All' ||
    modality !== 'All' ||
    access !== 'all' ||
    sort !== 'curated';

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleChangeNote = (id: string, note: string) => {
    setNotesById((prev) => {
      if (!note) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: note };
    });
  };

  const handleSaveKit = (apps: AiApp[]) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      for (const a of apps) next.add(a.id);
      return next;
    });
  };

  const handleCreateCustomStack = (
    title: string,
    appsOverride?: readonly AiApp[],
    goalOverride?: string
  ) => {
    const source = appsOverride ?? savedAppsList;
    const created = createCustomStack(title, source, goalOverride);
    if (!created) return;
    setCustomStacks((prev) => [created, ...prev]);
  };

  const handleDeleteCustomStack = (id: string) => {
    setCustomStacks((prev) => prev.filter((s) => s.id !== id));
  };

  const handleShuffleSlot = (slotIndex: number) => {
    const nextApp = pickSlotAlternative(ALL_APPS, {
      goal: matchGoal,
      slotIndex,
      currentSlots: matchedKitSlots,
      access,
      modality,
    });
    if (!nextApp) return;
    setSlotOverrides((prev) => ({ ...prev, [slotIndex]: nextApp }));
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleResetFilters = () => {
    setQuery('');
    setCategory('All');
    setTask('All');
    setModality('All');
    setAccess('all');
    setSort('curated');
    setLimit(PAGE_SIZE);
  };

  const handleApplyLens = (lens: QuickLens) => {
    const alreadyActive =
      category === lens.category &&
      task === lens.task &&
      modality === lens.modality &&
      access === lens.access;
    if (alreadyActive) {
      handleResetFilters();
      return;
    }
    setCategory(lens.category);
    setTask(lens.task);
    setModality(lens.modality);
    setAccess(lens.access);
    setLimit(PAGE_SIZE);
  };

  const handleSelectDiscover = () => {
    setMainTab('discover');
    handleResetFilters();
  };

  const handleToggleSavedView = () => {
    setMainTab('discover');
    setAccess((prev) => (prev === 'saved' ? 'all' : 'saved'));
    setLimit(PAGE_SIZE);
  };

  const handleSurpriseMe = () => {
    const pool = filteredApps.length > 0 ? filteredApps : ALL_APPS;
    const picked = pickRandomApp(pool, inspectedApp?.id);
    if (picked) setInspectedApp(picked);
  };

  const handleCopyMarkdown = async () => {
    const md = exportSavedMarkdown(filteredApps, notesById);
    try {
      await navigator.clipboard.writeText(md);
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      // clipboard blocked fallback
    }
  };

  const handleDownloadMarkdown = () => {
    const md = exportSavedMarkdown(filteredApps, notesById);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vault-ai-saved-tools.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleQuickStackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!savedStackTitle.trim() || filteredApps.length === 0) return;
    handleCreateCustomStack(savedStackTitle, filteredApps);
    setSavedStackTitle('');
    setShowQuickStackInput(false);
    setMainTab('stacks');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#1F1A17]">
      <TopBar
        mainTab={mainTab}
        activeAccess={access}
        savedCount={savedIds.size}
        onSelectDiscover={handleSelectDiscover}
        onSelectDeck={() => setMainTab('deck')}
        onSelectStacks={() => setMainTab('stacks')}
        onToggleSavedView={handleToggleSavedView}
      />

      {mainTab === 'discover' && (
        <FilterBar
          query={query}
          onQueryChange={(v) => {
            setQuery(v);
            setLimit(PAGE_SIZE);
          }}
          category={category}
          onCategoryChange={(cat) => {
            setCategory(cat);
            if (access === 'saved') setAccess('all');
            setLimit(PAGE_SIZE);
          }}
          task={task}
          onTaskChange={(t) => {
            setTask(t);
            setLimit(PAGE_SIZE);
          }}
          modality={modality}
          onModalityChange={(m) => {
            setModality(m);
            setLimit(PAGE_SIZE);
          }}
          access={access}
          onAccessChange={(next) => {
            setAccess(next);
            setLimit(PAGE_SIZE);
          }}
          sort={sort}
          onSortChange={setSort}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          isMatcherOpen={isMatcherOpen}
          onToggleMatcher={() => setIsMatcherOpen((v) => !v)}
          onApplyLens={handleApplyLens}
          onSurpriseMe={handleSurpriseMe}
          onResetFilters={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
          counts={counts}
          totalCount={ALL_APPS.length}
          totalFiltered={filteredApps.length}
          visibleCount={visibleApps.length}
          searchRef={searchRef}
        />
      )}

      {mainTab === 'discover' && isMatcherOpen && (
        <GoalMatcherBar
          goal={matchGoal}
          onGoalChange={setMatchGoal}
          access={access}
          onAccessChange={(next) => {
            setAccess(next);
            setLimit(PAGE_SIZE);
          }}
          modality={modality}
          slots={matchedKitSlots}
          onShuffleSlot={handleShuffleSlot}
          onInspect={setInspectedApp}
          onSaveKit={handleSaveKit}
          onClose={() => setIsMatcherOpen(false)}
        />
      )}

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 sm:px-8 py-5">
        {mainTab === 'stacks' ? (
          <StacksView
            stacks={PROJECT_STACKS}
            customStacks={customStacks}
            savedApps={savedAppsList}
            allApps={ALL_APPS}
            appsById={appsById}
            onInspect={setInspectedApp}
            onSaveStackApps={handleSaveKit}
            onCreateCustomStack={handleCreateCustomStack}
            onDeleteCustomStack={handleDeleteCustomStack}
            onExploreAll={handleSelectDiscover}
          />
        ) : mainTab === 'deck' ? (
          <CuratedDeckView
            apps={filteredApps}
            allApps={ALL_APPS}
            allAppsCount={ALL_APPS.length}
            hasActiveFilters={hasActiveFilters}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSavePair={handleSaveKit}
            onInspect={setInspectedApp}
            onResetFilters={handleResetFilters}
          />
        ) : visibleApps.length === 0 ? (
          <div className="mx-auto max-w-md my-12 p-7 bg-[#FFFEFA] border border-[#E5DDD0] rounded-2xl text-center space-y-3">
            <p className="font-serif-display text-[18px] font-medium text-[#1F1A17]">
              {access === 'saved' && savedIds.size === 0
                ? 'No saved tools yet'
                : 'No matching free AI tools'}
            </p>
            <p className="text-[13px] text-[#5E554E]">
              {access === 'saved' && savedIds.size === 0
                ? 'Bookmark any tool card to build your personal project vault.'
                : 'Try broadening your search, task, or format filter.'}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-1 px-4 py-2 text-[12.5px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] hover:bg-[#4A2D3E] transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {access === 'saved' && filteredApps.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DDD0]">
                <span className="text-[13px] text-[#5E554E]">
                  Saved vault · {filteredApps.length}{' '}
                  {filteredApps.length === 1 ? 'tool' : 'tools'}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {showQuickStackInput ? (
                    <form onSubmit={handleQuickStackSubmit} className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={savedStackTitle}
                        onChange={(e) => setSavedStackTitle(e.target.value)}
                        placeholder="Stack name…"
                        autoFocus
                        className="h-8 px-3 text-[12px] bg-[#FFFEFA] border border-[#5D3A4E] rounded-full focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="h-8 px-3 text-[11.5px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] cursor-pointer"
                      >
                        Create
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowQuickStackInput(false)}
                        aria-label="Cancel creating stack"
                        className="p-1 text-[#887E74] hover:text-[#1F1A17] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowQuickStackInput(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#5D3A4E] hover:border-[#5D3A4E] cursor-pointer"
                    >
                      <FolderPlus className="h-3.5 w-3.5" />
                      Save as Stack
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyMarkdown}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#1F1A17] hover:border-[#5D3A4E] cursor-pointer"
                  >
                    {copiedMd ? (
                      <Check className="h-3.5 w-3.5 text-[#5D3A4E]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedMd ? 'Copied Markdown' : 'Copy Markdown'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#1F1A17] hover:border-[#5D3A4E] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export .md
                  </button>
                </div>
              </div>
            )}

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {visibleApps.map((app) => (
                  <AppCard
                    key={app.id}
                    app={app}
                    isSaved={savedIds.has(app.id)}
                    isCompared={compareIds.includes(app.id)}
                    note={notesById[app.id]}
                    onToggleSave={handleToggleSave}
                    onToggleCompare={handleToggleCompare}
                    onInspect={setInspectedApp}
                  />
                ))}
              </div>
            ) : (
              <div className="border border-[#E5DDD0] rounded-2xl overflow-hidden bg-[#FFFEFA]">
                {visibleApps.map((app) => (
                  <AppIndexRow
                    key={app.id}
                    app={app}
                    isSaved={savedIds.has(app.id)}
                    isCompared={compareIds.includes(app.id)}
                    onToggleSave={handleToggleSave}
                    onToggleCompare={handleToggleCompare}
                    onInspect={setInspectedApp}
                  />
                ))}
              </div>
            )}

            {visibleApps.length < filteredApps.length && (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setLimit((n) => n + PAGE_SIZE)}
                  className="px-5 py-2.5 text-[12.5px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] hover:bg-[#4A2D3E] transition-colors cursor-pointer"
                >
                  Load more (
                  <span className="font-mono">
                    {Math.min(PAGE_SIZE, filteredApps.length - visibleApps.length)}
                  </span>
                  )
                </button>
                <button
                  type="button"
                  onClick={() => setLimit(filteredApps.length)}
                  className="px-5 py-2.5 text-[12.5px] font-medium rounded-full border border-[#E5DDD0] bg-[#FFFEFA] text-[#5E554E] hover:text-[#1F1A17] transition-colors cursor-pointer"
                >
                  Show all <span className="font-mono">{filteredApps.length.toLocaleString()}</span>
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {compareApps.length > 0 && !isCompareOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)]">
          <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-[#D3C7B6] bg-[#FFFEFA]/95 backdrop-blur-sm shadow-md">
            <span className="text-[12.5px] text-[#1F1A17] truncate max-w-[200px] sm:max-w-sm">
              {compareApps.map((a) => a.name).join(' · ')}
            </span>
            <button
              type="button"
              onClick={() => setIsCompareOpen(true)}
              className="px-3.5 py-1 text-[12px] font-medium rounded-full bg-[#5D3A4E] text-[#FFFEFA] hover:bg-[#4A2D3E] whitespace-nowrap cursor-pointer"
            >
              Compare ({compareApps.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setCompareIds([]);
                setIsCompareOpen(false);
              }}
              aria-label="Clear comparison"
              className="p-1 text-[#887E74] hover:text-[#1F1A17] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <footer className="border-t border-[#E5DDD0] bg-[#FFFEFA] py-3.5 px-4 sm:px-8">
        <div className="mx-auto max-w-[1380px] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#887E74]">
          <span>Vault AI · {ALL_APPS.length.toLocaleString()} free-to-use AI tools indexed</span>
          <span>Optional upgrades noted · Direct website previews · Press / to search</span>
        </div>
      </footer>

      <AppDetailModal
        app={inspectedApp}
        relatedApps={relatedApps}
        complementaryApps={complementaryApps}
        isSaved={inspectedApp ? savedIds.has(inspectedApp.id) : false}
        isCompared={inspectedApp ? compareIds.includes(inspectedApp.id) : false}
        note={inspectedApp ? notesById[inspectedApp.id] ?? '' : ''}
        onChangeNote={handleChangeNote}
        hasPrev={inspectedIndex > 0}
        hasNext={inspectedIndex >= 0 && inspectedIndex < filteredApps.length - 1}
        onPrev={() => {
          if (inspectedIndex > 0) setInspectedApp(filteredApps[inspectedIndex - 1]);
        }}
        onNext={() => {
          if (inspectedIndex >= 0 && inspectedIndex < filteredApps.length - 1) {
            setInspectedApp(filteredApps[inspectedIndex + 1]);
          }
        }}
        onToggleSave={handleToggleSave}
        onToggleCompare={handleToggleCompare}
        onSelectApp={setInspectedApp}
        onClose={() => setInspectedApp(null)}
      />

      <CompareModal
        apps={compareApps}
        isOpen={isCompareOpen}
        onRemove={(id) => {
          setCompareIds((prev) => {
            const next = prev.filter((x) => x !== id);
            if (next.length === 0) setIsCompareOpen(false);
            return next;
          });
        }}
        onInspect={setInspectedApp}
        onClose={() => setIsCompareOpen(false)}
      />
    </div>
  );
}
