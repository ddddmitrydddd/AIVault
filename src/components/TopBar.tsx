import type { AccessFilter, MainTab } from '../types/app';
import { HintTooltip } from './HintTooltip';

interface TopBarProps {
  mainTab: MainTab;
  activeAccess: AccessFilter;
  savedCount: number;
  onSelectDiscover: () => void;
  onSelectDeck: () => void;
  onSelectStacks: () => void;
  onToggleSavedView: () => void;
}

export function TopBar({
  mainTab,
  activeAccess,
  savedCount,
  onSelectDiscover,
  onSelectDeck,
  onSelectStacks,
  onToggleSavedView,
}: TopBarProps) {
  const isSavedView = mainTab === 'discover' && activeAccess === 'saved';

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DDD0] bg-[#FFFEFA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-2 sm:gap-8 px-3 sm:px-8">
        <button
          type="button"
          onClick={onSelectDiscover}
          className="font-serif-display text-[17px] sm:text-[19px] font-medium tracking-tight text-[#1F1A17] hover:text-[#5D3A4E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5D3A4E]"
        >
          Vault AI
        </button>

        <nav aria-label="Primary views" className="flex items-center gap-3 sm:gap-7">
          <button
            type="button"
            onClick={onSelectDiscover}
            className={`text-[12.5px] sm:text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
              mainTab === 'discover' && !isSavedView
                ? 'text-[#5D3A4E] border-[#5D3A4E]'
                : 'text-[#5E554E] border-transparent hover:text-[#1F1A17]'
            }`}
          >
            Discover
          </button>

          <HintTooltip
            side="bottom"
            align="center"
            hint="Daily Deck: browse tools one-by-one like a curated card stack — bookmark keepers, find partner tools, or pass."
          >
            <button
              type="button"
              onClick={onSelectDeck}
              className={`text-[12.5px] sm:text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                mainTab === 'deck'
                  ? 'text-[#5D3A4E] border-[#5D3A4E]'
                  : 'text-[#5E554E] border-transparent hover:text-[#1F1A17]'
              }`}
            >
              <span className="sm:hidden">Deck</span>
              <span className="hidden sm:inline">Daily Deck</span>
            </button>
          </HintTooltip>

          <HintTooltip
            side="bottom"
            align="center"
            hint="Project Stacks: multi-tool workflows for finishing real projects, plus Creative Brief Roulette to spark new ideas."
          >
            <button
              type="button"
              onClick={onSelectStacks}
              className={`text-[12.5px] sm:text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                mainTab === 'stacks'
                  ? 'text-[#5D3A4E] border-[#5D3A4E]'
                  : 'text-[#5E554E] border-transparent hover:text-[#1F1A17]'
              }`}
            >
              <span className="sm:hidden">Stacks</span>
              <span className="hidden sm:inline">Project Stacks</span>
            </button>
          </HintTooltip>
        </nav>

        <div className="flex items-center shrink-0">
          <HintTooltip
            side="bottom"
            align="right"
            hint="Open your Saved vault to add project notes, export Markdown, or bundle tools into a custom stack."
          >
            <button
              type="button"
              onClick={onToggleSavedView}
              aria-pressed={isSavedView}
              className={`px-2.5 sm:px-3.5 py-1.5 text-[12px] sm:text-[12.5px] font-medium rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5D3A4E] ${
                isSavedView
                  ? 'bg-[#5D3A4E] text-[#FFFEFA] border-[#5D3A4E]'
                  : 'bg-[#FFFEFA] text-[#1F1A17] border-[#E5DDD0] hover:border-[#5D3A4E]/60'
              }`}
            >
              Saved (<span className="font-mono">{savedCount}</span>)
            </button>
          </HintTooltip>
        </div>
      </div>
    </header>
  );
}
