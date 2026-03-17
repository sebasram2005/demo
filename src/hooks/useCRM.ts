import { useState, useCallback } from 'react';
import type { CRMEntry, CRMStatus } from '../types';

const STORAGE_KEY = 'ma_tracker_crm_v1';

function loadCRM(): Record<number, CRMEntry> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCRM(data: Record<number, CRMEntry>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useCRM() {
  const [crm, setCRM] = useState<Record<number, CRMEntry>>(loadCRM);

  const updateStatus = useCallback((id: number, status: CRMStatus) => {
    setCRM(prev => {
      const next = {
        ...prev,
        [id]: {
          status,
          notes: prev[id]?.notes ?? '',
          updatedAt: new Date().toISOString(),
        },
      };
      saveCRM(next);
      return next;
    });
  }, []);

  const updateNotes = useCallback((id: number, notes: string) => {
    setCRM(prev => {
      const next = {
        ...prev,
        [id]: {
          status: prev[id]?.status ?? 'sin_contactar',
          notes,
          updatedAt: new Date().toISOString(),
        },
      };
      saveCRM(next);
      return next;
    });
  }, []);

  const getEntry = useCallback(
    (id: number): CRMEntry => ({
      status: crm[id]?.status ?? 'sin_contactar',
      notes: crm[id]?.notes ?? '',
      updatedAt: crm[id]?.updatedAt ?? '',
    }),
    [crm]
  );

  const stats = {
    total: 50,
    sin_contactar: 50 - Object.values(crm).filter(e => e.status !== 'sin_contactar').length,
    mensaje_enviado: Object.values(crm).filter(e => e.status === 'mensaje_enviado').length,
    contesto: Object.values(crm).filter(e => e.status === 'contesto').length,
    no_contesto: Object.values(crm).filter(e => e.status === 'no_contesto').length,
    reunion_agendada: Object.values(crm).filter(e => e.status === 'reunion_agendada').length,
  };

  return { crm, updateStatus, updateNotes, getEntry, stats };
}
