import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PAYMENT_STATUS_META } from '../data/scenarios';
import type { StageScenario } from '../types/order';

interface HeaderProps {
  orderNumber: string;
  payerName: string;
  scenario: StageScenario;
}

const PAYMENT_TAG_STYLES = {
  neutral: 'border-[#C8CDD3] bg-[#F2F3F5] text-[#4F5660]',
  amber: 'border-[#DFC58B] bg-[#FDF7E7] text-[#9A5B00]',
  blue: 'border-[#B8C7D9] bg-[#EEF3F8] text-[#284D75]',
  emerald: 'border-[#A7CEB9] bg-[#EDF6F1] text-[#1B6B46]',
} as const;

const PAYMENT_DOT_STYLES = {
  neutral: 'bg-[#767E8A]',
  amber: 'bg-[#C98216]',
  blue: 'bg-[#356395]',
  emerald: 'bg-[#1B6B46]',
} as const;

export function Header({ orderNumber, payerName, scenario }: HeaderProps) {
  const [copied, setCopied] = useState(false);

  const paymentMeta = PAYMENT_STATUS_META[scenario.paymentStatus];
  const isCompleted = scenario.id === 'shipped';

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(orderNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      {/* Plain functional portal bar */}
      <header className="border-b border-[#D4D8DD] bg-[#FFFFFF]">
        <div className="mx-auto flex h-12 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 text-[13px]">
            <span className="font-bold text-[#1C2026]">Кабинет покупателя</span>
            <span className="hidden text-[#9AA2AD] sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden truncate text-[#4F5660] sm:inline">
              Заявки и счета
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3 text-[12px]">
            <span className="hidden text-[#4F5660] md:inline">{payerName}</span>
            <span className="border border-[#DFC58B] bg-[#FDF7E7] px-2 py-0.5 font-bold text-[#9A5B00] rounded-[3px]">
              Учебные данные
            </span>
          </div>
        </div>
      </header>

      {/* Document title band directly on the canvas */}
      <div className="mx-auto max-w-[1280px] px-4 pt-5 pb-4 sm:px-6 sm:pt-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] text-[#767E8A]">
              <span className="text-[#4F5660]">Заявки</span>
              <span className="mx-1.5" aria-hidden="true">→</span>
              <span>{scenario.updatedLabel}</span>
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              <h1 className="tabular-nums text-[24px] font-bold leading-tight text-[#1C2026] sm:text-[26px]">
                Заявка №{orderNumber}
              </h1>

              <button
                type="button"
                onClick={handleCopy}
                title="Скопировать номер заявки"
                className="inline-flex items-center gap-1 rounded-[3px] border border-[#C8CDD3] bg-[#FFFFFF] px-2 py-0.5 text-[12px] text-[#4F5660] transition hover:border-[#9AA2AD] hover:text-[#1C2026]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#1B6B46]" aria-hidden="true" />
                    <span className="text-[#1B6B46]">Скопировано</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Копировать</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Two clearly separated, flat status tags */}
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            <div
              className={`inline-flex items-center gap-2 rounded-[3px] border px-2.5 py-1 ${
                isCompleted
                  ? 'border-[#A7CEB9] bg-[#EDF6F1] text-[#1B6B46]'
                  : 'border-[#C8CDD3] bg-[#FFFFFF] text-[#1C2026]'
              }`}
            >
              <span className="text-[#767E8A]">Обработка:</span>
              <span className="font-bold">
                {scenario.label}
                {scenario.id === 'sourcing' && (
                  <span className="tabular-nums font-normal text-[#4F5660]">
                    {' '}· {scenario.processedCount} из {scenario.totalCount}
                  </span>
                )}
              </span>
            </div>

            <div
              className={`inline-flex items-center gap-2 rounded-[3px] border px-2.5 py-1 ${PAYMENT_TAG_STYLES[paymentMeta.tone]}`}
            >
              <span className="opacity-75">Оплата:</span>
              <span className="inline-flex items-center gap-1.5 font-bold">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${PAYMENT_DOT_STYLES[paymentMeta.tone]}`}
                  aria-hidden="true"
                />
                {paymentMeta.label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
