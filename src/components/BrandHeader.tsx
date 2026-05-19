import { LinearGradient } from 'expo-linear-gradient';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useSafeTopPadding } from '../hooks/useLayoutInsets';
import { colors, gradients, radius, shadow, spacing, typography } from '../theme';

type Props = {
  title: string;
  subtitle?: string;
  compact?: boolean;
};

export function BrandHeader({ title, subtitle, compact }: Props) {
  const topPad = useSafeTopPadding(spacing.md);
  const logoSize = compact ? 52 : 60;

  return (
    <LinearGradient
      colors={[...gradients.header]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.wrap, { paddingTop: topPad }]}
    >
      <View style={styles.decor} />
      <View style={styles.decor2} />
      <View style={styles.row}>
        <View style={[styles.logoRing, { width: logoSize, height: logoSize }]}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <View style={styles.textBlock}>
          <Text style={styles.overline}>Grupo Coyotepe</Text>
          <Text style={[styles.title, compact && styles.titleCompact]}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: radius.xxl,
    borderBottomRightRadius: radius.xxl,
    overflow: 'hidden',
  },
  decor: {
    position: 'absolute',
    right: -30,
    top: 10,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  decor2: {
    position: 'absolute',
    left: -20,
    bottom: -30,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  logoRing: {
    borderRadius: radius.lg,
    backgroundColor: 'rgba(255,255,255,0.96)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    ...shadow.soft,
  },
  logo: { width: '88%', height: '88%' },
  textBlock: { flex: 1 },
  overline: {
    ...typography.overline,
    color: colors.sky,
    marginBottom: 4,
  },
  title: { ...typography.hero, color: colors.textOnDark, fontSize: 24 },
  titleCompact: { fontSize: 21 },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
    lineHeight: 20,
  },
});
