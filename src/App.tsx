import { useMemo, useState } from 'react';
import { baseOrder, SCENARIOS } from './data/scenarios';
import type { OrderStageId } from './types/order';
import { summarizeEta } from './utils/format';
import { DemoStateBar } from './components/DemoStateBar';
import { Header } from './components/Header';
import { OrderProgressCard } from './components/OrderProgressCard';
import { InvoiceSummaryCard } from './components/InvoiceSummaryCard';
import { PayerDetailsCard } from './components/PayerDetailsCard';
import { ItemsSection } from './components/ItemsSection';
import { StatusGuideModal } from './components/StatusGuideModal';

export function App() {
  const [activeStage, setActiveStage] = useState<OrderStageId>('sourcing');
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const scenario = SCENARIOS[activeStage];
  const etaSummary = useMemo(
    () => summarizeEta(scenario.items),
    [scenario.items],
  );

  return (
    <div className="min-h-screen bg-[#F3F4F2] text-[#1C2026]">
      <DemoStateBar
        activeStage={activeStage}
        onSelectStage={setActiveStage}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      <Header
        orderNumber={baseOrder.number}
        payerName={baseOrder.payer.name}
        scenario={scenario}
      />

      <main className="mx-auto max-w-[1280px] space-y-4 px-4 pb-10 sm:px-6">
        {/* Flat 5-segment progress track + status/action strip */}
        <OrderProgressCard scenario={scenario} />

        {/* Classic 2-column B2B document workspace: specification left, sticky summary right */}
        <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_336px]">
          <div className="order-2 min-w-0 xl:order-1">
            <ItemsSection scenario={scenario} />
          </div>

          <aside className="order-1 grid grid-cols-1 gap-4 md:grid-cols-2 xl:sticky xl:top-4 xl:order-2 xl:grid-cols-1">
            <InvoiceSummaryCard invoice={baseOrder.invoice} scenario={scenario} />
            <PayerDetailsCard
              payer={baseOrder.payer}
              orderNumber={baseOrder.number}
              currency={baseOrder.currency}
              etaSummary={etaSummary}
            />
          </aside>
        </div>
      </main>

      <footer className="mx-auto max-w-[1280px] px-4 pb-8 sm:px-6">
        <div className="flex flex-col gap-1 border-t border-[#D4D8DD] pt-3 text-[12px] text-[#767E8A] sm:flex-row sm:items-center sm:justify-between">
          <p>Прототип кабинета покупателя · Заявка №{baseOrder.number}</p>
          <p>
            Все реквизиты, цены и счёт ({baseOrder.invoice.number}) учебные и не предназначены для оплаты.
          </p>
        </div>
      </footer>

      <StatusGuideModal
        open={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
}

export default App;
