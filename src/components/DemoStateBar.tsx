import { ORDER_STAGES_ORDER, SCENARIOS } from '../data/scenarios';
import type { OrderStageId } from '../types/order';

interface DemoStateBarProps {
  activeStage: OrderStageId;
  onSelectStage: (stage: OrderStageId) => void;
}

export function DemoStateBar({ activeStage, onSelectStage }: DemoStateBarProps) {
  return (
    <section
      aria-label="Переключатель состояний заявки"
      className="rounded-lg bg-[#E9ECEF] p-3"
    >
      <p className="mb-2 text-xs text-[#4B5563]">
        Состояние заявки для демонстрации:
      </p>
      <div
        className="flex flex-wrap gap-1.5"
        role="tablist"
        aria-label="Состояния обработки заявки"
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
              className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                isActive
                  ? 'bg-[#FFFFFF] font-semibold text-[#22252A]'
                  : 'bg-transparent text-[#4B5563] hover:bg-[#DFE3E7] hover:text-[#22252A]'
              }`}
            >
              {scenario.demoTabLabel}
            </button>
          );
        })}
      </div>
    </section>
  );
}
