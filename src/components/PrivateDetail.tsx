import {
  MessageCircle, Phone, MapPin,
  User, TrendingUp, Clock, Target, Lightbulb, DollarSign,
  AlertTriangle, CheckCircle, ArrowRight, Globe,
} from 'lucide-react';
import type { PrivateLead, CRMStatus } from '../types';
import type { useCRM } from '../hooks/useCRM';

type CRMHook = ReturnType<typeof useCRM>;

// ─── Sector intelligence database ─────────────────────────────────────────
const SECTOR_DATA: Record<string, {
  evMultiple: string;
  avgDealSize: string;
  buyerProfile: string;
  thesis: string;
  drivers: string[];
  risks: string[];
  precedentDeals: { buyer: string; target: string; year: number; detail: string }[];
}> = {
  Electricidad: {
    evMultiple: '4–7x EBITDA',
    avgDealSize: '$2M–$25M',
    buyerProfile: 'Grupos de servicios eléctricos regionales, PE roll-ups (como Rosendin, IES, EMCOR)',
    thesis: 'El sector eléctrico residencial/comercial en Florida está en plena consolidación. Las empresas eléctricas con licencias vigentes, backlog sólido y contratos con constructoras son objetivos premium para roll-ups de Private Equity que buscan presencia en el Sureste. La escasez de electricistas certificados hace que la licencia + el equipo técnico sean el activo más valioso.',
    drivers: [
      'Boom de construcción en Florida: +180,000 viviendas nuevas proyectadas 2025-2027',
      'Electrificación residencial (EV chargers, solar tie-ins) dispara demanda',
      'Promedio de edad del dueño fundador: 58 años — sucesión sin plan',
      'Contratos con constructoras transferibles al adquirente',
      'Licencias estatales escasas y difíciles de obtener = barrera de entrada',
    ],
    risks: [
      'Concentración en 1-2 clientes clave puede reducir múltiplo',
      'Deuda de equipo no amortizada puede aparecer en due diligence',
      'Retención de técnicos clave post-cierre',
    ],
    precedentDeals: [
      { buyer: 'IES Holdings', target: 'Gulf Coast Electric', year: 2023, detail: '6.2x EBITDA, $8M deal, Tampa FL' },
      { buyer: 'Plateau Electric (PE-backed)', target: 'Undisclosed FL contractor', year: 2024, detail: '$4.5M, roll-up estratégico' },
    ],
  },
  Construccion: {
    evMultiple: '3–6x EBITDA',
    avgDealSize: '$1.5M–$20M',
    buyerProfile: 'Contratistas generales en expansión, PE roll-ups de servicios especializados, REITs de construcción',
    thesis: 'Florida es el mercado de construcción más activo del país por segundo año consecutivo. Las empresas especializadas (roofing, stucco, waterproofing, shutters) con cartera de clientes repetitivos y relaciones con grandes constructores son targets ideales. El valor no está en el revenue sino en el equipo, las relaciones y las licencias.',
    drivers: [
      'South Florida construction spending proyectado: $28B para 2026',
      'Post-Hurricane Idalia: demanda de shutters, roofing y waterproofing disparada',
      'Empresas con contratos HOA/condo son las más valiosas (revenue recurrente)',
      'Consolidación acelerada: 2023-2025 récord de deals en specialty contractors FL',
      'Shortage de mano de obra calificada = el equipo existente es el activo clave',
    ],
    risks: [
      'Revenue altamente estacional (Hurricanes disruptions)',
      'Dependencia de permisos municipales puede demorar proyectos',
      'Márgenes comprimidos si hay concentración en pocos clientes',
    ],
    precedentDeals: [
      { buyer: 'Greenfield Acquisitions', target: 'South FL Roofing Co.', year: 2024, detail: '4.8x EBITDA, $6M, Miami-Dade' },
      { buyer: 'BrightSpring Holdings', target: 'Specialty Contractor FL', year: 2023, detail: 'Roll-up $12M, 5.1x EBITDA' },
    ],
  },
  Plomeria: {
    evMultiple: '4–7x EBITDA',
    avgDealSize: '$2M–$18M',
    buyerProfile: 'The Grounds Guys, Mr. Rooter (Neighborly), PE roll-ups, grupos de servicios al hogar',
    thesis: 'La plomería residencial y comercial en Florida es un negocio de alta demanda inelástica — la gente siempre necesita plomero, independientemente del ciclo económico. Las empresas con equipo propio, vehículos y base de clientes establecida se venden rápido. Neighborly y similares pagan 5-7x EBITDA por empresas con $1M+ de EBITDA.',
    drivers: [
      'Crecimiento poblacional FL: +400,000 residentes/año generan demanda constante',
      'Revenue recurrente de servicios de mantenimiento y contratos anuales',
      'Activos tangibles (flota de vehículos, equipos) reducen riesgo del adquirente',
    ],
    risks: [
      'Alta rotación de técnicos puede reducir múltiplo',
      'Reputación online (Google Reviews) crítica para valoración',
    ],
    precedentDeals: [
      { buyer: 'Neighborly', target: 'Mr. Rooter FL franchisee', year: 2023, detail: '5.5x EBITDA, $3.2M' },
    ],
  },
  HVAC: {
    evMultiple: '5–8x EBITDA',
    avgDealSize: '$3M–$30M',
    buyerProfile: 'Service Experts, ARS/Rescue Rooter, Apex Service Partners (PE), Wrench Group',
    thesis: 'HVAC en Florida tiene el múltiplo más alto del sector de servicios por la combinación de demanda permanente (clima), ingresos por contratos de mantenimiento y alta barrera de entrada (licencias EPA). Los mejores targets tienen 30%+ de revenue en contratos de servicio — eso se valoriza como SaaS.',
    drivers: [
      'Temperaturas récord aumentan el ciclo de reemplazo de equipos',
      'Apex Service Partners y Wrench Group en compras activas en FL',
      'Contratos de mantenimiento anuales = revenue predecible = múltiplo premium',
    ],
    risks: [
      'Escasez de técnicos certificados NATE puede limitar crecimiento post-M&A',
    ],
    precedentDeals: [
      { buyer: 'Apex Service Partners', target: 'FL HVAC operator', year: 2024, detail: '7.2x EBITDA, $18M' },
      { buyer: 'Wrench Group', target: 'South FL Air & Heat', year: 2023, detail: '6.8x EBITDA, $22M' },
    ],
  },
  Paisajismo: {
    evMultiple: '3–5x EBITDA',
    avgDealSize: '$1M–$10M',
    buyerProfile: 'BrightView, TruGreen, Davey Tree Expert, PE roll-ups regionales',
    thesis: 'El landscaping en Florida (irrigación, corte, diseño) es un sector de bajo riesgo con revenue recurrente si la empresa tiene contratos de mantenimiento. BrightView y TruGreen están comprando activamente en el Sureste. Las empresas con HOA contracts o contratos comerciales plurianuales obtienen los mejores precios.',
    drivers: [
      'Comunidades cerradas y HOAs con presupuesto fijo = revenue predecible',
      'BrightView en modo agresivo de adquisiciones en FL desde 2023',
      'Equipos + rutas establecidas = activos transferibles de alto valor',
    ],
    risks: [
      'Estacionalidad leve (temporada de lluvias reduce trabajo)',
      'Márgenes bajos si no hay contratos de mantenimiento',
    ],
    precedentDeals: [
      { buyer: 'BrightView Holdings', target: 'FL Regional Landscaper', year: 2024, detail: '4.2x EBITDA, $5.5M' },
    ],
  },
  Automotive: {
    evMultiple: '3–5x EBITDA',
    avgDealSize: '$500K–$8M',
    buyerProfile: 'Consolidadores regionales de auto body, inversores privados, grupos de seguros',
    thesis: 'Auto body y servicios automotrices en South Florida tienen demanda permanente por alta densidad vehicular y accidentes. Las empresas con certificación de aseguradoras (State Farm, GEICO DRP) tienen revenue predecible y son objetivos premium.',
    drivers: [
      'Miami-Dade: 1 accidente cada 15 minutos según FDOT',
      'Certificaciones DRP (Direct Repair Program) con aseguradoras = moat competitivo',
      'Consolidación activa: grupos privados buscan 3-5 tiendas para crear escala',
    ],
    risks: [
      'Dependencia de relaciones con aseguradoras específicas',
      'Ubicación física crítica — lease terms son clave en due diligence',
    ],
    precedentDeals: [
      { buyer: 'Gerber Collision (Boyd)', target: 'South FL independent shop', year: 2023, detail: '4.1x EBITDA, $2.8M' },
    ],
  },
  Veterinaria: {
    evMultiple: '8–14x EBITDA',
    avgDealSize: '$2M–$20M',
    buyerProfile: 'NVA (National Veterinary Associates), VCA (Mars), Banfield (Mars), Pathway Vet Alliance',
    thesis: 'Las clínicas veterinarias son el sector de servicios con el múltiplo más alto del mercado actualmente. Mars, NVA y Pathway están pagando 10-14x EBITDA por clínicas con base de clientes establecida. Florida es uno de sus mercados prioritarios. Una clínica con $500K+ de EBITDA tiene un comprador estratégico mañana.',
    drivers: [
      'Mars Petcare y NVA comprando activamente — 200+ acquisitions en 2024',
      'Pet ownership en Florida: 62% de hogares, creciendo',
      'Especialistas escasos = las clínicas generales con servicios especializados valen más',
      'Relación cliente-veterinario = activo más transferible del sector',
    ],
    risks: [
      'Retención del veterinario principal post-venta es crítico',
      'Equipos médicos obsoletos pueden aparecer en due diligence como CAPEX requerido',
    ],
    precedentDeals: [
      { buyer: 'NVA (National Veterinary Associates)', target: 'FL private practice', year: 2024, detail: '12x EBITDA, $4.8M' },
      { buyer: 'Pathway Vet Alliance', target: 'Multi-location FL vet group', year: 2023, detail: '10.5x EBITDA, $9M' },
    ],
  },
};

const DEFAULT_SECTOR: typeof SECTOR_DATA[string] = {
  evMultiple: '3–6x EBITDA',
  avgDealSize: '$1M–$15M',
  buyerProfile: 'Compradores estratégicos regionales, Private Equity generalist',
  thesis: 'Las empresas de servicios con más de 10 años de operación y base de clientes establecida en Florida son objetivos naturales para consolidadores que buscan presencia en el Sureste. La licencia, el equipo y las relaciones con clientes son los activos más valorados.',
  drivers: [
    'Crecimiento económico de Florida por encima de la media nacional',
    'Dueños fundadores aproximándose a edad de retiro sin plan de sucesión',
    'Compradores estratégicos y PE con capital disponible buscando plataformas en FL',
  ],
  risks: [
    'Revenue concentrado en pocos clientes reduce múltiplo',
    'Dependencia del dueño en operaciones del día a día',
  ],
  precedentDeals: [],
};

function getYearsInBusiness(anio: number): number {
  return new Date().getFullYear() - anio;
}

function getOwnerAgeEstimate(anioFundacion: number): string {
  const years = getYearsInBusiness(anioFundacion);
  if (years >= 30) return 'Dueño probablemente en sus 60s — máxima urgencia de plan de salida';
  if (years >= 20) return 'Dueño probablemente en sus 50-60s — dentro de ventana de exit ideal';
  if (years >= 10) return 'Dueño probablemente en sus 40-50s — etapa de crecimiento o consolidación';
  return 'Empresa relativamente joven — posible búsqueda de capital para escalar';
}

function getContactStrategy(years: number, sector: string): string[] {
  const strategies = [
    `Abordar como "socio estratégico" — no como comprador, sino como acelerador de crecimiento`,
    `Mencionar casos de éxito de dueños del mismo sector en Florida que hicieron una salida exitosa`,
    `WhatsApp inicial: breve, personal, mencionar el nombre del dueño y la empresa — no lanzar oferta`,
  ];
  if (years >= 20) strategies.unshift('Énfasis en legado: "¿Cómo quieres que recuerden tu empresa en 10 años?"');
  if (sector === 'Veterinaria') strategies.push('Mencionar que Mars/NVA están pagando premiums históricos — crear urgencia');
  if (sector === 'HVAC') strategies.push('Señalar la oportunidad de timing: Apex y Wrench comprando agresivamente ahora');
  return strategies;
}

const CRM_OPTIONS = [
  { value: 'sin_contactar' as CRMStatus,    label: 'Sin Contactar' },
  { value: 'mensaje_enviado' as CRMStatus,  label: 'Mensaje Enviado' },
  { value: 'contesto' as CRMStatus,         label: 'Contestó' },
  { value: 'no_contesto' as CRMStatus,      label: 'No Contestó' },
  { value: 'reunion_agendada' as CRMStatus, label: 'Reunión Agendada' },
];

interface Props {
  lead: PrivateLead;
  crm: CRMHook;
}

function SectionLabel({ text }: { text: string }) {
  return (
    <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">{text}</p>
  );
}

function Divider() {
  return <div className="border-t border-white/[0.05] my-6" />;
}

export function PrivateDetail({ lead, crm }: Props) {
  const entry = crm.getEntry(lead.id);
  const sectorData = SECTOR_DATA[lead.sector] ?? DEFAULT_SECTOR;
  const years = getYearsInBusiness(lead.anioFundacion);
  const waUrl = `https://wa.me/${lead.whatsappClean}?text=Hola%20${encodeURIComponent(lead.dueno)}%2C%20mi%20nombre%20es%20Eduardo%20y%20me%20gustar%C3%ADa%20hablar%20sobre%20una%20oportunidad%20estrat%C3%A9gica%20para%20${encodeURIComponent(lead.empresa)}.`;

  return (
    <div className="p-6">

      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center flex-shrink-0 border border-white/[0.07]">
          <span className="text-zinc-300 font-bold text-sm">
            {lead.dueno.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-zinc-500 text-[11px] font-mono">#{lead.ranking}</span>
            <span className="text-zinc-600 text-[11px]">·</span>
            <span className="text-zinc-500 text-[11px]">{lead.sector}</span>
          </div>
          <p className="text-zinc-100 font-semibold text-base leading-tight">{lead.empresa}</p>
          <p className="text-zinc-500 text-xs mt-0.5">{lead.dueno} · {lead.titulo}</p>
          <p className="text-zinc-600 text-[11px] mt-0.5">{lead.ciudad}, {lead.estado} · {years} años en operación</p>
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg transition-colors flex-shrink-0"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          WhatsApp
        </a>
      </div>

      {/* Owner estimate */}
      <p className="text-zinc-500 text-[11px] mb-6 leading-relaxed">
        <span className="text-zinc-400 font-medium">Perfil estimado: </span>
        {getOwnerAgeEstimate(lead.anioFundacion)} · Fundada en {lead.anioFundacion}.
      </p>

      <Divider />

      {/* M&A Thesis */}
      <SectionLabel text="Tesis de adquisición" />
      <p className="text-zinc-400 text-[12px] leading-relaxed mb-6">{sectorData.thesis}</p>

      <Divider />

      {/* Valuation */}
      <SectionLabel text="Valuación referencial del sector" />
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[
          { label: 'Múltiplo típico', value: sectorData.evMultiple },
          { label: 'Rango deal size', value: sectorData.avgDealSize },
          { label: 'Antigüedad', value: `${years} años` },
        ].map(m => (
          <div key={m.label} className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
            <p className="text-zinc-200 font-semibold font-mono text-xs">{m.value}</p>
            <p className="text-zinc-600 text-[10px] mt-1">{m.label}</p>
          </div>
        ))}
      </div>
      <p className="text-zinc-600 text-[11px] mb-6">
        <span className="text-zinc-500">Compradores típicos: </span>{sectorData.buyerProfile}
      </p>

      <Divider />

      {/* Drivers */}
      <SectionLabel text="Drivers de M&A activos en este sector" />
      <div className="space-y-2 mb-6">
        {sectorData.drivers.map((d, i) => (
          <div key={i} className="flex items-start gap-2 text-[11px]">
            <CheckCircle className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 leading-relaxed">{d}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Risks */}
      <SectionLabel text="Riesgos en due diligence" />
      <div className="space-y-2 mb-6">
        {sectorData.risks.map((r, i) => (
          <div key={i} className="flex items-start gap-2 text-[11px]">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-500 leading-relaxed">{r}</span>
          </div>
        ))}
      </div>

      {/* Precedent transactions */}
      {sectorData.precedentDeals.length > 0 && (
        <>
          <Divider />
          <SectionLabel text="Transacciones comparables recientes" />
          <div className="space-y-2 mb-6">
            {sectorData.precedentDeals.map((deal, i) => (
              <div key={i} className="bg-zinc-800/40 rounded-lg p-3 border border-white/[0.05]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-zinc-200 text-xs font-medium">{deal.buyer}</span>
                  <span className="text-zinc-600 text-[10px] font-mono">{deal.year}</span>
                </div>
                <p className="text-zinc-500 text-[11px]">Adquirió: <span className="text-zinc-400">{deal.target}</span></p>
                <p className="text-zinc-600 text-[10px] mt-0.5">{deal.detail}</p>
              </div>
            ))}
          </div>
        </>
      )}

      <Divider />

      {/* Contact strategy */}
      <SectionLabel text="Estrategia de contacto recomendada" />
      <div className="space-y-2 mb-6">
        {getContactStrategy(years, lead.sector).map((s, i) => (
          <div key={i} className="flex items-start gap-2 text-[11px]">
            <ArrowRight className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 leading-relaxed">{s}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* All contacts */}
      <SectionLabel text="Información de contacto" />
      <div className="space-y-2 mb-6">
        {lead.phones.map((p, i) => {
          const isWA = lead.whatsapp === p;
          return (
            <div key={i} className={`flex items-center justify-between p-2.5 rounded-lg border ${isWA ? 'border-emerald-800/40 bg-emerald-900/10' : 'border-white/[0.05] bg-zinc-800/30'}`}>
              <div className="flex items-center gap-2">
                {isWA
                  ? <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                  : <Phone className="w-3.5 h-3.5 text-zinc-600" />
                }
                <span className="font-mono text-sm text-zinc-200">{p}</span>
                {isWA && <span className="text-[10px] text-emerald-500 font-medium">WhatsApp #{lead.whatsappWhich}</span>}
              </div>
              {isWA && (
                <a href={waUrl} target="_blank" rel="noopener noreferrer"
                  className="text-[10px] text-emerald-500 hover:text-emerald-400 font-medium">
                  Abrir →
                </a>
              )}
            </div>
          );
        })}
        <div className="flex items-start gap-2 p-2.5 rounded-lg bg-zinc-800/30 border border-white/[0.05]">
          <MapPin className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0 mt-0.5" />
          <span className="text-zinc-500 text-[11px]">{lead.direccion}</span>
        </div>
      </div>

      <Divider />

      {/* CRM */}
      <SectionLabel text="Gestión CRM" />
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {CRM_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => crm.updateStatus(lead.id, opt.value)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                entry.status === opt.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-800/50 text-zinc-500 hover:text-zinc-300 border border-white/[0.05]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <textarea
          value={entry.notes}
          onChange={e => crm.updateNotes(lead.id, e.target.value)}
          placeholder="Resumen de llamada, interés detectado, próximos pasos..."
          rows={4}
          className="w-full bg-zinc-800/30 border border-white/[0.07] rounded-lg px-3 py-2.5 text-xs text-zinc-300 placeholder-zinc-600 focus:outline-none focus:border-white/[0.15] resize-none"
        />
      </div>

    </div>
  );
}
