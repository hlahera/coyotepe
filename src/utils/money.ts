export function parseMonto(texto: string): number | null {
  const limpio = texto.trim().replace(/[^\d.,]/g, '').replace(',', '.');
  if (!limpio) return null;
  const valor = parseFloat(limpio);
  if (!Number.isFinite(valor) || valor < 0) return null;
  return Math.round(valor * 100) / 100;
}

export function formatMonto(monto: number): string {
  return `$${monto.toLocaleString('es-MX', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}
