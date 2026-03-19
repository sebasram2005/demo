import { useState, useMemo } from 'react';
import { Search, Music, DollarSign, TrendingUp, Building2 } from 'lucide-react';
import type { MusicCatalogLead } from '../types';
import { DetailModal } from './DetailModal';
import { MusicCatalogDetail } from './MusicCatalogDetail';

interface Props { leads: MusicCatalogLead[]; }

const TIPO_BADGE: Record<MusicCatalogLead['tipoFondo'], string> = {
  'PE Fund':         'bg-purple-500/15 text-purple-400 border border-purple-500/25',
  'Music Publisher': 'bg-blue-500/15 text-blue-400 border border-blue-500/25',
  'Royalty Fund':    'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25',
  'Indie Label':     'bg-amber-500/15 text-amber-400 border border-amber-500/25',
  'Family Office':   'bg-rose-500/15 text-rose-400 border border-rose-500/25',
  'Strategic Buyer': 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25',
};

const ESTADO_DOT: Record<MusicCatalogLead['estadoActividad'], string> = {
  'Activo Comprador': 'bg-emerald-500',
  'Hold Estratégico': 'bg-amber-500',
  'En Fundraising':   'bg-blue-500',
};

function fmtRange(min: number, max: number): string {
  const fmt = (n: number) => n >= 1000 ? `$${(n / 1000).toFixed(0)}B` : `$${n}M`;
  return `${fmt(min)}–${fmt(max)}`;
}

function CatalogCard({ lead, onClick }: { lead: MusicCatalogLead; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-zinc-900 border border-white/[0.07] rounded-xl p-4 cursor-pointer hover:border-white/[0.14] hover:bg-zinc-800/50 transition-all duration-150 flex flex-col gap-3"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
            <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${TIPO_BADGE[lead.tipoFondo]}`}>
              {lead.tipoFondo}
            </span>
            <span className="text-zinc-600 text-[10px] font-mono">{lead.entidadLegal}</span>
          </div>
          <p className="text-zinc-100 font-semibold text-sm leading-snug line-clamp-2">{lead.nombre}</p>
          <p className="text-zinc-600 text-[11px] mt-0.5">{lead.ciudad}</p>
        </div>
        {/* Catalog value */}
        <div className="flex-shrink-0 text-right">
          <p className="text-zinc-100 font-mono font-bold text-sm leading-none">{fmtRange(lead.catalogValueMin, lead.catalogValueMax)}</p>
          <p className="text-zinc-600 text-[10px] mt-0.5">catálogo</p>
        </div>
      </div>

      {/* Status + execs */}
      <div className="flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${ESTADO_DOT[lead.estadoActividad]}`} />
          <span className="text-zinc-400">{lead.estadoActividad}</span>
        </div>
        <span className="text-zinc-600">{lead.ejecutivos.length} exec{lead.ejecutivos.length !== 1 ? 's' : ''} · click →</span>
      </div>

      {/* Top exec preview */}
      {lead.ejecutivos[0] && (
        <div className="bg-zinc-800/40 rounded-lg px-2.5 py-1.5 border border-white/[0.04]">
          <p className="text-zinc-300 text-[11px] font-medium">{lead.ejecutivos[0].nombre}</p>
          <p className="text-zinc-600 text-[10px]">{lead.ejecutivos[0].titulo}</p>
        </div>
      )}

      {/* Backed by */}
      {lead.backedBy && (
        <p className="text-zinc-700 text-[10px] truncate">Backed by {lead.backedBy}</p>
      )}
    </div>
  );
}

export function MusicCatalogsTab({ leads }: Props) {
  const [search, setSearch] = useState('');
  const [tipoFilter, setTipoFilter] = useState('Todos');
  const [estadoFilter, setEstadoFilter] = useState('Todos');
  const [sortBy, setSortBy] = useState<'nombre' | 'valueMax' | 'valueMin'>('valueMax');
  const [selected, setSelected] = useState<MusicCatalogLead | null>(null);

  const tipos = useMemo(() => ['Todos', ...Array.from(new Set(leads.map(l => l.tipoFondo))).sort()], [leads]);
  const estados = useMemo(() => ['Todos', 'Activo Comprador', 'Hold Estratégico', 'En Fundraising'], []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return [...leads]
      .filter(l => {
        if (tipoFilter !== 'Todos' && l.tipoFondo !== tipoFilter) return false;
        if (estadoFilter !== 'Todos' && l.estadoActividad !== estadoFilter) return false;
        if (q && !l.nombre.toLowerCase().includes(q) &&
            !l.ciudad.toLowerCase().includes(q) &&
            !l.ejecutivos.some(e => e.nombre.toLowerCase().includes(q)) &&
            !(l.backedBy ?? '').toLowerCase().includes(q) &&
            !l.notas.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'valueMax') return b.catalogValueMax - a.catalogValueMax;
        if (sortBy === 'valueMin') return b.catalogValueMin - a.catalogValueMin;
        return a.nombre.localeCompare(b.nombre);
      });
  }, [leads, search, tipoFilter, estadoFilter, sortBy]);

  // Summary stats
  const totalMin = leads.reduce((s, l) => s + l.catalogValueMin, 0);
  const totalMax = leads.reduce((s, l) => s + l.catalogValueMax, 0);
  const activeCount = leads.filter(l => l.estadoActividad === 'Activo Comprador').length;
  const fundraisingCount = leads.filter(l => l.estadoActividad === 'En Fundraising').length;

  function fmtBig(n: number) {
    if (n >= 1000) return `$${(n / 1000).toFixed(0)}B`;
    return `$${n}M`;
  }

  return (
    <div className="p-6">
      {/* Summary row */}
      <div className="flex items-center gap-6 mb-6 pb-5 border-b border-white/[0.06] overflow-x-auto">
        {[
          { label: 'Empresas en lista', value: leads.length },
          { label: 'Activos compradores', value: activeCount },
          { label: 'En fundraising', value: fundraisingCount },
          { label: 'Valor total estimado (min)', value: fmtBig(totalMin) },
          { label: 'Valor total estimado (max)', value: fmtBig(totalMax) },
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
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar empresa, ejecutivo, inversor..."
            className="w-full bg-zinc-900 border border-white/[0.07] rounded-lg pl-9 pr-3 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white/[0.15]"
          />
        </div>
        <select
          value={tipoFilter}
          onChange={e => setTipoFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer"
        >
          {tipos.map(t => <option key={t}>{t}</option>)}
        </select>
        <select
          value={estadoFilter}
          onChange={e => setEstadoFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer"
        >
          {estados.map(t => <option key={t}>{t}</option>)}
        </select>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value as typeof sortBy)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer"
        >
          <option value="valueMax">Mayor catálogo</option>
          <option value="valueMin">Mayor mínimo</option>
          <option value="nombre">Nombre A-Z</option>
        </select>
        <span className="flex items-center text-sm text-zinc-600 px-1">{filtered.length} empresas</span>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-5">
        {Object.entries(TIPO_BADGE).map(([tipo, cls]) => (
          <span key={tipo} className={`text-[10px] px-2 py-0.5 rounded-md ${cls}`}>{tipo}</span>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {filtered.map(lead => (
          <CatalogCard key={lead.id} lead={lead} onClick={() => setSelected(lead)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-4 py-16 text-center text-zinc-700">
            <Music className="w-8 h-8 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Sin resultados para los filtros seleccionados</p>
          </div>
        )}
      </div>

      <DetailModal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.nombre ?? ''}
      >
        {selected && <MusicCatalogDetail lead={selected} />}
      </DetailModal>
    </div>
  );
}
