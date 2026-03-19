import { useState, useMemo } from 'react';
import { Search, Phone, Mail, Linkedin, ExternalLink, AlertTriangle, ArrowRight, MapPin } from 'lucide-react';
import type { AutomotiveLead } from '../types';
import { DetailModal } from './DetailModal';

interface Props { leads: AutomotiveLead[]; }

const PRIORITY_STYLE: Record<string, { badge: string; dot: string }> = {
  CRITICAL:     { badge: 'bg-red-900/40 text-red-400 border-red-800/40',     dot: 'bg-red-400' },
  HIGH:         { badge: 'bg-amber-900/40 text-amber-400 border-amber-800/40', dot: 'bg-amber-400' },
  'MEDIUM-HIGH':{ badge: 'bg-blue-900/40 text-blue-400 border-blue-800/40',   dot: 'bg-blue-400' },
  MEDIUM:       { badge: 'bg-zinc-800/60 text-zinc-400 border-zinc-700/40',   dot: 'bg-zinc-500' },
};

const CONF_STYLE: Record<string, string> = {
  High:   'text-emerald-400',
  Medium: 'text-amber-400',
  Low:    'text-red-400',
};

function LeadCard({ lead, onClick }: { lead: AutomotiveLead; onClick: () => void }) {
  const p = PRIORITY_STYLE[lead.maPriority] ?? PRIORITY_STYLE['MEDIUM'];
  return (
    <div
      onClick={onClick}
      className="bg-zinc-900 border border-white/[0.07] rounded-xl p-4 cursor-pointer hover:border-white/[0.14] hover:bg-zinc-800/50 transition-all duration-150 flex flex-col gap-3"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${p.dot}`} />
            <span className={`text-[10px] border px-1.5 py-0.5 rounded font-semibold ${p.badge}`}>
              {lead.maPriority}
            </span>
          </div>
          <p className="text-zinc-100 font-semibold text-sm leading-snug line-clamp-2">{lead.company}</p>
          <p className="text-zinc-600 text-[10px] mt-0.5 line-clamp-1">{lead.sector}</p>
        </div>
        <span className="text-zinc-600 font-mono text-xs flex-shrink-0">#{lead.rank}</span>
      </div>

      {/* Contact */}
      <div className="bg-zinc-800/50 rounded-lg px-3 py-2 border border-white/[0.05]">
        <p className="text-zinc-300 text-[11px] font-semibold leading-tight">{lead.contact.name || '—'}</p>
        <p className="text-zinc-600 text-[10px] mt-0.5 line-clamp-1">{lead.contact.title}</p>
        <div className="flex gap-3 mt-1.5">
          {lead.contact.email && (
            <span className={`flex items-center gap-0.5 text-[10px] ${CONF_STYLE[lead.contact.emailConf] ?? 'text-zinc-500'}`}>
              <Mail className="w-2.5 h-2.5" /> {lead.contact.emailConf} confidence
            </span>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-1.5">
        <div className="bg-zinc-800/40 rounded-lg px-2 py-1.5">
          <p className="text-zinc-200 text-xs font-mono font-semibold">{lead.revenue}</p>
          <p className="text-zinc-600 text-[10px] mt-0.5">Revenue</p>
        </div>
        <div className="bg-zinc-800/40 rounded-lg px-2 py-1.5">
          <p className="text-zinc-400 text-xs font-mono">{lead.city}, {lead.province.slice(0,3)}</p>
          <p className="text-zinc-600 text-[10px] mt-0.5">Location</p>
        </div>
      </div>

      {/* Signal */}
      <p className="text-zinc-600 text-[10px] leading-relaxed line-clamp-2">▸ {lead.maSignal}</p>
    </div>
  );
}

function LeadDetail({ lead }: { lead: AutomotiveLead }) {
  const p = PRIORITY_STYLE[lead.maPriority] ?? PRIORITY_STYLE['MEDIUM'];
  const dm = lead.contact;
  const initials = dm.name.split(/\s+/).map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="p-6">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-zinc-800 border border-white/[0.07] flex-shrink-0">
          <span className="text-zinc-100 font-bold text-lg font-mono leading-none">#{lead.rank}</span>
          <span className="text-zinc-600 text-[9px] mt-0.5">rank</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`text-[10px] border px-1.5 py-0.5 rounded font-semibold ${p.badge}`}>
              {lead.maPriority}
            </span>
          </div>
          <p className="text-zinc-100 font-semibold text-base leading-tight">{lead.company}</p>
          <p className="text-zinc-500 text-xs mt-0.5">{lead.sector}</p>
          <div className="flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3 text-zinc-600" />
            <span className="text-zinc-600 text-[11px]">{lead.city}, {lead.province}</span>
          </div>
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 gap-2 mb-6">
        <div className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
          <p className="text-[10px] text-zinc-600 mb-1">Revenue Estimate</p>
          <p className="text-zinc-200 font-semibold font-mono text-sm">{lead.revenue}</p>
        </div>
        <div className="bg-zinc-800/50 rounded-lg p-3 border border-white/[0.05]">
          <p className="text-[10px] text-zinc-600 mb-1">M&A Priority</p>
          <p className={`font-semibold text-sm ${p.badge.includes('red') ? 'text-red-400' : p.badge.includes('amber') ? 'text-amber-400' : p.badge.includes('blue') ? 'text-blue-400' : 'text-zinc-400'}`}>{lead.maPriority}</p>
        </div>
      </div>

      <div className="border-t border-white/[0.05] my-6" />

      {/* Decision Maker */}
      <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">Decision Maker — Verified Contact</p>
      <div className="bg-zinc-800/40 rounded-xl p-4 border border-white/[0.07] mb-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-zinc-700 flex items-center justify-center flex-shrink-0 border border-white/[0.07]">
            <span className="text-zinc-200 font-bold text-sm">{initials || '?'}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-zinc-100 font-semibold text-base leading-tight">{dm.name || 'Not available'}</p>
            <p className="text-zinc-400 text-xs mt-0.5">{dm.title}</p>
            <p className="text-zinc-600 text-[10px] mt-0.5">{dm.contactType}</p>
          </div>
        </div>

        <div className="space-y-3">
          {/* Phone */}
          {dm.phone && (
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-emerald-900/30 flex items-center justify-center flex-shrink-0 border border-emerald-800/30">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <a href={`tel:${dm.phone.replace(/[^+\d]/g, '')}`}
                className="text-zinc-200 text-sm font-mono hover:text-emerald-400 transition-colors">
                {dm.phone}
              </a>
            </div>
          )}

          {/* Email */}
          {dm.email && (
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
                    dm.emailConf === 'High'
                      ? 'bg-emerald-900/30 text-emerald-500 border-emerald-800/30'
                      : 'bg-amber-900/30 text-amber-500 border-amber-800/30'
                  }`}>
                    {dm.emailConf} confidence
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* LinkedIn */}
          {dm.linkedin && (
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-blue-900/30 flex items-center justify-center flex-shrink-0 border border-blue-800/30">
                <Linkedin className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <a href={`https://${dm.linkedin}`} target="_blank" rel="noopener noreferrer"
                className="text-blue-400 text-sm hover:text-blue-300 transition-colors flex items-center gap-1">
                {dm.linkedin} <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/[0.05] my-6" />

      {/* M&A Signal */}
      <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">M&A Signal</p>
      <div className="flex items-start gap-2 mb-6">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
        <p className="text-zinc-300 text-sm leading-relaxed">{lead.maSignal}</p>
      </div>

      <div className="border-t border-white/[0.05] my-6" />

      {/* Acquisition Rationale */}
      <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">
        Acquisition Rationale ({lead.rationale.length} points)
      </p>
      <div className="space-y-3 mb-6">
        {lead.rationale.map((point, i) => (
          <div key={i} className="flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-400 text-[11px] leading-relaxed">{point}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-white/[0.05] my-6" />

      {/* Quick links */}
      <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-semibold mb-3">Research Links</p>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'LinkedIn Company', url: `https://www.linkedin.com/search/results/companies/?keywords=${encodeURIComponent(lead.company)}` },
          { label: 'Google News', url: `https://news.google.com/search?q=${encodeURIComponent(lead.company + ' acquisition M&A Canada')}` },
          { label: 'Hunter.io (verify email)', url: dm.email ? `https://hunter.io/verify/${dm.email}` : '' },
          { label: 'LinkedIn Contact', url: dm.linkedin ? `https://${dm.linkedin}` : `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(dm.name)}` },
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

export function AutomotiveTab({ leads }: Props) {
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [provinceFilter, setProvinceFilter] = useState('All');
  const [selected, setSelected] = useState<AutomotiveLead | null>(null);

  const provinces = useMemo(() =>
    ['All', ...Array.from(new Set(leads.map(l => l.province))).sort()], [leads]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return leads.filter(l =>
      (!search || l.company.toLowerCase().includes(q) ||
        l.sector.toLowerCase().includes(q) ||
        l.contact.name.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.maSignal.toLowerCase().includes(q)) &&
      (priorityFilter === 'All' || l.maPriority === priorityFilter) &&
      (provinceFilter === 'All' || l.province === provinceFilter)
    );
  }, [leads, search, priorityFilter, provinceFilter]);

  const critical = leads.filter(l => l.maPriority === 'CRITICAL').length;
  const high = leads.filter(l => l.maPriority === 'HIGH').length;
  const highConf = leads.filter(l => l.contact.emailConf === 'High').length;

  return (
    <div className="p-6">
      {/* Summary */}
      <div className="flex items-center gap-6 mb-6 pb-5 border-b border-white/[0.06] overflow-x-auto">
        {[
          { label: 'Total Companies', value: leads.length },
          { label: 'Critical Priority', value: critical },
          { label: 'High Priority', value: high },
          { label: 'High Email Confidence', value: highConf },
          { label: 'Country', value: '🇨🇦 Canada' },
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
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search company, contact, sector, city, signal..."
            className="w-full bg-zinc-900 border border-white/[0.07] rounded-lg pl-9 pr-3 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white/[0.15]" />
        </div>

        <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer">
          <option value="All">All Priorities</option>
          <option>CRITICAL</option>
          <option>HIGH</option>
          <option>MEDIUM-HIGH</option>
          <option>MEDIUM</option>
        </select>

        <select value={provinceFilter} onChange={e => setProvinceFilter(e.target.value)}
          className="bg-zinc-900 border border-white/[0.07] rounded-lg px-3 py-2 text-sm text-zinc-400 focus:outline-none cursor-pointer">
          {provinces.map(p => <option key={p}>{p}</option>)}
        </select>

        <span className="flex items-center text-sm text-zinc-600 px-1">{filtered.length} companies</span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {filtered.map(lead => (
          <LeadCard key={lead.rank} lead={lead} onClick={() => setSelected(lead)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-4 py-16 text-center text-zinc-700">
            <p className="text-sm">No results for the current filters</p>
          </div>
        )}
      </div>

      <DetailModal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.company} — #${selected.rank}` : ''}
      >
        {selected && <LeadDetail lead={selected} />}
      </DetailModal>
    </div>
  );
}
