import { Info, Layers } from 'lucide-react';
import { ORDER_STAGES_ORDER, SCENARIOS } from '../data/scenarios';
import type { OrderStageId } from '../types/order';

interface DemoStateBarProps {
  activeStage: OrderStageId;
  onSelectStage: (stage: OrderStageId) => void;
  onOpenGuide: () => void;
}

export function DemoStateBar({
  activeStage,
  onSelectStage,
  onOpenGuide,
}: DemoStateBarProps) {
  return (
    <div className="border-b border-[#E4E7EC] bg-[#101828] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-2.5 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <Layers className="h-3.5 w-3.5 shrink-0 text-blue-400" aria-hidden="true" />
            <span>Демо-переключатель состояний</span>
          </div>

          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-700 hover:text-white lg:hidden"
          >
            <Info className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
            <span>О статусах</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 lg:flex-initial lg:pb-0"
            role="tablist"
            aria-label="Состояния обработки заявки для демонстрации"
          >
            {ORDER_STAGES_ORDER.map((stageId) => {
              const scenario = SCENARIOS[stageId];
              const isActive = stageId === activeStage;
              return (
                <button
                  key={stageId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectStage(stageId)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? 'bg-white text-[#101828] shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{scenario.demoTabLabel}</span>
                  {scenario.isSourceData && (
                    <span
                      className={`hidden rounded px-1.5 py-0.5 text-[10px] font-semibold leading-none sm:inline-block ${
                        isActive
                          ? 'bg-blue-50 text-[#1D4ED8]'
                          : 'bg-blue-500/20 text-blue-200'
                      }`}
                    >
                      исходные
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenGuide}
            className="hidden shrink-0 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-700 hover:text-white lg:inline-flex"
          >
            <Info className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
            <span>О модели статусов</span>
          </button>
        </div>
      </div>
    </div>
  );
}
