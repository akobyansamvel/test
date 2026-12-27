import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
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
      aria-label="Спецификация заявки"
      className="overflow-hidden rounded-[4px] border border-[#D4D8DD] bg-[#FFFFFF]"
    >
      {/* Header & controls */}
      <div className="border-b border-[#D4D8DD] px-4 pt-3.5 sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[16px] font-bold text-[#1C2026]">
            Спецификация заявки
            <span className="ml-2 text-[13px] font-normal text-[#767E8A]">
              {pluralizePositions(scenario.totalCount)}
            </span>
          </h2>

          {/* Rectangular search input */}
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#767E8A]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по товару или артикулу"
              aria-label="Поиск позиций"
              className="w-full rounded-[3px] border border-[#C8CDD3] bg-[#FFFFFF] py-1.5 pl-8 pr-7 text-[13px] text-[#1C2026] placeholder:text-[#8C939E] focus:border-[#1B6B46] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Очистить поиск"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#767E8A] hover:text-[#1C2026]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Underline tabs */}
        <div
          className="mt-3 flex items-center gap-5 overflow-x-auto no-scrollbar"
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
                className={`inline-flex shrink-0 items-baseline gap-1.5 whitespace-nowrap border-b-2 pb-2.5 text-[13px] transition ${
                  isActive
                    ? 'border-[#1B6B46] font-bold text-[#1C2026]'
                    : 'border-transparent text-[#4F5660] hover:text-[#1C2026]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`tabular-nums text-[12px] ${
                    tab.id === 'pending' && tab.count > 0
                      ? 'font-bold text-[#9A5B00]'
                      : 'text-[#767E8A]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty filter state */}
      {visibleItems.length === 0 ? (
        <div className="px-6 py-10 text-center">
          <p className="text-[14px] font-bold text-[#1C2026]">
            По выбранному фильтру позиции не найдены
          </p>
          <p className="mt-1 text-[13px] text-[#767E8A]">
            {filter === 'pending' && pendingCount === 0
              ? 'На этом этапе все позиции уже подобраны.'
              : 'Попробуйте сбросить поиск или открыть вкладку «Все».'}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-3 rounded-[3px] border border-[#C8CDD3] bg-[#FFFFFF] px-3 py-1.5 text-[13px] text-[#1C2026] hover:bg-[#F5F6F8]"
          >
            Показать все позиции
          </button>
        </div>
      ) : (
        <>
          {/* Desktop dense B2B table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D4D8DD] bg-[#F5F6F8] text-[12px] font-bold text-[#4F5660]">
                  <th scope="col" className="w-10 px-3 py-2.5 text-center">
                    №
                  </th>
                  <th scope="col" className="min-w-[290px] px-3 py-2.5">
                    Наименование (заявка / подбор поставщика)
                  </th>
                  <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right">
                    Кол-во
                  </th>
                  <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right">
                    Цена
                  </th>
                  <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right">
                    Сумма
                  </th>
                  <th scope="col" className="w-40 px-3 py-2.5">
                    Срок отгрузки
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E8EC]">
                {visibleItems.map((item) => (
                  <DesktopItemRow key={item.id} item={item} />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile flat divider list */}
          <div className="divide-y divide-[#E3E6EA] md:hidden">
            {visibleItems.map((item) => (
              <MobileItemRow key={item.id} item={item} />
            ))}
          </div>
        </>
      )}

      {/* Accounting summary footer */}
      <div className="flex flex-col gap-2.5 border-t border-[#D4D8DD] bg-[#F5F6F8] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="space-y-0.5 text-[12px] text-[#4F5660]">
          {etaSummary && (
            <p>
              Сроки отгрузки:{' '}
              <span className="font-bold text-[#1C2026]">{etaSummary}</span>
            </p>
          )}
          {pendingCount > 0 && (
            <p className="text-[#9A5B00]">
              В итог {pluralize(pendingCount, 'не включена', 'не включены', 'не включены')}{' '}
              {pluralizePositions(pendingCount)} на подборе — сумма может увеличиться.
            </p>
          )}
          {scenario.hasSimulatedItems && (
            <p className="text-[#4F5660]">
              Позиция №10 — демо-пример (отсутствует в исходном order.json).
            </p>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-3 border-t border-[#D4D8DD] pt-2.5 sm:justify-end sm:border-t-0 sm:pt-0">
          <span className="text-[12px] text-[#4F5660]">
            {scenario.totalKopecks !== null
              ? pendingCount > 0
                ? `Итого по оценённым (${matchedCount} из ${scenario.totalCount}):`
                : `Итого (${matchedCount} из ${scenario.totalCount}):`
              : 'Итого:'}
          </span>
          <span className="tabular-nums whitespace-nowrap text-[18px] font-bold text-[#1C2026]">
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
      className={`align-top ${
        isPending
          ? 'bg-[#FDF7E7] hover:bg-[#FCF2D8]'
          : 'bg-[#FFFFFF] hover:bg-[#F9FAF9]'
      }`}
    >
      <td
        className={`tabular-nums relative px-3 py-3 text-center text-[13px] ${
          isPending ? 'font-bold text-[#9A5B00]' : 'text-[#767E8A]'
        }`}
      >
        {isPending && (
          <span
            className="absolute bottom-0 left-0 top-0 w-[3px] bg-[#C98216]"
            aria-hidden="true"
          />
        )}
        {item.id}
      </td>

      <td className="px-3 py-3">
        <div className="text-[14px] font-bold leading-snug text-[#1C2026]">
          {item.clientName}
        </div>

        {isPending ? (
          <div className="mt-1 text-[12px] leading-snug text-[#9A5B00]">
            Ожидает подбора поставщика — не включена в текущую сумму
          </div>
        ) : (
          <div className="mt-1 text-[12px] leading-snug text-[#4F5660]">
            <span className="text-[#1B6B46]">Подбор:</span>{' '}
            <span>{item.supplierName}</span>
            {item.supplierSku && (
              <span className="ml-2 inline-block font-mono text-[11px] text-[#767E8A]">
                {item.supplierSku}
              </span>
            )}
            {item.isSimulated && (
              <span className="ml-2 inline-block border border-[#C8CDD3] bg-[#F2F3F5] px-1 text-[10px] text-[#4F5660] rounded-[2px]">
                демо
              </span>
            )}
          </div>
        )}
      </td>

      <td className="tabular-nums whitespace-nowrap px-3 py-3 text-right text-[13px] text-[#1C2026]">
        {formatQuantity(item.quantity, item.unit)}
      </td>

      <td className="tabular-nums whitespace-nowrap px-3 py-3 text-right text-[13px]">
        {isPending || item.unitPriceKopecks === null ? (
          <span className="text-[12px] text-[#9A5B00]">на расчёте</span>
        ) : (
          <span className="text-[#1C2026]">
            {formatRubles(item.unitPriceKopecks)}
          </span>
        )}
      </td>

      <td className="tabular-nums whitespace-nowrap px-3 py-3 text-right text-[13px]">
        {isPending || item.lineTotalKopecks === null ? (
          <span className="text-[12px] text-[#9A5B00]">на расчёте</span>
        ) : (
          <span className="font-bold text-[#1C2026]">
            {formatRubles(item.lineTotalKopecks)}
          </span>
        )}
      </td>

      <td className="px-3 py-3 text-[12px] leading-snug">
        {isPending || !item.shippingEta ? (
          <span className="text-[#9A5B00]">уточняется</span>
        ) : item.shippingEta === 'Отгружено' ? (
          <span className="font-bold text-[#1B6B46]">Отгружено</span>
        ) : (
          <span className="text-[#4F5660]">
            {formatEtaDisplay(item.shippingEta)}
          </span>
        )}
      </td>
    </tr>
  );
}

function MobileItemRow({ item }: { item: OrderItem }) {
  const isPending = item.status === 'pending';

  return (
    <article
      className={`relative px-4 py-3.5 ${
        isPending ? 'bg-[#FDF7E7]' : 'bg-[#FFFFFF]'
      }`}
    >
      {isPending && (
        <span
          className="absolute bottom-0 left-0 top-0 w-[3px] bg-[#C98216]"
          aria-hidden="true"
        />
      )}

      <div className="flex items-start justify-between gap-2">
        <span className="tabular-nums text-[12px] font-bold text-[#767E8A]">
          №{item.id}
        </span>
        {isPending ? (
          <span className="text-[12px] font-bold text-[#9A5B00]">
            Ожидает подбора
          </span>
        ) : (
          <div className="flex items-center gap-1.5">
            {item.isSimulated && (
              <span className="rounded-[2px] border border-[#C8CDD3] bg-[#F2F3F5] px-1 text-[10px] text-[#4F5660]">
                демо
              </span>
            )}
            {item.supplierSku && (
              <span className="font-mono text-[11px] text-[#767E8A]">
                {item.supplierSku}
              </span>
            )}
          </div>
        )}
      </div>

      <p className="mt-1 text-[14px] font-bold leading-snug text-[#1C2026]">
        {item.clientName}
      </p>

      {isPending ? (
        <p className="mt-1 text-[12px] leading-snug text-[#9A5B00]">
          Ожидает подбора поставщика — не включена в текущую сумму и счёт
        </p>
      ) : (
        <p className="mt-1 text-[12px] leading-snug text-[#4F5660]">
          <span className="text-[#1B6B46]">Подбор:</span> {item.supplierName}
        </p>
      )}

      <dl className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#E6E8EC]/80 pt-2.5 text-[12px]">
        <div>
          <dt className="text-[#767E8A]">Количество</dt>
          <dd className="tabular-nums font-bold text-[#1C2026]">
            {formatQuantity(item.quantity, item.unit)}
          </dd>
        </div>

        <div>
          <dt className="text-[#767E8A]">Цена</dt>
          <dd className="tabular-nums">
            {isPending || item.unitPriceKopecks === null ? (
              <span className="text-[#9A5B00]">на расчёте</span>
            ) : (
              <span className="text-[#1C2026]">
                {formatRubles(item.unitPriceKopecks)}
              </span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-[#767E8A]">Сумма</dt>
          <dd className="tabular-nums">
            {isPending || item.lineTotalKopecks === null ? (
              <span className="text-[#9A5B00]">на расчёте</span>
            ) : (
              <span className="font-bold text-[#1C2026]">
                {formatRubles(item.lineTotalKopecks)}
              </span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-[#767E8A]">Срок отгрузки</dt>
          <dd>
            {isPending || !item.shippingEta ? (
              <span className="text-[#9A5B00]">уточняется</span>
            ) : item.shippingEta === 'Отгружено' ? (
              <span className="font-bold text-[#1B6B46]">Отгружено</span>
            ) : (
              <span className="text-[#4F5660]">
                {formatEtaDisplay(item.shippingEta)}
              </span>
            )}
          </dd>
        </div>
      </dl>
    </article>
  );
}
