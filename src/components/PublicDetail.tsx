import {
  TrendingUp, AlertTriangle, FileText,
  Mic, Linkedin, ExternalLink, Users, DollarSign,
  Activity, Target, Globe, BarChart2, CheckCircle,
  ArrowRight, Clock,
} from 'lucide-react';
import type { PublicLead } from '../types';
import { CEO_CORRECTIONS } from '../data/ceoCorrections';

// CEO/CFO photo URLs - verified real headshots from IR pages (March 2026)
const CEO_PHOTOS: Record<string, string> = {
  LVLU: 'https://www.lulus.com/system/files-encrypted/styles/large/encrypt/nasdaq_kms/people/2025/08/22/12-18-48/thumbnail_CL_headshot_IRW.jpg?itok=-RMWMh52',
  LNZA: 'https://lanza-jet.transforms.svdcdn.com/production/team/Jennifer-Holmgren-Headshot-01.jpg',
  NOTE: 'https://fiscalnote-marketing.s3.amazonaws.com/tim-hwang.jpg',
  BIRD: 'https://cdn.theorg.com/cdb0cf51-8725-4842-966d-437accaae2f5_medium.jpg',
};

// Sector-level M&A intelligence for public companies
const SECTOR_INTEL: Record<string, {
  consolidation: string;
  timing: string;
  strategicBuyers: string[];
  peBuyers: string[];
}> = {
  'Consumer Discretionary': {
    consolidation: 'Alta — retail y DTC marcas bajo presión de Amazon están consolidándose rápidamente',
    timing: 'Ventana óptima: valuaciones en mínimos de 5 años, compradores estratégicos con liquidez',
    strategicBuyers: ['Amazon', 'Authentic Brands Group', 'WHP Global', 'Sequential Brands'],
    peBuyers: ['Sycamore Partners', 'Leonard Green & Partners', 'Ares Management'],
  },
  Technology: {
    consolidation: 'Muy alta — SaaS y adtech en ciclo de consolidación post-ZIRP',
    timing: 'Tasas altas comprimieron valuaciones — comprador estratégico puede pagar 30-50% sobre precio de mercado',
    strategicBuyers: ['Salesforce', 'SAP', 'Oracle', 'Microsoft', 'Thoma Bravo portfolio cos.'],
    peBuyers: ['Vista Equity Partners', 'Thoma Bravo', 'Francisco Partners', 'Silver Lake'],
  },
  'Health Care': {
    consolidation: 'Alta — medtech y health services en roll-up agresivo desde 2022',
    timing: 'FDA approvals y reembolso Medicare crean ventanas específicas de M&A',
    strategicBuyers: ['Abbott', 'Becton Dickinson', 'Stryker', 'PE-backed platform companies'],
    peBuyers: ['KKR', 'Blackstone Life Sciences', 'Bain Capital', 'GTCR'],
  },
  Industrials: {
    consolidation: 'Media — cleantech y servicios industriales con demanda de capital para escalar',
    timing: 'IRA (Inflation Reduction Act) creó nuevos compradores estratégicos en cleantech',
    strategicBuyers: ['LyondellBasell', 'ArcelorMittal', 'Air Products', 'Strategic industrials'],
    peBuyers: ['Energy Capital Partners', 'Warburg Pincus', 'Riverstone Holdings'],
  },
  'Real Estate': {
    consolidation: 'Media — proptech y servicios relacionados con RE bajo presión',
    timing: 'Tasas altas comprimieron todo el sector — oportunidad de compra a descuento',
    strategicBuyers: ['CBRE', 'JLL', 'Cushman & Wakefield', 'CoStar'],
    peBuyers: ['Blackstone Real Estate', 'Starwood Capital', 'TPG Real Estate'],
  },
  Finance: {
    consolidation: 'Alta — fintech y servicios financieros especializados en consolidación',
    timing: 'Regulación y compresión de márgenes aceleran el proceso de consolidación',
    strategicBuyers: ['Visa', 'Mastercard', 'FIS', 'Fiserv', 'Jack Henry'],
    peBuyers: ['General Atlantic', 'Warburg Pincus', 'TA Associates'],
  },
};

const DEFAULT_INTEL = {
  consolidation: 'Media — sector en evaluación para consolidación estratégica',
  timing: 'Valuaciones ajustadas crean oportunidad para compradores con capital disponible',
  strategicBuyers: ['Compradores estratégicos del sector'],
  peBuyers: ['Private Equity generalista con tesis en el sector'],
};

function fmt(val: number | null | undefined, type: 'money' | 'pct' | 'ratio' | 'int' = 'money'): string {
  if (val === null || val === undefined) return 'N/D';
  if (type === 'pct') {
    const pct = val * 100;
    return `${pct >= 0 ? '' : ''}${pct.toFixed(1)}%`;
  }
  if (type === 'ratio') return `${val.toFixed(2)}x`;
  if (type === 'int') return val.toLocaleString();
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(1)}M`;
  if (abs >= 1e3) return `${sign}$${(abs / 1e3).toFixed(0)}K`;
  return `${sign}$${abs.toFixed(0)}`;
}

function isNeg(v: number | null | undefined) { return v !== null && v !== undefined && v < 0; }
function isWarn(v: number | null | undefined, threshold: number) { return v !== null && v !== undefined && v < threshold; }

function MetricBox({ label, value, type = 'money', negative, warn }: {
  label: string; value: number | null | undefined;
  type?: 'money' | 'pct' | 'ratio' | 'int';
  negative?: boolean; warn?: boolean;
}) {
  const neg = negative || isNeg(value);
  const color = neg ? 'text-red-400' : warn ? 'text-amber-400' : 'text-zinc-200';
  return (
    <div className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
      <p className="text-[10px] text-zinc-600 mb-1">{label}</p>
      <p className={`font-semibold font-mono text-sm ${color}`}>{fmt(value, type)}</p>
    </div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">{text}</p>
  );
}

function Divider() {
  return <div className="border-t border-white/[0.05] my-6" />;
}

function ExecutiveCard({ name, role, ticker, isMain }: { name: string; role: string; ticker: string; isMain: boolean }) {
  const photoUrl = isMain ? CEO_PHOTOS[ticker] : undefined;
  const initials = name.split(/\s+/).filter(Boolean).map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const cleanName = name.replace(/^(Mr\.|Ms\.|Dr\.|Mrs\.)\s*/i, '').replace(/,?\s*(CPA|CFA|MBA|PhD).*$/i, '').trim();

  return (
    <div className="flex items-start gap-3 bg-zinc-800/40 rounded-xl p-3 border border-white/[0.05]">
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-zinc-800 flex items-center justify-center border border-white/[0.07]">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={cleanName}
            className="w-full h-full object-cover"
            onError={e => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.parentElement!.innerHTML = `<span class="text-zinc-300 font-bold text-sm">${initials}</span>`;
            }}
          />
        ) : (
          <span className="text-zinc-300 font-bold text-sm">{initials}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-zinc-100 font-semibold text-sm leading-tight">{cleanName || name}</p>
        <p className="text-zinc-500 text-[11px] mt-0.5">{role}</p>
        <div className="flex gap-2 mt-2">
          <a
            href={`https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(cleanName || name)}`}
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1 text-[10px] text-blue-400 hover:text-blue-300 transition-colors"
          >
            <Linkedin className="w-3 h-3" /> LinkedIn
          </a>
          <span className="text-zinc-700">·</span>
          <a
            href={`https://efts.sec.gov/LATEST/search-index?q="${encodeURIComponent(cleanName || name)}"&dateRange=custom&startdt=2024-01-01&forms=4`}
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1 text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <FileText className="w-3 h-3" /> SEC Form 4
          </a>
        </div>
      </div>
    </div>
  );
}

interface Props {
  lead: PublicLead;
  rank: number;
}

export function PublicDetail({ lead, rank }: Props) {
  const intel = SECTOR_INTEL[lead.sector] ?? DEFAULT_INTEL;
  const correction = CEO_CORRECTIONS[lead.ticker];
  const effectiveCEO = correction?.ceo ?? lead.ceo;
  const effectiveFP = correction?.footprint ?? lead.digitalFootprint;

  // Compute score breakdown
  const breakdown: { label: string; pts: number; triggered: boolean }[] = [
    { label: 'Market Cap en sweet spot M&A',      pts: 20, triggered: lead.marketCap >= 5e6 && lead.marketCap <= 5e8 },
    { label: 'EBITDA negativo / margen delgado',  pts: 18, triggered: (lead.ebitda ?? 0) < 0 || (lead.ebitdaMargin ?? 1) < 0.05 },
    { label: 'Revenue en declive',                pts: 15, triggered: (lead.revGrowth ?? 0) < -0.05 },
    { label: 'Deuda/Equity elevada',              pts: 12, triggered: (lead.debtToEquity ?? 0) > 100 },
    { label: 'Free Cash Flow negativo',           pts: 12, triggered: (lead.fcf ?? 0) < 0 },
    { label: 'Current Ratio crítico',             pts: 12, triggered: (lead.currentRatio ?? 2) < 1.0 },
    { label: 'EV/Revenue bajo (empresa barata)',  pts: 10, triggered: (lead.evToRevenue ?? 99) > 0 && (lead.evToRevenue ?? 99) < 1.5 },
    { label: 'Margen bruto >> utilidad neta',     pts: 10, triggered: (lead.grossMargin ?? 0) > 0.3 && (lead.profitMargin ?? 1) < 0.05 },
    { label: 'Crecimiento estancado',             pts: 8,  triggered: (lead.revGrowth ?? 99) < 0.03 && (lead.revGrowth ?? -1) >= -0.05 },
    { label: 'Beta alto (accionistas volátiles)', pts: 8,  triggered: (lead.beta ?? 0) > 1.5 },
    { label: 'Pérdida neta con ingresos reales',  pts: 8,  triggered: (lead.netIncome ?? 0) < 0 && lead.revenue > 5e6 },
    { label: 'Liquidez ajustada (CR 1.0-1.5)',   pts: 6,  triggered: (lead.currentRatio ?? 2) >= 1.0 && (lead.currentRatio ?? 2) < 1.5 },
  ];

  const triggered = breakdown.filter(b => b.triggered);

  return (
    <div className="p-6">

      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-zinc-800 border border-white/[0.07] flex-shrink-0">
          <span className="text-zinc-100 font-bold text-xl font-mono leading-none">{lead.score}</span>
          <span className="text-zinc-600 text-[9px] mt-0.5">score</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-blue-400 font-mono font-bold text-sm">{lead.ticker}</span>
            <span className="text-zinc-600 text-[11px]">{lead.sector}</span>
            {rank <= 5 && <span className="text-zinc-500 text-[11px] font-mono">Top {rank}</span>}
          </div>
          <p className="text-zinc-100 font-semibold text-base leading-tight">{lead.nombre}</p>
          <p className="text-zinc-500 text-xs mt-0.5">{lead.industria} · {lead.ciudad}, {lead.estado}</p>
          {lead.website && (
            <a href={lead.website} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 mt-1 transition-colors">
              <Globe className="w-3 h-3" />
              {lead.website}
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>
          )}
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        <MetricBox label="Market Cap" value={lead.marketCap} />
        <MetricBox label="Revenue TTM" value={lead.revenue} />
        <MetricBox label="EBITDA" value={lead.ebitda} />
        <MetricBox label="FCF" value={lead.fcf} />
      </div>

      <Divider />

      {/* Score breakdown */}
      <SectionLabel text={`Score M&A: ${lead.score} pts — ${triggered.length} de 12 señales activas`} />
      <div className="space-y-2 mb-2">
        {triggered.map((b, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-zinc-400 text-[11px]">{b.label}</span>
            <span className="text-zinc-200 text-[11px] font-mono font-semibold flex-shrink-0 ml-4">+{b.pts}</span>
          </div>
        ))}
      </div>
      {breakdown.filter(b => !b.triggered).map((b, i) => (
        <div key={i} className="flex items-center justify-between">
          <span className="text-zinc-700 text-[11px]">{b.label}</span>
          <span className="text-zinc-700 text-[11px] font-mono ml-4">—</span>
        </div>
      ))}

      <Divider />

      {/* All signals */}
      <SectionLabel text="Señales financieras" />
      <div className="space-y-2 mb-6">
        {lead.signals.map((sig, i) => (
          <div key={i} className="flex items-start gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">{sig}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Full financial dashboard */}
      <SectionLabel text="Dashboard financiero completo" />
      <div className="grid grid-cols-3 gap-2 mb-3">
        <MetricBox label="Enterprise Value" value={lead.ev} />
        <MetricBox label="Net Income" value={lead.netIncome} />
        <MetricBox label="Rev. Growth YoY" value={lead.revGrowth} type="pct" warn={isWarn(lead.revGrowth, 0)} />
        <MetricBox label="EBITDA Margin" value={lead.ebitdaMargin} type="pct" warn={isWarn(lead.ebitdaMargin, 0.05)} />
        <MetricBox label="Gross Margin" value={lead.grossMargin} type="pct" />
        <MetricBox label="Profit Margin" value={lead.profitMargin} type="pct" />
        <MetricBox label="EV / Revenue" value={lead.evToRevenue} type="ratio" warn={isWarn(lead.evToRevenue, 1.5)} />
        <MetricBox label="Deuda / Equity" value={lead.debtToEquity} type="ratio" warn={isWarn(lead.debtToEquity ? -lead.debtToEquity : null, -100)} />
        <MetricBox label="Current Ratio" value={lead.currentRatio} type="ratio" warn={isWarn(lead.currentRatio, 1.5)} />
        <MetricBox label="Beta" value={lead.beta} type="ratio" warn={isWarn(lead.beta ? -lead.beta : null, -1.5)} />
        <MetricBox label="Deuda Total" value={lead.totalDebt} />
        <MetricBox label="Cash Total" value={lead.totalCash} />
      </div>
      {lead.empleados && (
        <p className="text-zinc-600 text-[11px] mb-6">
          <span className="text-zinc-500">{lead.empleados.toLocaleString()}</span> empleados reportados
        </p>
      )}

      <Divider />

      {/* Executive profiles */}
      <SectionLabel text="Perfiles ejecutivos" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-6">
        {effectiveCEO && <ExecutiveCard name={effectiveCEO} role="Chief Executive Officer" ticker={lead.ticker} isMain={true} />}
        {lead.cfo && <ExecutiveCard name={lead.cfo} role="Chief Financial Officer" ticker={lead.ticker} isMain={false} />}
      </div>

      <Divider />

      {/* Digital Footprint */}
      <SectionLabel text="Huella digital — señales de intención M&A" />
      <div className="space-y-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <FileText className="w-3.5 h-3.5 text-zinc-500" />
            <span className="text-zinc-400 text-xs font-medium">SEC Form 4 — Insider activity</span>
            <a
              href={`https://efts.sec.gov/LATEST/search-index?q="${encodeURIComponent(lead.ticker)}"&forms=4&dateRange=custom&startdt=2024-01-01`}
              target="_blank" rel="noopener noreferrer"
              className="ml-auto flex items-center gap-1 text-[10px] text-zinc-600 hover:text-zinc-400 transition-colors"
            >
              SEC EDGAR <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
          <p className="text-zinc-500 text-[11px] leading-relaxed pl-5">{effectiveFP.secForm4}</p>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Mic className="w-3.5 h-3.5 text-zinc-500" />
            <span className="text-zinc-400 text-xs font-medium">Earnings call — menciones M&A</span>
            <a
              href={`https://seekingalpha.com/symbol/${lead.ticker}/earnings/transcripts`}
              target="_blank" rel="noopener noreferrer"
              className="ml-auto flex items-center gap-1 text-[10px] text-zinc-600 hover:text-zinc-400 transition-colors"
            >
              Transcript <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
          <p className="text-zinc-500 text-[11px] leading-relaxed pl-5">{effectiveFP.earningsCall}</p>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Linkedin className="w-3.5 h-3.5 text-zinc-500" />
            <span className="text-zinc-400 text-xs font-medium">LinkedIn — actividad del CEO</span>
            <a
              href={`https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(effectiveCEO?.replace(/^(Mr\.|Ms\.|Dr\.)\s*/i, '') ?? lead.ticker + ' CEO')}`}
              target="_blank" rel="noopener noreferrer"
              className="ml-auto flex items-center gap-1 text-[10px] text-zinc-600 hover:text-zinc-400 transition-colors"
            >
              Buscar CEO <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
          <p className="text-zinc-500 text-[11px] leading-relaxed pl-5">{effectiveFP.linkedin}</p>
        </div>
      </div>

      <Divider />

      {/* Sector intelligence */}
      <SectionLabel text="Inteligencia de sector" />
      <div className="space-y-3 mb-6">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-zinc-800/40 rounded-lg p-3 border border-white/[0.05]">
            <p className="text-zinc-600 text-[10px] mb-1">Consolidación</p>
            <p className="text-zinc-400 text-[11px] leading-relaxed">{intel.consolidation}</p>
          </div>
          <div className="bg-zinc-800/40 rounded-lg p-3 border border-white/[0.05]">
            <p className="text-zinc-600 text-[10px] mb-1">Ventana de timing</p>
            <p className="text-zinc-400 text-[11px] leading-relaxed">{intel.timing}</p>
          </div>
        </div>

        <div>
          <p className="text-zinc-600 text-[10px] mb-2">Compradores estratégicos activos</p>
          <div className="flex flex-wrap gap-1.5">
            {intel.strategicBuyers.map(b => (
              <span key={b} className="text-[10px] bg-zinc-800/60 text-zinc-400 border border-white/[0.05] px-2 py-0.5 rounded-md">{b}</span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-zinc-600 text-[10px] mb-2">Fondos de PE con tesis en el sector</p>
          <div className="flex flex-wrap gap-1.5">
            {intel.peBuyers.map(b => (
              <span key={b} className="text-[10px] bg-zinc-800/60 text-zinc-400 border border-white/[0.05] px-2 py-0.5 rounded-md">{b}</span>
            ))}
          </div>
        </div>
      </div>

      <Divider />

      {/* Why now */}
      <SectionLabel text="¿Por qué contactar ahora?" />
      <div className="space-y-2 mb-6">
        {[
          lead.score >= 110 && 'Score de 110+ indica empresa en zona crítica — múltiples señales de presión simultáneas',
          (lead.ebitda ?? 0) < 0 && `EBITDA negativo de ${fmt(lead.ebitda)}: la empresa quema caja y necesita solución en 12-18 meses`,
          (lead.revGrowth ?? 0) < -0.05 && `Revenue cayendo ${fmt(lead.revGrowth, 'pct')} — el modelo orgánico ya no funciona`,
          (lead.currentRatio ?? 2) < 1.0 && `Current ratio de ${fmt(lead.currentRatio, 'ratio')} — riesgo de insolvencia activo`,
          (lead.debtToEquity ?? 0) > 200 && `D/E de ${fmt(lead.debtToEquity, 'ratio')} — accionistas bajo presión, junta receptiva a M&A`,
          (lead.beta ?? 0) > 1.5 && `Beta de ${fmt(lead.beta, 'ratio')} — accionistas institucionales buscan evento de liquidez`,
        ].filter(Boolean).map((reason, i) => (
          <div key={i} className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">{reason as string}</span>
          </div>
        ))}
      </div>

      <Divider />

      {/* Quick links */}
      <SectionLabel text="Links de información pública" />
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'SEC Filings (EDGAR)', url: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&company=${lead.ticker}&type=10-K&dateb=&owner=include&count=5` },
          { label: 'Earnings Transcripts', url: `https://seekingalpha.com/symbol/${lead.ticker}/earnings/transcripts` },
          { label: 'Yahoo Finance', url: `https://finance.yahoo.com/quote/${lead.ticker}/` },
          { label: 'Sitio Web Oficial', url: lead.website },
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
