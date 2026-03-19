export interface AutomotiveContact {
  name: string;
  title: string;
  phone: string;
  email: string;
  emailConf: string; // 'High' | 'Medium' | 'Low'
  linkedin: string;
  contactType: string;
}

export interface AutomotiveLead {
  rank: number;
  company: string;
  city: string;
  province: string;
  sector: string;
  revenue: string;
  maPriority: string; // 'CRITICAL' | 'HIGH' | 'MEDIUM-HIGH' | 'MEDIUM'
  maSignal: string;
  rationale: string[];
  contact: AutomotiveContact;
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
  revenue: number;
  ebitda: number | null;
  tipoEmpresa: 'Pública' | 'Privada' | 'PE-Backed';
  tomadorDecision: GlobalDecisionMaker;
  signals: string[];
  razonAdquisicion: string;
  compradores: string[];
  score: number;
}
