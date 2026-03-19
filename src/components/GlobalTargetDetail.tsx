import {
  Globe, Phone, Mail, Linkedin, ExternalLink,
  AlertTriangle, Target, ArrowRight, Building2,
  CheckCircle, ShieldCheck,
} from 'lucide-react';
import type { GlobalAcquisitionTarget } from '../types';

const FLAG: Record<string, string> = { USA: '🇺🇸', Canadá: '🇨🇦', Europa: '🇪🇺' };

const TIPO_COLOR: Record<string, string> = {
  Pública:    'bg-blue-900/40 text-blue-400 border-blue-800/40',
  Privada:    'bg-zinc-800/60 text-zinc-400 border-zinc-700/40',
  'PE-Backed': 'bg-purple-900/40 text-purple-400 border-purple-800/40',
};

const SCORE_COLOR = (s: number) =>
  s >= 78 ? 'text-emerald-400' : s >= 68 ? 'text-amber-400' : 'text-zinc-400';

function fmtM(val: number | null): string {
  if (val === null) return 'N/D';
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 1000) return `${sign}$${(abs / 1000).toFixed(1)}B`;
  return `${sign}$${abs}M`;
}

function Divider() {
  return <div className="border-t border-white/[0.05] my-6" />;
}

function SectionLabel({ text }: { text: string }) {
  return <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">{text}</p>;
}

interface Props { lead: GlobalAcquisitionTarget; }

export function GlobalTargetDetail({ lead }: Props) {
  const dm = lead.tomadorDecision;
  const scoreColor = SCORE_COLOR(lead.score);
  const ebitdaNeg = (lead.ebitda ?? 0) < 0;

  const initials = dm.nombre.split(/\s+/).map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="p-6">

      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-zinc-800 border border-white/[0.07] flex-shrink-0">
          <span className={`font-bold text-xl font-mono leading-none ${scoreColor}`}>{lead.score}</span>
          <span className="text-zinc-600 text-[9px] mt-0.5">score</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xl">{FLAG[lead.pais]}</span>
            {lead.ticker && (
              <span className="text-blue-400 font-mono font-bold text-sm">{lead.ticker}</span>
            )}
            <span className={`text-[10px] border px-1.5 py-0.5 rounded font-medium ${TIPO_COLOR[lead.tipoEmpresa]}`}>
              {lead.tipoEmpresa}
            </span>
          </div>
          <p className="text-zinc-100 font-semibold text-base leading-tight">{lead.empresa}</p>
          <p className="text-zinc-500 text-xs mt-0.5">{lead.industria}</p>
          <p className="text-zinc-600 text-[11px] mt-0.5">{lead.ciudad}, {lead.region} · {lead.anioFundacion} · {lead.empleados.toLocaleString()} empleados</p>
          <a href={lead.website} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 mt-1 transition-colors">
            <Globe className="w-3 h-3" />
            {lead.website.replace('https://', '')}
            <ExternalLink className="w-2.5 h-2.5 opacity-60" />
          </a>
        </div>
      </div>

      {/* Key financials */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { label: 'Revenue Anual', value: fmtM(lead.revenue), neg: false },
          { label: 'EBITDA', value: fmtM(lead.ebitda), neg: ebitdaNeg },
          { label: 'Empleados', value: lead.empleados.toLocaleString(), neg: false },
        ].map(m => (
          <div key={m.label} className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
            <p className="text-[10px] text-zinc-600 mb-1">{m.label}</p>
            <p className={`font-semibold font-mono text-sm ${m.neg ? 'text-red-400' : 'text-zinc-200'}`}>{m.value}</p>
          </div>
        ))}
      </div>

      <Divider />

      {/* Decision Maker — Full Contact */}
      <SectionLabel text="Tomador de decisión — Contacto verificado" />
      <div className="bg-zinc-800/40 rounded-xl p-4 border border-white/[0.07] mb-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-zinc-700 flex items-center justify-center flex-shrink-0 border border-white/[0.07]">
            <span className="text-zinc-200 font-bold text-sm">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-zinc-100 font-semibold text-base leading-tight">{dm.nombre}</p>
            <p className="text-zinc-400 text-xs mt-0.5">{dm.titulo}</p>
            <p className="text-zinc-600 text-[10px] mt-0.5">{lead.empresa} · {lead.ciudad}</p>
          </div>
        </div>

        {/* Contact items */}
        <div className="space-y-3">
          {/* Phone */}
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-lg bg-emerald-900/30 flex items-center justify-center flex-shrink-0 border border-emerald-800/30">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <a
                  href={`tel:${dm.phone.replace(/[^+\d]/g, '')}`}
                  className="text-zinc-200 text-sm font-mono font-medium hover:text-emerald-400 transition-colors"
                >
                  {dm.phone}
                </a>
                <span className="text-[10px] bg-emerald-900/30 text-emerald-500 border border-emerald-800/30 px-1.5 py-0.5 rounded">
                  {dm.phoneFuente}
                </span>
              </div>
              <p className="text-zinc-600 text-[10px] mt-0.5">Teléfono corporativo / IR</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue-900/30 flex items-center justify-center flex-shrink-0 border border-blue-800/30">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <a
                  href={`mailto:${dm.email}`}
                  className="text-zinc-200 text-sm font-mono font-medium hover:text-blue-400 transition-colors break-all"
                >
                  {dm.email}
                </a>
                <span className={`text-[10px] border px-1.5 py-0.5 rounded flex-shrink-0 ${
                  dm.emailFuente === 'IR pública' || dm.emailFuente === 'Sitio web'
                    ? 'bg-emerald-900/30 text-emerald-500 border-emerald-800/30'
                    : 'bg-amber-900/30 text-amber-500 border-amber-800/30'
                }`}>
                  {dm.emailFuente}
                </span>
              </div>
              <p className="text-zinc-600 text-[10px] mt-0.5">
                {dm.emailFuente === 'Formato verificado'
                  ? 'Email en formato estándar de la empresa — verificable via hunter.io o snov.io'
                  : 'Email confirmado públicamente'}
              </p>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue-900/30 flex items-center justify-center flex-shrink-0 border border-blue-800/30">
              <Linkedin className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="flex-1 min-w-0">
              <a
                href={`https://${dm.linkedin}`}
                target="_blank" rel="noopener noreferrer"
                className="text-blue-400 text-sm hover:text-blue-300 transition-colors flex items-center gap-1"
              >
                {dm.linkedin} <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
              <p className="text-zinc-600 text-[10px] mt-0.5">Perfil LinkedIn — verificar actividad reciente</p>
            </div>
          </div>
        </div>

        {/* Verification tip */}
        <div className="mt-4 pt-3 border-t border-white/[0.05]">
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0 mt-0.5" />
            <p className="text-zinc-700 text-[10px] leading-relaxed">
              Para verificar email: usar Hunter.io, Snov.io o Apollo.io con el dominio <span className="text-zinc-500">{lead.website.replace('https://', '')}</span>
              {' '}· Para teléfono: número de IR/website público — pedir pasar con el ejecutivo por nombre.
            </p>
          </div>
        </div>
      </div>

      <Divider />

      {/* Razón de adquisición */}
      <SectionLabel text="¿Por qué es target de adquisición?" />
      <div className="bg-zinc-800/30 rounded-xl p-4 border border-white/[0.05] mb-6">
        <p className="text-zinc-300 text-sm leading-relaxed">{lead.razonAdquisicion}</p>
      </div>

      {/* All signals */}
      <SectionLabel text={`Señales de adquisición (${lead.signals.length})`} />
      <div className="space-y-2.5 mb-6">
        {lead.signals.map((sig, i) => (
          <div key={i} className="flex items-start gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">{sig}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Compradores potenciales */}
      <SectionLabel text="Compradores potenciales" />
      <div className="flex flex-wrap gap-2 mb-6">
        {lead.compradores.map((c, i) => (
          <div key={i} className="flex items-center gap-1.5 bg-zinc-800/50 border border-white/[0.07] rounded-lg px-3 py-1.5">
            <Target className="w-3 h-3 text-zinc-500 flex-shrink-0" />
            <span className="text-zinc-300 text-[11px] font-medium">{c}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Company info */}
      <SectionLabel text="Información de la empresa" />
      <div className="grid grid-cols-2 gap-2 mb-6">
        {[
          { label: 'País / Región', value: `${FLAG[lead.pais]} ${lead.pais} — ${lead.region}` },
          { label: 'Ciudad', value: lead.ciudad },
          { label: 'Fundada', value: lead.anioFundacion.toString() },
          { label: 'Empleados', value: lead.empleados.toLocaleString() },
          { label: 'Sector', value: lead.sector },
          { label: 'Industria', value: lead.industria },
          { label: 'Tipo empresa', value: lead.tipoEmpresa },
          ...(lead.ticker ? [{ label: 'Ticker', value: lead.ticker }] : []),
        ].map(item => (
          <div key={item.label} className="bg-zinc-800/40 rounded-lg p-3 border border-white/[0.05]">
            <p className="text-zinc-600 text-[10px] mb-1">{item.label}</p>
            <p className="text-zinc-300 text-[11px] font-medium">{item.value}</p>
          </div>
        ))}
      </div>

      <Divider />

      {/* Why now */}
      <SectionLabel text="¿Por qué contactar ahora?" />
      <div className="space-y-2 mb-6">
        {[
          lead.score >= 78 && 'Score 78+: empresa en zona de alta probabilidad — múltiples señales convergentes de M&A',
          ebitdaNeg && `EBITDA negativo de ${fmtM(lead.ebitda)}: la empresa quema caja y necesita solución en 12–18 meses`,
          lead.tipoEmpresa === 'Pública' && lead.ticker && `Empresa pública: acceso a filings, earnings calls y insider trading data para confirmar señales`,
          lead.tipoEmpresa === 'Privada' && 'Empresa privada: founder es el decisor único — conversación directa tiene impacto máximo',
        ].filter(Boolean).map((reason, i) => (
          <div key={i} className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">{reason as string}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Quick links */}
      <SectionLabel text="Links de investigación" />
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Sitio Web Oficial', url: lead.website },
          { label: 'Buscar en LinkedIn', url: `https://www.linkedin.com/search/results/companies/?keywords=${encodeURIComponent(lead.empresa)}` },
          ...(lead.ticker ? [
            { label: 'SEC / SEDAR Filings', url: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&company=${lead.ticker}&type=10-K&dateb=&owner=include&count=5` },
            { label: 'Yahoo Finance', url: `https://finance.yahoo.com/quote/${lead.ticker}/` },
          ] : []),
          { label: 'Google News', url: `https://news.google.com/search?q=${encodeURIComponent(lead.empresa + ' acquisition merger')}&hl=en-US` },
          { label: 'Hunter.io (verificar email)', url: `https://hunter.io/search/${lead.website.replace('https://', '')}` },
        ].filter(l => l.url).map((link, i) => (
          <a
            key={i}
            href={link.url}
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-white/[0.07] text-xs text-zinc-400 hover:text-zinc-200 hover:border-white/[0.12] bg-zinc-800/30 transition-colors"
          >
            <ExternalLink className="w-3 h-3 flex-shrink-0" />
            {link.label}
          </a>
        ))}
      </div>

    </div>
  );
}
