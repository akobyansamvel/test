import { describe, expect, it } from 'vitest';
import { baseOrder, SCENARIOS } from '../data/scenarios';
import { formatRubles, pluralizePositions, summarizeEta } from './format';

describe('order.json integrity', () => {
  it('contains 10 items: 9 matched and 1 pending', () => {
    expect(baseOrder.items).toHaveLength(10);
    expect(baseOrder.totalCount).toBe(10);

    const matched = baseOrder.items.filter((item) => item.status === 'matched');
    const pending = baseOrder.items.filter((item) => item.status === 'pending');

    expect(matched).toHaveLength(9);
    expect(pending).toHaveLength(1);
    expect(baseOrder.processedCount).toBe(matched.length);
    expect(pending[0].id).toBe(10);
    expect(pending[0].unitPriceKopecks).toBeNull();
    expect(pending[0].lineTotalKopecks).toBeNull();
  });

  it('has exact arithmetic for every matched line and the order total (131 786 ₽)', () => {
    const matched = baseOrder.items.filter((item) => item.status === 'matched');

    for (const item of matched) {
      expect(item.unitPriceKopecks).not.toBeNull();
      expect(item.lineTotalKopecks).not.toBeNull();
      expect(item.quantity * item.unitPriceKopecks!).toBe(item.lineTotalKopecks);
    }

    const sum = matched.reduce((acc, item) => acc + item.lineTotalKopecks!, 0);
    expect(sum).toBe(baseOrder.totalKopecks);
    expect(sum).toBe(13178600);
    expect(formatRubles(sum)).toBe('131\u00A0786\u00A0₽');
  });

  it('keeps sourcing scenario strictly equal to raw order.json and paymentStatus unpaid', () => {
    const sourcing = SCENARIOS.sourcing;
    expect(sourcing.isSourceData).toBe(true);
    expect(sourcing.paymentStatus).toBe(baseOrder.paymentStatus);
    expect(sourcing.processedCount).toBe(9);
    expect(sourcing.totalCount).toBe(10);
    expect(sourcing.totalKopecks).toBe(13178600);
    expect(sourcing.items).toEqual(baseOrder.items);
  });

  it('keeps ready scenario arithmetic consistent', () => {
    const ready = SCENARIOS.ready;
    const sum = ready.items.reduce(
      (acc, item) => acc + (item.lineTotalKopecks ?? 0),
      0,
    );
    expect(ready.processedCount).toBe(10);
    expect(ready.totalKopecks).toBe(sum);
    expect(sum).toBe(13758600);
  });
});

describe('formatting utilities', () => {
  it('formats whole rubles without kopecks and fractional rubles with kopecks', () => {
    expect(formatRubles(13178600)).toBe('131\u00A0786\u00A0₽');
    expect(formatRubles(90500)).toBe('905\u00A0₽');
    expect(formatRubles(90550)).toBe('905,50\u00A0₽');
    expect(formatRubles(0)).toBe('0\u00A0₽');
  });

  it('pluralizes Russian position counts correctly', () => {
    expect(pluralizePositions(1)).toBe('1\u00A0позиция');
    expect(pluralizePositions(2)).toBe('2\u00A0позиции');
    expect(pluralizePositions(4)).toBe('4\u00A0позиции');
    expect(pluralizePositions(9)).toBe('9\u00A0позиций');
    expect(pluralizePositions(10)).toBe('10\u00A0позиций');
    expect(pluralizePositions(11)).toBe('11\u00A0позиций');
    expect(pluralizePositions(21)).toBe('21\u00A0позиция');
  });

  it('summarizes shipping ETA windows concisely', () => {
    expect(summarizeEta(baseOrder.items)).toBe(
      '2–3 и 5–7 раб. дней после оплаты',
    );
    expect(summarizeEta(SCENARIOS.received.items)).toBeNull();
    expect(summarizeEta(SCENARIOS.shipped.items)).toBe('Отгружено');
  });
});
