import type { OrderItem } from '../types/order';

const NBSP = '\u00A0';

/**
 * Formats integer kopecks as Russian rubles with non-breaking space thousands separators.
 * Shows kopecks only when fractional rubles are present.
 */
export function formatRubles(kopecks: number): string {
  const isNegative = kopecks < 0;
  const absKopecks = Math.abs(Math.round(kopecks));
  const rubles = Math.floor(absKopecks / 100);
  const remainder = absKopecks % 100;

  const formattedRubles = rubles
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);

  const prefix = isNegative ? '−' : '';

  if (remainder === 0) {
    return `${prefix}${formattedRubles}${NBSP}₽`;
  }

  const formattedKopecks = remainder.toString().padStart(2, '0');
  return `${prefix}${formattedRubles},${formattedKopecks}${NBSP}₽`;
}

export function formatQuantity(quantity: number, unit: string): string {
  return `${quantity}${NBSP}${unit}`;
}

export function pluralize(
  count: number,
  one: string,
  few: string,
  many: string,
): string {
  const mod100 = Math.abs(count) % 100;
  const mod10 = mod100 % 10;

  if (mod100 > 10 && mod100 < 20) return many;
  if (mod10 > 1 && mod10 < 5) return few;
  if (mod10 === 1) return one;
  return many;
}

export function pluralizePositions(count: number): string {
  return `${count}${NBSP}${pluralize(count, 'позиция', 'позиции', 'позиций')}`;
}

/**
 * Summarizes distinct shipping ETA values across matched items into a compact label.
 */
export function summarizeEta(items: OrderItem[]): string | null {
  const unique = Array.from(
    new Set(
      items
        .filter((item) => item.status === 'matched' && item.shippingEta)
        .map((item) => item.shippingEta!.trim()),
    ),
  );

  if (unique.length === 0) return null;
  if (unique.length === 1) return unique[0];

  const rangeMatches = unique.map((eta) =>
    eta.match(/^(\d+-\d+)\s+рабочих\s+дн[еяей]+(.*)$/i),
  );
  const allMatchSameSuffix =
    rangeMatches.every(Boolean) &&
    new Set(rangeMatches.map((m) => m![2].trim())).size === 1;

  if (allMatchSameSuffix) {
    const ranges = rangeMatches
      .map((m) => m![1].replace('-', '–'))
      .join(' и ');
    const suffix = rangeMatches[0]![2].trim();
    return suffix ? `${ranges} раб. дней ${suffix}` : `${ranges} раб. дней`;
  }

  return unique.join('; ');
}

export function formatEtaDisplay(eta: string): string {
  return eta.replace(/(\d)-(\d)/g, '$1–$2');
}

export function getInvoiceAssetUrl(filename: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}materials/${filename}`;
}
