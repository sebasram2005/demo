import { useState, useMemo } from 'react';
import { Search, Globe, Phone, Mail, TrendingUp, Users } from 'lucide-react';
import type { GlobalAcquisitionTarget } from '../types';
import { DetailModal } from './DetailModal';
import { GlobalTargetDetail } from './GlobalTargetDetail';

interface Props { leads: GlobalAcquisitionTarget[]; }

const FLAG: Record<string, string> = { USA: '🇺🇸', Canadá: '🇨🇦', Europa: '🇪🇺' };

const TIPO_COLOR: Record<string, string> = {
  Pública:    'bg-blue-900/40 text-blue-400 border-blue-800/40',
  Privada:    'bg-zinc-800/60 text-zinc-400 border-zinc-700/40',
  'PE-Backed': 'bg-purple-900/40 text-purple-400 border-purple-800/40',
};

const SCORE_COLOR = (s: number) =>
  s >= 78 ? 'text-emerald-400' : s >= 68 ? 'text-amber-400' : 'text-zinc-400';

function fmtM(val: number | null): string {
  if (val === null) return '—';
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 1000) return `${sign}$${(abs / 1000).toFixed(1)}B`;
  return `${sign}$${abs}M`;
}

function TargetCard({ lead, onClick }: { lead: GlobalAcquisitionTarget; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-zinc-900 border border-white/[0.07] rounded-xl p-4 cursor-pointer hover:border-white/[0.14] hover:bg-zinc-800/50 transition-all duration-150 flex flex-col gap-3"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1 flex-wrap">
            <span className="text-base leading-none">{FLAG[lead.pais]}</span>
            {lead.ticker && (
              <span className="text-blue-400 font-mono text-xs font-bold">{lead.ticker}</span>
            )}
            <span className={`text-[10px] border px-1.5 py-0.5 rounded font-medium ${TIPO_COLOR[lead.tipoEmpresa]}`}>
              {lead.tipoEmpresa}
            </span>
          </div>
          <p className="text-zinc-100 font-semibold text-sm leading-snug line-clamp-2">{lead.empresa}</p>
          <p className="text-zinc-600 text-[11px] mt-0.5">{lead.sector}</p>
        </div>
        <div className="flex-shrink-0 text-right">
          <p className={`font-mono font-bold text-lg leading-none ${SCORE_COLOR(lead.score)}`}>{lead.score}</p>
          <p className="text-zinc-600 text-[10px] mt-0.5">score</p>
        </div>
      </div>

      {/* Decision maker */}
      <div className="bg-zinc-800/50 rounded-lg px-3 py-2 border border-white/[0.05]">
        <p className="text-zinc-300 text-[11px] font-semibold leading-tight">{lead.tomadorDecision.nombre}</p>
        <p className="text-zinc-600 text-[10px] mt-0.5 line-clamp-1">{lead.tomadorDecision.titulo}</p>
        <div className="flex gap-2 mt-1.5">
          <span className="flex items-center gap-0.5 text-[10px] text-emerald-400">
            <Phone className="w-2.5 h-2.5" /> Teléfono verificado
          </span>
          <span className="flex items-center gap-0.5 text-[10px] text-blue-400">
            <Mail className="w-2.5 h-2.5" /> Email verificado
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { label: 'Revenue', value: fmtM(lead.revenue) },
          { label: 'EBITDA', value: fmtM(lead.ebitda), neg: (lead.ebitda ?? 0) < 0 },
          { label: 'Empleados', value: lead.empleados.toLocaleString() },
        ].map(m => (
          <div key={m.label} className="bg-zinc-800/40 rounded-lg px-2 py-1.5">
            <p className={`text-xs font-mono font-semibold ${m.neg ? 'text-red-400' : 'text-zinc-200'}`}>{m.value}</p>
            <p className="text-[10px] text-zinc-600 mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Top signal */}
      <p className="text-zinc-600 text-[10px] leading-relaxed line-clamp-2">
        ▸ {lead.signals[0]}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-zinc-700">{lead.ciudad}, {lead.region}</span>
        <span className="text-zinc-700">{lead.signals.length} señales · ver →</span>
      </div>
    </div>
  );
}

export function GlobalTargetsTab({ leads }: Props) {
  const [search, setSearch] = useState('');
  const [paisFilter, setPaisFilter] = useState('Todos');
  const [sectorFilter, setSectorFilter] = useState('Todos');
  const [tipoFilter, setTipoFilter] = useState('Todos');
  const [sortBy, setSortBy] = useState<'score' | 'revenue' | 'ebitda'>('score');
  const [selected, setSelected] = useState<GlobalAcquisitionTarget | null>(null);

  const sectors = useMemo(() =>
    ['Todos', ...Array.from(new Set(leads.map(l => l.sector))).sort()], [leads]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return [...leads]
      .filter(l =>
        (!search || l.empresa.toLowerCase().includes(q) ||
          (l.ticker ?? '').toLowerCase().includes(q) ||
          l.sector.toLowerCase().includes(q) ||
          l.industria.toLowerCase().includes(q) ||
          l.tomadorDecision.nombre.toLowerCase().includes(q) ||
          l.ciudad.toLowerCase().includes(q)) &&
        (paisFilter === 'Todos' || l.pais === paisFilter) &&
        (sectorFilter === 'Todos' || l.sector === sectorFilter) &&
        (tipoFilter === 'Todos' || l.tipoEmpresa === tipoFilter)
      )
      .sort((a, b) =>
        sortBy === 'score' ? b.score - a.score :
        sortBy === 'revenue' ? b.revenue - a.revenue :
        (b.ebitda ?? -9999) - (a.ebitda ?? -9999)
      );
  }, [leads, search, paisFilter, sectorFilter, tipoFilter, sortBy]);

  const avgScore = Math.round(leads.reduce((s, l) => s + l.score, 0) / leads.length);
  const usa = leads.filter(l => l.pais === 'USA').length;
  const canada = leads.filter(l => l.pais === 'Canadá').length;
  const europa = leads.filter(l => l.pais === 'Europa').length;
  const publicas = leads.filter(l => l.tipoEmpresa === 'Pública').length;

  return (
    <div className="p-6">
      {/* Summary */}
      <div className="flex items-center gap-6 mb-6 pb-5 border-b border-white/[0.06] overflow-x-auto">
        {[
          { label: 'Score promedio', value: avgScore },
          { label: '🇺🇸 USA', value: usa },
          { label: '🇨🇦 Canadá', value: canada },
          { label: '🇪🇺 Europa', value: europa },
          { label: 'Públicas', value: publicas },
          { label: 'Privadas', value: leads.length - publicas },
        ].map(s => (
          <div key={s.label} className="flex-shrink-0">
            <p className="text-zinc-100 font-semibold text-xl font-mono">{s.value}</p>
            <p className="text-zinc-600 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-5">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600" />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Buscar empresa, ticker, sector, ejecutivo, ciudad..."
            className="w-full bg-zinc-900 border border-white/[0.07] rounded-lg pl-9 pr-3 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white/[0.15]"
          />
        </div>

        <select value={paisFilter} onChange={e => setPaisFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer">
          <option>Todos</option>
          <option>USA</option>
          <option>Canadá</option>
          <option>Europa</option>
        </select>

        <select value={sectorFilter} onChange={e => setSectorFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer">
          {sectors.map(s => <option key={s}>{s}</option>)}
        </select>

        <select value={tipoFilter} onChange={e => setTipoFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer">
          <option>Todos</option>
          <option>Pública</option>
          <option>Privada</option>
          <option>PE-Backed</option>
        </select>

        <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer">
          <option value="score">Score M&A</option>
          <option value="revenue">Revenue</option>
          <option value="ebitda">EBITDA</option>
        </select>

        <span className="flex items-center text-sm text-zinc-600 px-1">{filtered.length} empresas</span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {filtered.map(lead => (
          <TargetCard key={lead.id} lead={lead} onClick={() => setSelected(lead)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-4 py-16 text-center text-zinc-700">
            <Globe className="w-8 h-8 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Sin resultados para los filtros aplicados</p>
          </div>
        )}
      </div>

      <DetailModal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.empresa}${selected.ticker ? ` · ${selected.ticker}` : ''}` : ''}
      >
        {selected && <GlobalTargetDetail lead={selected} />}
      </DetailModal>
    </div>
  );
}
