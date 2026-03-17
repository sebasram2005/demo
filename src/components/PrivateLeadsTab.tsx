import { useState, useMemo } from 'react';
import { MessageCircle, MapPin, Search, Filter, User, ChevronDown } from 'lucide-react';
import type { PrivateLead, CRMStatus } from '../types';
import type { useCRM } from '../hooks/useCRM';
import { DetailModal } from './DetailModal';
import { PrivateDetail } from './PrivateDetail';

type CRMHook = ReturnType<typeof useCRM>;

interface Props {
  leads: PrivateLead[];
  crm: CRMHook;
}

const CRM_OPTIONS: { value: CRMStatus; label: string }[] = [
  { value: 'sin_contactar',    label: 'Sin contactar' },
  { value: 'mensaje_enviado',  label: 'Mensaje enviado' },
  { value: 'contesto',         label: 'Contestó' },
  { value: 'no_contesto',      label: 'No contestó' },
  { value: 'reunion_agendada', label: 'Reunión agendada' },
];

const STATUS_DOT: Record<CRMStatus, string> = {
  sin_contactar:    'bg-zinc-600',
  mensaje_enviado:  'bg-blue-500',
  contesto:         'bg-emerald-500',
  no_contesto:      'bg-zinc-500',
  reunion_agendada: 'bg-violet-500',
};

function LeadCard({ lead, crm, onClick }: { lead: PrivateLead; crm: CRMHook; onClick: () => void }) {
  const entry = crm.getEntry(lead.id);
  const years = new Date().getFullYear() - lead.anioFundacion;
  const waUrl = `https://wa.me/${lead.whatsappClean}?text=Hola%20${encodeURIComponent(lead.dueno)}%2C%20mi%20nombre%20es%20Eduardo%20y%20me%20gustar%C3%ADa%20hablar%20sobre%20una%20oportunidad%20estrat%C3%A9gica%20para%20${encodeURIComponent(lead.empresa)}.`;

  return (
    <div
      onClick={onClick}
      className="bg-zinc-900 border border-white/[0.07] rounded-xl p-4 cursor-pointer hover:border-white/[0.14] hover:bg-zinc-800/50 transition-all duration-150 flex flex-col gap-3"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-zinc-100 font-semibold text-sm leading-snug truncate">{lead.empresa}</p>
          <p className="text-zinc-500 text-xs mt-0.5">{lead.sector}</p>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[entry.status]}`} />
          <span className="text-zinc-600 text-[11px]">{CRM_OPTIONS.find(o => o.value === entry.status)?.label}</span>
        </div>
      </div>

      {/* Owner */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-zinc-800 border border-white/[0.07] flex items-center justify-center flex-shrink-0">
          <span className="text-zinc-400 text-[10px] font-semibold">
            {lead.dueno.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </span>
        </div>
        <div>
          <p className="text-zinc-300 text-xs font-medium">{lead.dueno}</p>
          <p className="text-zinc-600 text-[11px]">{lead.titulo}</p>
        </div>
      </div>

      {/* Meta row */}
      <div className="flex items-center justify-between text-[11px] text-zinc-600">
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {lead.ciudad}
        </span>
        <span>{years > 0 ? `${years} años` : lead.anioFundacion}</span>
        <span className="text-[10px] font-mono text-zinc-700">#{lead.ranking}</span>
      </div>

      {/* WhatsApp button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={e => e.stopPropagation()}
        className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        {lead.whatsapp}
      </a>
    </div>
  );
}

export function PrivateLeadsTab({ leads, crm }: Props) {
  const [search, setSearch] = useState('');
  const [sectorFilter, setSectorFilter] = useState('Todos');
  const [statusFilter, setStatusFilter] = useState<CRMStatus | 'all'>('all');
  const [selectedLead, setSelectedLead] = useState<PrivateLead | null>(null);

  const sectors = useMemo(() => {
    const s = new Set(leads.map(l => l.sector));
    return ['Todos', ...Array.from(s).sort()];
  }, [leads]);

  const filtered = useMemo(() => leads.filter(l => {
    const entry = crm.getEntry(l.id);
    const q = search.toLowerCase();
    return (
      (!search || l.empresa.toLowerCase().includes(q) || l.dueno.toLowerCase().includes(q) || l.ciudad.toLowerCase().includes(q)) &&
      (sectorFilter === 'Todos' || l.sector === sectorFilter) &&
      (statusFilter === 'all' || entry.status === statusFilter)
    );
  }), [leads, search, sectorFilter, statusFilter, crm]);

  return (
    <div className="p-6">
      {/* Pipeline summary — plain numbers, no pill overload */}
      <div className="flex items-center gap-6 mb-6 pb-5 border-b border-white/[0.06] overflow-x-auto">
        {[
          { label: 'Total', value: 50 },
          { label: 'Sin contactar', value: crm.stats.sin_contactar },
          { label: 'Enviados', value: crm.stats.mensaje_enviado },
          { label: 'Contestaron', value: crm.stats.contesto },
          { label: 'Reuniones', value: crm.stats.reunion_agendada },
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
            placeholder="Buscar empresa, dueño, ciudad..."
            className="w-full bg-zinc-900 border border-white/[0.07] rounded-lg pl-9 pr-3 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white/[0.15]"
          />
        </div>
        <select
          value={sectorFilter}
          onChange={e => setSectorFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none focus:border-white/[0.15] cursor-pointer"
        >
          {sectors.map(s => <option key={s}>{s}</option>)}
        </select>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as CRMStatus | 'all')}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none focus:border-white/[0.15] cursor-pointer"
        >
          <option value="all">Todos los estados</option>
          {CRM_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <span className="flex items-center text-sm text-zinc-600 px-1">
          {filtered.length} leads
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {filtered.map(lead => (
          <LeadCard key={lead.id} lead={lead} crm={crm} onClick={() => setSelectedLead(lead)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-4 py-16 text-center text-zinc-700">
            <p className="text-sm">Sin resultados</p>
          </div>
        )}
      </div>

      <DetailModal open={!!selectedLead} onClose={() => setSelectedLead(null)} title={selectedLead?.empresa}>
        {selectedLead && <PrivateDetail lead={selectedLead} crm={crm} />}
      </DetailModal>
    </div>
  );
}
