import { LinearGradient } from 'expo-linear-gradient';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors, gradients, radius, shadow, spacing } from '../theme';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';

type Props = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: Variant;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  variant = 'primary',
  loading,
  disabled,
  style: styleProp,
  ...rest
}: Props) {
  const isDisabled = disabled || loading;

  const labelStyle =
    variant === 'primary'
      ? styles.primaryLabel
      : variant === 'secondary'
        ? styles.secondaryLabel
        : variant === 'danger'
          ? styles.dangerLabel
          : styles.ghostLabel;

  const inner = loading ? (
    <ActivityIndicator color={variant === 'primary' ? '#fff' : colors.navy} />
  ) : (
    <Text style={[styles.label, labelStyle]}>{label}</Text>
  );

  if (variant === 'primary') {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.base,
          pressed && !isDisabled && styles.pressed,
          isDisabled && styles.disabled,
          styleProp,
        ]}
        disabled={isDisabled}
        {...rest}
      >
        <LinearGradient
          colors={[...gradients.cta]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        >
          {inner}
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        styleProp,
      ]}
      disabled={isDisabled}
      {...rest}
    >
      {inner}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    overflow: 'hidden',
    minHeight: 52,
    ...shadow.soft,
  },
  gradient: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  primary: {},
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.navy,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  danger: {
    backgroundColor: colors.red,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghost: {
    backgroundColor: 'transparent',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0,
    elevation: 0,
  },
  pressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.5 },
  label: { fontSize: 16, fontWeight: '700', letterSpacing: 0.2 },
  primaryLabel: { color: colors.textOnDark },
  secondaryLabel: { color: colors.navy },
  dangerLabel: { color: colors.textOnDark },
  ghostLabel: { color: colors.navy },
});
