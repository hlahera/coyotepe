import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../src/components/Button';
import { Screen } from '../src/components/Screen';
import { TextField } from '../src/components/TextField';
import type { Participante } from '../src/types';
import { newId, participantesStore } from '../src/storage/store';
import { colors, spacing } from '../src/theme';

export default function ParticipanteFormScreen() {
  const router = useRouter();
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  const guardar = async () => {
    const nombreTrim = nombre.trim();
    if (!nombreTrim) {
      setError('Escribe el nombre del participante.');
      return;
    }

    setGuardando(true);
    const todos = await participantesStore.getAll();
    const existe = todos.find(
      (p) => p.activo && p.nombre.toLowerCase() === nombreTrim.toLowerCase()
    );
    if (existe) {
      setError('Ya hay un participante con ese nombre.');
      setGuardando(false);
      return;
    }

    const nuevo: Participante = {
      id: newId(),
      nombre: nombreTrim,
      activo: true,
      creadoEn: new Date().toISOString(),
    };
    await participantesStore.saveAll([...todos, nuevo]);
    setGuardando(false);
    router.back();
  };

  return (
    <Screen scroll withTabBarPad={false}>
      <TextField
        label="Nombre"
        placeholder="Ej. María García"
        value={nombre}
        onChangeText={setNombre}
        autoFocus
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.actions}>
        <Button label="Agregar" onPress={guardar} loading={guardando} />
        <Button label="Cancelar" variant="ghost" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  error: { color: colors.danger, marginBottom: spacing.sm, fontSize: 14 },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
