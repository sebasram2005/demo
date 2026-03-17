import {
  Calendar, MapPin, ExternalLink, Star,
  Users, Briefcase, TrendingUp, Building, Target,
  CheckCircle, ArrowRight, Clock,
} from 'lucide-react';
import type { MAEvent } from '../types';

interface Props {
  event: MAEvent;
}

const TYPE_DESC: Record<string, string> = {
  'FBBA': 'Business Brokers of Florida — la red más importante de intermediarios de compraventa de empresas en Florida. Sus miembros representan vendedores y compradores en deals de $500K a $50M.',
  'Exit Planning': 'Exit Planning Institute — organización global con capítulos locales que educa a dueños de empresas sobre cómo prepararse para una venta exitosa. Asisten dueños que ya están mentalmente listos para salir.',
  'Industry': 'Feria industrial sectorial — alta concentración de dueños-operadores de empresas en su sector. Muchos llevan 15-25 años en el negocio y no han pensado formalmente en un plan de salida.',
  'M&A Summit': 'Cumbre de M&A — reúne a banqueros de inversión, asesores de M&A, Private Equity y compradores estratégicos. Ambiente de deal-making activo.',
  'Finance': 'Evento financiero — foco en inversores y ejecutivos de empresas cotizadas. Ideal para conectar con CFOs y CEOs de micro y nano caps que podrían estar buscando capital o un evento de liquidez.',
};

const STRATEGY_BY_TYPE: Record<string, { approach: string; talking_points: string[]; objectives: string[]; avoid: string[] }> = {
  'FBBA': {
    approach: 'Networking lateral — los brokers son tus aliados, no tus competidores. Ellos ya tienen el deal flow; tú tienes el capital o la plataforma. Una relación con 3-4 brokers activos puede llenarte el pipeline.',
    talking_points: [
      '"Estamos buscando empresas en [sector] en el rango de $X-$Y de EBITDA en Florida"',
      '"Si tienes un listing o un cliente considerando vender, hablemos — somos compradores directos"',
      '"¿Cuáles son los sectores con más listings actualmente en South Florida?"',
    ],
    objectives: [
      'Identificar y conectar con 5-8 brokers activos en tu sector objetivo',
      'Intercambiar contactos y hacer seguimiento por LinkedIn dentro de las 24 horas',
      'Preguntar sobre deals off-market que no están en los portales',
    ],
    avoid: [
      'No mencionar que eres el comprador final en primera instancia',
      'No revelar tu rango de valuación objetivo hasta conocer el deal',
    ],
  },
  'Exit Planning': {
    approach: 'Acceso directo al dueño-vendedor — estos eventos son oro puro. La persona que asiste ya tomó la decisión psicológica de salir. Tu conversación no tiene que convencer a nadie; solo tiene que ser la más atractiva de la sala.',
    talking_points: [
      '"¿Cuánto tiempo llevas pensando en esto?" — abrir la conversación con empatía',
      '"¿Qué es lo más importante para ti en una transacción? ¿El precio, el legado, el equipo?"',
      '"Nosotros somos compradores que mantienen el equipo y la marca — no venimos a desmantelar"',
    ],
    objectives: [
      'Identificar dueños con timeline de salida de 12-36 meses',
      'Establecer confianza antes de hablar de números',
      'Obtener reunión de seguimiento 1-on-1 para la semana posterior al evento',
    ],
    avoid: [
      'No hablar de múltiplos ni valuaciones en el evento — eso va en la reunión privada',
      'No presionar — estos dueños toman decisiones lentas y deliberadas',
    ],
  },
  'Industry': {
    approach: 'Prospección directa en campo — la mayoría de estos dueños nunca han recibido una oferta formal de compra. Posiciónate como educador, no como comprador agresivo.',
    talking_points: [
      '"¿Llevas mucho tiempo en el negocio? [Sector] en Florida ha cambiado mucho últimamente"',
      '"¿Has pensado en cómo vas a manejar el crecimiento en los próximos 5 años?"',
      '"Hay mucho capital buscando empresas como la tuya ahora mismo — ¿alguna vez te ha llamado alguien?"',
    ],
    objectives: [
      'Identificar 10-15 prospectos calificados (años en negocio, ciudad, tamaño aparente)',
      'Obtener tarjeta de presentación y permiso para seguir la conversación',
      'Evaluar quién tiene el perfil de "dueño listo para salir" vs "en modo crecimiento"',
    ],
    avoid: [
      'No usar jerga de M&A — habla en términos del negocio, no de "valuaciones" y "múltiplos de EBITDA"',
      'No abordar a dueños cuando están en su stand ocupados con clientes',
    ],
  },
  'M&A Summit': {
    approach: 'Deal sourcing profesional — todos en la sala hablan el mismo idioma. Sé directo y específico sobre lo que buscas. El networking aquí es transaccional por naturaleza.',
    talking_points: [
      '"Estamos buscando plataformas en [sector] con $2M-$10M de EBITDA en el Sureste"',
      '"¿Tienes deal flow en servicios especializados o construcción en Florida?"',
      '"¿Quiénes son los banqueros más activos en lower middle market en FL ahora mismo?"',
    ],
    objectives: [
      'Conectar con 3-5 banqueros de inversión que trabajen lower middle market en FL',
      'Identificar fondos de PE que busquen co-inversores o socios estratégicos',
      'Asistir a panels sobre sectores específicos de tu thesis',
    ],
    avoid: [
      'No perder tiempo con banqueros que solo trabajan >$50M de EV',
      'No revelar tu thesis completa a todo el mundo — hay competencia en la sala',
    ],
  },
  'Finance': {
    approach: 'Contacto con ejecutivos de empresas cotizadas — acceso único a CEOs y CFOs de micro y nano caps que rara vez están disponibles. El contexto del evento da legitimidad para iniciar una conversación.',
    talking_points: [
      '"Vi que [Ticker] está en una fase interesante — ¿están explorando opciones estratégicas?"',
      '"¿Han tenido conversaciones con compradores estratégicos este año?"',
      '"¿Qué te haría más fácil una transacción desde el punto de vista del equipo directivo?"',
    ],
    objectives: [
      'Conectar con CEOs/CFOs del top 10 de tu lista de targets públicos',
      'Identificar si hay un "proceso" formal en marcha (banquero contratado)',
      'Establecer relación antes de hacer una propuesta formal',
    ],
    avoid: [
      'No mencionar precios de acciones ni hacer comentarios sobre valuación en el evento',
      'No abordar a ejecutivos con su junta directiva presente — busca el momento 1-on-1',
    ],
  },
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function getDaysUntil(dateStr: string): number {
  const today = new Date();
  const event = new Date(dateStr + 'T00:00:00');
  return Math.ceil((event.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function SectionLabel({ text }: { text: string }) {
  return (
    <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">{text}</p>
  );
}

function Divider() {
  return <div className="border-t border-white/[0.05] my-6" />;
}

export function EventDetail({ event }: Props) {
  const strategy = STRATEGY_BY_TYPE[event.tipo] ?? STRATEGY_BY_TYPE['Industry'];
  const typeDesc = TYPE_DESC[event.tipo] ?? TYPE_DESC['Industry'];
  const days = getDaysUntil(event.fecha);
  const isPast = days < 0;

  return (
    <div className="p-6">

      {/* Hero */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className="text-zinc-500 text-[11px]">{event.tipo}</span>
          {event.destacado && (
            <span className="flex items-center gap-1 text-[11px] text-amber-500">
              <Star className="w-3 h-3 fill-amber-500" />
              Destacado
            </span>
          )}
          {!isPast && days <= 30 && (
            <span className="text-[11px] font-semibold text-red-400">¡{days} días!</span>
          )}
        </div>
        <h2 className="text-zinc-100 font-semibold text-lg leading-tight mb-4">{event.nombre}</h2>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Calendar className="w-3 h-3 text-zinc-600" />
              <span className="text-zinc-600 text-[10px] uppercase tracking-wider">Fecha</span>
            </div>
            <p className="text-zinc-200 text-xs font-medium capitalize">{formatDate(event.fecha)}</p>
            {event.fechaFin && (
              <p className="text-zinc-600 text-[10px] mt-0.5">al {formatDate(event.fechaFin)}</p>
            )}
            {!isPast && (
              <p className={`text-xs font-semibold font-mono mt-1 ${days <= 30 ? 'text-red-400' : days <= 90 ? 'text-amber-400' : 'text-zinc-500'}`}>
                {days <= 0 ? '¡HOY!' : `En ${days} días`}
              </p>
            )}
          </div>
          <div className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
            <div className="flex items-center gap-1.5 mb-1.5">
              <MapPin className="w-3 h-3 text-zinc-600" />
              <span className="text-zinc-600 text-[10px] uppercase tracking-wider">Venue</span>
            </div>
            <p className="text-zinc-200 text-xs font-medium">{event.venue}</p>
            <p className="text-zinc-500 text-[11px] mt-0.5">{event.ciudad}, {event.estado}</p>
          </div>
        </div>

        <a
          href={event.url}
          target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Ver información y registro oficial
        </a>
      </div>

      <Divider />

      {/* About event type */}
      <SectionLabel text={`Tipo de evento: ${event.tipo}`} />
      <p className="text-zinc-400 text-[12px] leading-relaxed mb-6">{typeDesc}</p>

      <Divider />

      {/* Description */}
      <SectionLabel text="Descripción del evento" />
      <p className="text-zinc-400 text-[12px] leading-relaxed mb-3">{event.descripcion}</p>
      <div className="flex flex-wrap gap-1.5 mb-6">
        {event.tags.map(tag => (
          <span key={tag} className="text-[10px] bg-zinc-800/60 text-zinc-500 border border-white/[0.05] px-2 py-0.5 rounded-md">
            {tag}
          </span>
        ))}
      </div>

      <Divider />

      {/* Strategy */}
      <SectionLabel text="Estrategia de networking" />
      <p className="text-zinc-400 text-[12px] leading-relaxed mb-5">{strategy.approach}</p>

      <p className="text-zinc-600 text-[10px] uppercase tracking-wider mb-2">Talking points</p>
      <div className="space-y-2 mb-5">
        {strategy.talking_points.map((tp, i) => (
          <div key={i} className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed italic">{tp.replace(/^"|"$/g, '')}</span>
          </div>
        ))}
      </div>

      <p className="text-zinc-600 text-[10px] uppercase tracking-wider mb-2">Objetivos del evento</p>
      <div className="space-y-1.5 mb-5">
        {strategy.objectives.map((obj, i) => (
          <div key={i} className="flex items-start gap-2">
            <CheckCircle className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">{obj}</span>
          </div>
        ))}
      </div>

      <p className="text-zinc-600 text-[10px] uppercase tracking-wider mb-2">Qué evitar</p>
      <div className="space-y-1.5 mb-6">
        {strategy.avoid.map((av, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className="text-zinc-600 font-bold text-sm leading-none flex-shrink-0 mt-0.5">×</span>
            <span className="text-zinc-500 text-[11px] leading-relaxed">{av}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Pre-event checklist */}
      <SectionLabel text="Checklist pre-evento" />
      <div className="space-y-2">
        {[
          'Registrarse con anticipación — muchos de estos eventos se agotan',
          'Preparar una one-pager del perfil de empresa que buscas (sector, tamaño, deal structure)',
          'Revisar la lista de asistentes o speakers publicada por los organizadores',
          'Tener tarjetas de presentación y el deck de una sola página listo en el teléfono',
          'Objetivo mínimo: 5 conversaciones sustanciales + intercambio de contactos',
          'Follow-up dentro de 24 horas: LinkedIn + email personalizado',
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-2.5 text-[11px]">
            <span className="text-zinc-600 font-mono text-[10px] flex-shrink-0 mt-0.5 w-4">{i + 1}.</span>
            <span className="text-zinc-400 leading-relaxed">{item}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
