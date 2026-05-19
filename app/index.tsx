import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../src/components/Button';
import { SENDERISMO_INFO } from '../src/content/senderismo';
import { colors, gradients, radius, shadow, spacing, typography } from '../src/theme';

export default function BienvenidaScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[...gradients.header]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={[styles.hero, { paddingTop: insets.top + spacing.xl }]}
      >
        <View style={styles.heroDecor} />
        <View style={styles.logoGlow}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.grupo}>Grupo Coyotepe</Text>
        <Text style={styles.lema}>{SENDERISMO_INFO.lema}</Text>
        <View style={styles.heroLine} />
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.infoCard}>
          <View style={styles.infoTop}>
            <View style={styles.infoBadge}>
              <Text style={styles.infoBadgeText}>⛰ Senderismo</Text>
            </View>
            <Text style={styles.infoTitle}>{SENDERISMO_INFO.titulo}</Text>
            <Text style={styles.infoSub}>
              Información importante para el grupo antes de cada salida.
            </Text>
          </View>

          {SENDERISMO_INFO.puntos.map((punto, i) => (
            <View key={i} style={styles.puntoRow}>
              <LinearGradient
                colors={[colors.navyMid, colors.navy]}
                style={styles.bullet}
              >
                <Text style={styles.bulletText}>{i + 1}</Text>
              </LinearGradient>
              <Text style={styles.puntoText}>{punto}</Text>
            </View>
          ))}
        </View>

        <Button
          label="Entrar a la app"
          onPress={() => router.replace('/(tabs)')}
          style={styles.btn}
        />
        <Text style={styles.footer}>Gestión de equipo, cuotas y apuntes</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  hero: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl + 8,
    borderBottomLeftRadius: radius.xxl,
    borderBottomRightRadius: radius.xxl,
    overflow: 'hidden',
  },
  heroDecor: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: -60,
    right: -50,
  },
  logoGlow: {
    width: 148,
    height: 148,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.sm,
    marginBottom: spacing.lg,
    ...shadow.card,
  },
  logo: { width: '100%', height: '100%' },
  grupo: {
    ...typography.display,
    fontSize: 30,
    color: colors.textOnDark,
    textAlign: 'center',
  },
  lema: {
    marginTop: spacing.sm,
    fontSize: 13,
    fontWeight: '700',
    color: colors.sky,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  heroLine: {
    width: 48,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.redSoft,
    marginTop: spacing.lg,
    opacity: 0.9,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  infoTop: {
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  infoBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.skyMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    marginBottom: spacing.sm,
  },
  infoBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.navy,
  },
  infoTitle: { ...typography.title, color: colors.text },
  infoSub: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.xs,
    lineHeight: 20,
  },
  puntoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  bullet: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  bulletText: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textOnDark,
  },
  puntoText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 23,
    color: colors.textSecondary,
  },
  btn: { marginTop: spacing.lg },
  footer: {
    textAlign: 'center',
    fontSize: 13,
    color: colors.textMuted,
    marginTop: spacing.md,
    fontWeight: '500',
  },
});
