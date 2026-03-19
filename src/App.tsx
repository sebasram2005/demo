import { useState } from 'react';
import { Header } from './components/Header';
import { AutomotiveTab } from './components/AutomotiveTab';
import { GlobalTargetsTab } from './components/GlobalTargetsTab';
import { automotiveLeads } from './data/automotiveLeads';
import { globalTargets } from './data/globalTargets';

export default function App() {
  const [activeTab, setActiveTab] = useState('automotive');

  return (
    <div className="min-h-screen bg-[#030b18] text-white">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        automotiveBadge={automotiveLeads.length}
        globalBadge={globalTargets.length}
      />
      <main>
        {activeTab === 'automotive' && <AutomotiveTab leads={automotiveLeads} />}
        {activeTab === 'global' && <GlobalTargetsTab leads={globalTargets} />}
      </main>
    </div>
  );
}
