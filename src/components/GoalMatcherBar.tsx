import { ArrowUpRight, Bookmark, RefreshCw, X } from 'lucide-react';
import type { AccessFilter, AiApp, AppModality, MatchGoal } from '../types/app';
import { GOAL_PRESETS, getDomain, type MatchedKitSlot } from '../utils/catalog';
import { HintTooltip } from './HintTooltip';

interface GoalMatcherBarProps {
  goal: MatchGoal;
  onGoalChange: (goal: MatchGoal) => void;
  access: AccessFilter;
  onAccessChange: (access: AccessFilter) => void;
  modality: AppModality | 'All';
  slots: MatchedKitSlot[];
  onShuffleSlot: (slotIndex: number) => void;
  onInspect: (app: AiApp) => void;
  onSaveKit: (apps: AiApp[]) => void;
  onClose: () => void;
}

export function GoalMatcherBar({
  goal,
  onGoalChange,
  access,
  onAccessChange,
  modality,
  slots,
  onShuffleSlot,
  onInspect,
  onSaveKit,
  onClose,
}: GoalMatcherBarProps) {
  return (
    <section
      aria-label="Project Goal Matcher"
      className="border-b border-[#E5DDD0] bg-[#FFFEFA]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 py-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-serif-display text-[15px] font-medium text-[#1F1A17]">
              Build a 4-step toolkit
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {GOAL_PRESETS.map((preset) => {
                const active = goal === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onGoalChange(preset.id)}
                    className={`px-3 py-1 text-[12px] rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#5D3A4E] text-[#FFFEFA] font-medium'
                        : 'bg-[#F7F3EC] text-[#5E554E] hover:text-[#1F1A17]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <HintTooltip
              side="bottom"
              align="center"
              hint="Restrict all 4 matched tools to instant zero-sign-up or optional-login apps."
            >
              <button
                type="button"
                onClick={() => onAccessChange(access === 'no-signup' ? 'all' : 'no-signup')}
                aria-pressed={access === 'no-signup'}
                className={`px-3 py-1 text-[11.5px] rounded-full border transition-colors cursor-pointer ${
                  access === 'no-signup'
                    ? 'border-[#5D3A4E] bg-[#F3EBF0] text-[#5D3A4E] font-medium'
                    : 'border-[#E5DDD0] text-[#5E554E] hover:text-[#1F1A17]'
                }`}
              >
                No login only
              </button>
            </HintTooltip>

            {slots.length > 0 && (
              <HintTooltip
                side="bottom"
                align="right"
                hint="Bookmark all 4 matched tools into your Saved vault at once."
              >
                <button
                  type="button"
                  onClick={() => onSaveKit(slots.map((s) => s.app))}
                  className="inline-flex items-center gap-1 px-3 py-1 text-[11.5px] font-medium rounded-full border border-[#E5DDD0] text-[#5D3A4E] hover:bg-[#F3EBF0] transition-colors cursor-pointer"
                >
                  <Bookmark className="h-3 w-3" />
                  Save all {slots.length}
                </button>
              </HintTooltip>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close goal matcher"
              className="p-1.5 rounded-full text-[#887E74] hover:text-[#1F1A17] hover:bg-[#EFE9DF] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {slots.length === 0 ? (
          <p className="text-[12.5px] text-[#887E74]">
            No matching kit for {modality !== 'All' ? `Format: ${modality}` : 'this combination'} — widen Format or login filter.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {slots.map((slot, idx) => (
              <div
                key={`${idx}-${slot.app.id}`}
                data-testid="matched-kit-card"
                className="flex items-center justify-between gap-2 p-3 rounded-xl border border-[#E5DDD0] bg-[#F7F3EC]/80 hover:border-[#5D3A4E]/50 transition-colors"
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
                    className="h-10 w-14 rounded-lg object-cover border border-[#E5DDD0] shrink-0 bg-[#EFE9DF]"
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

                <div className="flex items-center gap-0.5 shrink-0">
                  <HintTooltip
                    side="top"
                    align="right"
                    hint={`Swap "${slot.role}" for another free tool that fits this step.`}
                  >
                    <button
                      type="button"
                      onClick={() => onShuffleSlot(idx)}
                      aria-label={`Swap step ${idx + 1} (${slot.role})`}
                      className="p-1.5 rounded-full text-[#887E74] hover:text-[#5D3A4E] hover:bg-[#FFFEFA] transition-colors cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" />
                    </button>
                  </HintTooltip>
                  <a
                    href={slot.app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${slot.app.name} (${getDomain(slot.app.url)})`}
                    className="p-1.5 rounded-full text-[#5E554E] hover:text-[#5D3A4E] hover:bg-[#FFFEFA] shrink-0"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
