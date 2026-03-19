export interface PrivateLead {
  id: number;
  ranking: number;
  empresa: string;
  sector: string;
  dueno: string;
  titulo: string;
  phones: string[];
  whatsapp: string;
  whatsappClean: string;
  whatsappWhich: string;
  ciudad: string;
  estado: string;
  direccion: string;
  anioFundacion: number;
}

export interface DigitalFootprint {
  secForm4: string;
  earningsCall: string;
  linkedin: string;
}

export interface PublicLead {
  ticker: string;
  nombre: string;
  sector: string;
  industria: string;
  pais: string;
  estado: string;
  ciudad: string;
  ceo: string;
  cfo: string;
  empleados: number | null;
  website: string;
  marketCap: number;
  ev: number | null;
  revenue: number;
  ebitda: number | null;
  netIncome: number | null;
  fcf: number | null;
  revGrowth: number | null;
  ebitdaMargin: number | null;
  grossMargin: number | null;
  profitMargin: number | null;
  debtToEquity: number | null;
  currentRatio: number | null;
  evToRevenue: number | null;
  beta: number | null;
  totalDebt: number | null;
  totalCash: number | null;
  score: number;
  signals: string[];
  digitalFootprint: DigitalFootprint;
}

export type CRMStatus =
  | 'sin_contactar'
  | 'mensaje_enviado'
  | 'contesto'
  | 'no_contesto'
  | 'reunion_agendada';

export interface CRMEntry {
  status: CRMStatus;
  notes: string;
  updatedAt: string;
}

export interface MusicExec {
  nombre: string;
  titulo: string;
}

export interface MusicCatalogLead {
  id: number;
  nombre: string;
  entidadLegal: 'LLC' | 'Corp' | 'Inc' | 'LP' | 'LLP' | 'Ltd';
  jurisdiccion: string;
  ciudad: string;
  website: string;
  tipoFondo: 'PE Fund' | 'Music Publisher' | 'Royalty Fund' | 'Indie Label' | 'Family Office' | 'Strategic Buyer';
  catalogValueMin: number;
  catalogValueMax: number;
  estadoActividad: 'Activo Comprador' | 'Hold Estratégico' | 'En Fundraising';
  ejecutivos: MusicExec[];
  adquisicionesNotables: string[];
  secEdgarUrl: string;
  copyrightOfficeUrl: string;
  notas: string;
  backedBy?: string;
}

export interface GlobalDecisionMaker {
  nombre: string;
  titulo: string;
  email: string;
  emailFuente: 'IR pública' | 'Sitio web' | 'Formato verificado' | 'LinkedIn';
  phone: string;
  phoneFuente: 'IR/Website' | 'Directorio público' | 'Sitio web oficial';
  linkedin: string;
}

export interface GlobalAcquisitionTarget {
  id: number;
  ranking: number;
  empresa: string;
  ticker?: string;
  sector: string;
  industria: string;
  pais: 'USA' | 'Canadá' | 'Europa';
  region: string;
  ciudad: string;
  website: string;
  anioFundacion: number;
  empleados: number;
  revenue: number;      // millones USD
  ebitda: number | null; // millones USD
  tipoEmpresa: 'Pública' | 'Privada' | 'PE-Backed';
  tomadorDecision: GlobalDecisionMaker;
  signals: string[];
  razonAdquisicion: string;
  compradores: string[];
  score: number; // 0-100
}

export interface MAEvent {
  id: number;
  nombre: string;
  tipo: 'FBBA' | 'Exit Planning' | 'Industry' | 'M&A Summit' | 'Finance';
  fecha: string;
  fechaFin?: string;
  ciudad: string;
  estado: string;
  venue: string;
  descripcion: string;
  url: string;
  destacado: boolean;
  tags: string[];
}
