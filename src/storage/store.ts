import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Articulo, Cuota, Nota, Participante } from '../types';
import { normalizeArticulo, normalizeCuota } from './migrate';
import { STORAGE_KEYS } from './keys';

async function readJson<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export function newId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const articulosStore = {
  getAll: async (): Promise<Articulo[]> => {
    const raw = await readJson<Record<string, unknown>[]>(STORAGE_KEYS.articulos, []);
    return raw.map(normalizeArticulo);
  },
  saveAll: (items: Articulo[]) => writeJson(STORAGE_KEYS.articulos, items),
};

export const participantesStore = {
  getAll: () => readJson<Participante[]>(STORAGE_KEYS.participantes, []),
  saveAll: (items: Participante[]) => writeJson(STORAGE_KEYS.participantes, items),
};

export const cuotasStore = {
  getAll: async (): Promise<Cuota[]> => {
    const raw = await readJson<Record<string, unknown>[]>(STORAGE_KEYS.cuotas, []);
    return raw.map(normalizeCuota);
  },
  saveAll: (items: Cuota[]) => writeJson(STORAGE_KEYS.cuotas, items),
};

export const notasStore = {
  getAll: () => readJson<Nota[]>(STORAGE_KEYS.notas, []),
  saveAll: (items: Nota[]) => writeJson(STORAGE_KEYS.notas, items),
};
