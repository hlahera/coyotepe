import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Button } from '../src/components/Button';
import { Screen } from '../src/components/Screen';
import { CategoriaSelect } from '../src/components/CategoriaSelect';
import { SelectField } from '../src/components/SelectField';
import { TextField } from '../src/components/TextField';
import type { Articulo, CategoriaArticulo, EstadoEquipo } from '../src/types';
import { articulosStore, newId } from '../src/storage/store';
import { colors, spacing } from '../src/theme';

export default function ArticuloFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editando = Boolean(id);

  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState<CategoriaArticulo>('otros');
  const [cantidad, setCantidad] = useState('1');
  const [marca, setMarca] = useState('');
  const [donadoPor, setDonadoPor] = useState('');
  const [estado, setEstado] = useState<EstadoEquipo>('bueno');
  const [anioAdquisicion, setAnioAdquisicion] = useState('');
  const [notas, setNotas] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!id) return;
    articulosStore.getAll().then((items) => {
      const item = items.find((a) => a.id === id);
      if (!item) return;
      setNombre(item.nombre);
      setCategoria(item.categoria);
      setCantidad(String(item.cantidad));
      setMarca(item.marca);
      setDonadoPor(item.donadoPor);
      setEstado(item.estado);
      setAnioAdquisicion(item.anioAdquisicion);
      setNotas(item.notas);
    });
  }, [id]);

  const guardar = async () => {
    const nombreTrim = nombre.trim();
    if (!nombreTrim) {
      setError('Escribe el nombre del artículo.');
      return;
    }
    const qty = parseInt(cantidad, 10);
    if (!Number.isFinite(qty) || qty < 1) {
      setError('La cantidad debe ser al menos 1.');
      return;
    }
    if (anioAdquisicion.trim()) {
      const anio = parseInt(anioAdquisicion, 10);
      if (!Number.isFinite(anio) || anio < 1900 || anio > new Date().getFullYear() + 1) {
        setError('El año de adquisición no es válido.');
        return;
      }
    }

    setGuardando(true);
    setError(null);
    const todos = await articulosStore.getAll();

    const datos = {
      nombre: nombreTrim,
      categoria,
      cantidad: qty,
      marca: marca.trim(),
      donadoPor: donadoPor.trim(),
      estado,
      anioAdquisicion: anioAdquisicion.trim(),
      notas: notas.trim(),
    };

    if (editando && id) {
      const actualizado: Articulo = {
        id,
        ...datos,
        creadoEn: todos.find((a) => a.id === id)?.creadoEn ?? new Date().toISOString(),
      };
      await articulosStore.saveAll(todos.map((a) => (a.id === id ? actualizado : a)));
    } else {
      const nuevo: Articulo = {
        id: newId(),
        ...datos,
        creadoEn: new Date().toISOString(),
      };
      await articulosStore.saveAll([...todos, nuevo]);
    }

    setGuardando(false);
    router.back();
  };

  const eliminar = () => {
    if (!id) return;
    Alert.alert('Eliminar', '¿Quitar este artículo del inventario?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          const todos = await articulosStore.getAll();
          await articulosStore.saveAll(todos.filter((a) => a.id !== id));
          router.back();
        },
      },
    ]);
  };

  return (
    <Screen scroll withTabBarPad={false}>
      <Text style={styles.section}>Información general</Text>
      <TextField
        label="Nombre del equipo"
        placeholder="Ej. Carpa 4 personas"
        value={nombre}
        onChangeText={setNombre}
        autoFocus={!editando}
      />
      <CategoriaSelect label="Categoría" value={categoria} onChange={setCategoria} />
      <TextField
        label="Marca"
        placeholder="Ej. Coleman, The North Face"
        value={marca}
        onChangeText={setMarca}
      />
      <TextField
        label="Cantidad"
        placeholder="1"
        value={cantidad}
        onChangeText={setCantidad}
        keyboardType="number-pad"
      />

      <Text style={styles.section}>Origen y estado</Text>
      <TextField
        label="Donado por"
        placeholder="Nombre de quien donó el equipo"
        value={donadoPor}
        onChangeText={setDonadoPor}
      />
      <TextField
        label="Año de adquisición"
        placeholder="Ej. 2022"
        value={anioAdquisicion}
        onChangeText={setAnioAdquisicion}
        keyboardType="number-pad"
      />
      <SelectField label="Estado del equipo" value={estado} onChange={setEstado} />

      <Text style={styles.section}>Notas adicionales</Text>
      <TextField
        label="Observaciones (opcional)"
        placeholder="Ubicación, accesorios, detalles..."
        value={notas}
        onChangeText={setNotas}
        multiline
        numberOfLines={3}
        style={styles.notas}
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
  section: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.navy,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  notas: { minHeight: 88, textAlignVertical: 'top' },
  error: { color: colors.danger, marginBottom: spacing.sm, fontSize: 14 },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
