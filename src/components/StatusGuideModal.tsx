import { useEffect } from 'react';
import { X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2026]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="status-guide-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[4px] border border-[#C8CDD3] bg-[#FFFFFF] shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D4D8DD] bg-[#F5F6F8] px-5 py-3.5">
          <div>
            <h2
              id="status-guide-title"
              className="text-[16px] font-bold text-[#1C2026]"
            >
              Справка по модели статусов
            </h2>
            <p className="mt-0.5 text-[12px] text-[#4F5660]">
              Обработка заявки и оплата счёта разделены на две независимые оси
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="rounded-[3px] p-1 text-[#4F5660] hover:bg-[#E6E8EC] hover:text-[#1C2026]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto px-5 py-4 text-[13px]">
          <div className="border-l-[3px] border-l-[#1B6B46] bg-[#EDF6F1] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#1C3B2C]">
            <p className="font-bold">Зачем разделены обработка и оплата?</p>
            <p className="mt-1">
              В B2B-закупках заявка может быть уже частично подобрана (как №853933: 9 из 10 позиций),
              а счёт — оставаться неоплаченным или предварительным. Один общий статус «Не оплачено»
              не отвечает на вопрос, работает ли менеджер над заказом.
            </p>
          </div>

          <div>
            <h3 className="mb-2 text-[14px] font-bold text-[#1C2026]">
              Этапы обработки заявки
            </h3>
            <div className="divide-y divide-[#E6E8EC] rounded-[4px] border border-[#D4D8DD]">
              {ORDER_STAGES_ORDER.map((stageId, idx) => {
                const scenario = SCENARIOS[stageId];
                return (
                  <div
                    key={stageId}
                    className={`px-3.5 py-2.5 text-[12px] ${
                      scenario.isSourceData ? 'bg-[#EDF6F1]/60' : 'bg-[#FFFFFF]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#1C2026]">
                        {idx + 1}. {scenario.label}
                        {scenario.isSourceData && (
                          <span className="ml-2 font-mono text-[11px] font-normal text-[#1B6B46]">
                            (исходные данные order.json)
                          </span>
                        )}
                      </span>
                      <span
                        className={`text-[11px] font-bold ${
                          scenario.buyerAction.required
                            ? 'text-[#9A5B00]'
                            : 'text-[#767E8A]'
                        }`}
                      >
                        {scenario.buyerAction.required
                          ? 'Нужно действие покупателя'
                          : 'Действий не требуется'}
                      </span>
                    </div>
                    <p className="mt-1 text-[#4F5660]">{scenario.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-[14px] font-bold text-[#1C2026]">
              Статусы оплаты (отдельная ось)
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {Object.entries(PAYMENT_STATUS_META).map(([key, meta]) => (
                <div
                  key={key}
                  className="rounded-[3px] border border-[#D4D8DD] bg-[#FAFBFB] px-3 py-2 text-[12px]"
                >
                  <p className="font-bold text-[#1C2026]">{meta.label}</p>
                  <p className="mt-0.5 text-[#4F5660]">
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

          <div>
            <h3 className="mb-2 text-[14px] font-bold text-[#1C2026]">
              Переходы между состояниями
            </h3>
            <div className="overflow-x-auto rounded-[4px] border border-[#D4D8DD]">
              <table className="w-full border-collapse text-left text-[12px]">
                <thead>
                  <tr className="border-b border-[#D4D8DD] bg-[#F5F6F8] text-[#4F5660]">
                    <th className="px-3 py-2 font-bold">Переход</th>
                    <th className="px-3 py-2 font-bold">Триггер</th>
                    <th className="px-3 py-2 font-bold">Изменение оплаты</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E8EC]">
                  {STATUS_TRANSITIONS.map((tr) => (
                    <tr key={`${tr.from}-${tr.to}`}>
                      <td className="whitespace-nowrap px-3 py-2 font-bold text-[#1C2026]">
                        {tr.from} → {tr.to}
                      </td>
                      <td className="px-3 py-2 text-[#4F5660]">{tr.trigger}</td>
                      <td className="px-3 py-2 text-[#4F5660]">
                        {tr.paymentChange}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-[#D4D8DD] bg-[#F5F6F8] px-5 py-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[4px] bg-[#1B6B46] px-4 py-1.5 text-[13px] font-bold text-white hover:bg-[#145336]"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
