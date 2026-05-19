import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CategoriaArticulo } from '../types';
import { CATEGORIAS_ARTICULO } from '../constants/categorias';
import { colors, radius, spacing } from '../theme';

type Props = {
  label: string;
  value: CategoriaArticulo;
  onChange: (value: CategoriaArticulo) => void;
};

export function CategoriaSelect({ label, value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.grid}>
        {CATEGORIAS_ARTICULO.map((cat) => {
          const selected = value === cat.value;
          return (
            <Pressable
              key={cat.value}
              style={[styles.item, selected && styles.itemSelected]}
              onPress={() => onChange(cat.value)}
            >
              <Text style={styles.icon}>{cat.icon}</Text>
              <Text style={[styles.itemText, selected && styles.itemTextSelected]}>
                {cat.label}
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  item: {
    width: '31%',
    minWidth: 100,
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  itemSelected: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.navy,
  },
  icon: { fontSize: 22, marginBottom: 2 },
  itemText: { fontSize: 12, fontWeight: '600', color: colors.textMuted, textAlign: 'center' },
  itemTextSelected: { color: colors.navy },
});
