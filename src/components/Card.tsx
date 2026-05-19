import { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type PressableProps, type ViewStyle } from 'react-native';
import { colors, radius, shadow, spacing } from '../theme';

type Props = PressableProps & {
  children: ReactNode;
  style?: ViewStyle;
  accent?: 'navy' | 'red' | 'green' | 'none';
};

const accentColors = {
  navy: colors.navy,
  red: colors.red,
  green: colors.green,
};

export function Card({ children, style, accent = 'none', onPress, ...rest }: Props) {
  const content = (
    <View
      style={[
        styles.card,
        accent !== 'none' && {
          borderLeftWidth: 4,
          borderLeftColor: accentColors[accent],
        },
        style,
      ]}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        style={({ pressed }) => [pressed && styles.pressed]}
        onPress={onPress}
        {...rest}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  pressed: { opacity: 0.94, transform: [{ scale: 0.995 }] },
});
