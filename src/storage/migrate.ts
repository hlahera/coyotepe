import type { Articulo, CategoriaArticulo, Cuota, EstadoEquipo } from '../types';

const ESTADOS_VALIDOS: EstadoEquipo[] = [
  'excelente',
  'bueno',
  'regular',
  'reparacion',
  'fuera_servicio',
];

const CATEGORIAS_VALIDAS: CategoriaArticulo[] = [
  'tiendas',
  'luminaria',
  'botas',
  'camara',
  'mochilas',
  'ropa',
  'cocina',
  'botiquin',
  'navegacion',
  'otros',
];

export function normalizeArticulo(raw: Record<string, unknown>): Articulo {
  const estado = raw.estado as EstadoEquipo;
  const categoria = raw.categoria as CategoriaArticulo;
  return {
    id: String(raw.id),
    nombre: String(raw.nombre ?? ''),
    cantidad: typeof raw.cantidad === 'number' ? raw.cantidad : 1,
    categoria: CATEGORIAS_VALIDAS.includes(categoria) ? categoria : 'otros',
    marca: String(raw.marca ?? ''),
    donadoPor: String(raw.donadoPor ?? ''),
    estado: ESTADOS_VALIDOS.includes(estado) ? estado : 'bueno',
    anioAdquisicion: String(raw.anioAdquisicion ?? ''),
    notas: String(raw.notas ?? ''),
    creadoEn: String(raw.creadoEn ?? new Date().toISOString()),
  };
}

export function normalizeCuota(raw: Record<string, unknown>): Cuota {
  const legacyPagado = Boolean(raw.pagado);
  const montoRaw = typeof raw.monto === 'number' ? raw.monto : 0;
  const monto = legacyPagado && montoRaw <= 0 ? 0 : montoRaw;

  return {
    id: String(raw.id),
    participanteId: String(raw.participanteId),
    mes: Number(raw.mes),
    anio: Number(raw.anio),
    monto,
    notas: String(raw.notas ?? ''),
    actualizadoEn: String(
      raw.actualizadoEn ?? raw.pagadoEn ?? new Date().toISOString()
    ),
  };
}
