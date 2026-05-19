import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { labelCategoria } from '../../src/constants/categorias';
import { labelEstado } from '../../src/constants/equipo';
import type { FiltroCategoria } from '../../src/constants/categorias';
import { FILTRO_TODAS } from '../../src/constants/categorias';
import { BrandHeader } from '../../src/components/BrandHeader';
import { EmptyState } from '../../src/components/EmptyState';
import { Fab } from '../../src/components/Fab';
import { FilterChips } from '../../src/components/FilterChips';
import { PageShell } from '../../src/components/PageShell';
import { useTabBarPadding } from '../../src/hooks/useLayoutInsets';
import type { Articulo } from '../../src/types';
import { articulosStore } from '../../src/storage/store';
import { colors, radius, shadow, spacing } from '../../src/theme';

function metaLinea(item: Articulo): string {
  const partes: string[] = [];
  if (item.marca) partes.push(item.marca);
  if (item.donadoPor) partes.push(`Donó: ${item.donadoPor}`);
  if (item.anioAdquisicion) partes.push(item.anioAdquisicion);
  return partes.join(' · ');
}

export default function ArticulosScreen() {
  const router = useRouter();
  const listBottom = useTabBarPadding();
  const [items, setItems] = useState<Articulo[]>([]);
  const [filtro, setFiltro] = useState<FiltroCategoria>(FILTRO_TODAS);

  const cargar = useCallback(async () => {
    const data = await articulosStore.getAll();
    setItems(data.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')));
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  const filtrados = useMemo(() => {
    if (filtro === FILTRO_TODAS) return items;
    return items.filter((a) => a.categoria === filtro);
  }, [items, filtro]);

  const eliminar = (item: Articulo) => {
    Alert.alert('Eliminar artículo', `¿Quitar "${item.nombre}" de la lista?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          const rest = (await articulosStore.getAll()).filter((a) => a.id !== item.id);
          await articulosStore.saveAll(rest);
          cargar();
        },
      },
    ]);
  };

  return (
    <View style={styles.wrap}>
      <PageShell
        header={<BrandHeader title="Artículos" subtitle="Inventario del grupo" compact />}
        topBar={<FilterChips value={filtro} onChange={setFiltro} />}
      >
        <FlatList
          style={styles.list}
          data={filtrados}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            filtrados.length === 0 && styles.listEmpty,
            { paddingBottom: listBottom, paddingTop: spacing.sm },
          ]}
          ListHeaderComponent={
            filtro !== FILTRO_TODAS ? (
              <Text style={styles.contador}>
                {filtrados.length} en {labelCategoria(filtro)}
              </Text>
            ) : null
          }
          ListEmptyComponent={
            <EmptyState
              title={filtro === FILTRO_TODAS ? 'Sin artículos aún' : 'Nada en esta categoría'}
              hint={
                filtro === FILTRO_TODAS
                  ? 'Registra equipo con categoría, marca y estado.'
                  : 'Cambia el filtro o agrega un artículo en esta categoría.'
              }
            />
          }
          renderItem={({ item }) => {
            const meta = metaLinea(item);
            return (
              <Pressable
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
                onPress={() =>
                  router.push({ pathname: '/articulo-form', params: { id: item.id } })
                }
                onLongPress={() => eliminar(item)}
              >
                <View style={styles.rowMain}>
                  <View style={styles.tituloRow}>
                    <Text style={styles.nombre}>{item.nombre}</Text>
                    <View style={styles.catBadge}>
                      <Text style={styles.catBadgeText}>{labelCategoria(item.categoria)}</Text>
                    </View>
                  </View>
                  {meta ? <Text style={styles.meta}>{meta}</Text> : null}
                  <View style={styles.tags}>
                    <View style={styles.tagEstado}>
                      <Text style={styles.tagEstadoText}>{labelEstado(item.estado)}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>×{item.cantidad}</Text>
                </View>
              </Pressable>
            );
          }}
        />
      </PageShell>
      <Fab onPress={() => router.push('/articulo-form')} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  list: { flex: 1 },
  contador: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  listEmpty: { flexGrow: 1, justifyContent: 'center' },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.soft,
  },
  rowPressed: { opacity: 0.9 },
  rowMain: { flex: 1, marginRight: spacing.sm },
  tituloRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.sm },
  nombre: { fontSize: 17, fontWeight: '600', color: colors.text, flexShrink: 1 },
  catBadge: {
    backgroundColor: colors.primaryMuted,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  catBadgeText: { fontSize: 11, fontWeight: '700', color: colors.navy },
  meta: { fontSize: 13, color: colors.textMuted, marginTop: 4, lineHeight: 18 },
  tags: { flexDirection: 'row', marginTop: spacing.sm, flexWrap: 'wrap', gap: spacing.xs },
  tagEstado: {
    backgroundColor: colors.successBg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  tagEstadoText: { fontSize: 12, fontWeight: '600', color: colors.green, textTransform: 'capitalize' },
  badge: {
    backgroundColor: colors.accentMuted,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    marginTop: 2,
  },
  badgeText: { fontSize: 15, fontWeight: '700', color: colors.red },
});
