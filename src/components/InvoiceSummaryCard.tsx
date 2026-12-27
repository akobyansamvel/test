import { PAYMENT_STATUS_META } from '../data/scenarios';
import type { OrderInvoice, StageScenario } from '../types/order';
import { formatRubles, getInvoiceAssetUrl } from '../utils/format';

interface InvoiceSummaryCardProps {
  invoice: OrderInvoice;
  scenario: StageScenario;
}

const PAYMENT_TAG_STYLES = {
  neutral: 'bg-[#F2F3F5] text-[#4B5563]',
  amber: 'bg-[#FFF8E6] text-[#9A5B00]',
  blue: 'bg-[#E8F0FE] text-[#1D4ED8]',
  emerald: 'bg-[#EDF7F0] text-[#1E6B3B]',
} as const;

export function InvoiceSummaryCard({
  invoice,
  scenario,
}: InvoiceSummaryCardProps) {
  const invoiceUrl = getInvoiceAssetUrl(invoice.filename);
  const paymentMeta = PAYMENT_STATUS_META[scenario.paymentStatus];

  return (
    <section
      aria-label="Сумма и счёт"
      className="flex h-full flex-col rounded-lg bg-[#FFFFFF] p-5"
    >
      <p className="text-sm text-[#6B7280]">{scenario.totalCaption}</p>

      {scenario.totalKopecks !== null ? (
        <p className="tabular-nums mt-1 text-3xl font-bold text-[#22252A]">
          {formatRubles(scenario.totalKopecks)}
        </p>
      ) : (
        <p className="mt-1 text-2xl font-bold text-[#4B5563]">Идёт расчёт</p>
      )}

      {scenario.totalExplanation && (
        <p
          className={`mt-3 rounded-lg p-3 text-sm leading-snug ${
            scenario.totalIsPreliminary
              ? 'bg-[#FFF8E6] text-[#6E4200]'
              : 'bg-[#F5F6F8] text-[#4B5563]'
          }`}
        >
          {scenario.totalExplanation}
        </p>
      )}

      <div className="mt-4 border-t border-[#ECEEF1] pt-3.5 text-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-[#22252A]">Статус оплаты</span>
          <span
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${PAYMENT_TAG_STYLES[paymentMeta.tone]}`}
          >
            {paymentMeta.label}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
          {scenario.paymentHelper}
        </p>
      </div>

      <div className="mt-auto pt-4">
        <div className="flex flex-wrap gap-2">
          {scenario.invoiceState.available ? (
            <>
              <a
                href={invoiceUrl}
                download={invoice.filename}
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#22252A] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#374151]"
              >
                Скачать счёт PDF
              </a>
              <a
                href={invoiceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-[#F2F3F5] px-4 py-2.5 text-sm font-medium text-[#22252A] transition-colors hover:bg-[#E5E7EB]"
              >
                Открыть PDF
              </a>
            </>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex w-full items-center justify-center rounded-lg bg-[#E9ECEF] px-4 py-2.5 text-sm font-medium text-[#6B7280]"
            >
              Счёт пока не сформирован
            </button>
          )}
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-[#6B7280]">
          Счёт {invoice.number}. {scenario.invoiceState.helperText} {invoice.note}{' '}
          Без отдельного начисления НДС.
        </p>
      </div>
    </section>
  );
}
