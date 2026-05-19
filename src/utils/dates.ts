const MESES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

export function nombreMes(mes: number): string {
  return MESES[mes - 1] ?? '';
}

export function mesAnioLabel(mes: number, anio: number): string {
  return `${nombreMes(mes)} ${anio}`;
}

export function mesAnioActual(): { mes: number; anio: number } {
  const now = new Date();
  return { mes: now.getMonth() + 1, anio: now.getFullYear() };
}

export function mesAnioAnterior(mes: number, anio: number): { mes: number; anio: number } {
  if (mes === 1) return { mes: 12, anio: anio - 1 };
  return { mes: mes - 1, anio };
}

export function mesAnioSiguiente(mes: number, anio: number): { mes: number; anio: number } {
  if (mes === 12) return { mes: 1, anio: anio + 1 };
  return { mes: mes + 1, anio };
}
