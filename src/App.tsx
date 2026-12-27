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

export function App() {
  const [activeStage, setActiveStage] = useState<OrderStageId>('sourcing');

  const scenario = SCENARIOS[activeStage];
  const etaSummary = useMemo(
    () => summarizeEta(scenario.items),
    [scenario.items],
  );

  return (
    <div className="min-h-screen bg-[#F2F3F5] text-[#22252A]">
      <div className="mx-auto max-w-[1040px] space-y-4 px-4 py-6">
        <DemoStateBar
          activeStage={activeStage}
          onSelectStage={setActiveStage}
        />

        <Header
          orderNumber={baseOrder.number}
          payerName={baseOrder.payer.name}
          scenario={scenario}
        />

        <OrderProgressCard scenario={scenario} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InvoiceSummaryCard invoice={baseOrder.invoice} scenario={scenario} />
          <PayerDetailsCard
            payer={baseOrder.payer}
            currency={baseOrder.currency}
            etaSummary={etaSummary}
          />
        </div>

        <ItemsSection scenario={scenario} />

        <footer className="pt-2 text-center text-xs text-[#6B7280]">
          Учебный прототип кабинета покупателя · Заявка №{baseOrder.number}. Все данные и счёт вымышленные.
        </footer>
      </div>
    </div>
  );
}

export default App;
