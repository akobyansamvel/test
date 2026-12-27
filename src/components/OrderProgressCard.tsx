import { ORDER_STAGES_ORDER, STAGE_STEP_META } from '../data/scenarios';
import type { StageScenario } from '../types/order';

interface OrderProgressCardProps {
  scenario: StageScenario;
}

export function OrderProgressCard({ scenario }: OrderProgressCardProps) {
  const activeIndex = scenario.stepIndex;

  return (
    <section
      aria-label="Ход обработки заявки"
      className="rounded-lg bg-[#FFFFFF] p-5"
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
        {ORDER_STAGES_ORDER.map((stageId, idx) => {
          const meta = STAGE_STEP_META[stageId];
          const isDone =
            idx < activeIndex || (stageId === 'shipped' && idx === activeIndex);
          const isCurrent = idx === activeIndex && stageId !== 'shipped';

          const tileClass = isCurrent
            ? 'bg-[#22252A] text-[#FFFFFF] font-semibold'
            : isDone
              ? 'bg-[#EDF7F0] text-[#1E6B3B] font-medium'
              : 'bg-[#F5F6F8] text-[#6B7280]';

          return (
            <div
              key={stageId}
              aria-current={idx === activeIndex ? 'step' : undefined}
              className={`rounded-lg px-3 py-2.5 text-sm leading-snug ${tileClass}`}
            >
              <span className="tabular-nums">
                {isDone ? '✓ ' : ''}
                {idx + 1}. {meta.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-2 text-sm leading-relaxed">
        <p className="text-[#22252A]">
          <strong className="font-semibold">Сейчас:</strong> {scenario.headline}.{' '}
          <span className="text-[#4B5563]">{scenario.description}</span>
        </p>

        <div
          className={
            scenario.buyerAction.required
              ? 'rounded-lg bg-[#FFF8E6] p-3 text-[#6E4200]'
              : 'text-[#22252A]'
          }
        >
          <strong className="font-semibold">Что делать:</strong>{' '}
          <span
            className={
              scenario.buyerAction.required ? 'font-semibold' : 'text-[#1E6B3B] font-semibold'
            }
          >
            {scenario.buyerAction.label}.
          </span>{' '}
          <span
            className={
              scenario.buyerAction.required ? 'text-[#6E4200]' : 'text-[#4B5563]'
            }
          >
            {scenario.buyerAction.detail}
          </span>
        </div>

        <p className="text-[#4B5563]">
          <strong className="font-semibold text-[#22252A]">Дальше:</strong>{' '}
          {scenario.nextStep}
        </p>
      </div>
    </section>
  );
}
