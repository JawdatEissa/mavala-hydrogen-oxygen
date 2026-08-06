const DEFAULT_CAD_PER_EUR = 1.45;

function readEnvNumber(key) {
  try {
    const viteEnv = import.meta.env?.[key];
    const n = Number(viteEnv);
    if (Number.isFinite(n) && n > 0) return n;
  } catch {
    // ignore
  }
  try {
    const nodeEnv = process.env?.[key];
    const n = Number(nodeEnv);
    if (Number.isFinite(n) && n > 0) return n;
  } catch {
    // ignore
  }
  return null;
}

export function getCadPerEur() {
  return (
    readEnvNumber('VITE_CAD_PER_EUR') ??
    readEnvNumber('CAD_PER_EUR') ??
    DEFAULT_CAD_PER_EUR
  );
}

export function parsePrice(raw) {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  const hasFrom = lower.startsWith('from ');
  const withoutFrom = hasFrom ? trimmed.slice(5).trim() : trimmed;
  const currency = /€|\beur\b/i.test(withoutFrom)
    ? 'EUR'
    : /\bca\$|\bcad\b/i.test(withoutFrom) || /\$/.test(withoutFrom)
      ? 'CAD'
      : 'UNKNOWN';
  const match = withoutFrom.match(/(\d+(?:[.,]\d+)?)/);
  if (!match) return null;
  const numeric = match[1].replace(',', '.');
  const amount = Number(numeric);
  if (!Number.isFinite(amount)) return null;
  return {
    amount,
    currency,
    prefix: hasFrom ? 'from' : undefined,
  };
}

export function formatCad(amount) {
  return `CA$${amount.toFixed(2)}`;
}

export function formatPriceToCad(raw) {
  const parsed = parsePrice(raw);
  if (!parsed) return '';
  let cadAmount = parsed.amount;
  if (parsed.currency === 'EUR') {
    cadAmount = parsed.amount * getCadPerEur();
  }
  const formatted = formatCad(cadAmount);
  return parsed.prefix ? `from ${formatted}` : formatted;
}
