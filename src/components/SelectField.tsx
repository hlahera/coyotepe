import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { EstadoEquipo } from '../types';
import { ESTADOS_EQUIPO } from '../constants/equipo';
import { colors, radius, spacing } from '../theme';

type Props = {
  label: string;
  value: EstadoEquipo;
  onChange: (value: EstadoEquipo) => void;
};

export function SelectField({ label, value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.options}>
        {ESTADOS_EQUIPO.map((opt) => {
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
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipSelected: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.navy,
  },
  chipText: { fontSize: 13, fontWeight: '500', color: colors.textMuted },
  chipTextSelected: { color: colors.navy, fontWeight: '700' },
});
