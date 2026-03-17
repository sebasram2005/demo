import { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import type { PublicLead } from '../types';
import { DetailModal } from './DetailModal';
import { PublicDetail } from './PublicDetail';

interface Props { leads: PublicLead[]; }

function fmt(val: number | null, type: 'money' | 'pct' | 'ratio' = 'money'): string {
  if (val === null || val === undefined) return '—';
  if (type === 'pct') return `${(val * 100).toFixed(1)}%`;
  if (type === 'ratio') return `${val.toFixed(1)}x`;
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(1)}B`;
  if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(0)}M`;
  return `${sign}$${(abs / 1e3).toFixed(0)}K`;
}

function LeadCard({ lead, rank, onClick }: { lead: PublicLead; rank: number; onClick: () => void }) {
  const ebitdaNeg = (lead.ebitda ?? 0) < 0;
  const revNeg = (lead.revGrowth ?? 0) < 0;

  return (
    <div
      onClick={onClick}
      className="bg-zinc-900 border border-white/[0.07] rounded-xl p-4 cursor-pointer hover:border-white/[0.14] hover:bg-zinc-800/50 transition-all duration-150 flex flex-col gap-3"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-blue-400 font-mono font-bold text-sm">{lead.ticker}</span>
            <span className="text-zinc-600 text-xs">{lead.sector}</span>
          </div>
          <p className="text-zinc-100 font-semibold text-sm leading-snug line-clamp-2">{lead.nombre}</p>
        </div>
        <div className="flex-shrink-0 text-right">
          <p className="text-zinc-100 font-mono font-bold text-lg leading-none">{lead.score}</p>
          <p className="text-zinc-600 text-[10px] mt-0.5">score</p>
        </div>
      </div>

      {/* 3 key numbers */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Mkt Cap', value: fmt(lead.marketCap) },
          { label: 'Revenue', value: fmt(lead.revenue) },
          { label: 'EBITDA', value: fmt(lead.ebitda), neg: ebitdaNeg },
        ].map(m => (
          <div key={m.label} className="bg-zinc-800/60 rounded-lg px-2 py-1.5">
            <p className={`text-xs font-mono font-semibold ${m.neg ? 'text-red-400' : 'text-zinc-200'}`}>{m.value}</p>
            <p className="text-[10px] text-zinc-600 mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Growth + signals count */}
      <div className="flex items-center justify-between text-[11px]">
        <span className={`font-mono ${revNeg ? 'text-red-400' : 'text-zinc-400'}`}>
          Rev {fmt(lead.revGrowth, 'pct')} YoY
        </span>
        <span className="text-zinc-600">{lead.signals.length} señales · click para ver →</span>
      </div>
    </div>
  );
}

export function PublicLeadsTab({ leads }: Props) {
  const [search, setSearch] = useState('');
  const [sectorFilter, setSectorFilter] = useState('Todos');
  const [sortBy, setSortBy] = useState<'score' | 'marketCap' | 'revenue'>('score');
  const [selectedLead, setSelectedLead] = useState<PublicLead | null>(null);
  const [selectedRank, setSelectedRank] = useState(0);

  const sectors = useMemo(() => ['Todos', ...Array.from(new Set(leads.map(l => l.sector))).sort()], [leads]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return [...leads]
      .filter(l => (!search || l.nombre.toLowerCase().includes(q) || l.ticker.toLowerCase().includes(q) || l.industria.toLowerCase().includes(q)) && (sectorFilter === 'Todos' || l.sector === sectorFilter))
      .sort((a, b) => sortBy === 'score' ? b.score - a.score : sortBy === 'marketCap' ? b.marketCap - a.marketCap : b.revenue - a.revenue);
  }, [leads, search, sectorFilter, sortBy]);

  const negEbitda = leads.filter(l => (l.ebitda ?? 0) < 0).length;
  const negFcf    = leads.filter(l => (l.fcf ?? 0) < 0).length;
  const avgScore  = Math.round(leads.reduce((s, l) => s + l.score, 0) / leads.length);

  return (
    <div className="p-6">
      {/* Summary row */}
      <div className="flex items-center gap-6 mb-6 pb-5 border-b border-white/[0.06] overflow-x-auto">
        {[
          { label: 'Score promedio', value: avgScore },
          { label: 'EBITDA negativo', value: negEbitda },
          { label: 'FCF negativo', value: negFcf },
          { label: 'Universo analizado', value: '1,040' },
        ].map(s => (
          <div key={s.label} className="flex-shrink-0">
            <p className="text-zinc-100 font-semibold text-xl font-mono">{s.value}</p>
            <p className="text-zinc-600 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-5">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Buscar ticker, empresa, industria..."
            className="w-full bg-zinc-900 border border-white/[0.07] rounded-lg pl-9 pr-3 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white/[0.15]" />
        </div>
        <select value={sectorFilter} onChange={e => setSectorFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer">
          {sectors.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer">
          <option value="score">Score M&A</option>
          <option value="marketCap">Market Cap</option>
          <option value="revenue">Revenue</option>
        </select>
        <span className="flex items-center text-sm text-zinc-600 px-1">{filtered.length} empresas</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {filtered.map((lead, i) => (
          <LeadCard key={lead.ticker} lead={lead} rank={i + 1}
            onClick={() => { setSelectedLead(lead); setSelectedRank(i + 1); }} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-4 py-16 text-center text-zinc-700"><p className="text-sm">Sin resultados</p></div>
        )}
      </div>

      <DetailModal open={!!selectedLead} onClose={() => setSelectedLead(null)} title={selectedLead ? `${selectedLead.ticker} — ${selectedLead.nombre}` : ''}>
        {selectedLead && <PublicDetail lead={selectedLead} rank={selectedRank} />}
      </DetailModal>
    </div>
  );
}
