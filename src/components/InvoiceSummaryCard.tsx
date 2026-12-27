import {
  AlertCircle,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  Info,
} from 'lucide-react';
import { PAYMENT_STATUS_META } from '../data/scenarios';
import type { OrderInvoice, StageScenario } from '../types/order';
import { formatRubles, getInvoiceAssetUrl } from '../utils/format';

interface InvoiceSummaryCardProps {
  invoice: OrderInvoice;
  scenario: StageScenario;
}

const PAYMENT_TEXT_TONES = {
  neutral: 'text-[#344054] bg-[#F2F4F7] border-[#E4E7EC]',
  amber: 'text-[#B54708] bg-[#FFFAEB] border-amber-200',
  blue: 'text-[#1D4ED8] bg-blue-50 border-blue-200',
  emerald: 'text-[#067647] bg-emerald-50 border-emerald-200',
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
      aria-label="Сумма и счёт"
      className="flex h-full flex-col rounded-xl border border-[#E4E7EC] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-6"
    >
      {/* Amount section */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#475467]">
            {scenario.totalCaption}
          </p>
          {scenario.totalKopecks !== null ? (
            <p className="tabular-nums mt-1 text-3xl font-bold tracking-tight text-[#101828] sm:text-[34px]">
              {formatRubles(scenario.totalKopecks)}
            </p>
          ) : (
            <p className="mt-1 text-2xl font-semibold tracking-tight text-[#475467]">
              Идёт расчёт
            </p>
          )}
        </div>

        <span className="tabular-nums shrink-0 rounded-full border border-[#E4E7EC] bg-[#F9FAFB] px-2.5 py-1 text-xs font-medium text-[#475467]">
          {scenario.processedCount} / {scenario.totalCount} поз.
        </span>
      </div>

      {/* Preliminary total explanation */}
      {scenario.totalExplanation && (
        <div
          className={`mt-4 flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-xs leading-relaxed ${
            scenario.totalIsPreliminary
              ? 'border-amber-200 bg-[#FFFAEB] text-[#93370D]'
              : 'border-blue-200 bg-blue-50/70 text-[#1E40AF]'
          }`}
        >
          {scenario.totalIsPreliminary ? (
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#B54708]"
              aria-hidden="true"
            />
          ) : (
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
              aria-hidden="true"
            />
          )}
          <div className="space-y-1">
            <p>{scenario.totalExplanation}</p>
            {scenario.id === 'sourcing' && pendingCount > 0 && (
              <p className="font-medium text-[#B54708]">
                Подобрано 9 из 10 — финальная сумма будет пересчитана после оценки позиции №10.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Breakdown metrics */}
      <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[#F2F4F7] py-3.5 text-xs">
        <div>
          <span className="text-[#667085]">Включено в расчёт</span>
          <p className="tabular-nums mt-0.5 font-semibold text-[#101828]">
            {scenario.processedCount} из {scenario.totalCount} позиций
          </p>
        </div>
        <div>
          <span className="text-[#667085]">На подборе</span>
          <p
            className={`tabular-nums mt-0.5 font-semibold ${
              pendingCount > 0 ? 'text-[#B54708]' : 'text-[#067647]'
            }`}
          >
            {pendingCount > 0 ? `${pendingCount} поз.` : 'Нет (все подобраны)'}
          </p>
        </div>
      </div>

      {/* Independent payment status block */}
      <div className="mt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475467]">
            <CreditCard className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
            <span>Статус оплаты</span>
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${PAYMENT_TEXT_TONES[paymentMeta.tone]}`}
          >
            {paymentMeta.label}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">
          {scenario.paymentHelper}
        </p>
      </div>

      {/* Invoice download section */}
      <div className="mt-auto pt-5">
        <div className="rounded-lg border border-[#E4E7EC] bg-[#F9FAFB] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E4E7EC] bg-white text-[#1D4ED8]">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#101828]">
                  Счёт {invoice.number}
                </p>
                <p className="truncate text-[11px] text-[#667085]">
                  {scenario.invoiceState.label}
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded bg-[#E4E7EC] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#475467]">
              PDF
            </span>
          </div>

          <p className="mt-2.5 text-[11px] leading-relaxed text-[#475467]">
            {scenario.invoiceState.helperText}
          </p>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            {scenario.invoiceState.available ? (
              <>
                <a
                  href={invoiceUrl}
                  download={invoice.filename}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Скачать счёт PDF</span>
                </a>
                <a
                  href={invoiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm font-medium text-[#344054] transition hover:bg-[#F9FAFB] hover:text-[#101828]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Открыть</span>
                </a>
              </>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E4E7EC] bg-[#EAECF0] px-4 py-2.5 text-sm font-medium text-[#667085]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Счёт пока недоступен</span>
              </button>
            )}
          </div>

          <p className="mt-2 text-[11px] text-[#667085]">
            {invoice.note} Отдельное начисление НДС в учебном счёте не предусмотрено.
          </p>
        </div>
      </div>
    </section>
  );
}
