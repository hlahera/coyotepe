import AsyncStorage from '@react-native-async-storage/async-storage';
import { CONSEJOS_SENDERISMO } from '../content/consejos';
import { STORAGE_KEYS } from './keys';

type EstadoConsejo = {
  fecha: string;
  indice: number;
  usados: number[];
};

function hoyISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

async function leerEstado(): Promise<EstadoConsejo | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.consejoDiario);
    return raw ? (JSON.parse(raw) as EstadoConsejo) : null;
  } catch {
    return null;
  }
}

async function guardarEstado(estado: EstadoConsejo): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.consejoDiario, JSON.stringify(estado));
}

function elegirIndice(usados: number[]): number {
  const total = CONSEJOS_SENDERISMO.length;
  let disponibles = CONSEJOS_SENDERISMO.map((_, i) => i).filter((i) => !usados.includes(i));

  if (disponibles.length === 0) {
    disponibles = CONSEJOS_SENDERISMO.map((_, i) => i);
    usados = [];
  }

  const indice = disponibles[Math.floor(Math.random() * disponibles.length)];
  return indice;
}

export type ConsejoDelDia = {
  texto: string;
  fecha: string;
  numero: number;
  total: number;
  reinicioCiclo: boolean;
};

export async function obtenerConsejoDelDia(): Promise<ConsejoDelDia> {
  const hoy = hoyISO();
  const estado = await leerEstado();
  const total = CONSEJOS_SENDERISMO.length;

  if (estado?.fecha === hoy && estado.indice >= 0 && estado.indice < total) {
    return {
      texto: CONSEJOS_SENDERISMO[estado.indice],
      fecha: hoy,
      numero: estado.usados.length,
      total,
      reinicioCiclo: false,
    };
  }

  let usados = estado?.usados ?? [];
  const reinicioCiclo = usados.length >= total;
  if (reinicioCiclo) usados = [];

  const indice = elegirIndice(usados);
  const nuevosUsados = usados.includes(indice) ? usados : [...usados, indice];

  await guardarEstado({ fecha: hoy, indice, usados: nuevosUsados });

  return {
    texto: CONSEJOS_SENDERISMO[indice],
    fecha: hoy,
    numero: nuevosUsados.length,
    total,
    reinicioCiclo: reinicioCiclo && nuevosUsados.length === 1,
  };
}
