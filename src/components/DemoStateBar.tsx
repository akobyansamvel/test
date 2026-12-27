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
    <div className="border-b border-[#D5D3CB] bg-[#E9E8E3] text-[#2B2F36]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-0">
        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-[12px] font-bold text-[#4F5660]">
            Прототип · Этап заявки:
          </span>

          <button
            type="button"
            onClick={onOpenGuide}
            className="shrink-0 text-[12px] text-[#1B6B46] underline decoration-[#1B6B46]/40 underline-offset-2 hover:text-[#145336] lg:hidden"
          >
            Справка по статусам
          </button>
        </div>

        <div className="flex min-w-0 items-center gap-4">
          <div
            className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto lg:flex-initial"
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
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-2.5 py-2 text-[12px] transition ${
                    isActive
                      ? 'border-[#1B6B46] bg-[#FFFFFF] font-bold text-[#1C2026]'
                      : 'border-transparent text-[#4F5660] hover:bg-[#DFDDD6] hover:text-[#1C2026]'
                  }`}
                >
                  <span>{scenario.demoTabLabel}</span>
                  {scenario.isSourceData && (
                    <span className="font-mono text-[11px] font-normal text-[#767E8A]">
                      (json)
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenGuide}
            className="hidden shrink-0 whitespace-nowrap py-2 text-[12px] text-[#1B6B46] underline decoration-[#1B6B46]/40 underline-offset-2 hover:text-[#145336] lg:inline-block"
          >
            Справка по статусам
          </button>
        </div>
      </div>
    </div>
  );
}
