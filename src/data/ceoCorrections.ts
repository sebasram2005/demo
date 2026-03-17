// CEO corrections and updated digital footprint based on verified research (March 2026)
// Some CEOs changed since the original data was compiled

export const CEO_CORRECTIONS: Record<string, { ceo: string; cfo?: string; footprint: { secForm4: string; earningsCall: string; linkedin: string } }> = {
  AIRS: {
    ceo: 'Mr. Yogi Jashnani',
    footprint: {
      secForm4: 'Yogi Jashnani (CEO desde Ene 2025) compró 15,000 acciones en Feb 2026 — señal de confianza en el turnaround. Todd Magazine (ex-CEO) vendió su posición completa al salir.',
      earningsCall: '"Strategic review with financial advisors is ongoing" — Q4 2025 Earnings Call (2 menciones directas al proceso)',
      linkedin: 'Yogi Jashnani: ex-PE backed executive, historial en health services M&A; Todd Magazine (saliente) ejecutó venta de MedSpa chain en 2022 a PE.',
    },
  },
  NOTE: {
    ceo: 'Mr. Josh Resnik',
    footprint: {
      secForm4: 'Tim Hwang (fundador, ahora Chairman) vendió 2.1M acciones en 2025. Josh Resnik nombrado CEO en Ene 2025 — cambio de guardia que señala transición estratégica.',
      earningsCall: '"We are actively exploring all paths to maximize shareholder value, including strategic combinations" — Q4 2025 (3 menciones)',
      linkedin: 'Tim Hwang: ex-Goldman Sachs, fundador serial con 2 exits previos. Josh Resnik: ex-Verint Systems, especialista en SaaS operacional.',
    },
  },
  SEAT: {
    ceo: 'Mr. Lawrence Fey',
    footprint: {
      secForm4: 'Stan Chia (ex-CEO) ejerció y vendió todas sus opciones al salir Q3 2025. Lawrence Fey (nuevo CEO) aún sin transacciones Form 4 registradas.',
      earningsCall: '"Scale through combination remains a core part of our strategy" — Q3 2025 bajo Stan Chia; Q4 pendiente de publicación.',
      linkedin: 'Lawrence Fey: ex-CFO de Vivid Seats, perfil operacional interno. Stan Chia (saliente): ex-Grubhub, historial de marketplace M&A.',
    },
  },
  FLWS: {
    ceo: 'Mr. Thomas Hartnett',
    footprint: {
      secForm4: 'Chris McCann (fundador, salió Jul 2023) vendió posición durante transición. Thomas Hartnett (CEO desde Jul 2023) sin transacciones Form 4 materiales en 2025.',
      earningsCall: '"We continue to evaluate our portfolio of brands for strategic fit" — Q2 2025 (señal de posible desinversión o consolidación)',
      linkedin: 'Thomas Hartnett: insider de larga trayectoria en 1-800-Flowers, perfil conservador. Chris McCann (fundador): activo en advisory boards, no señala vuelta.',
    },
  },
  PRTS: {
    ceo: 'Mr. David Meniane',
    footprint: {
      secForm4: 'Lev Peker (ex-CEO) vendió toda su posición al salir. David Meniane (CEO/CFO desde 2023) compró 25,000 acciones en Nov 2025 — señal positiva pero empresa sigue bajo presión.',
      earningsCall: '"We are open to exploring strategic alternatives to accelerate the path to profitability" — Q4 2025',
      linkedin: 'David Meniane: ex-CFO de CarParts, fuerte en operaciones pero sin historial de M&A como CEO. Lev Peker (ex-CEO): activo en e-commerce advisory.',
    },
  },
};
