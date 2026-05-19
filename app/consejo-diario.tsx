import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../src/components/Button';
import { obtenerConsejoDelDia, type ConsejoDelDia } from '../src/storage/consejoDiario';
import { colors, gradients, radius, shadow, spacing, typography } from '../src/theme';

function formatFecha(fechaISO: string): string {
  const [y, m, d] = fechaISO.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export default function ConsejoDiarioScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [cargando, setCargando] = useState(true);
  const [consejo, setConsejo] = useState<ConsejoDelDia | null>(null);

  useEffect(() => {
    obtenerConsejoDelDia()
      .then(setConsejo)
      .finally(() => setCargando(false));
  }, []);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <LinearGradient colors={[...gradients.header]} style={styles.header}>
        <Text style={styles.headerTitle}>Consejo del día</Text>
        {consejo ? (
          <Text style={styles.headerDate}>{formatFecha(consejo.fecha)}</Text>
        ) : null}
      </LinearGradient>

      <View style={[styles.body, { paddingBottom: insets.bottom + spacing.lg }]}>
        {cargando ? (
          <ActivityIndicator size="large" color={colors.navy} style={styles.loader} />
        ) : consejo ? (
          <>
            <View style={styles.card}>
              <Text style={styles.quoteMark}>“</Text>
              <Text style={styles.texto}>{consejo.texto}</Text>
            </View>
            <Text style={styles.progreso}>
              {consejo.numero} de {consejo.total} del ciclo
              {consejo.reinicioCiclo ? ' · Nuevo ciclo' : ''}
            </Text>
            <Text style={styles.nota}>
              El consejo de hoy no cambia hasta mañana. Cada día es uno distinto.
            </Text>
            <Button label="Listo" onPress={() => router.back()} />
          </>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
  },
  headerTitle: { ...typography.title, color: colors.textOnDark },
  headerDate: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
    textTransform: 'capitalize',
  },
  body: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    marginTop: -spacing.sm,
  },
  loader: { marginTop: spacing.xxl },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderLeftColor: colors.green,
    ...shadow.card,
  },
  quoteMark: {
    fontSize: 48,
    lineHeight: 48,
    color: colors.sky,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  texto: {
    fontSize: 18,
    lineHeight: 28,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  progreso: {
    marginTop: spacing.lg,
    fontSize: 14,
    fontWeight: '700',
    color: colors.navy,
    textAlign: 'center',
  },
  nota: {
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
