import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { FiltroCategoria } from '../constants/categorias';
import { CATEGORIAS_ARTICULO, FILTRO_TODAS } from '../constants/categorias';
import { colors, radius, shadow, spacing } from '../theme';

type Props = {
  value: FiltroCategoria;
  onChange: (value: FiltroCategoria) => void;
};

const OPCIONES: { value: FiltroCategoria; label: string }[] = [
  { value: FILTRO_TODAS, label: 'Todas' },
  ...CATEGORIAS_ARTICULO.map((c) => ({ value: c.value, label: c.label })),
];

export function FilterChips({ value, onChange }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={styles.scroll}
    >
      {OPCIONES.map((opt) => {
        const selected = value === opt.value;
        return (
          <Pressable
            key={opt.value}
            style={[styles.chip, selected && styles.chipSelected]}
            onPress={() => onChange(opt.value)}
          >
            <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  row: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipSelected: {
    backgroundColor: colors.navy,
    borderColor: colors.navy,
    ...shadow.soft,
  },
  chipText: { fontSize: 14, fontWeight: '600', color: colors.textMuted },
  chipTextSelected: { color: colors.textOnDark },
});
