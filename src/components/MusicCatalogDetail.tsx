import {
  Globe, ExternalLink, Linkedin, FileText, Music, DollarSign,
  Building2, MapPin, TrendingUp, ArrowRight,
} from 'lucide-react';
import type { MusicCatalogLead } from '../types';

const TIPO_COLOR: Record<MusicCatalogLead['tipoFondo'], string> = {
  'PE Fund':        'text-purple-400 bg-purple-500/10 border-purple-500/20',
  'Music Publisher':'text-blue-400 bg-blue-500/10 border-blue-500/20',
  'Royalty Fund':   'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  'Indie Label':    'text-amber-400 bg-amber-500/10 border-amber-500/20',
  'Family Office':  'text-rose-400 bg-rose-500/10 border-rose-500/20',
  'Strategic Buyer':'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
};

const ESTADO_COLOR: Record<MusicCatalogLead['estadoActividad'], string> = {
  'Activo Comprador':   'text-emerald-400 bg-emerald-500/10',
  'Hold Estratégico':   'text-amber-400 bg-amber-500/10',
  'En Fundraising':     'text-blue-400 bg-blue-500/10',
};

function fmtRange(min: number, max: number): string {
  const fmt = (n: number) => n >= 1000 ? `$${(n / 1000).toFixed(1)}B` : `$${n}M`;
  return `${fmt(min)} – ${fmt(max)}`;
}

function SectionLabel({ text }: { text: string }) {
  return <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">{text}</p>;
}

function Divider() {
  return <div className="border-t border-white/[0.05] my-5" />;
}

interface Props { lead: MusicCatalogLead; }

export function MusicCatalogDetail({ lead }: Props) {
  const tipoClass = TIPO_COLOR[lead.tipoFondo];
  const estadoClass = ESTADO_COLOR[lead.estadoActividad];

  return (
    <div className="p-6">

      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-white/[0.07] flex items-center justify-center flex-shrink-0">
          <Music className="w-5 h-5 text-zinc-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md border ${tipoClass}`}>
              {lead.tipoFondo}
            </span>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md ${estadoClass}`}>
              {lead.estadoActividad}
            </span>
            <span className="text-zinc-600 text-[10px] font-mono">{lead.entidadLegal}</span>
          </div>
          <p className="text-zinc-100 font-semibold text-base leading-tight">{lead.nombre}</p>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin className="w-3 h-3 text-zinc-600" />
            <p className="text-zinc-500 text-xs">{lead.ciudad} · {lead.jurisdiccion}</p>
          </div>
          {lead.website && (
            <a href={lead.website} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 mt-1 transition-colors">
              <Globe className="w-3 h-3" />
              {lead.website.replace('https://', '')}
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>
          )}
        </div>
      </div>

      {/* Catalog value + backing */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-zinc-800/50 rounded-xl p-4 border border-white/[0.05]">
          <p className="text-[10px] text-zinc-600 mb-1">Valor de Catálogo Estimado</p>
          <p className="text-zinc-100 font-bold font-mono text-lg">{fmtRange(lead.catalogValueMin, lead.catalogValueMax)}</p>
          <p className="text-zinc-600 text-[10px] mt-0.5">USD · rango estimado</p>
        </div>
        <div className="bg-zinc-800/50 rounded-xl p-4 border border-white/[0.05]">
          <p className="text-[10px] text-zinc-600 mb-1">Respaldo / Inversor</p>
          <p className="text-zinc-300 text-sm font-medium leading-snug">{lead.backedBy ?? 'Independiente / Privado'}</p>
        </div>
      </div>

      <Divider />

      {/* Notes */}
      {lead.notas && (
        <>
          <SectionLabel text="Perfil de la empresa" />
          <p className="text-zinc-400 text-[12px] leading-relaxed mb-5">{lead.notas}</p>
          <Divider />
        </>
      )}

      {/* Notable acquisitions */}
      <SectionLabel text={`Adquisiciones / Activos notables (${lead.adquisicionesNotables.length})`} />
      <div className="space-y-2 mb-5">
        {lead.adquisicionesNotables.map((acq, i) => (
          <div key={i} className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">{acq}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Executives */}
      <SectionLabel text="Tomadores de decisión" />
      <div className="space-y-3 mb-5">
        {lead.ejecutivos.map((exec, i) => {
          const initials = exec.nombre.split(/\s+/).map(n => n[0]).join('').slice(0, 2).toUpperCase();
          const linkedinSearch = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(exec.nombre + ' ' + lead.nombre.split(' ').slice(0, 2).join(' '))}`;
          return (
            <div key={i} className="flex items-start gap-3 bg-zinc-800/40 rounded-xl p-3 border border-white/[0.05]">
              <div className="w-10 h-10 rounded-lg bg-zinc-700 flex items-center justify-center flex-shrink-0 border border-white/[0.07]">
                <span className="text-zinc-300 font-bold text-xs">{initials}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-zinc-100 font-semibold text-sm leading-tight">{exec.nombre}</p>
                <p className="text-zinc-500 text-[11px] mt-0.5">{exec.titulo}</p>
                <div className="flex gap-3 mt-2">
                  <a href={linkedinSearch} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[10px] text-blue-400 hover:text-blue-300 transition-colors">
                    <Linkedin className="w-3 h-3" /> Buscar en LinkedIn
                  </a>
                  <span className="text-zinc-700">·</span>
                  <a
                    href={`https://efts.sec.gov/LATEST/search-index?q="${encodeURIComponent(exec.nombre)}"&forms=D`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors">
                    <FileText className="w-3 h-3" /> SEC EDGAR
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Divider />

      {/* OSINT links */}
      <SectionLabel text="Fuentes públicas de inteligencia" />
      <div className="grid grid-cols-1 gap-2 mb-5">
        {[
          {
            label: 'SEC EDGAR — Form D filings',
            sublabel: 'Rondas de capital, Reg D exemptions',
            url: lead.secEdgarUrl,
            icon: <FileText className="w-3.5 h-3.5 text-zinc-500" />,
          },
          {
            label: 'US Copyright Office — Recordations',
            sublabel: 'Transferencias de copyright como Assignee',
            url: lead.copyrightOfficeUrl,
            icon: <Music className="w-3.5 h-3.5 text-zinc-500" />,
          },
          {
            label: 'LinkedIn — Empresa',
            sublabel: 'Empleados, directivos, cambios recientes',
            url: `https://www.linkedin.com/search/results/companies/?keywords=${encodeURIComponent(lead.nombre)}`,
            icon: <Linkedin className="w-3.5 h-3.5 text-zinc-500" />,
          },
          {
            label: 'OpenCorporates — Registro',
            sublabel: `Jurisdicción ${lead.jurisdiccion} · ${lead.entidadLegal}`,
            url: `https://opencorporates.com/companies?q=${encodeURIComponent(lead.nombre)}&jurisdiction_code=us_${lead.jurisdiccion.toLowerCase()}&utf8=✓`,
            icon: <Building2 className="w-3.5 h-3.5 text-zinc-500" />,
          },
          {
            label: 'Music Business Worldwide — Noticias',
            sublabel: 'Deals, adquisiciones y fundraising reciente',
            url: `https://www.musicbusinessworldwide.com/?s=${encodeURIComponent(lead.nombre.split(' ').slice(0, 3).join(' '))}`,
            icon: <TrendingUp className="w-3.5 h-3.5 text-zinc-500" />,
          },
          ...(lead.website ? [{
            label: 'Sitio Web Oficial',
            sublabel: lead.website.replace('https://', ''),
            url: lead.website,
            icon: <Globe className="w-3.5 h-3.5 text-zinc-500" />,
          }] : []),
        ].map((link, i) => (
          <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-white/[0.07] text-zinc-400 hover:text-zinc-200 hover:border-white/[0.12] bg-zinc-800/30 transition-colors">
            <div className="flex-shrink-0">{link.icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium">{link.label}</p>
              <p className="text-[10px] text-zinc-600 mt-0.5 truncate">{link.sublabel}</p>
            </div>
            <ExternalLink className="w-3 h-3 flex-shrink-0 opacity-40" />
          </a>
        ))}
      </div>

      <Divider />

      {/* Why contact */}
      <SectionLabel text="¿Por qué contactar?" />
      <div className="space-y-2">
        {lead.estadoActividad === 'Activo Comprador' && (
          <div className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">
              Comprador activo — mandato de inversión vigente, presupuesto asignado para adquisiciones
            </span>
          </div>
        )}
        {lead.estadoActividad === 'En Fundraising' && (
          <div className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">
              En fundraising — capital fresco próximo, ventana ideal para presentar deal flow
            </span>
          </div>
        )}
        {lead.estadoActividad === 'Hold Estratégico' && (
          <div className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">
              Potencial vendedor o socio estratégico — catalog en hold puede generar interés en co-inversión o venta parcial
            </span>
          </div>
        )}
        {lead.catalogValueMin >= 100 && (
          <div className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">
              Catálogo de ${lead.catalogValueMin}M+ — decisor de alto nivel con autoridad real para cerrar transacciones significativas
            </span>
          </div>
        )}
        {lead.backedBy && (
          <div className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">
              Respaldado por {lead.backedBy} — acceso a capital institucional para cerrar deals rápido
            </span>
          </div>
        )}
      </div>

    </div>
  );
}
