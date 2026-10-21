const numberFormatter = new Intl.NumberFormat("pt-BR");

export function formatNumber(value: number | string | null | undefined) {
  const parsed = Number(value ?? 0);
  return numberFormatter.format(Number.isFinite(parsed) ? parsed : 0);
}

export function formatDecimal(value: number | string | null | undefined, digits = 1) {
  const parsed = Number(value ?? 0);
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Number.isFinite(parsed) ? parsed : 0);
}

export function formatPercent(value: number | string | null | undefined) {
  const parsed = Number(value ?? 0);
  return `${formatDecimal(Number.isFinite(parsed) ? parsed * 100 : 0, 1)}%`;
}

export function formatDuration(value: number | string | null | undefined) {
  const total = Math.max(0, Math.round(Number(value ?? 0)));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}m ${seconds.toString().padStart(2, "0")}s`;
}

export function formatGaDate(value: string) {
  if (!/^\d{8}$/.test(value)) return value;

  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(4, 6));
  const day = Number(value.slice(6, 8));
  const date = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    timeZone: "UTC",
  }).format(date);
}

export function formatDateTime(value: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(value);
}
