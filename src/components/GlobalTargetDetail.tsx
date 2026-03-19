import { Globe, Phone, Mail, Linkedin, ExternalLink, AlertTriangle, Target, ArrowRight, ShieldCheck } from 'lucide-react';
import type { GlobalAcquisitionTarget } from '../types';

const FLAG: Record<string, string> = { USA: '🇺🇸', Canadá: '🇨🇦', Europa: '🇪🇺' };
const COUNTRY_LABEL: Record<string, string> = { USA: 'USA', Canadá: 'Canada', Europa: 'Europe' };

const TIPO_STYLE: Record<string, string> = {
  Pública:     'bg-blue-900/40 text-blue-400 border-blue-800/40',
  Privada:     'bg-zinc-800/60 text-zinc-400 border-zinc-700/40',
  'PE-Backed': 'bg-purple-900/40 text-purple-400 border-purple-800/40',
};
const TIPO_LABEL: Record<string, string> = {
  Pública: 'Public', Privada: 'Private', 'PE-Backed': 'PE-Backed',
};

const SCORE_COLOR = (s: number) =>
  s >= 78 ? 'text-emerald-400' : s >= 68 ? 'text-amber-400' : 'text-zinc-400';

function fmtM(val: number | null): string {
  if (val === null) return 'N/A';
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 1000) return `${sign}$${(abs / 1000).toFixed(1)}B`;
  return `${sign}$${abs}M`;
}

function Divider() { return <div className="border-t border-white/[0.05] my-6" />; }
function SectionLabel({ text }: { text: string }) {
  return <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">{text}</p>;
}

interface Props { lead: GlobalAcquisitionTarget; }

export function GlobalTargetDetail({ lead }: Props) {
  const dm = lead.tomadorDecision;
  const initials = dm.nombre.split(/\s+/).map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="p-6">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-zinc-800 border border-white/[0.07] flex-shrink-0">
          <span className={`font-bold text-xl font-mono leading-none ${SCORE_COLOR(lead.score)}`}>{lead.score}</span>
          <span className="text-zinc-600 text-[9px] mt-0.5">score</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xl">{FLAG[lead.pais]}</span>
            {lead.ticker && <span className="text-blue-400 font-mono font-bold text-sm">{lead.ticker}</span>}
            <span className={`text-[10px] border px-1.5 py-0.5 rounded font-medium ${TIPO_STYLE[lead.tipoEmpresa]}`}>
              {TIPO_LABEL[lead.tipoEmpresa]}
            </span>
          </div>
          <p className="text-zinc-100 font-semibold text-base leading-tight">{lead.empresa}</p>
          <p className="text-zinc-500 text-xs mt-0.5">{lead.industria}</p>
          <p className="text-zinc-600 text-[11px] mt-0.5">
            {lead.ciudad}, {lead.region} · Est. {lead.anioFundacion} · {lead.empleados.toLocaleString()} employees
          </p>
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
        <div className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
          <p className="text-[10px] text-zinc-600 mb-1">Annual Revenue</p>
          <p className="font-semibold font-mono text-sm text-zinc-200">{fmtM(lead.revenue)}</p>
        </div>
        <div className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
          <p className="text-[10px] text-zinc-600 mb-1">EBITDA</p>
          <p className={`font-semibold font-mono text-sm ${(lead.ebitda ?? 0) < 0 ? 'text-red-400' : 'text-zinc-200'}`}>{fmtM(lead.ebitda)}</p>
        </div>
        <div className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
          <p className="text-[10px] text-zinc-600 mb-1">Employees</p>
          <p className="font-semibold font-mono text-sm text-zinc-200">{lead.empleados.toLocaleString()}</p>
        </div>
      </div>

      <Divider />

      {/* Decision Maker */}
      <SectionLabel text="Decision Maker — Verified Contact" />
      <div className="bg-zinc-800/40 rounded-xl p-4 border border-white/[0.07] mb-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-zinc-700 flex items-center justify-center flex-shrink-0 border border-white/[0.07]">
            <span className="text-zinc-200 font-bold text-sm">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-zinc-100 font-semibold text-base">{dm.nombre}</p>
            <p className="text-zinc-400 text-xs mt-0.5">{dm.titulo}</p>
            <p className="text-zinc-600 text-[10px] mt-0.5">{lead.empresa} · {lead.ciudad}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-lg bg-emerald-900/30 flex items-center justify-center flex-shrink-0 border border-emerald-800/30">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div>
              <a href={`tel:${dm.phone.replace(/[^+\d]/g, '')}`}
                className="text-zinc-200 text-sm font-mono hover:text-emerald-400 transition-colors">
                {dm.phone}
              </a>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] bg-emerald-900/30 text-emerald-500 border border-emerald-800/30 px-1.5 py-0.5 rounded">
                  {dm.phoneFuente}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue-900/30 flex items-center justify-center flex-shrink-0 border border-blue-800/30">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <a href={`mailto:${dm.email}`}
                  className="text-zinc-200 text-sm font-mono hover:text-blue-400 transition-colors break-all">
                  {dm.email}
                </a>
                <span className={`text-[10px] border px-1.5 py-0.5 rounded flex-shrink-0 ${
                  dm.emailFuente === 'IR pública' || dm.emailFuente === 'Sitio web'
                    ? 'bg-emerald-900/30 text-emerald-500 border-emerald-800/30'
                    : 'bg-amber-900/30 text-amber-500 border-amber-800/30'
                }`}>
                  {dm.emailFuente === 'IR pública' ? 'Public IR' : dm.emailFuente === 'Sitio web' ? 'Website' : dm.emailFuente === 'Formato verificado' ? 'Pattern verified' : 'LinkedIn'}
                </span>
              </div>
              {dm.emailFuente === 'Formato verificado' && (
                <p className="text-zinc-600 text-[10px] mt-0.5">Standard company email pattern — verify via hunter.io or snov.io</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue-900/30 flex items-center justify-center flex-shrink-0 border border-blue-800/30">
              <Linkedin className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <a href={`https://${dm.linkedin}`} target="_blank" rel="noopener noreferrer"
              className="text-blue-400 text-sm hover:text-blue-300 flex items-center gap-1">
              {dm.linkedin} <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-white/[0.05]">
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0 mt-0.5" />
            <p className="text-zinc-700 text-[10px] leading-relaxed">
              To verify email: use Hunter.io, Snov.io or Apollo.io with domain <span className="text-zinc-500">{lead.website.replace('https://', '')}</span>
            </p>
          </div>
        </div>
      </div>

      <Divider />

      {/* Acquisition rationale */}
      <SectionLabel text="Why is this an acquisition target?" />
      <div className="bg-zinc-800/30 rounded-xl p-4 border border-white/[0.05] mb-6">
        <p className="text-zinc-300 text-sm leading-relaxed">{lead.razonAdquisicion}</p>
      </div>

      {/* Signals */}
      <SectionLabel text={`Acquisition signals (${lead.signals.length})`} />
      <div className="space-y-2.5 mb-6">
        {lead.signals.map((sig, i) => (
          <div key={i} className="flex items-start gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">{sig}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Potential buyers */}
      <SectionLabel text="Potential Acquirers" />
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
      <SectionLabel text="Company Information" />
      <div className="grid grid-cols-2 gap-2 mb-6">
        {[
          { label: 'Country / Region', value: `${FLAG[lead.pais]} ${COUNTRY_LABEL[lead.pais]} — ${lead.region}` },
          { label: 'City', value: lead.ciudad },
          { label: 'Founded', value: lead.anioFundacion.toString() },
          { label: 'Employees', value: lead.empleados.toLocaleString() },
          { label: 'Sector', value: lead.sector },
          { label: 'Industry', value: lead.industria },
          { label: 'Company Type', value: TIPO_LABEL[lead.tipoEmpresa] },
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
      <SectionLabel text="Why contact now?" />
      <div className="space-y-2 mb-6">
        {[
          lead.score >= 78 && 'Score 78+: company in high-probability zone — multiple convergent M&A signals',
          (lead.ebitda ?? 0) < 0 && `Negative EBITDA of ${fmtM(lead.ebitda)}: burning cash, solution needed within 12–18 months`,
          lead.tipoEmpresa === 'Pública' && lead.ticker && 'Public company: access to filings, earnings calls and insider trading data to confirm signals',
          lead.tipoEmpresa === 'Privada' && 'Private company: founder is sole decision-maker — direct conversation has maximum impact',
        ].filter(Boolean).map((reason, i) => (
          <div key={i} className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">{reason as string}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Quick links */}
      <SectionLabel text="Research Links" />
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Official Website', url: lead.website },
          { label: 'LinkedIn Search', url: `https://www.linkedin.com/search/results/companies/?keywords=${encodeURIComponent(lead.empresa)}` },
          ...(lead.ticker ? [
            { label: 'SEC / Regulatory Filings', url: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&company=${lead.ticker}&type=10-K` },
            { label: 'Yahoo Finance', url: `https://finance.yahoo.com/quote/${lead.ticker}/` },
          ] : []),
          { label: 'Google News', url: `https://news.google.com/search?q=${encodeURIComponent(lead.empresa + ' acquisition merger')}` },
          { label: 'Hunter.io (verify email)', url: `https://hunter.io/search/${lead.website.replace('https://', '')}` },
        ].filter(l => l.url).map((link, i) => (
          <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-white/[0.07] text-xs text-zinc-400 hover:text-zinc-200 hover:border-white/[0.12] bg-zinc-800/30 transition-colors">
            <ExternalLink className="w-3 h-3 flex-shrink-0" />
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
