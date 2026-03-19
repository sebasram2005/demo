import { useState } from 'react';
import { Header } from './components/Header';
import { PrivateLeadsTab } from './components/PrivateLeadsTab';
import { PublicLeadsTab } from './components/PublicLeadsTab';
import { EventsTab } from './components/EventsTab';
import { MusicCatalogsTab } from './components/MusicCatalogsTab';
import { GlobalTargetsTab } from './components/GlobalTargetsTab';
import { privateLeads } from './data/privateLeads';
import { publicLeads } from './data/publicLeads';
import { events } from './data/events';
import { musicCatalogs } from './data/musicCatalogs';
import { globalTargets } from './data/globalTargets';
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
        musicBadge={musicCatalogs.length}
        globalBadge={globalTargets.length}
      />

      <main>
        {activeTab === 'private' && (
          <PrivateLeadsTab leads={privateLeads} crm={crm} />
        )}
        {activeTab === 'public' && (
          <PublicLeadsTab leads={publicLeads} />
        )}
        {activeTab === 'music' && (
          <MusicCatalogsTab leads={musicCatalogs} />
        )}
        {activeTab === 'events' && (
          <EventsTab events={events} />
        )}
        {activeTab === 'global' && (
          <GlobalTargetsTab leads={globalTargets} />
        )}
      </main>
    </div>
  );
}
