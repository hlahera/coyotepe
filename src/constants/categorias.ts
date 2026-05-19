import type { CategoriaArticulo } from '../types';

export const FILTRO_TODAS = 'todas' as const;
export type FiltroCategoria = typeof FILTRO_TODAS | CategoriaArticulo;

export const CATEGORIAS_ARTICULO: {
  value: CategoriaArticulo;
  label: string;
  icon: string;
}[] = [
  { value: 'tiendas', label: 'Tiendas', icon: '⛺' },
  { value: 'luminaria', label: 'Luminaria', icon: '🔦' },
  { value: 'botas', label: 'Botas', icon: '🥾' },
  { value: 'camara', label: 'Cámara', icon: '📷' },
  { value: 'mochilas', label: 'Mochilas', icon: '🎒' },
  { value: 'ropa', label: 'Ropa', icon: '🧥' },
  { value: 'cocina', label: 'Cocina', icon: '🍳' },
  { value: 'botiquin', label: 'Botiquín', icon: '🩹' },
  { value: 'navegacion', label: 'Navegación', icon: '🧭' },
  { value: 'otros', label: 'Otros', icon: '📦' },
];

export function labelCategoria(cat: CategoriaArticulo): string {
  return CATEGORIAS_ARTICULO.find((c) => c.value === cat)?.label ?? cat;
}

export function iconoCategoria(cat: CategoriaArticulo): string {
  return CATEGORIAS_ARTICULO.find((c) => c.value === cat)?.icon ?? '📦';
}
