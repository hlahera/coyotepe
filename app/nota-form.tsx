import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Button } from '../src/components/Button';
import { Screen } from '../src/components/Screen';
import { TextField } from '../src/components/TextField';
import type { Nota } from '../src/types';
import { newId, notasStore } from '../src/storage/store';
import { colors, spacing } from '../src/theme';

export default function NotaFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editando = Boolean(id);

  const [titulo, setTitulo] = useState('');
  const [contenido, setContenido] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!id) return;
    notasStore.getAll().then((items) => {
      const n = items.find((x) => x.id === id);
      if (!n) return;
      setTitulo(n.titulo);
      setContenido(n.contenido);
    });
  }, [id]);

  const guardar = async () => {
    const tituloTrim = titulo.trim();
    const contenidoTrim = contenido.trim();
    if (!tituloTrim && !contenidoTrim) {
      setError('Escribe un título o el contenido del apunte.');
      return;
    }

    setGuardando(true);
    setError(null);
    const todos = await notasStore.getAll();
    const ahora = new Date().toISOString();

    if (editando && id) {
      const prev = todos.find((n) => n.id === id);
      const actualizada: Nota = {
        id,
        titulo: tituloTrim || 'Sin título',
        contenido: contenidoTrim,
        creadoEn: prev?.creadoEn ?? ahora,
        actualizadoEn: ahora,
      };
      await notasStore.saveAll(todos.map((n) => (n.id === id ? actualizada : n)));
    } else {
      const nueva: Nota = {
        id: newId(),
        titulo: tituloTrim || 'Sin título',
        contenido: contenidoTrim,
        creadoEn: ahora,
        actualizadoEn: ahora,
      };
      await notasStore.saveAll([...todos, nueva]);
    }

    setGuardando(false);
    router.back();
  };

  const eliminar = () => {
    if (!id) return;
    Alert.alert('Eliminar apunte', '¿Borrar esta nota?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          const todos = await notasStore.getAll();
          await notasStore.saveAll(todos.filter((n) => n.id !== id));
          router.back();
        },
      },
    ]);
  };

  return (
    <Screen scroll withTabBarPad={false}>
      <TextField
        label="Título"
        placeholder="Ej. Lista para la próxima salida"
        value={titulo}
        onChangeText={setTitulo}
        autoFocus={!editando}
      />
      <TextField
        label="Apunte"
        placeholder="Escribe lo que no quieres olvidar..."
        value={contenido}
        onChangeText={setContenido}
        multiline
        numberOfLines={8}
        style={styles.contenido}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.actions}>
        <Button label="Guardar" onPress={guardar} loading={guardando} />
        {editando ? <Button label="Eliminar" variant="danger" onPress={eliminar} /> : null}
        <Button label="Cancelar" variant="ghost" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  contenido: { minHeight: 160, textAlignVertical: 'top' },
  error: { color: colors.danger, marginBottom: spacing.sm, fontSize: 14 },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
