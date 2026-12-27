import { useMemo, useState } from 'react';
import type { OrderItem, StageScenario } from '../types/order';
import {
  formatEtaDisplay,
  formatQuantity,
  formatRubles,
  pluralize,
  pluralizePositions,
  summarizeEta,
} from '../utils/format';

type FilterMode = 'all' | 'matched' | 'pending';

interface ItemsSectionProps {
  scenario: StageScenario;
}

export function ItemsSection({ scenario }: ItemsSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const matchedCount = scenario.processedCount;
  const pendingCount = scenario.totalCount - scenario.processedCount;
  const etaSummary = useMemo(
    () => summarizeEta(scenario.items),
    [scenario.items],
  );

  const visibleItems = useMemo(() => {
    if (filter === 'all') return scenario.items;
    return scenario.items.filter((item) => item.status === filter);
  }, [scenario.items, filter]);

  const filterTabs: { id: FilterMode; label: string; count: number }[] = [
    { id: 'all', label: 'Все', count: scenario.totalCount },
    { id: 'matched', label: 'Подобраны', count: matchedCount },
    { id: 'pending', label: 'На подборе', count: pendingCount },
  ];

  return (
    <section
      aria-label="Позиции заявки"
      className="rounded-lg bg-[#FFFFFF] p-5"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold text-[#22252A]">
          Позиции заявки ({scenario.totalCount})
        </h2>

        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Фильтр позиций"
        >
          {filterTabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.id)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? 'bg-[#22252A] font-medium text-[#FFFFFF]'
                    : 'bg-[#F2F3F5] text-[#4B5563] hover:bg-[#E5E7EB] hover:text-[#22252A]'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className="rounded-lg bg-[#F5F6F8] px-4 py-8 text-center text-sm text-[#6B7280]">
          По выбранному фильтру позиций нет.
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#F5F6F8] text-[#4B5563]">
                  <th scope="col" className="w-10 rounded-l-lg px-3 py-2.5 text-center font-medium">
                    №
                  </th>
                  <th scope="col" className="min-w-[300px] px-3 py-2.5 font-medium">
                    Позиция заявки и предложение поставщика
                  </th>
                  <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right font-medium">
                    Кол-во
                  </th>
                  <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right font-medium">
                    Цена
                  </th>
                  <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right font-medium">
                    Сумма
                  </th>
                  <th scope="col" className="w-44 rounded-r-lg px-3 py-2.5 font-medium">
                    Срок отгрузки
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEEF1]">
                {visibleItems.map((item) => (
                  <DesktopItemRow key={item.id} item={item} />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 md:hidden">
            {visibleItems.map((item) => (
              <MobileItemCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}

      {/* Footer total */}
      <div className="mt-4 flex flex-col gap-2 border-t border-[#ECEEF1] pt-4 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="space-y-1 text-xs text-[#6B7280]">
          {etaSummary && (
            <p>
              Сроки отгрузки: <span className="text-[#22252A]">{etaSummary}</span>
            </p>
          )}
          {pendingCount > 0 && (
            <p className="text-[#9A5B00]">
              В итог {pluralize(pendingCount, 'не включена', 'не включены', 'не включены')}{' '}
              {pluralizePositions(pendingCount)} на подборе — сумма может измениться.
            </p>
          )}
          {scenario.hasSimulatedItems && (
            <p>Позиция №10 — демо-пример (отсутствует в исходном order.json).</p>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-3 sm:justify-end">
          <span className="text-sm text-[#4B5563]">
            {scenario.totalKopecks !== null
              ? pendingCount > 0
                ? `Итого по оценённым (${matchedCount} из ${scenario.totalCount}):`
                : `Итого (${matchedCount} из ${scenario.totalCount}):`
              : 'Итого:'}
          </span>
          <span className="tabular-nums whitespace-nowrap text-lg font-bold text-[#22252A]">
            {scenario.totalKopecks !== null
              ? formatRubles(scenario.totalKopecks)
              : 'Идёт расчёт'}
          </span>
        </div>
      </div>
    </section>
  );
}

function DesktopItemRow({ item }: { item: OrderItem }) {
  const isPending = item.status === 'pending';

  return (
    <tr className={isPending ? 'bg-[#FFF8E6] align-top' : 'align-top'}>
      <td className="tabular-nums px-3 py-3 text-center text-[#6B7280]">
        {item.id}
      </td>

      <td className="px-3 py-3">
        <div className="font-medium text-[#22252A]">{item.clientName}</div>
        {isPending ? (
          <div className="mt-1 text-xs text-[#9A5B00]">
            Ожидает подбора — не входит в текущий итог
          </div>
        ) : (
          <div className="mt-1 text-xs text-[#6B7280]">
            Предложено: {item.supplierName}
            {item.supplierSku ? ` (${item.supplierSku})` : ''}
            {item.isSimulated ? ' · демо' : ''}
          </div>
        )}
      </td>

      <td className="tabular-nums whitespace-nowrap px-3 py-3 text-right text-[#22252A]">
        {formatQuantity(item.quantity, item.unit)}
      </td>

      <td className="tabular-nums whitespace-nowrap px-3 py-3 text-right">
        {isPending || item.unitPriceKopecks === null ? (
          <span className="text-xs text-[#9A5B00]">на расчёте</span>
        ) : (
          <span className="text-[#22252A]">
            {formatRubles(item.unitPriceKopecks)}
          </span>
        )}
      </td>

      <td className="tabular-nums whitespace-nowrap px-3 py-3 text-right">
        {isPending || item.lineTotalKopecks === null ? (
          <span className="text-xs text-[#9A5B00]">на расчёте</span>
        ) : (
          <span className="font-semibold text-[#22252A]">
            {formatRubles(item.lineTotalKopecks)}
          </span>
        )}
      </td>

      <td className="px-3 py-3 text-xs leading-snug">
        {isPending || !item.shippingEta ? (
          <span className="text-[#9A5B00]">уточняется</span>
        ) : item.shippingEta === 'Отгружено' ? (
          <span className="font-medium text-[#1E6B3B]">Отгружено</span>
        ) : (
          <span className="text-[#4B5563]">
            {formatEtaDisplay(item.shippingEta)}
          </span>
        )}
      </td>
    </tr>
  );
}

function MobileItemCard({ item }: { item: OrderItem }) {
  const isPending = item.status === 'pending';

  return (
    <article
      className={`rounded-lg p-4 ${
        isPending ? 'bg-[#FFF8E6]' : 'bg-[#F8F9FA]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
        <span className="tabular-nums font-medium">Позиция №{item.id}</span>
        {isPending ? (
          <span className="font-medium text-[#9A5B00]">Ожидает подбора</span>
        ) : (
          <span>
            {item.supplierSku ?? ''}
            {item.isSimulated ? ' · демо' : ''}
          </span>
        )}
      </div>

      <p className="mt-1 text-sm font-semibold text-[#22252A]">
        {item.clientName}
      </p>

      {isPending ? (
        <p className="mt-1 text-xs text-[#9A5B00]">
          Ожидает подбора — не входит в текущий итог и счёт
        </p>
      ) : (
        <p className="mt-1 text-xs text-[#6B7280]">
          Предложено: {item.supplierName}
        </p>
      )}

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
        <div>
          <dt className="text-[#6B7280]">Кол-во</dt>
          <dd className="tabular-nums font-medium text-[#22252A]">
            {formatQuantity(item.quantity, item.unit)}
          </dd>
        </div>

        <div>
          <dt className="text-[#6B7280]">Цена</dt>
          <dd className="tabular-nums">
            {isPending || item.unitPriceKopecks === null ? (
              <span className="text-[#9A5B00]">на расчёте</span>
            ) : (
              <span className="text-[#22252A]">
                {formatRubles(item.unitPriceKopecks)}
              </span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-[#6B7280]">Сумма</dt>
          <dd className="tabular-nums">
            {isPending || item.lineTotalKopecks === null ? (
              <span className="text-[#9A5B00]">на расчёте</span>
            ) : (
              <span className="font-semibold text-[#22252A]">
                {formatRubles(item.lineTotalKopecks)}
              </span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-[#6B7280]">Срок отгрузки</dt>
          <dd>
            {isPending || !item.shippingEta ? (
              <span className="text-[#9A5B00]">уточняется</span>
            ) : item.shippingEta === 'Отгружено' ? (
              <span className="font-medium text-[#1E6B3B]">Отгружено</span>
            ) : (
              <span className="text-[#4B5563]">
                {formatEtaDisplay(item.shippingEta)}
              </span>
            )}
          </dd>
        </div>
      </dl>
    </article>
  );
}
