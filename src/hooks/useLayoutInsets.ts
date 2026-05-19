import { useSafeAreaInsets } from 'react-native-safe-area-context';

/** Espacio inferior: barra de pestañas flotante + área segura */
export function useTabBarPadding(extra = 16): number {
  const insets = useSafeAreaInsets();
  return 72 + insets.bottom + extra;
}

export function useSafeTopPadding(extra = 0): number {
  const insets = useSafeAreaInsets();
  return insets.top + extra;
}
