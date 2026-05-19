import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type Props = {
  title: string;
  hint?: string;
};

export function SectionTitle({ title, hint }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md, marginTop: spacing.xs },
  title: { ...typography.overline, color: colors.textMuted },
  hint: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
});
