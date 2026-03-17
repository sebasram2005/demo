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
