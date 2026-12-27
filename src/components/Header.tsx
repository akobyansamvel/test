import { useState } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  Package,
  ShieldAlert,
} from 'lucide-react';
import { PAYMENT_STATUS_META } from '../data/scenarios';
import type { StageScenario } from '../types/order';

interface HeaderProps {
  orderNumber: string;
  payerName: string;
  scenario: StageScenario;
}

const PAYMENT_BADGE_STYLES = {
  neutral: 'border-[#D0D5DD] bg-[#F2F4F7] text-[#344054]',
  amber: 'border-amber-200 bg-[#FFFAEB] text-[#B54708]',
  blue: 'border-blue-200 bg-blue-50 text-[#1D4ED8]',
  emerald: 'border-emerald-200 bg-emerald-50 text-[#067647]',
} as const;

const PAYMENT_DOT_STYLES = {
  neutral: 'bg-[#667085]',
  amber: 'bg-amber-500',
  blue: 'bg-[#1D4ED8]',
  emerald: 'bg-[#067647]',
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
    <header className="border-b border-[#E4E7EC] bg-white">
      {/* Top portal bar */}
      <div className="border-b border-[#F2F4F7]">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-white shadow-xs">
              <Package className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="flex min-w-0 items-baseline gap-2">
              <span className="text-sm font-semibold tracking-tight text-[#101828]">
                ТоргСнаб
              </span>
              <span className="hidden h-3.5 w-px bg-[#D0D5DD] sm:inline-block" aria-hidden="true" />
              <span className="hidden truncate text-sm text-[#475467] sm:inline">
                Кабинет покупателя
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-[#FFFAEB] px-2.5 py-1 text-xs font-medium text-[#B54708]">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Учебные данные · не для оплаты</span>
              <span className="sm:hidden">Учебные данные</span>
            </span>
          </div>
        </div>
      </div>

      {/* Order title & status header */}
      <div className="mx-auto max-w-[1200px] px-4 py-5 sm:px-6 sm:py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085]">
              <span>Заявки</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#344054]">{payerName}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="tabular-nums text-2xl font-bold tracking-tight text-[#101828] sm:text-[28px]">
                Заявка №{orderNumber}
              </h1>

              <button
                type="button"
                onClick={handleCopy}
                title="Скопировать номер заявки"
                className="inline-flex items-center gap-1 rounded-md border border-[#E4E7EC] bg-[#F9FAFB] px-2 py-1 text-xs font-medium text-[#475467] transition hover:border-[#D0D5DD] hover:bg-white hover:text-[#101828]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#067647]" aria-hidden="true" />
                    <span className="text-[#067647]">Скопировано</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Копировать</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-[#667085]">
              {scenario.updatedLabel}
            </p>
          </div>

          {/* Two clearly separated status badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                isCompleted
                  ? 'border-emerald-200 bg-emerald-50 text-[#067647]'
                  : 'border-blue-200 bg-blue-50 text-[#1D4ED8]'
              }`}
            >
              <Package className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="text-[#475467]">Обработка:</span>
              <span className="font-semibold">{scenario.label}</span>
            </div>

            <div
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${PAYMENT_BADGE_STYLES[paymentMeta.tone]}`}
            >
              <CreditCard className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="opacity-80">Оплата:</span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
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
    </header>
  );
}
