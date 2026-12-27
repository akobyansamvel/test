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
    <div className="min-h-screen bg-[#F6F7F9] text-[#101828]">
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

      <main className="mx-auto max-w-[1200px] space-y-5 px-4 py-6 sm:px-6 sm:py-7">
        {/* Progress tracker & buyer-facing explanation */}
        <OrderProgressCard scenario={scenario} />

        {/* Key summary grid: Invoice & total + Payer details */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <InvoiceSummaryCard invoice={baseOrder.invoice} scenario={scenario} />
          </div>
          <div className="lg:col-span-5">
            <PayerDetailsCard
              payer={baseOrder.payer}
              orderNumber={baseOrder.number}
              currency={baseOrder.currency}
              etaSummary={etaSummary}
            />
          </div>
        </div>

        {/* Order items table / mobile cards */}
        <ItemsSection scenario={scenario} />
      </main>

      <footer className="mx-auto max-w-[1200px] px-4 pb-8 pt-2 sm:px-6">
        <div className="flex flex-col gap-2 border-t border-[#E4E7EC] pt-4 text-xs text-[#667085] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Демо-прототип кабинета покупателя · Заявка №{baseOrder.number}
          </p>
          <p>
            Все реквизиты, цены и счёт ({baseOrder.invoice.number}) учебные и не предназначены для реальной оплаты.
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
