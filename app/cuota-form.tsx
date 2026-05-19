import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '../src/components/Button';
import { Screen } from '../src/components/Screen';
import { TextField } from '../src/components/TextField';
import type { Cuota, Participante } from '../src/types';
import { cuotasStore, newId, participantesStore } from '../src/storage/store';
import { mesAnioLabel } from '../src/utils/dates';
import { formatMonto, parseMonto } from '../src/utils/money';
import { colors, radius, spacing } from '../src/theme';

export default function CuotaFormScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    participanteId?: string;
    participanteNombre?: string;
    mes: string;
    anio: string;
    cuotaId?: string;
  }>();

  const mes = parseInt(params.mes ?? '1', 10);
  const anio = parseInt(params.anio ?? '2026', 10);
  const editando = Boolean(params.cuotaId);

  const [participanteId, setParticipanteId] = useState(params.participanteId ?? '');
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [monto, setMonto] = useState('');
  const [notas, setNotas] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  const nombreSeleccionado =
    participantes.find((p) => p.id === participanteId)?.nombre ??
    params.participanteNombre ??
    '';

  const cargarParticipantes = useCallback(async () => {
    const [todos, cuotas] = await Promise.all([
      participantesStore.getAll(),
      cuotasStore.getAll(),
    ]);
    const yaRegistrados = new Set(
      cuotas
        .filter((c) => c.mes === mes && c.anio === anio && c.monto > 0)
        .map((c) => c.participanteId)
    );

    const activos = todos
      .filter((p) => p.activo)
      .filter((p) => editando || p.id === participanteId || !yaRegistrados.has(p.id))
      .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

    setParticipantes(activos);
  }, [mes, anio, editando, participanteId]);

  useEffect(() => {
    cargarParticipantes();
  }, [cargarParticipantes]);

  useEffect(() => {
    if (!params.cuotaId) return;
    cuotasStore.getAll().then((items) => {
      const c = items.find((x) => x.id === params.cuotaId);
      if (!c) return;
      setParticipanteId(c.participanteId);
      setMonto(String(c.monto));
      setNotas(c.notas);
    });
  }, [params.cuotaId]);

  const guardar = async () => {
    if (!participanteId) {
      setError('Selecciona quién está aportando.');
      return;
    }
    const valor = parseMonto(monto);
    if (valor === null || valor <= 0) {
      setError('Escribe un monto mayor a cero.');
      return;
    }

    setGuardando(true);
    setError(null);
    const todas = await cuotasStore.getAll();
    const ahora = new Date().toISOString();

    if (params.cuotaId) {
      await cuotasStore.saveAll(
        todas.map((c) =>
          c.id === params.cuotaId
            ? { ...c, monto: valor, notas: notas.trim(), actualizadoEn: ahora }
            : c
        )
      );
    } else {
      const duplicado = todas.find(
        (c) =>
          c.participanteId === participanteId &&
          c.mes === mes &&
          c.anio === anio &&
          c.monto > 0
      );
      if (duplicado) {
        setError('Esta persona ya tiene un aporte este mes. Edítalo desde la lista.');
        setGuardando(false);
        return;
      }

      const existenteCero = todas.find(
        (c) => c.participanteId === participanteId && c.mes === mes && c.anio === anio
      );

      if (existenteCero) {
        await cuotasStore.saveAll(
          todas.map((c) =>
            c.id === existenteCero.id
              ? { ...c, monto: valor, notas: notas.trim(), actualizadoEn: ahora }
              : c
          )
        );
      } else {
        const nueva: Cuota = {
          id: newId(),
          participanteId,
          mes,
          anio,
          monto: valor,
          notas: notas.trim(),
          actualizadoEn: ahora,
        };
        await cuotasStore.saveAll([...todas, nueva]);
      }
    }

    setGuardando(false);
    router.back();
  };

  const quitarAporte = () => {
    Alert.alert('Quitar aporte', '¿Eliminar este aporte del mes?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: async () => {
          const todas = await cuotasStore.getAll();
          await cuotasStore.saveAll(todas.filter((c) => c.id !== params.cuotaId));
          router.back();
        },
      },
    ]);
  };

  return (
    <Screen scroll withTabBarPad={false}>
      <Text style={styles.periodo}>{mesAnioLabel(mes, anio)}</Text>
      <Text style={styles.desc}>
        Registra lo que esta persona aportó este mes. Cada mes es independiente.
      </Text>

      {!editando ? (
        <View style={styles.picker}>
          <Text style={styles.pickerLabel}>¿Quién aporta?</Text>
          {participantes.length === 0 ? (
            <Text style={styles.sinPersonas}>
              No hay personas disponibles. Agrégalas primero al grupo.
            </Text>
          ) : (
            participantes.map((p) => {
              const selected = participanteId === p.id;
              return (
                <Pressable
                  key={p.id}
                  style={[styles.personaChip, selected && styles.personaChipSelected]}
                  onPress={() => setParticipanteId(p.id)}
                >
                  <Text
                    style={[styles.personaText, selected && styles.personaTextSelected]}
                  >
                    {p.nombre}
                  </Text>
                </Pressable>
              );
            })
          )}
          <Pressable
            style={styles.nuevaPersona}
            onPress={() => router.push('/participante-form')}
          >
            <Text style={styles.nuevaPersonaText}>+ Nueva persona</Text>
          </Pressable>
        </View>
      ) : (
        <Text style={styles.nombreEdit}>{nombreSeleccionado}</Text>
      )}

      <TextField
        label="Monto aportado"
        placeholder="Ej. 50, 200, 500"
        value={monto}
        onChangeText={setMonto}
        keyboardType="decimal-pad"
        autoFocus={editando}
      />
      {monto.trim() && parseMonto(monto) !== null && parseMonto(monto)! > 0 ? (
        <Text style={styles.preview}>Vista previa: {formatMonto(parseMonto(monto)!)}</Text>
      ) : null}

      <TextField
        label="Notas (opcional)"
        placeholder="Ej. efectivo, transferencia..."
        value={notas}
        onChangeText={setNotas}
        multiline
        numberOfLines={2}
        style={styles.notas}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.actions}>
        <Button label="Guardar aporte" onPress={guardar} loading={guardando} />
        {editando ? (
          <Button label="Quitar del mes" variant="danger" onPress={quitarAporte} />
        ) : null}
        <Button label="Cancelar" variant="ghost" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  periodo: { fontSize: 22, fontWeight: '800', color: colors.navy },
  desc: {
    fontSize: 15,
    color: colors.textMuted,
    lineHeight: 22,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  picker: { marginBottom: spacing.md },
  pickerLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  sinPersonas: { fontSize: 14, color: colors.warning, marginBottom: spacing.sm },
  personaChip: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    marginBottom: spacing.sm,
  },
  personaChipSelected: {
    borderColor: colors.navy,
    backgroundColor: colors.primaryMuted,
  },
  personaText: { fontSize: 16, fontWeight: '500', color: colors.text },
  personaTextSelected: { fontWeight: '700', color: colors.navy },
  nuevaPersona: { paddingVertical: spacing.sm },
  nuevaPersonaText: { fontSize: 15, fontWeight: '600', color: colors.navy },
  nombreEdit: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.navy,
    marginBottom: spacing.md,
  },
  preview: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.green,
    marginTop: -spacing.sm,
    marginBottom: spacing.md,
  },
  notas: { minHeight: 72, textAlignVertical: 'top' },
  error: { color: colors.danger, marginBottom: spacing.sm, fontSize: 14 },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
