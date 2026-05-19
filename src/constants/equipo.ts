import type { EstadoEquipo } from '../types';

export const ESTADOS_EQUIPO: { value: EstadoEquipo; label: string }[] = [
  { value: 'excelente', label: 'Excelente' },
  { value: 'bueno', label: 'Bueno' },
  { value: 'regular', label: 'Regular' },
  { value: 'reparacion', label: 'Necesita reparación' },
  { value: 'fuera_servicio', label: 'Fuera de servicio' },
];

export function labelEstado(estado: EstadoEquipo): string {
  return ESTADOS_EQUIPO.find((e) => e.value === estado)?.label ?? estado;
}
