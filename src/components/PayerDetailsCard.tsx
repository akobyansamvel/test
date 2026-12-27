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
      className="rounded-[4px] border border-[#D4D8DD] bg-[#FFFFFF] p-4 sm:p-5"
    >
      <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-[#E6E8EC] pb-2">
        <h2 className="text-[14px] font-bold text-[#1C2026]">
          Покупатель и плательщик
        </h2>
        <span className="tabular-nums font-mono text-[11px] text-[#767E8A]">
          №{orderNumber}
        </span>
      </div>

      <p className="text-[14px] font-bold text-[#1C2026]">{payer.name}</p>

      <dl className="mt-2.5 space-y-2 text-[13px]">
        <div className="flex justify-between gap-3">
          <dt className="text-[#767E8A]">ИНН / КПП</dt>
          <dd className="tabular-nums text-right font-mono text-[12px] text-[#1C2026]">
            {payer.inn} / {payer.kpp}
          </dd>
        </div>

        <div className="flex justify-between gap-3">
          <dt className="shrink-0 text-[#767E8A]">Адрес</dt>
          <dd className="text-right text-[#1C2026]">{payer.address}</dd>
        </div>

        <div className="flex justify-between gap-3">
          <dt className="shrink-0 text-[#767E8A]">Почта</dt>
          <dd className="min-w-0 truncate text-right">
            <a
              href={`mailto:${payer.email}`}
              className="text-[#1B6B46] underline decoration-[#1B6B46]/35 underline-offset-2 hover:text-[#145336]"
            >
              {payer.email}
            </a>
          </dd>
        </div>

        <div className="flex justify-between gap-3 border-t border-[#F0F1F3] pt-2 text-[12px]">
          <dt className="shrink-0 text-[#767E8A]">Валюта и НДС</dt>
          <dd className="text-right text-[#4F5660]">
            {currency} · без отдельного НДС
          </dd>
        </div>

        <div className="flex justify-between gap-3 text-[12px]">
          <dt className="shrink-0 text-[#767E8A]">Срок отгрузки</dt>
          <dd className="text-right text-[#4F5660]">
            {etaSummary ?? 'уточняется'}
          </dd>
        </div>
      </dl>

      {payer.isFictional && (
        <p className="mt-3 border-t border-[#E6E8EC] pt-2.5 text-[11px] leading-relaxed text-[#767E8A]">
          {payer.note}
        </p>
      )}
    </section>
  );
}
