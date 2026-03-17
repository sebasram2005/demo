import { useState } from 'react';
import { Header } from './components/Header';
import { PrivateLeadsTab } from './components/PrivateLeadsTab';
import { PublicLeadsTab } from './components/PublicLeadsTab';
import { EventsTab } from './components/EventsTab';
import { privateLeads } from './data/privateLeads';
import { publicLeads } from './data/publicLeads';
import { events } from './data/events';
import { useCRM } from './hooks/useCRM';

export default function App() {
  const [activeTab, setActiveTab] = useState('private');
  const crm = useCRM();

  return (
    <div className="min-h-screen bg-[#030b18] text-white">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        privateBadge={privateLeads.length}
        publicBadge={publicLeads.length}
        eventsBadge={events.length}
      />

      <main>
        {activeTab === 'private' && (
          <PrivateLeadsTab leads={privateLeads} crm={crm} />
        )}
        {activeTab === 'public' && (
          <PublicLeadsTab leads={publicLeads} />
        )}
        {activeTab === 'events' && (
          <EventsTab events={events} />
        )}
      </main>
    </div>
  );
}
