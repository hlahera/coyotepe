import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTabBarPadding } from '../hooks/useLayoutInsets';
import { gradients, radius, shadow } from '../theme';

type Props = {
  onPress: () => void;
  label?: string;
};

export function Fab({ onPress, label = '+' }: Props) {
  const bottom = useTabBarPadding(8);

  return (
    <Pressable
      style={({ pressed }) => [styles.wrap, { bottom }, pressed && styles.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Agregar"
    >
      <LinearGradient
        colors={[...gradients.cta]}
        style={styles.fab}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    right: 20,
    zIndex: 20,
    ...shadow.fab,
  },
  fab: {
    width: 58,
    height: 58,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.92, transform: [{ scale: 0.96 }] },
  label: { color: '#fff', fontSize: 30, fontWeight: '300', marginTop: -2 },
});
