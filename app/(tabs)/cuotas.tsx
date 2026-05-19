import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BrandHeader } from '../../src/components/BrandHeader';
import { Button } from '../../src/components/Button';
import { EmptyState } from '../../src/components/EmptyState';
import { Fab } from '../../src/components/Fab';
import { PageShell } from '../../src/components/PageShell';
import { Screen } from '../../src/components/Screen';
import type { Cuota, Participante } from '../../src/types';
import { cuotasStore, participantesStore } from '../../src/storage/store';
import {
  mesAnioActual,
  mesAnioAnterior,
  mesAnioLabel,
  mesAnioSiguiente,
} from '../../src/utils/dates';
import { formatMonto } from '../../src/utils/money';
import { colors, gradients, radius, shadow, spacing } from '../../src/theme';

type AporteMes = {
  cuota: Cuota;
  participante: Participante;
};

export default function CuotasScreen() {
  const router = useRouter();
  const actual = mesAnioActual();
  const [mes, setMes] = useState(actual.mes);
  const [anio, setAnio] = useState(actual.anio);
  const [aportes, setAportes] = useState<AporteMes[]>([]);

  const cargar = useCallback(async () => {
    const [participantes, cuotas] = await Promise.all([
      participantesStore.getAll(),
      cuotasStore.getAll(),
    ]);
    const mapa = new Map(participantes.map((p) => [p.id, p]));

    const delMes = cuotas
      .filter((c) => c.mes === mes && c.anio === anio && c.monto > 0)
      .map((cuota) => {
        const participante = mapa.get(cuota.participanteId);
        if (!participante || !participante.activo) return null;
        return { cuota, participante };
      })
      .filter((x): x is AporteMes => x !== null)
      .sort((a, b) =>
        a.participante.nombre.localeCompare(b.participante.nombre, 'es')
      );

    setAportes(delMes);
  }, [mes, anio]);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  const totalRecaudado = useMemo(
    () => aportes.reduce((sum, a) => sum + a.cuota.monto, 0),
    [aportes]
  );

  const abrirNuevoAporte = () => {
    router.push({
      pathname: '/cuota-form',
      params: { mes: String(mes), anio: String(anio) },
    });
  };

  const abrirEditar = (aporte: AporteMes) => {
    router.push({
      pathname: '/cuota-form',
      params: {
        mes: String(mes),
        anio: String(anio),
        participanteId: aporte.participante.id,
        participanteNombre: aporte.participante.nombre,
        cuotaId: aporte.cuota.id,
      },
    });
  };

  const quitarAporte = (aporte: AporteMes) => {
    Alert.alert(
      'Quitar aporte',
      `¿Eliminar el aporte de ${aporte.participante.nombre} en ${mesAnioLabel(mes, anio)}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const todas = await cuotasStore.getAll();
            await cuotasStore.saveAll(todas.filter((c) => c.id !== aporte.cuota.id));
            cargar();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.wrap}>
      <PageShell
        header={<BrandHeader title="Cuotas" subtitle="Aportes mensuales del grupo" compact />}
      >
      <Screen scroll>
        <View style={styles.mesNav}>
          <Pressable
            onPress={() => {
              const prev = mesAnioAnterior(mes, anio);
              setMes(prev.mes);
              setAnio(prev.anio);
            }}
            style={styles.navBtn}
          >
            <Text style={styles.navBtnText}>‹</Text>
          </Pressable>
          <Text style={styles.mesLabel}>{mesAnioLabel(mes, anio)}</Text>
          <Pressable
            onPress={() => {
              const next = mesAnioSiguiente(mes, anio);
              setMes(next.mes);
              setAnio(next.anio);
            }}
            style={styles.navBtn}
          >
            <Text style={styles.navBtnText}>›</Text>
          </Pressable>
        </View>

        <Text style={styles.mesInfo}>
          Cada mes empieza en $0. Solo aparece quien registres al ir aportando.
        </Text>

        <LinearGradient
          colors={[...gradients.header]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.totalCard}
        >
          <Text style={styles.totalLabel}>Total recaudado del mes</Text>
          <Text style={styles.totalValue}>{formatMonto(totalRecaudado)}</Text>
          <Text style={styles.totalHint}>
            {aportes.length === 0
              ? 'Sin aportes registrados aún'
              : `${aportes.length} aporte${aportes.length === 1 ? '' : 's'} registrado${aportes.length === 1 ? '' : 's'}`}
          </Text>
        </LinearGradient>

        {aportes.length === 0 ? (
          <>
            <EmptyState
              title="Mes en cero"
              hint="Cuando alguien done, toca + y registra su nombre y monto."
            />
            <Button label="Registrar primer aporte" onPress={abrirNuevoAporte} />
          </>
        ) : (
          aportes.map((aporte) => (
            <Pressable
              key={aporte.cuota.id}
              style={({ pressed }) => [styles.fila, pressed && styles.filaPressed]}
              onPress={() => abrirEditar(aporte)}
              onLongPress={() => quitarAporte(aporte)}
            >
              <View style={styles.filaInfo}>
                <Text style={styles.nombre}>{aporte.participante.nombre}</Text>
                {aporte.cuota.notas ? (
                  <Text style={styles.notaCuota} numberOfLines={2}>
                    {aporte.cuota.notas}
                  </Text>
                ) : null}
              </View>
              <View style={styles.montoCol}>
                <Text style={styles.monto}>{formatMonto(aporte.cuota.monto)}</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
              </View>
            </Pressable>
          ))
        )}

        <Pressable
          style={styles.gestionar}
          onPress={() => router.push('/participante-form')}
        >
          <Ionicons name="people-outline" size={18} color={colors.navy} />
          <Text style={styles.gestionarText}>Agregar persona al grupo</Text>
        </Pressable>

        {aportes.length > 0 ? (
          <Text style={styles.tip}>
            Toca un aporte para editarlo. Mantén presionado para quitarlo del mes.
          </Text>
        ) : null}
      </Screen>
      </PageShell>
      <Fab onPress={abrirNuevoAporte} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  mesNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  mesInfo: {
    fontSize: 13,
    color: colors.textMuted,
    lineHeight: 19,
    marginBottom: spacing.md,
  },
  navBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  navBtnText: { fontSize: 28, color: colors.navy, lineHeight: 32 },
  mesLabel: { fontSize: 20, fontWeight: '700', color: colors.navy },
  totalCard: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadow.card,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.sky,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  totalValue: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.textOnDark,
    marginTop: spacing.xs,
  },
  totalHint: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: spacing.sm,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.soft,
  },
  filaPressed: { opacity: 0.92 },
  filaInfo: { flex: 1, marginRight: spacing.sm },
  nombre: { fontSize: 17, fontWeight: '600', color: colors.text },
  notaCuota: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
  montoCol: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  monto: { fontSize: 17, fontWeight: '700', color: colors.red },
  gestionar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
    paddingVertical: spacing.md,
  },
  gestionarText: { fontSize: 15, fontWeight: '600', color: colors.navy },
  tip: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 20,
  },
});
