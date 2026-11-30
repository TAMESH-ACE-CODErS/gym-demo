import { gymConfig, whatsappLink } from '../config/gymConfig';

export interface LeadPayload {
  id: string;
  gym_name: string;
  lead_name: string;
  whatsapp_phone: string;
  fitness_goal: string;
  preferred_batch: string;
  interested_plan: string;
  bmi_summary: string;
  source: string;
}

export interface LeadResult {
  ok: boolean;
  mode: 'sheet' | 'demo';
  message?: string;
}

const STORAGE_KEY = 'apex-trial-leads';

function cacheLocally(lead: LeadPayload) {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as LeadPayload[];
    localStorage.setItem(STORAGE_KEY, JSON.stringify([lead, ...existing].slice(0, 50)));
  } catch {
    /* storage is best-effort only */
  }
}

/** Fire-and-forget style submit. Never blocks the UI or rejects. */
export async function submitLead(lead: LedPayloadLike): Promise<LeadResult> {
  const payload: LeadPayload = { ...lead, gym_name: gymConfig.gymName };
  cacheLocally(payload);

  const endpoint = import.meta.env.VITE_SHEET_API_URL?.trim();
  if (!endpoint) {
    // Demo mode: the funnel still works without a configured backend.
    await new Promise((resolve) => setTimeout(resolve, 650));
    return { ok: true, mode: 'demo', message: 'Saved locally (demo mode).' };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      // text/plain avoids a CORS preflight on Google Apps Script web apps.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return { ok: true, mode: 'sheet' };
  } catch {
    return { ok: false, mode: 'sheet', message: 'Could not reach the sheet — lead cached locally.' };
  }
}

type LedPayloadLike = Omit<LeadPayload, 'gym_name'> & { gym_name?: string };

export function buildTrialMessage(lead: Pick<LeadPayload, 'lead_name' | 'fitness_goal' | 'preferred_batch' | 'interested_plan' | 'whatsapp_phone'>): string {
  return [
    `🔥 FREE 1-DAY TRIAL PASS — ${gymConfig.gymName}`,
    '',
    `Name: ${lead.lead_name}`,
    `Phone: ${lead.whatsapp_phone}`,
    `Goal: ${lead.fitness_goal}`,
    `Preferred batch: ${lead.preferred_batch}`,
    `Interested plan: ${lead.interested_plan}`,
    '',
    `Location: ${gymConfig.address}`,
    `Timings: ${gymConfig.timings}`,
    '',
    'Please confirm my trial slot. I am ready to start.',
  ].join('\n');
}

export function openWhatsApp(message: string, number?: string) {
  const url = whatsappLink(message, number);
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function newLeadId(): string {
  return `LD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}
