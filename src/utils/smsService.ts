export interface SmsConfig {
  enabled: boolean;
  gatewayUrl: string; // e.g., http://192.168.1.5:8082
  apiKey: string;
}

const SMS_CONFIG_KEY = 'brahmani_sms_config';

export function getSmsConfig(): SmsConfig {
  try {
    const raw = localStorage.getItem(SMS_CONFIG_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { enabled: false, gatewayUrl: '', apiKey: '' };
}

export function saveSmsConfig(config: SmsConfig): void {
  localStorage.setItem(SMS_CONFIG_KEY, JSON.stringify(config));
}

export async function sendMilkEntrySms(
  phone: string,
  message: string
): Promise<{ ok: boolean; error?: string }> {
  const config = getSmsConfig();
  if (!config.enabled || !config.gatewayUrl.trim()) {
    return { ok: false, error: 'SMS disabled or Gateway URL missing' };
  }

  let cleanPhone = phone.replace(/\D/g, '');
  if (cleanPhone.length === 10) {
    cleanPhone = '+91' + cleanPhone;
  } else if (cleanPhone.length === 12 && cleanPhone.startsWith('91')) {
    cleanPhone = '+' + cleanPhone;
  } else if (!cleanPhone.startsWith('+')) {
    cleanPhone = '+' + cleanPhone;
  }

  try {
    const res = await fetch(config.gatewayUrl.trim(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(config.apiKey.trim() ? { Authorization: config.apiKey.trim() } : {}),
      },
      body: JSON.stringify({
        to: cleanPhone,
        message,
      }),
    });

    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || 'Network error' };
  }
}
