import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { BrandHeader } from '../../src/components/BrandHeader';
import { EmptyState } from '../../src/components/EmptyState';
import { Fab } from '../../src/components/Fab';
import { PageShell } from '../../src/components/PageShell';
import { useTabBarPadding } from '../../src/hooks/useLayoutInsets';
import type { Nota } from '../../src/types';
import { notasStore } from '../../src/storage/store';
import { colors, layout, radius, shadow, spacing } from '../../src/theme';

function previewTexto(nota: Nota): string {
  if (nota.contenido.trim()) {
    return nota.contenido.length > 120
      ? `${nota.contenido.slice(0, 120)}…`
      : nota.contenido;
  }
  return 'Sin contenido';
}

function fechaRelativa(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function NotasScreen() {
  const router = useRouter();
  const listBottom = useTabBarPadding();
  const [items, setItems] = useState<Nota[]>([]);

  const cargar = useCallback(async () => {
    const data = await notasStore.getAll();
    setItems(
      data.sort(
        (a, b) =>
          new Date(b.actualizadoEn).getTime() - new Date(a.actualizadoEn).getTime()
      )
    );
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  const eliminar = (nota: Nota) => {
    Alert.alert('Eliminar apunte', `¿Borrar "${nota.titulo}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          const rest = (await notasStore.getAll()).filter((n) => n.id !== nota.id);
          await notasStore.saveAll(rest);
          cargar();
        },
      },
    ]);
  };

  return (
    <View style={styles.wrap}>
      <PageShell
        header={<BrandHeader title="Notas" subtitle="Apuntes y recordatorios" compact />}
      >
        <FlatList
          style={styles.list}
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            items.length === 0 && styles.listEmpty,
            { paddingBottom: listBottom },
          ]}
          ListHeaderComponent={
            <Text style={styles.intro}>
              Tus apuntes quedan guardados en el teléfono para no olvidar pendientes del
              grupo.
            </Text>
          }
          ListEmptyComponent={
            <EmptyState
              title="Sin apuntes"
              hint="Toca + para anotar ideas, listas o recordatorios de senderismo."
            />
          }
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
              onPress={() =>
                router.push({ pathname: '/nota-form', params: { id: item.id } })
              }
              onLongPress={() => eliminar(item)}
            >
              <View style={styles.rowMain}>
                <Text style={styles.titulo}>{item.titulo}</Text>
                <Text style={styles.preview}>{previewTexto(item)}</Text>
                <Text style={styles.fecha}>{fechaRelativa(item.actualizadoEn)}</Text>
              </View>
            </Pressable>
          )}
        />
      </PageShell>
      <Fab onPress={() => router.push('/nota-form')} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  list: { flex: 1 },
  intro: {
    fontSize: 14,
    color: colors.textMuted,
    lineHeight: 20,
    marginBottom: spacing.md,
    paddingHorizontal: layout.screenPadding,
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  listEmpty: { flexGrow: 1, justifyContent: 'center' },
  row: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderLeftColor: colors.sky,
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    width: '100%',
    ...shadow.soft,
  },
  rowPressed: { opacity: 0.92 },
  rowMain: { flex: 1 },
  titulo: { fontSize: 17, fontWeight: '700', color: colors.navy },
  preview: {
    fontSize: 15,
    color: colors.text,
    marginTop: spacing.sm,
    lineHeight: 22,
  },
  fecha: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: spacing.sm,
    fontWeight: '500',
  },
});
