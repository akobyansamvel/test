import { PAYMENT_STATUS_META } from '../data/scenarios';
import type { StageScenario } from '../types/order';

interface HeaderProps {
  orderNumber: string;
  payerName: string;
  scenario: StageScenario;
}

const PAYMENT_TAG_STYLES = {
  neutral: 'bg-[#E9ECEF] text-[#374151]',
  amber: 'bg-[#FFF8E6] text-[#9A5B00]',
  blue: 'bg-[#E8F0FE] text-[#1D4ED8]',
  emerald: 'bg-[#EDF7F0] text-[#1E6B3B]',
} as const;

export function Header({ orderNumber, payerName, scenario }: HeaderProps) {
  const paymentMeta = PAYMENT_STATUS_META[scenario.paymentStatus];
  const isCompleted = scenario.id === 'shipped';

  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="tabular-nums text-2xl font-bold text-[#22252A]">
          Заявка №{orderNumber}
        </h1>
        <p className="mt-0.5 text-sm text-[#6B7280]">
          {payerName} · {scenario.updatedLabel}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        <span
          className={`rounded-lg px-3 py-1.5 ${
            isCompleted
              ? 'bg-[#EDF7F0] text-[#1E6B3B]'
              : 'bg-[#FFFFFF] text-[#22252A]'
          }`}
        >
          Обработка:{' '}
          <strong className="font-semibold">
            {scenario.label}
            {scenario.id === 'sourcing'
              ? ` · ${scenario.processedCount} из ${scenario.totalCount}`
              : ''}
          </strong>
        </span>

        <span
          className={`rounded-lg px-3 py-1.5 ${PAYMENT_TAG_STYLES[paymentMeta.tone]}`}
        >
          Оплата: <strong className="font-semibold">{paymentMeta.label}</strong>
        </span>
      </div>
    </header>
  );
}
