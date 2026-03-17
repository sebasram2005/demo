import { useState, useMemo } from 'react';
import { Calendar, MapPin, Star } from 'lucide-react';
import type { MAEvent } from '../types';
import { DetailModal } from './DetailModal';
import { EventDetail } from './EventDetail';

interface Props { events: MAEvent[]; }

function getDaysUntil(dateStr: string): number {
  const today = new Date();
  const event = new Date(dateStr + 'T00:00:00');
  return Math.ceil((event.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });
}

const TYPE_LABEL: Record<string, string> = {
  'FBBA': 'Business Brokers',
  'Exit Planning': 'Exit Planning',
  'Industry': 'Sectorial',
  'M&A Summit': 'M&A Summit',
  'Finance': 'Finanzas',
};

function EventCard({ event, onClick }: { event: MAEvent; onClick: () => void }) {
  const days = getDaysUntil(event.fecha);
  const isPast = days < 0;

  return (
    <div
      onClick={onClick}
      className={`bg-zinc-900 border border-white/[0.07] rounded-xl p-4 cursor-pointer hover:border-white/[0.14] hover:bg-zinc-800/50 transition-all duration-150 flex flex-col gap-3 ${isPast ? 'opacity-40' : ''}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-zinc-500 text-xs">{TYPE_LABEL[event.tipo] ?? event.tipo}</span>
            {event.destacado && <Star className="w-3 h-3 text-amber-500 fill-amber-500 flex-shrink-0" />}
          </div>
          <p className="text-zinc-100 font-semibold text-sm leading-snug">{event.nombre}</p>
        </div>
        {!isPast && (
          <div className={`flex-shrink-0 text-right text-[11px] font-mono font-semibold ${
            days <= 30 ? 'text-red-400' : days <= 90 ? 'text-amber-400' : 'text-zinc-600'
          }`}>
            {days === 0 ? 'Hoy' : `${days}d`}
          </div>
        )}
      </div>

      <div className="space-y-1.5 text-[11px] text-zinc-500">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3 h-3 flex-shrink-0" />
          <span>{formatDate(event.fecha)}{event.fechaFin ? ` — ${formatDate(event.fechaFin)}` : ''}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span>{event.ciudad}, {event.estado}</span>
        </div>
      </div>

      <p className="text-zinc-500 text-[11px] leading-relaxed line-clamp-2">{event.descripcion}</p>

      <p className="text-zinc-700 text-[10px]">Ver estrategia de networking →</p>
    </div>
  );
}

const TIME_OPTS = [
  { label: '30 días', max: 30 },
  { label: '90 días', max: 90 },
  { label: '6 meses', max: 180 },
  { label: 'Todos',   max: 9999 },
];

export function EventsTab({ events }: Props) {
  const [typeFilter, setTypeFilter] = useState('Todos');
  const [timeFilter, setTimeFilter] = useState(9999);
  const [selectedEvent, setSelectedEvent] = useState<MAEvent | null>(null);
  const types = ['Todos', 'FBBA', 'Exit Planning', 'Industry', 'M&A Summit', 'Finance'];

  const filtered = useMemo(() =>
    events
      .filter(e => (typeFilter === 'Todos' || e.tipo === typeFilter) && getDaysUntil(e.fecha) <= timeFilter)
      .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime()),
    [events, typeFilter, timeFilter]
  );

  return (
    <div className="p-6">
      {/* Summary */}
      <div className="flex items-center gap-6 mb-6 pb-5 border-b border-white/[0.06]">
        {[
          { label: 'Próximos', value: events.filter(e => getDaysUntil(e.fecha) > 0).length },
          { label: 'Destacados', value: events.filter(e => e.destacado).length },
          { label: 'Tipos', value: 5 },
        ].map(s => (
          <div key={s.label}>
            <p className="text-zinc-100 font-semibold text-xl font-mono">{s.value}</p>
            <p className="text-zinc-600 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-5">
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer">
          {types.map(t => <option key={t}>{t}</option>)}
        </select>
        <div className="flex rounded-lg border border-white/[0.07] overflow-hidden">
          {TIME_OPTS.map(opt => (
            <button key={opt.max} onClick={() => setTimeFilter(opt.max)}
              className={`px-3 py-2 text-xs transition-colors ${timeFilter === opt.max ? 'bg-zinc-700 text-zinc-100' : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'}`}>
              {opt.label}
            </button>
          ))}
        </div>
        <span className="flex items-center text-sm text-zinc-600 px-1">{filtered.length} eventos</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {filtered.map(event => (
          <EventCard key={event.id} event={event} onClick={() => setSelectedEvent(event)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-4 py-16 text-center text-zinc-700"><p className="text-sm">Sin resultados</p></div>
        )}
      </div>

      <DetailModal open={!!selectedEvent} onClose={() => setSelectedEvent(null)} title={selectedEvent?.nombre}>
        {selectedEvent && <EventDetail event={selectedEvent} />}
      </DetailModal>
    </div>
  );
}
