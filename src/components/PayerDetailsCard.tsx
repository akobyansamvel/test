import { Building2, Mail, MapPin, ShieldAlert, Truck } from 'lucide-react';
import type { OrderPayer } from '../types/order';

interface PayerDetailsCardProps {
  payer: OrderPayer;
  orderNumber: string;
  currency: string;
  etaSummary: string | null;
}

export function PayerDetailsCard({
  payer,
  orderNumber,
  currency,
  etaSummary,
}: PayerDetailsCardProps) {
  return (
    <section
      aria-label="Реквизиты покупателя и плательщика"
      className="flex h-full flex-col rounded-xl border border-[#E4E7EC] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-[#475467]" aria-hidden="true" />
          <h2 className="text-base font-semibold text-[#101828]">
            Покупатель и плательщик
          </h2>
        </div>
        <span className="tabular-nums text-xs text-[#667085]">
          Заявка №{orderNumber}
        </span>
      </div>

      {/* Primary entity name */}
      <div className="rounded-lg border border-[#EAECF0] bg-[#F9FAFB] px-3.5 py-3">
        <p className="text-[11px] font-medium uppercase tracking-wide text-[#667085]">
          Организация
        </p>
        <p className="mt-0.5 text-sm font-semibold text-[#101828]">
          {payer.name}
        </p>
      </div>

      {/* Key identifiers first */}
      <dl className="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs text-[#667085]">ИНН</dt>
          <dd className="tabular-nums mt-0.5 font-medium text-[#101828]">
            {payer.inn}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[#667085]">КПП</dt>
          <dd className="tabular-nums mt-0.5 font-medium text-[#101828]">
            {payer.kpp}
          </dd>
        </div>

        <div className="sm:col-span-2">
          <dt className="inline-flex items-center gap-1 text-xs text-[#667085]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Адрес</span>
          </dt>
          <dd className="mt-0.5 font-medium text-[#101828]">
            {payer.address}
          </dd>
        </div>

        <div className="sm:col-span-2">
          <dt className="inline-flex items-center gap-1 text-xs text-[#667085]">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Почта для уведомлений и документов</span>
          </dt>
          <dd className="mt-0.5 font-medium">
            <a
              href={`mailto:${payer.email}`}
              className="text-[#1D4ED8] hover:underline"
            >
              {payer.email}
            </a>
          </dd>
        </div>
      </dl>

      {/* Compact order parameters balancing card height */}
      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#F2F4F7] pt-4 text-xs sm:grid-cols-2">
        <div>
          <span className="text-[#667085]">Валюта и НДС</span>
          <p className="mt-0.5 font-medium text-[#101828]">
            {currency} · без отдельного НДС
          </p>
        </div>
        <div>
          <span className="inline-flex items-center gap-1 text-[#667085]">
            <Truck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ориентир отгрузки</span>
          </span>
          <p className="mt-0.5 font-medium text-[#101828]">
            {etaSummary ?? 'Уточняется после подбора'}
          </p>
        </div>
      </div>

      {/* Fictional data notice */}
      {payer.isFictional && (
        <div className="mt-auto pt-4">
          <div className="flex items-start gap-2 rounded-lg border border-[#E4E7EC] bg-[#F9FAFB] px-3 py-2.5 text-xs text-[#475467]">
            <ShieldAlert
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#667085]"
              aria-hidden="true"
            />
            <span>{payer.note}</span>
          </div>
        </div>
      )}
    </section>
  );
}
