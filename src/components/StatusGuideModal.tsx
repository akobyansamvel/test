import { useEffect } from 'react';
import { ArrowRight, CreditCard, Package, X } from 'lucide-react';
import {
  ORDER_STAGES_ORDER,
  PAYMENT_STATUS_META,
  SCENARIOS,
  STATUS_TRANSITIONS,
} from '../data/scenarios';

interface StatusGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function StatusGuideModal({ open, onClose }: StatusGuideModalProps) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101828]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="status-guide-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#EAECF0] px-6 py-4">
          <div>
            <h2
              id="status-guide-title"
              className="text-lg font-semibold text-[#101828]"
            >
              Модель статусов заявки
            </h2>
            <p className="mt-0.5 text-xs text-[#667085]">
              Обработка заявки и статус оплаты разделены на две независимые оси
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="rounded-lg p-1.5 text-[#667085] transition hover:bg-[#F2F4F7] hover:text-[#101828]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-5 space-y-6">
          {/* Why 2 axes */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-xs leading-relaxed text-[#1E3A8A]">
            <p className="font-semibold text-[#1D4ED8]">
              Почему мы разделяем обработку и оплату?
            </p>
            <p className="mt-1">
              В B2B-закупках заявка может быть уже частично оценена (как №853933: 9 из 10 позиций),
              а счёт — ещё не оплачен или быть предварительным. Если объединить всё в один статус
              «Не оплачено», покупатель не поймёт, идёт ли работа менеджера. Две отдельные оси сразу
              отвечают на два разных вопроса: «Где мой заказ?» и «Что со счётом?».
            </p>
          </div>

          {/* Processing stages */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#101828]">
              <Package className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>Этапы обработки заявки</span>
            </h3>
            <div className="space-y-2">
              {ORDER_STAGES_ORDER.map((stageId, idx) => {
                const scenario = SCENARIOS[stageId];
                return (
                  <div
                    key={stageId}
                    className={`rounded-lg border p-3 text-xs ${
                      scenario.isSourceData
                        ? 'border-blue-200 bg-blue-50/40'
                        : 'border-[#EAECF0] bg-[#F9FAFB]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="tabular-nums flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-[#344054] ring-1 ring-[#D0D5DD]">
                          {idx + 1}
                        </span>
                        <span className="font-semibold text-[#101828]">
                          {scenario.label}
                        </span>
                        {scenario.isSourceData && (
                          <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-[#1D4ED8]">
                            Текущие данные order.json
                          </span>
                        )}
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          scenario.buyerAction.required
                            ? 'bg-blue-100 text-[#1D4ED8]'
                            : 'bg-[#E4E7EC] text-[#475467]'
                        }`}
                      >
                        {scenario.buyerAction.required
                          ? 'Нужно действие клиента'
                          : 'Действий не требуется'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[#475467]">{scenario.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Payment statuses */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#101828]">
              <CreditCard className="h-4 w-4 text-[#067647]" aria-hidden="true" />
              <span>Независимые статусы оплаты</span>
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {Object.entries(PAYMENT_STATUS_META).map(([key, meta]) => (
                <div
                  key={key}
                  className="rounded-lg border border-[#EAECF0] bg-[#F9FAFB] px-3 py-2.5 text-xs"
                >
                  <p className="font-semibold text-[#101828]">{meta.label}</p>
                  <p className="mt-0.5 text-[#667085]">
                    {key === 'not_invoiced' &&
                      'Позиции ещё не оценены, документ не сформирован.'}
                    {key === 'unpaid' &&
                      'Выставлен предварительный счёт на подобранную часть заявки.'}
                    {key === 'awaiting_payment' &&
                      'Финальное предложение готово, ожидается оплата от покупателя.'}
                    {key === 'paid' &&
                      'Поступление средств подтверждено, ограничений на отгрузку нет.'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Transitions */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-[#101828]">
              Переходы между состояниями
            </h3>
            <div className="divide-y divide-[#EAECF0] rounded-lg border border-[#EAECF0]">
              {STATUS_TRANSITIONS.map((tr) => (
                <div
                  key={`${tr.from}-${tr.to}`}
                  className="flex flex-col gap-1 p-3 text-xs sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                >
                  <div className="flex shrink-0 items-center gap-1.5 font-semibold text-[#101828]">
                    <span>{tr.from}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#98A2B3]" aria-hidden="true" />
                    <span>{tr.to}</span>
                  </div>
                  <div className="space-y-0.5 text-[#475467] sm:text-right">
                    <p>{tr.trigger}</p>
                    <p className="text-[11px] text-[#667085]">{tr.paymentChange}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-[#EAECF0] bg-[#F9FAFB] px-6 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#101828] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1D2939]"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}
