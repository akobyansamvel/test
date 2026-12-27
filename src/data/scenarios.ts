import rawOrderJson from './order.json';
import type {
  OrderItem,
  OrderStageId,
  PaymentStatusId,
  RawOrderData,
  StageScenario,
} from '../types/order';

export const baseOrder = rawOrderJson as RawOrderData;

export const ORDER_STAGES_ORDER: OrderStageId[] = [
  'received',
  'sourcing',
  'ready',
  'fulfillment',
  'shipped',
];

export const STAGE_STEP_META: Record<
  OrderStageId,
  { shortLabel: string; label: string; description: string }
> = {
  received: {
    shortLabel: 'Принята',
    label: 'Принята',
    description: 'Заявка зарегистрирована и передана менеджеру',
  },
  sourcing: {
    shortLabel: 'Подбор',
    label: 'Подбор товаров',
    description: 'Идёт подбор аналогов, цен и сроков у поставщиков',
  },
  ready: {
    shortLabel: 'Предложение',
    label: 'Предложение готово',
    description: 'Все позиции подобраны, итоговый счёт ждёт оплаты',
  },
  fulfillment: {
    shortLabel: 'Комплектация',
    label: 'Комплектация',
    description: 'Оплата получена, товары собираются к отгрузке',
  },
  shipped: {
    shortLabel: 'Отгружена',
    label: 'Отгружена',
    description: 'Позиции переданы в доставку, документы отправлены',
  },
};

export const PAYMENT_STATUS_META: Record<
  PaymentStatusId,
  { label: string; tone: 'neutral' | 'amber' | 'blue' | 'emerald' }
> = {
  not_invoiced: { label: 'Счёт не выставлен', tone: 'neutral' },
  unpaid: { label: 'Не оплачено', tone: 'amber' },
  awaiting_payment: { label: 'Ожидает оплаты', tone: 'blue' },
  paid: { label: 'Оплачено', tone: 'emerald' },
};

/** Demo match used exclusively for stages after `sourcing` to show UI evolution. */
const SIMULATED_ITEM_10: OrderItem = {
  id: 10,
  clientName: 'Тройник DN160/110 45°',
  supplierName: 'Тройник ПВХ для наружной канализации DN160/110, 45°',
  supplierSku: 'DEMO-010',
  quantity: 4,
  unit: 'шт.',
  unitPriceKopecks: 145000,
  lineTotalKopecks: 580000,
  shippingEta: '5-7 рабочих дней после оплаты',
  status: 'matched',
  isSimulated: true,
};

const receivedItems: OrderItem[] = baseOrder.items.map((item) => ({
  id: item.id,
  clientName: item.clientName,
  supplierName: null,
  supplierSku: null,
  quantity: item.quantity,
  unit: item.unit,
  unitPriceKopecks: null,
  lineTotalKopecks: null,
  shippingEta: null,
  status: 'pending',
}));

const completedItems: OrderItem[] = baseOrder.items.map((item) =>
  item.id === 10 ? SIMULATED_ITEM_10 : item,
);

const fulfilledItems: OrderItem[] = completedItems.map((item) => ({
  ...item,
  shippingEta: item.shippingEta
    ? item.shippingEta.replace(' после оплаты', ' (в комплектации)')
    : null,
}));

const shippedItems: OrderItem[] = completedItems.map((item) => ({
  ...item,
  shippingEta: 'Отгружено',
}));

const completedTotalKopecks = completedItems.reduce(
  (sum, item) => sum + (item.lineTotalKopecks ?? 0),
  0,
);

export const SCENARIOS: Record<OrderStageId, StageScenario> = {
  received: {
    id: 'received',
    stepIndex: 0,
    shortLabel: 'Принята',
    label: 'Принята',
    demoTabLabel: 'Принята',
    isSourceData: false,
    paymentStatus: 'not_invoiced',
    paymentLabel: 'Счёт не выставлен',
    paymentHelper: 'Счёт сформируется после того, как менеджер подберёт товары и подтвердит цены.',
    headline: 'Заявка принята в работу',
    description:
      'Мы зарегистрировали все 10 позиций из вашей заявки и передали их менеджеру для подбора товаров поставщиков, цен и сроков отгрузки.',
    buyerAction: {
      required: false,
      label: 'Действий не требуется',
      detail: 'Мы уведомим вас по почте buyer@example.com, когда появятся первые подобранные позиции.',
    },
    nextStep: 'Менеджер начнёт подбор товаров и проставит цены и сроки по каждой строке заявки.',
    invoiceState: {
      available: false,
      isPreliminary: true,
      label: 'Счёт ещё формируется',
      helperText:
        'PDF-счёт появится после подбора и расчёта стоимости хотя бы части позиций.',
    },
    updatedLabel: 'Демо-состояние · начальный этап',
    items: receivedItems,
    processedCount: 0,
    totalCount: baseOrder.totalCount,
    totalKopecks: null,
    totalCaption: 'Идёт расчёт стоимости',
    totalExplanation:
      'Цены по позициям ещё уточняются у поставщиков. Это не бесплатные товары — сумма появится после подбора.',
    totalIsPreliminary: true,
    hasSimulatedItems: false,
  },
  sourcing: {
    id: 'sourcing',
    stepIndex: 1,
    shortLabel: 'Подбор',
    label: 'Подбор товаров',
    demoTabLabel: 'Подбор (9/10)',
    isSourceData: true,
    paymentStatus: 'unpaid',
    paymentLabel: 'Не оплачено',
    paymentHelper:
      'Счёт выставлен на 9 подобранных позиций. Позиция №10 пока не включена в сумму к оплате.',
    headline: 'Подобраны 9 из 10 позиций',
    description:
      'Менеджер уже подобрал товары поставщиков, цены и сроки по 9 строкам заявки. По позиции №10 («Тройник DN160/110 45°», 4 шт.) ещё уточняется предложение.',
    buyerAction: {
      required: false,
      label: 'Действий не требуется',
      detail:
        'Вы можете заранее проверить 9 подобранных позиций и скачать текущий учебный счёт. Дождитесь ответа по позиции №10 для финальной суммы.',
    },
    nextStep:
      'После подбора позиции №10 заявка перейдёт в статус «Предложение готово», а сумма и счёт обновятся с учётом всех 10 позиций.',
    invoiceState: {
      available: true,
      isPreliminary: true,
      label: 'Предварительный счёт (9 из 10 поз.)',
      helperText:
        'Учебный PDF-счёт содержит только 9 подобранных позиций на сумму 131 786 ₽.',
    },
    updatedLabel: 'Исходные данные · order.json',
    items: baseOrder.items,
    processedCount: baseOrder.processedCount,
    totalCount: baseOrder.totalCount,
    totalKopecks: baseOrder.totalKopecks,
    totalCaption: 'Предварительный итог (9 из 10 поз.)',
    totalExplanation:
      'Итог может увеличиться: позиция №10 (Тройник DN160/110 45°, 4 шт.) ещё ожидает подбора и не включена в сумму и текущий счёт.',
    totalIsPreliminary: true,
    hasSimulatedItems: false,
  },
  ready: {
    id: 'ready',
    stepIndex: 2,
    shortLabel: 'Предложение',
    label: 'Предложение готово',
    demoTabLabel: 'Предложение готово',
    isSourceData: false,
    paymentStatus: 'awaiting_payment',
    paymentLabel: 'Ожидает оплаты',
    paymentHelper:
      'В реальном сценарии здесь прикрепляется обновлённый счёт на все 10 позиций.',
    headline: 'Все 10 позиций подобраны — можно согласовать и оплатить',
    description:
      'Позиция №10 успешно подобрана (демо-расчёт: 5 800 ₽). Проверьте состав заказа, соответствие наименований и сроки отгрузки перед оплатой.',
    buyerAction: {
      required: true,
      label: 'Требуется ваше действие',
      detail: 'Проверьте итоговое предложение и оплатите счёт, чтобы запустить комплектацию заказа.',
    },
    nextStep:
      'После поступления оплаты заказ автоматически перейдёт в комплектацию. Ориентир отгрузки: 2–3 и 5–7 рабочих дней.',
    invoiceState: {
      available: true,
      isPreliminary: false,
      label: 'Итоговый счёт (демо-файл PDF)',
      helperText:
        'В прототипе приложен исходный учебный PDF (9 поз., 131 786 ₽). В продакшне после подбора позиции №10 выпускается новая версия счёта на 137 586 ₽.',
    },
    updatedLabel: 'Демо-состояние · все позиции оценены',
    items: completedItems,
    processedCount: baseOrder.totalCount,
    totalCount: baseOrder.totalCount,
    totalKopecks: completedTotalKopecks,
    totalCaption: 'Итого по всем позициям (10 из 10)',
    totalExplanation:
      'Демо-дополнение: позиция №10 смоделирована (+5 800 ₽ к исходным 131 786 ₽) для демонстрации финального состояния заявки.',
    totalIsPreliminary: false,
    hasSimulatedItems: true,
  },
  fulfillment: {
    id: 'fulfillment',
    stepIndex: 3,
    shortLabel: 'Комплектация',
    label: 'Комплектация',
    demoTabLabel: 'Комплектация',
    isSourceData: false,
    paymentStatus: 'paid',
    paymentLabel: 'Оплачено',
    paymentHelper: 'Оплата подтверждена бухгалтерией. Счёт доступен в архиве.',
    headline: 'Оплата получена, заказ комплектуется',
    description:
      'Товары резервируются и собираются у поставщиков согласно согласованным срокам: часть позиций — 2–3 рабочих дня, крупный диаметр и обратный клапан — 5–7 рабочих дней.',
    buyerAction: {
      required: false,
      label: 'Действий не требуется',
      detail: 'Мы сообщим о готовности к отгрузке и пришлём детали доставки на buyer@example.com.',
    },
    nextStep:
      'После завершения сборки заказ перейдёт в статус «Отгружена» вместе с пакетом закрывающих документов.',
    invoiceState: {
      available: true,
      isPreliminary: false,
      label: 'Оплаченный счёт (демо-файл PDF)',
      helperText:
        'Для скачивания используется учебный PDF-файл из материалов задания.',
    },
    updatedLabel: 'Демо-состояние · после оплаты',
    items: fulfilledItems,
    processedCount: baseOrder.totalCount,
    totalCount: baseOrder.totalCount,
    totalKopecks: completedTotalKopecks,
    totalCaption: 'Оплачено по заявке (10 из 10 поз.)',
    totalExplanation:
      'Демо-дополнение: позиция №10 смоделирована (+5 800 ₽ к исходным 131 786 ₽).',
    totalIsPreliminary: false,
    hasSimulatedItems: true,
  },
  shipped: {
    id: 'shipped',
    stepIndex: 4,
    shortLabel: 'Отгружена',
    label: 'Отгружена',
    demoTabLabel: 'Отгружена',
    isSourceData: false,
    paymentStatus: 'paid',
    paymentLabel: 'Оплачено',
    paymentHelper: 'Заказ полностью оплачен и закрыт по расчётам.',
    headline: 'Заявка полностью отгружена',
    description:
      'Все 10 позиций переданы в доставку. Счёт и комплект закрывающих документов направлены на электронную почту buyer@example.com.',
    buyerAction: {
      required: false,
      label: 'Действий не требуется',
      detail: 'При получении проверьте количество и целостность упаковки по накладной.',
    },
    nextStep: 'Обработка заявки завершена. Все данные остаются доступными в архиве кабинета.',
    invoiceState: {
      available: true,
      isPreliminary: false,
      label: 'Архивный счёт (демо-файл PDF)',
      helperText:
        'Для скачивания используется учебный PDF-файл из материалов задания.',
    },
    updatedLabel: 'Демо-состояние · завершённая заявка',
    items: shippedItems,
    processedCount: baseOrder.totalCount,
    totalCount: baseOrder.totalCount,
    totalKopecks: completedTotalKopecks,
    totalCaption: 'Итоговая сумма заявки (10 из 10 поз.)',
    totalExplanation:
      'Демо-дополнение: позиция №10 смоделирована (+5 800 ₽ к исходным 131 786 ₽).',
    totalIsPreliminary: false,
    hasSimulatedItems: true,
  },
};

export const STATUS_TRANSITIONS = [
  {
    from: 'Принята',
    to: 'Подбор товаров',
    trigger: 'Менеджер начал обработку и внёс первое предложение поставщика',
    paymentChange: '«Счёт не выставлен» → «Не оплачено» (предварительный счёт)',
  },
  {
    from: 'Подбор товаров',
    to: 'Предложение готово',
    trigger: 'Подобраны все 10 из 10 позиций, цены и сроки подтверждены',
    paymentChange: '«Не оплачено» → «Ожидает оплаты» (финальная версия счёта)',
  },
  {
    from: 'Предложение готово',
    to: 'Комплектация',
    trigger: 'Подтверждено поступление оплаты по счёту',
    paymentChange: '«Ожидает оплаты» → «Оплачено»',
  },
  {
    from: 'Комплектация',
    to: 'Отгружена',
    trigger: 'Все позиции собраны и переданы в доставку',
    paymentChange: 'Остаётся «Оплачено»',
  },
];
