import { TrendingUp } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  privateBadge: number;
  publicBadge: number;
  eventsBadge: number;
  musicBadge: number;
  globalBadge: number;
}

const tabs = [
  { id: 'private', label: 'Empresas Privadas',   subtitle: 'Florida · WhatsApp confirmado' },
  { id: 'public',  label: 'Empresas Públicas',   subtitle: 'NASDAQ · Top 50 M&A targets' },
  { id: 'global',  label: 'Global M&A Targets',  subtitle: '🇺🇸🇨🇦🇪🇺 · Contacto directo verificado' },
  { id: 'music',   label: 'Catálogos Musicales', subtitle: 'US · $10M–$200M+ IP' },
  { id: 'events',  label: 'Eventos & Networking', subtitle: 'Florida · 2026' },
];

export function Header({ activeTab, onTabChange, privateBadge, publicBadge, eventsBadge, musicBadge, globalBadge }: HeaderProps) {
  const badges: Record<string, number> = {
    private: privateBadge,
    public:  publicBadge,
    events:  eventsBadge,
    music:   musicBadge,
    global:  globalBadge,
  };

  return (
    <header className="bg-zinc-950 border-b border-white/[0.06] sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/[0.04]">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <TrendingUp className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-zinc-100 font-semibold text-sm tracking-tight">M&A Lead Tracker</span>
          <span className="text-zinc-600 text-xs">—</span>
          <span className="text-zinc-500 text-xs">Bienvenido, Eduardo</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="text-zinc-500 text-xs">150 leads activos</span>
        </div>
      </div>

      <nav className="flex px-6">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                relative flex items-center gap-2.5 px-1 py-3.5 mr-6 transition-colors duration-150
                ${isActive ? 'text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}
              `}
            >
              <span className="text-sm font-medium">{tab.label}</span>
              <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${
                isActive ? 'bg-blue-600/20 text-blue-400' : 'bg-zinc-800 text-zinc-500'
              }`}>
                {badges[tab.id]}
              </span>
              <span className={`hidden sm:block text-[11px] ${isActive ? 'text-zinc-500' : 'text-zinc-700'}`}>
                {tab.subtitle}
              </span>
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-px bg-blue-500" />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
