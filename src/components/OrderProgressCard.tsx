import { Check } from 'lucide-react';
import { ORDER_STAGES_ORDER, STAGE_STEP_META } from '../data/scenarios';
import type { StageScenario } from '../types/order';

interface OrderProgressCardProps {
  scenario: StageScenario;
}

export function OrderProgressCard({ scenario }: OrderProgressCardProps) {
  const activeIndex = scenario.stepIndex;

  return (
    <section
      aria-label="Этап обработки заявки"
      className="overflow-hidden rounded-[4px] border border-[#D4D8DD] bg-[#FFFFFF]"
    >
      {/* Desktop flat 5-segment progress track */}
      <ol className="hidden md:grid md:grid-cols-5 md:divide-x md:divide-[#E3E6EA]">
        {ORDER_STAGES_ORDER.map((stageId, idx) => {
          const meta = STAGE_STEP_META[stageId];
          const isDone =
            idx < activeIndex || (stageId === 'shipped' && idx === activeIndex);
          const isCurrent = idx === activeIndex && stageId !== 'shipped';

          return (
            <li
              key={stageId}
              aria-current={idx === activeIndex ? 'step' : undefined}
              className={`relative px-4 py-3 ${
                isCurrent
                  ? 'bg-[#EDF6F1]/70'
                  : isDone
                    ? 'bg-[#FFFFFF]'
                    : 'bg-[#FAFBFB]'
              }`}
            >
              {/* Crisp flat top bar indicator */}
              <div
                className={`absolute inset-x-0 top-0 h-[3px] ${
                  isDone || isCurrent ? 'bg-[#1B6B46]' : 'bg-transparent'
                }`}
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[13px] leading-snug ${
                    isCurrent
                      ? 'font-bold text-[#1B6B46]'
                      : isDone
                        ? 'font-bold text-[#1C2026]'
                        : 'text-[#767E8A]'
                  }`}
                >
                  <span className="tabular-nums mr-1">{idx + 1}.</span>
                  {meta.label}
                </span>

                {isDone && (
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[#1B6B46]"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                )}
              </div>

              <p className="mt-0.5 text-[11px] text-[#767E8A]">
                {idx === activeIndex && stageId === 'sourcing'
                  ? 'Подобрано 9 из 10 поз.'
                  : isDone
                    ? 'Завершён'
                    : isCurrent
                      ? 'Текущий этап'
                      : 'Ожидается'}
              </p>
            </li>
          );
        })}
      </ol>

      {/* Mobile compact stage list */}
      <div className="border-b border-[#E3E6EA] px-4 py-3 md:hidden">
        <div className="mb-2 flex items-center justify-between gap-2 text-[12px]">
          <span className="font-bold text-[#1C2026]">
            Этап {activeIndex + 1} из {ORDER_STAGES_ORDER.length}: {scenario.label}
          </span>
          <span className="tabular-nums text-[#4F5660]">
            {scenario.processedCount}/{scenario.totalCount} поз.
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1" aria-hidden="true">
          {ORDER_STAGES_ORDER.map((stageId, idx) => {
            const filled = idx <= activeIndex;
            return (
              <div
                key={stageId}
                className={`h-1.5 rounded-[1px] ${
                  filled ? 'bg-[#1B6B46]' : 'bg-[#E1E4E8]'
                }`}
              />
            );
          })}
        </div>

        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#767E8A]">
          {ORDER_STAGES_ORDER.map((stageId, idx) => {
            const meta = STAGE_STEP_META[stageId];
            const isCurrent = idx === activeIndex;
            const isDone = idx < activeIndex;
            return (
              <span
                key={stageId}
                className={
                  isCurrent
                    ? 'font-bold text-[#1B6B46]'
                    : isDone
                      ? 'text-[#4F5660]'
                      : 'text-[#9AA2AD]'
                }
              >
                {idx + 1}. {meta.shortLabel}
              </span>
            );
          })}
        </div>
      </div>

      {/* Utilitarian 2-column summary strip inside the same container */}
      <div className="grid grid-cols-1 divide-y divide-[#E3E6EA] border-t-0 md:border-t md:border-[#E3E6EA] lg:grid-cols-[minmax(0,1fr)_336px] lg:divide-x lg:divide-y-0">
        {/* Current state & next step */}
        <div className="px-4 py-3.5 sm:px-5">
          <p className="text-[14px] font-bold text-[#1C2026]">
            {scenario.headline}
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-[#4F5660]">
            {scenario.description}
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-[#4F5660]">
            <span className="font-bold text-[#1C2026]">Дальше: </span>
            {scenario.nextStep}
          </p>
        </div>

        {/* Explicit buyer action column */}
        <div
          className={`px-4 py-3.5 sm:px-5 ${
            scenario.buyerAction.required
              ? 'border-l-[3px] border-l-[#C98216] bg-[#FDF7E7]/70 lg:border-l-[3px]'
              : 'bg-[#FAFBFB]'
          }`}
        >
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#767E8A]">
            Действие покупателя
          </p>
          <p
            className={`mt-1 text-[14px] font-bold ${
              scenario.buyerAction.required ? 'text-[#9A5B00]' : 'text-[#1B6B46]'
            }`}
          >
            {scenario.buyerAction.label}
          </p>
          <p className="mt-1 text-[12px] leading-relaxed text-[#4F5660]">
            {scenario.buyerAction.detail}
          </p>
        </div>
      </div>
    </section>
  );
}
