import { useMemo, useState } from 'react';
import {
  Clock3,
  CornerDownRight,
  Search,
  Truck,
  X,
} from 'lucide-react';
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
  const [query, setQuery] = useState('');

  const matchedCount = scenario.processedCount;
  const pendingCount = scenario.totalCount - scenario.processedCount;
  const etaSummary = useMemo(
    () => summarizeEta(scenario.items),
    [scenario.items],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const visibleItems = useMemo(() => {
    return scenario.items.filter((item) => {
      if (filter !== 'all' && item.status !== filter) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        item.clientName,
        item.supplierName ?? '',
        item.supplierSku ?? '',
        String(item.id),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [scenario.items, filter, normalizedQuery]);

  const filterTabs: { id: FilterMode; label: string; count: number }[] = [
    { id: 'all', label: 'Все', count: scenario.totalCount },
    { id: 'matched', label: 'Подобраны', count: matchedCount },
    { id: 'pending', label: 'На подборе', count: pendingCount },
  ];

  return (
    <section
      aria-label="Товарные позиции заявки"
      className="overflow-hidden rounded-xl border border-[#E4E7EC] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
    >
      {/* Toolbar header */}
      <div className="flex flex-col gap-3 border-b border-[#EAECF0] px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#101828]">
            Состав заявки
            <span className="ml-2 text-sm font-normal text-[#667085]">
              {pluralizePositions(scenario.totalCount)}
            </span>
          </h2>
          <p className="mt-0.5 text-xs text-[#667085]">
            Показаны исходное название из вашей заявки и подобранный товар поставщика
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {/* Segmented filter tabs */}
          <div
            className="inline-flex shrink-0 rounded-lg border border-[#E4E7EC] bg-[#F2F4F7] p-0.5"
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
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition sm:flex-initial ${
                    isActive
                      ? 'bg-white text-[#101828] shadow-xs'
                      : 'text-[#475467] hover:text-[#101828]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                      tab.id === 'pending' && tab.count > 0
                        ? 'bg-amber-100 text-[#B54708]'
                        : isActive
                          ? 'bg-[#F2F4F7] text-[#344054]'
                          : 'bg-[#E4E7EC] text-[#475467]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Lightweight search */}
          <div className="relative sm:w-64">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#98A2B3]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по товару или SKU"
              aria-label="Поиск позиций"
              className="w-full rounded-lg border border-[#D0D5DD] bg-white py-1.5 pl-8 pr-8 text-xs text-[#101828] placeholder:text-[#98A2B3] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Очистить поиск"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#98A2B3] hover:text-[#344054]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Empty filter result */}
      {visibleItems.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#344054]">
            По текущему фильтру позиции не найдены
          </p>
          <p className="mt-1 text-xs text-[#667085]">
            {filter === 'pending' && pendingCount === 0
              ? 'На этом этапе все позиции уже подобраны.'
              : 'Попробуйте сбросить поиск или переключить вкладку.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-3 rounded-lg border border-[#D0D5DD] bg-white px-3 py-1.5 text-xs font-medium text-[#344054] transition hover:bg-[#F9FAFB]"
          >
            Показать все позиции
          </button>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#EAECF0] bg-[#F9FAFB] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                  <th scope="col" className="w-12 px-4 py-3 text-center">
                    №
                  </th>
                  <th scope="col" className="min-w-[340px] px-4 py-3">
                    Позиция заявки и предложение поставщика
                  </th>
                  <th scope="col" className="whitespace-nowrap px-4 py-3 text-right">
                    Кол-во
                  </th>
                  <th scope="col" className="whitespace-nowrap px-4 py-3 text-right">
                    Цена за ед.
                  </th>
                  <th scope="col" className="whitespace-nowrap px-4 py-3 text-right">
                    Сумма
                  </th>
                  <th scope="col" className="w-48 px-4 py-3">
                    Срок отгрузки
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAECF0]">
                {visibleItems.map((item) => (
                  <DesktopItemRow key={item.id} item={item} />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="divide-y divide-[#EAECF0] md:hidden">
            {visibleItems.map((item) => (
              <MobileItemCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}

      {/* Summary footer */}
      <div className="flex flex-col gap-3 border-t border-[#E4E7EC] bg-[#F9FAFB] px-5 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1 text-xs text-[#475467]">
          {etaSummary && (
            <div className="flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 shrink-0 text-[#667085]" aria-hidden="true" />
              <span>
                Сроки отгрузки:{' '}
                <span className="font-medium text-[#101828]">{etaSummary}</span>
              </span>
            </div>
          )}
          {pendingCount > 0 && (
            <p className="text-[#93370D]">
              В итог {pluralize(pendingCount, 'не включена', 'не включены', 'не включены')}{' '}
              {pluralizePositions(pendingCount)} на подборе — сумма может измениться.
            </p>
          )}
          {scenario.hasSimulatedItems && (
            <p className="text-[#1D4ED8]">
              Позиция №10 отмечена как демо-пример и не содержится в исходном order.json.
            </p>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-4 border-t border-[#E4E7EC] pt-3 md:justify-end md:border-t-0 md:pt-0">
          <span className="text-xs font-medium text-[#475467]">
            {scenario.totalKopecks !== null
              ? pendingCount > 0
                ? `Итого по оценённым (${matchedCount} из ${scenario.totalCount}):`
                : `Итого по заявке (${matchedCount} из ${scenario.totalCount}):`
              : 'Итог по заявке:'}
          </span>
          <span className="tabular-nums text-lg font-bold text-[#101828]">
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
    <tr
      className={`align-top transition-colors ${
        isPending
          ? 'bg-[#FFFAEB]/55 hover:bg-[#FFFAEB]/80'
          : 'bg-white hover:bg-[#F9FAFB]/70'
      }`}
    >
      {/* Row number with subtle left amber indicator for pending */}
      <td
        className={`tabular-nums relative px-4 py-4 text-center text-xs font-medium ${
          isPending ? 'text-[#B54708]' : 'text-[#667085]'
        }`}
      >
        {isPending && (
          <span
            className="absolute bottom-0 left-0 top-0 w-1 bg-amber-400"
            aria-hidden="true"
          />
        )}
        {item.id}
      </td>

      {/* Client request linked clearly to supplier offer */}
      <td className="px-4 py-4">
        <div className="space-y-1.5">
          <div>
            <span className="mr-2 inline-block rounded bg-[#F2F4F7] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[#475467]">
              Ваш запрос
            </span>
            <span className="text-sm font-medium leading-snug text-[#101828]">
              {item.clientName}
            </span>
          </div>

          {isPending ? (
            <div className="flex items-start gap-2 pl-1">
              <CornerDownRight
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-[#B54708]">
                  <Clock3 className="h-3 w-3" aria-hidden="true" />
                  Ожидает подбора
                </span>
                <span className="text-xs text-[#93370D]">
                  Менеджер подбирает предложение поставщика. В текущую сумму не входит.
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-2 pl-1">
              <CornerDownRight
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#98A2B3]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-xs font-medium text-[#067647]">
                  Подобрано:
                </span>
                <span className="text-xs leading-snug text-[#344054]">
                  {item.supplierName}
                </span>
                {item.supplierSku && (
                  <span className="rounded border border-[#E4E7EC] bg-[#F9FAFB] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#475467]">
                    {item.supplierSku}
                  </span>
                )}
                {item.isSimulated && (
                  <span className="rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-[#1D4ED8]">
                    Демо
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </td>

      {/* Quantity */}
      <td className="tabular-nums whitespace-nowrap px-4 py-4 text-right text-sm text-[#344054]">
        {formatQuantity(item.quantity, item.unit)}
      </td>

      {/* Unit price */}
      <td className="tabular-nums whitespace-nowrap px-4 py-4 text-right text-sm">
        {isPending || item.unitPriceKopecks === null ? (
          <span className="text-xs font-medium text-[#B54708]">На расчёте</span>
        ) : (
          <span className="text-[#344054]">
            {formatRubles(item.unitPriceKopecks)}
          </span>
        )}
      </td>

      {/* Line total */}
      <td className="tabular-nums whitespace-nowrap px-4 py-4 text-right text-sm">
        {isPending || item.lineTotalKopecks === null ? (
          <span className="text-xs font-medium text-[#B54708]">На расчёте</span>
        ) : (
          <span className="font-semibold text-[#101828]">
            {formatRubles(item.lineTotalKopecks)}
          </span>
        )}
      </td>

      {/* Shipping ETA */}
      <td className="px-4 py-4 text-xs">
        {isPending || !item.shippingEta ? (
          <span className="inline-flex items-center rounded-md border border-amber-200 bg-white/80 px-2 py-1 font-medium text-[#B54708]">
            Уточняется
          </span>
        ) : item.shippingEta === 'Отгружено' ? (
          <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 font-medium text-[#067647]">
            Отгружено
          </span>
        ) : (
          <span className="leading-snug text-[#475467]">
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
      className={`relative p-4 ${
        isPending ? 'bg-[#FFFAEB]/60' : 'bg-white'
      }`}
    >
      {isPending && (
        <span
          className="absolute bottom-0 left-0 top-0 w-1 bg-amber-400"
          aria-hidden="true"
        />
      )}

      {/* Top row: number + status badge */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="tabular-nums text-xs font-semibold text-[#667085]">
          Позиция №{item.id}
        </span>
        {isPending ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-[#B54708]">
            <Clock3 className="h-3 w-3" aria-hidden="true" />
            Ожидает подбора
          </span>
        ) : (
          <div className="flex items-center gap-1.5">
            {item.isSimulated && (
              <span className="rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-[#1D4ED8]">
                Демо
              </span>
            )}
            {item.supplierSku && (
              <span className="rounded border border-[#E4E7EC] bg-[#F9FAFB] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#475467]">
                {item.supplierSku}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Buyer request */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wide text-[#667085]">
          Ваш запрос
        </p>
        <p className="mt-0.5 text-sm font-semibold leading-snug text-[#101828]">
          {item.clientName}
        </p>
      </div>

      {/* Supplier offer */}
      <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[#EAECF0] bg-[#F9FAFB]/80 p-2.5">
        <CornerDownRight
          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
            isPending ? 'text-amber-500' : 'text-[#98A2B3]'
          }`}
          aria-hidden="true"
        />
        <div className="min-w-0">
          {isPending ? (
            <p className="text-xs leading-snug text-[#93370D]">
              Менеджер подбирает предложение поставщика. В текущую сумму и счёт пока не входит.
            </p>
          ) : (
            <>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#067647]">
                Подобрано поставщиком
              </p>
              <p className="mt-0.5 text-xs leading-snug text-[#344054]">
                {item.supplierName}
              </p>
            </>
          )}
        </div>
      </div>

      {/* 2x2 metrics grid */}
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
        <div>
          <dt className="text-[#667085]">Количество</dt>
          <dd className="tabular-nums mt-0.5 font-medium text-[#101828]">
            {formatQuantity(item.quantity, item.unit)}
          </dd>
        </div>

        <div>
          <dt className="text-[#667085]">Цена за ед.</dt>
          <dd className="tabular-nums mt-0.5 font-medium">
            {isPending || item.unitPriceKopecks === null ? (
              <span className="text-[#B54708]">На расчёте</span>
            ) : (
              <span className="text-[#101828]">
                {formatRubles(item.unitPriceKopecks)}
              </span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-[#667085]">Сумма</dt>
          <dd className="tabular-nums mt-0.5 font-semibold">
            {isPending || item.lineTotalKopecks === null ? (
              <span className="text-[#B54708]">На расчёте</span>
            ) : (
              <span className="text-[#101828]">
                {formatRubles(item.lineTotalKopecks)}
              </span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-[#667085]">Срок отгрузки</dt>
          <dd className="mt-0.5 font-medium">
            {isPending || !item.shippingEta ? (
              <span className="text-[#B54708]">Уточняется</span>
            ) : item.shippingEta === 'Отгружено' ? (
              <span className="text-[#067647]">Отгружено</span>
            ) : (
              <span className="text-[#344054]">
                {formatEtaDisplay(item.shippingEta)}
              </span>
            )}
          </dd>
        </div>
      </dl>
    </article>
  );
}
