import { Download, ExternalLink } from 'lucide-react';
import { PAYMENT_STATUS_META } from '../data/scenarios';
import type { OrderInvoice, StageScenario } from '../types/order';
import { formatRubles, getInvoiceAssetUrl } from '../utils/format';

interface InvoiceSummaryCardProps {
  invoice: OrderInvoice;
  scenario: StageScenario;
}

const PAYMENT_TAG_TONES = {
  neutral: 'border-[#C8CDD3] bg-[#F2F3F5] text-[#4F5660]',
  amber: 'border-[#DFC58B] bg-[#FDF7E7] text-[#9A5B00]',
  blue: 'border-[#B8C7D9] bg-[#EEF3F8] text-[#284D75]',
  emerald: 'border-[#A7CEB9] bg-[#EDF6F1] text-[#1B6B46]',
} as const;

export function InvoiceSummaryCard({
  invoice,
  scenario,
}: InvoiceSummaryCardProps) {
  const invoiceUrl = getInvoiceAssetUrl(invoice.filename);
  const paymentMeta = PAYMENT_STATUS_META[scenario.paymentStatus];
  const pendingCount = scenario.totalCount - scenario.processedCount;

  return (
    <section
      aria-label="Сумма заявки и счёт"
      className={`overflow-hidden rounded-[4px] border border-[#D4D8DD] bg-[#FFFFFF] border-t-[3px] ${
        scenario.totalIsPreliminary ? 'border-t-[#C98216]' : 'border-t-[#1B6B46]'
      }`}
    >
      <div className="p-4 sm:p-5">
        {/* Total amount */}
        <p className="text-[12px] text-[#4F5660]">{scenario.totalCaption}</p>
        {scenario.totalKopecks !== null ? (
          <p className="tabular-nums mt-0.5 text-[28px] font-bold leading-tight text-[#1C2026]">
            {formatRubles(scenario.totalKopecks)}
          </p>
        ) : (
          <p className="mt-1 text-[22px] font-bold leading-tight text-[#4F5660]">
            Идёт расчёт
          </p>
        )}

        {/* Quick counts */}
        <dl className="mt-3 grid grid-cols-2 gap-3 border-y border-[#E6E8EC] py-2.5 text-[12px]">
          <div>
            <dt className="text-[#767E8A]">В расчёте</dt>
            <dd className="tabular-nums mt-0.5 font-bold text-[#1C2026]">
              {scenario.processedCount} из {scenario.totalCount} поз.
            </dd>
          </div>
          <div>
            <dt className="text-[#767E8A]">На подборе</dt>
            <dd
              className={`tabular-nums mt-0.5 font-bold ${
                pendingCount > 0 ? 'text-[#9A5B00]' : 'text-[#1B6B46]'
              }`}
            >
              {pendingCount > 0 ? `${pendingCount} поз.` : 'нет'}
            </dd>
          </div>
        </dl>

        {/* Explanation why total may change */}
        {scenario.totalExplanation && (
          <div
            className={`mt-3 border-l-[3px] px-3 py-2 text-[12px] leading-relaxed ${
              scenario.totalIsPreliminary
                ? 'border-l-[#C98216] bg-[#FDF7E7] text-[#6E4200]'
                : 'border-l-[#1B6B46] bg-[#EDF6F1] text-[#1C3B2C]'
            }`}
          >
            {scenario.totalExplanation}
          </div>
        )}

        {/* Separate payment axis */}
        <div className="mt-4 border-t border-[#E6E8EC] pt-3.5">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="font-bold text-[#1C2026]">Оплата</span>
            <span
              className={`rounded-[3px] border px-2 py-0.5 font-bold ${PAYMENT_TAG_TONES[paymentMeta.tone]}`}
            >
              {paymentMeta.label}
            </span>
          </div>
          <p className="mt-1.5 text-[12px] leading-relaxed text-[#4F5660]">
            {scenario.paymentHelper}
          </p>
        </div>

        {/* Invoice block */}
        <div className="mt-4 border-t border-[#E6E8EC] pt-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[12px] font-bold text-[#1C2026]">
              Счёт{' '}
              <span className="font-mono font-normal text-[#4F5660]">
                {invoice.number}
              </span>
            </span>
            <span className="font-mono text-[11px] uppercase text-[#767E8A]">
              PDF
            </span>
          </div>
          <p className="mt-0.5 text-[12px] text-[#4F5660]">
            {scenario.invoiceState.label}
          </p>

          <div className="mt-3 space-y-2">
            {scenario.invoiceState.available ? (
              <>
                <a
                  href={invoiceUrl}
                  download={invoice.filename}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#1B6B46] px-4 py-2 text-[14px] font-bold text-white transition hover:bg-[#145336] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6B46]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Скачать счёт PDF</span>
                </a>
                <a
                  href={invoiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 py-1 text-[12px] text-[#1B6B46] underline decoration-[#1B6B46]/40 underline-offset-2 hover:text-[#145336]"
                >
                  <span>Открыть PDF в новой вкладке</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] border border-[#C8CDD3] bg-[#EDEFF2] px-4 py-2 text-[14px] text-[#767E8A]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Счёт пока недоступен</span>
              </button>
            )}
          </div>

          <p className="mt-2.5 text-[11px] leading-relaxed text-[#767E8A]">
            {scenario.invoiceState.helperText} {invoice.note}
          </p>
        </div>
      </div>
    </section>
  );
}
