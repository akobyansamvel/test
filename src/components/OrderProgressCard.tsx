import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  CircleAlert,
  Sparkles,
} from 'lucide-react';
import { ORDER_STAGES_ORDER, STAGE_STEP_META } from '../data/scenarios';
import type { StageScenario } from '../types/order';

interface OrderProgressCardProps {
  scenario: StageScenario;
}

export function OrderProgressCard({ scenario }: OrderProgressCardProps) {
  const activeIndex = scenario.stepIndex;
  const totalSteps = ORDER_STAGES_ORDER.length;
  const progressPercent =
    totalSteps > 1 ? Math.round((activeIndex / (totalSteps - 1)) * 100) : 0;

  return (
    <section
      aria-label="Статус обработки заявки"
      className="rounded-xl border border-[#E4E7EC] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-6"
    >
      {/* Top heading row */}
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-[#101828]">
            Ход обработки заявки
          </h2>
          <span className="tabular-nums rounded-full bg-[#F2F4F7] px-2.5 py-0.5 text-xs font-medium text-[#344054]">
            Шаг {activeIndex + 1} из {totalSteps}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#475467]">
          <span>Подобрано позиций:</span>
          <span
            className={`tabular-nums inline-flex items-center rounded-full px-2.5 py-0.5 font-semibold ${
              scenario.processedCount === scenario.totalCount
                ? 'bg-emerald-50 text-[#067647]'
                : scenario.processedCount === 0
                  ? 'bg-[#F2F4F7] text-[#475467]'
                  : 'bg-[#FFFAEB] text-[#B54708]'
            }`}
          >
            {scenario.processedCount} из {scenario.totalCount}
          </span>
        </div>
      </div>

      {/* Desktop horizontal stepper */}
      <div className="hidden md:block">
        <div className="relative">
          {/* Background track */}
          <div
            className="absolute left-[10%] right-[10%] top-4 h-0.5 bg-[#E4E7EC]"
            aria-hidden="true"
          />
          {/* Active track */}
          <div
            className={`absolute left-[10%] top-4 h-0.5 transition-all duration-300 ${
              scenario.id === 'shipped' ? 'bg-[#067647]' : 'bg-[#1D4ED8]'
            }`}
            style={{ width: `${(progressPercent / 100) * 80}%` }}
            aria-hidden="true"
          />

          <ol className="relative grid grid-cols-5 gap-2">
            {ORDER_STAGES_ORDER.map((stageId, idx) => {
              const meta = STAGE_STEP_META[stageId];
              const isDone = idx < activeIndex || (stageId === 'shipped' && idx === activeIndex);
              const isCurrent = idx === activeIndex && stageId !== 'shipped';

              return (
                <li
                  key={stageId}
                  className="flex flex-col items-center text-center"
                >
                  <div
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition ${
                      isDone
                        ? 'border-[#067647] bg-[#067647] text-white'
                        : isCurrent
                          ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white ring-4 ring-blue-100'
                          : 'border-[#D0D5DD] bg-white text-[#667085]'
                    }`}
                    aria-current={idx === activeIndex ? 'step' : undefined}
                  >
                    {isDone ? (
                      <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <span className="tabular-nums">{idx + 1}</span>
                    )}
                  </div>

                  <span
                    className={`mt-2.5 text-xs font-semibold leading-snug ${
                      isCurrent
                        ? 'text-[#1D4ED8]'
                        : isDone
                          ? 'text-[#101828]'
                          : 'text-[#667085]'
                    }`}
                  >
                    {meta.label}
                  </span>

                  <span className="mt-0.5 text-[11px] leading-tight text-[#667085]">
                    {idx === activeIndex && stageId === 'sourcing'
                      ? '9 из 10 позиций'
                      : idx < activeIndex
                        ? 'Завершено'
                        : idx === activeIndex
                          ? stageId === 'shipped'
                            ? 'Завершено'
                            : 'Текущий этап'
                          : 'Далее'}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Mobile compact vertical stepper */}
      <div className="md:hidden">
        <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EAECF0]">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              scenario.id === 'shipped' ? 'bg-[#067647]' : 'bg-[#1D4ED8]'
            }`}
            style={{ width: `${Math.max(progressPercent, 10)}%` }}
          />
        </div>
        <ol className="space-y-2">
          {ORDER_STAGES_ORDER.map((stageId, idx) => {
            const meta = STAGE_STEP_META[stageId];
            const isDone = idx < activeIndex || (stageId === 'shipped' && idx === activeIndex);
            const isCurrent = idx === activeIndex && stageId !== 'shipped';

            return (
              <li
                key={stageId}
                className={`flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-xs ${
                  isCurrent ? 'bg-blue-50/70' : ''
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                      isDone
                        ? 'bg-[#067647] text-white'
                        : isCurrent
                          ? 'bg-[#1D4ED8] text-white'
                          : 'border border-[#D0D5DD] bg-white text-[#667085]'
                    }`}
                  >
                    {isDone ? (
                      <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <span
                    className={`font-medium ${
                      isCurrent
                        ? 'text-[#1D4ED8]'
                        : isDone
                          ? 'text-[#101828]'
                          : 'text-[#667085]'
                    }`}
                  >
                    {meta.label}
                  </span>
                </div>
                <span className="shrink-0 text-[11px] text-[#667085]">
                  {isCurrent && stageId === 'sourcing'
                    ? '9 из 10'
                    : isDone
                      ? 'Готово'
                      : isCurrent
                        ? 'Сейчас'
                        : ''}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Explanatory callout grid answering the 3 key buyer questions */}
      <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#EAECF0] pt-5 lg:grid-cols-3">
        {/* 1. What is happening now */}
        <div className="rounded-lg bg-[#F9FAFB] p-4">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#667085]">
            <Sparkles className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
            <span>Что сейчас происходит</span>
          </div>
          <p className="text-sm font-semibold text-[#101828]">
            {scenario.headline}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#475467]">
            {scenario.description}
          </p>
        </div>

        {/* 2. Is buyer action required */}
        <div
          className={`rounded-lg border p-4 ${
            scenario.buyerAction.required
              ? 'border-blue-200 bg-blue-50/60'
              : 'border-transparent bg-[#F9FAFB]'
          }`}
        >
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#667085]">
            {scenario.buyerAction.required ? (
              <CircleAlert className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 text-[#067647]" aria-hidden="true" />
            )}
            <span>Действие покупателя</span>
          </div>
          <p
            className={`text-sm font-semibold ${
              scenario.buyerAction.required ? 'text-[#1D4ED8]' : 'text-[#067647]'
            }`}
          >
            {scenario.buyerAction.label}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#475467]">
            {scenario.buyerAction.detail}
          </p>
        </div>

        {/* 3. What happens next */}
        <div className="rounded-lg bg-[#F9FAFB] p-4">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#667085]">
            <Clock3 className="h-3.5 w-3.5 text-[#475467]" aria-hidden="true" />
            <span>Что будет дальше</span>
          </div>
          <p className="flex items-start gap-1.5 text-xs leading-relaxed text-[#344054]">
            <ArrowRight
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#98A2B3]"
              aria-hidden="true"
            />
            <span>{scenario.nextStep}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
