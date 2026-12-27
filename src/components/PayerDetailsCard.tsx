import type { OrderPayer } from '../types/order';

interface PayerDetailsCardProps {
  payer: OrderPayer;
  currency: string;
  etaSummary: string | null;
}

export function PayerDetailsCard({
  payer,
  currency,
  etaSummary,
}: PayerDetailsCardProps) {
  return (
    <section
      aria-label="Реквизиты плательщика"
      className="flex h-full flex-col rounded-lg bg-[#FFFFFF] p-5"
    >
      <h2 className="text-base font-semibold text-[#22252A]">
        Реквизиты плательщика
      </h2>

      <dl className="mt-3 space-y-2.5 text-sm">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
          <dt className="text-[#6B7280]">Организация</dt>
          <dd className="font-semibold text-[#22252A] sm:text-right">
            {payer.name}
          </dd>
        </div>

        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
          <dt className="text-[#6B7280]">ИНН / КПП</dt>
          <dd className="tabular-nums font-mono text-[13px] text-[#22252A] sm:text-right">
            {payer.inn} / {payer.kpp}
          </dd>
        </div>

        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
          <dt className="text-[#6B7280]">Адрес</dt>
          <dd className="text-[#22252A] sm:text-right">{payer.address}</dd>
        </div>

        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
          <dt className="text-[#6B7280]">Email</dt>
          <dd className="sm:text-right">
            <a
              href={`mailto:${payer.email}`}
              className="text-[#22252A] underline decoration-[#9CA3AF] underline-offset-2 hover:text-[#4B5563]"
            >
              {payer.email}
            </a>
          </dd>
        </div>

        <div className="flex flex-col gap-0.5 border-t border-[#ECEEF1] pt-2.5 sm:flex-row sm:justify-between sm:gap-4">
          <dt className="text-[#6B7280]">Валюта</dt>
          <dd className="text-[#22252A] sm:text-right">{currency}</dd>
        </div>

        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
          <dt className="text-[#6B7280]">Сроки отгрузки</dt>
          <dd className="text-[#22252A] sm:text-right">
            {etaSummary ?? 'уточняются'}
          </dd>
        </div>
      </dl>

      {payer.isFictional && (
        <p className="mt-auto pt-4 text-xs text-[#6B7280]">{payer.note}</p>
      )}
    </section>
  );
}
