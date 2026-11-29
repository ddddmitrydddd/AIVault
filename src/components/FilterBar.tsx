import { LayoutGrid, List, Search, Shuffle, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useState, type RefObject } from 'react';
import type {
  AccessFilter,
  AppCategory,
  AppModality,
  AppTask,
  SortMode,
  ViewMode,
} from '../types/app';
import {
  ALL_CATEGORIES,
  ALL_MODALITIES,
  ALL_TASKS,
  QUICK_LENSES,
  type QuickLens,
} from '../utils/catalog';
import { HintTooltip } from './HintTooltip';

interface FilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  category: AppCategory | 'All';
  onCategoryChange: (cat: AppCategory | 'All') => void;
  task: AppTask | 'All';
  onTaskChange: (task: AppTask | 'All') => void;
  modality: AppModality | 'All';
  onModalityChange: (modality: AppModality | 'All') => void;
  access: AccessFilter;
  onAccessChange: (access: AccessFilter) => void;
  sort: SortMode;
  onSortChange: (sort: SortMode) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  isMatcherOpen: boolean;
  onToggleMatcher: () => void;
  onApplyLens: (lens: QuickLens) => void;
  onSurpriseMe: () => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  counts: Record<AppCategory | 'All', number>;
  totalCount: number;
  totalFiltered: number;
  visibleCount: number;
  searchRef: RefObject<HTMLInputElement | null>;
}

export function FilterBar({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  task,
  onTaskChange,
  modality,
  onModalityChange,
  access,
  onAccessChange,
  sort,
  onSortChange,
  viewMode,
  onViewModeChange,
  isMatcherOpen,
  onToggleMatcher,
  onApplyLens,
  onSurpriseMe,
  onResetFilters,
  hasActiveFilters,
  counts,
  totalCount,
  totalFiltered,
  visibleCount,
  searchRef,
}: FilterBarProps) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const categories: readonly (AppCategory | 'All')[] = ['All', ...ALL_CATEGORIES];

  const activeAdvancedCount =
    (access !== 'all' && access !== 'saved' ? 1 : 0) +
    (task !== 'All' ? 1 : 0) +
    (modality !== 'All' ? 1 : 0) +
    (sort !== 'curated' ? 1 : 0);

  return (
    <section aria-label="Catalog filters" className="border-b border-[#E5DDD0] bg-[#F7F3EC]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 pt-4 pb-0 space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center gap-2.5 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#887E74]"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Search {totalCount.toLocaleString()} free AI tools
            </label>
            <input
              ref={searchRef}
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={`Search ${totalCount.toLocaleString()} free tools by task or name… (/)`}
              className="w-full h-10 pl-10 pr-8 text-[13px] bg-[#FFFEFA] text-[#1F1A17] placeholder:text-[#887E74] border border-[#E5DDD0] rounded-xl focus:outline-none focus:border-[#5D3A4E] [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#887E74] hover:text-[#1F1A17] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2 shrink-0">
            <HintTooltip
              side="bottom"
              align="center"
              hint="Refine by quick lenses, no-login rules, task focus, output format, or sort order."
            >
              <button
                type="button"
                onClick={() => setIsFiltersOpen((v) => !v)}
                aria-expanded={isFiltersOpen}
                className={`inline-flex items-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3.5 text-[12px] sm:text-[12.5px] font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isFiltersOpen || activeAdvancedCount > 0
                    ? 'border-[#5D3A4E] bg-[#F3EBF0] text-[#5D3A4E]'
                    : 'border-[#E5DDD0] bg-[#FFFEFA] text-[#1F1A17] hover:border-[#5D3A4E]/50'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
                {activeAdvancedCount > 0 && (
                  <span className="font-mono text-[11px]">({activeAdvancedCount})</span>
                )}
              </button>
            </HintTooltip>

            <HintTooltip
              side="bottom"
              align="center"
              hint="Match Toolkit: pick a goal (writing, study, 3D, coding) to auto-build a 4-step free stack with swappable slots."
            >
              <button
                type="button"
                onClick={onToggleMatcher}
                aria-expanded={isMatcherOpen}
                className={`inline-flex items-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3.5 text-[12px] sm:text-[12.5px] font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMatcherOpen
                    ? 'border-[#5D3A4E] bg-[#5D3A4E] text-[#FFFEFA]'
                    : 'border-[#E5DDD0] bg-[#FFFEFA] text-[#1F1A17] hover:border-[#5D3A4E]/50'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  Match<span className="hidden sm:inline"> Toolkit</span>
                </span>
              </button>
            </HintTooltip>

            <HintTooltip
              side="bottom"
              align="center"
              hint="Surprise: opens one random free tool from your active catalog view for serendipitous discovery."
            >
              <button
                type="button"
                onClick={onSurpriseMe}
                className="inline-flex items-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3.5 text-[12px] sm:text-[12.5px] font-medium rounded-xl border border-[#E5DDD0] bg-[#FFFEFA] text-[#5D3A4E] hover:bg-[#F3EBF0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Surprise
              </button>
            </HintTooltip>

            <HintTooltip
              side="bottom"
              align="right"
              hint="Switch between 4-column visual cards and a compact row-by-row index list."
            >
              <div
                role="group"
                aria-label="Layout view"
                className="inline-flex items-center h-9 sm:h-10 rounded-xl border border-[#E5DDD0] bg-[#EFE9DF] p-1 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => onViewModeChange('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#FFFEFA] text-[#5D3A4E] shadow-xs'
                      : 'text-[#5E554E] hover:text-[#1F1A17]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onViewModeChange('index')}
                  aria-label="Compact index view"
                  aria-pressed={viewMode === 'index'}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'index'
                      ? 'bg-[#FFFEFA] text-[#5D3A4E] shadow-xs'
                      : 'text-[#5E554E] hover:text-[#1F1A17]'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </HintTooltip>
          </div>
        </div>

        {isFiltersOpen && (
          <div className="border-t border-[#E5DDD0] py-4 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11.5px] font-medium text-[#887E74] mr-1">Quick lenses:</span>
              {QUICK_LENSES.map((lens) => {
                const isActive =
                  category === lens.category &&
                  task === lens.task &&
                  modality === lens.modality &&
                  access === lens.access;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    onClick={() => onApplyLens(lens)}
                    className={`px-3 py-1 text-[12px] rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#5D3A4E] text-[#FFFEFA] border-[#5D3A4E]'
                        : 'bg-[#FFFEFA] text-[#5E554E] border-[#E5DDD0] hover:text-[#1F1A17] hover:border-[#5D3A4E]/50'
                    }`}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="space-y-1">
                <span className="block text-[11px] font-medium text-[#887E74]">Access & pricing</span>
                <div
                  role="group"
                  aria-label="Access filter"
                  className="grid grid-cols-3 rounded-xl border border-[#E5DDD0] bg-[#EFE9DF] p-0.5 h-9"
                >
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'no-signup', label: 'No login' },
                      { id: 'fully-free', label: '100% free' },
                    ] as const
                  ).map((opt) => {
                    const active = access === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onAccessChange(opt.id)}
                        aria-pressed={active}
                        className={`text-[11.5px] font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#FFFEFA] text-[#5D3A4E]'
                            : 'text-[#5E554E] hover:text-[#1F1A17]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="task-filter" className="block text-[11px] font-medium text-[#887E74]">
                  Task focus
                </label>
                <select
                  id="task-filter"
                  value={task}
                  onChange={(e) => onTaskChange(e.target.value as AppTask | 'All')}
                  className="w-full h-9 px-3 text-[12.5px] bg-[#FFFEFA] text-[#1F1A17] border border-[#E5DDD0] rounded-xl focus:outline-none focus:border-[#5D3A4E] cursor-pointer"
                >
                  <option value="All">All tasks</option>
                  {ALL_TASKS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="modality-filter"
                  className="block text-[11px] font-medium text-[#887E74]"
                >
                  Format / Modality
                </label>
                <select
                  id="modality-filter"
                  value={modality}
                  onChange={(e) => onModalityChange(e.target.value as AppModality | 'All')}
                  className="w-full h-9 px-3 text-[12.5px] bg-[#FFFEFA] text-[#1F1A17] border border-[#E5DDD0] rounded-xl focus:outline-none focus:border-[#5D3A4E] cursor-pointer"
                >
                  <option value="All">Any format</option>
                  {ALL_MODALITIES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="catalog-sort"
                  className="block text-[11px] font-medium text-[#887E74]"
                >
                  Sort order
                </label>
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(e) => onSortChange(e.target.value as SortMode)}
                  className="w-full h-9 px-3 text-[12.5px] bg-[#FFFEFA] text-[#1F1A17] border border-[#E5DDD0] rounded-xl focus:outline-none focus:border-[#5D3A4E] cursor-pointer"
                >
                  <option value="curated">Curated order</option>
                  <option value="name-asc">Alphabetical (A–Z)</option>
                  <option value="no-signup-first">No login first</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {!isFiltersOpen && activeAdvancedCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#5E554E]">
            <span className="text-[#887E74]">Filtered by:</span>
            {access !== 'all' && access !== 'saved' && (
              <button
                type="button"
                onClick={() => onAccessChange('all')}
                className="inline-flex items-center gap-1 text-[#5D3A4E] hover:underline cursor-pointer"
              >
                {access === 'no-signup' ? 'No login' : '100% free'} ×
              </button>
            )}
            {task !== 'All' && (
              <button
                type="button"
                onClick={() => onTaskChange('All')}
                className="inline-flex items-center gap-1 text-[#5D3A4E] hover:underline cursor-pointer"
              >
                {task} ×
              </button>
            )}
            {modality !== 'All' && (
              <button
                type="button"
                onClick={() => onModalityChange('All')}
                className="inline-flex items-center gap-1 text-[#5D3A4E] hover:underline cursor-pointer"
              >
                {modality} ×
              </button>
            )}
            {sort !== 'curated' && (
              <button
                type="button"
                onClick={() => onSortChange('curated')}
                className="inline-flex items-center gap-1 text-[#5D3A4E] hover:underline cursor-pointer"
              >
                {sort === 'name-asc' ? 'A–Z' : 'No login first'} ×
              </button>
            )}
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Categories"
            className="flex items-center gap-5 overflow-x-auto no-scrollbar"
          >
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`pb-2.5 text-[12.5px] border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#5D3A4E] border-[#5D3A4E] font-semibold'
                      : 'text-[#5E554E] border-transparent hover:text-[#1F1A17]'
                  }`}
                >
                  {cat}{' '}
                  <span className="font-mono text-[11px] text-[#887E74]">
                    {counts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3 pb-2.5 shrink-0">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-[11.5px] font-medium text-[#5D3A4E] hover:underline whitespace-nowrap cursor-pointer"
              >
                Reset
              </button>
            )}
            <span className="text-[11.5px] font-mono text-[#887E74] whitespace-nowrap">
              {visibleCount < totalFiltered
                ? `${visibleCount} / ${totalFiltered.toLocaleString()}`
                : `${totalFiltered.toLocaleString()} ${totalFiltered === 1 ? 'tool' : 'tools'}`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
