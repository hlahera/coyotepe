import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BrandHeader } from '../../src/components/BrandHeader';
import { Card } from '../../src/components/Card';
import { PageShell } from '../../src/components/PageShell';
import { Screen } from '../../src/components/Screen';
import { SectionTitle } from '../../src/components/SectionTitle';
import { articulosStore, cuotasStore } from '../../src/storage/store';
import { mesAnioActual, mesAnioLabel } from '../../src/utils/dates';
import { formatMonto } from '../../src/utils/money';
import { colors, radius, spacing, typography } from '../../src/theme';

export default function InicioScreen() {
  const router = useRouter();
  const [totalArticulos, setTotalArticulos] = useState(0);
  const [totalRecaudado, setTotalRecaudado] = useState(0);
  const [conAporte, setConAporte] = useState(0);
  const { mes, anio } = mesAnioActual();

  const cargar = useCallback(async () => {
    const [articulos, cuotas] = await Promise.all([
      articulosStore.getAll(),
      cuotasStore.getAll(),
    ]);
    const delMes = cuotas.filter(
      (c) => c.mes === mes && c.anio === anio && c.monto > 0
    );
    setTotalArticulos(articulos.length);
    setTotalRecaudado(delMes.reduce((s, c) => s + c.monto, 0));
    setConAporte(delMes.length);
  }, [mes, anio]);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  return (
    <PageShell header={<BrandHeader title="Inicio" subtitle="Panel del grupo" />}>
      <Screen scroll>
        <SectionTitle title="Resumen" hint={mesAnioLabel(mes, anio)} />

        <Card accent="navy" onPress={() => router.push('/articulos')} style={styles.statCard}>
          <View style={styles.statRow}>
            <View style={[styles.iconWrap, styles.iconNavy]}>
              <Ionicons name="grid" size={22} color={colors.navy} />
            </View>
            <View style={styles.statInfo}>
              <Text style={styles.statTitle}>Equipo de senderismo</Text>
              <Text style={styles.statValue}>{totalArticulos}</Text>
              <Text style={styles.statHint}>artículos registrados</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </View>
        </Card>

        <Card accent="red" onPress={() => router.push('/cuotas')} style={styles.statCard}>
          <View style={styles.statRow}>
            <View style={[styles.iconWrap, styles.iconRed]}>
              <Ionicons name="wallet" size={22} color={colors.red} />
            </View>
            <View style={styles.statInfo}>
              <Text style={styles.statTitle}>Recaudado del mes</Text>
              <Text style={[styles.statValue, styles.statValueMoney]}>
                {formatMonto(totalRecaudado)}
              </Text>
              <Text style={styles.statHint}>
                {conAporte} aporte{conAporte === 1 ? '' : 's'} este mes
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </View>
        </Card>

        <SectionTitle title="Para hoy" />
        <Pressable
          style={({ pressed }) => [styles.consejoCard, pressed && styles.pressed]}
          onPress={() => router.push('/consejo-diario')}
        >
          <View style={styles.consejoInner}>
            <View style={styles.consejoIcon}>
              <Ionicons name="trail-sign" size={24} color={colors.green} />
            </View>
            <View style={styles.consejoText}>
              <Text style={styles.consejoTitle}>Consejo del día</Text>
              <Text style={styles.consejoHint}>Tip de senderismo · no se repite</Text>
            </View>
            <Ionicons name="arrow-forward-circle" size={28} color={colors.navy} />
          </View>
        </Pressable>
      </Screen>
    </PageShell>
  );
}

const styles = StyleSheet.create({
  statCard: { marginBottom: spacing.md },
  statRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconNavy: { backgroundColor: colors.primaryMuted },
  iconRed: { backgroundColor: colors.accentMuted },
  statInfo: { flex: 1 },
  statTitle: { ...typography.caption, color: colors.textMuted, textTransform: 'none' },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.navy,
    marginTop: 4,
    letterSpacing: -0.5,
  },
  statValueMoney: { fontSize: 24, color: colors.red },
  statHint: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  consejoCard: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.successBg,
  },
  consejoInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  consejoIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  consejoText: { flex: 1 },
  consejoTitle: { ...typography.titleSm, color: colors.navy },
  consejoHint: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  pressed: { opacity: 0.94 },
});
