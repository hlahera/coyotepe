import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTabBarPadding } from '../hooks/useLayoutInsets';
import { colors, layout, spacing } from '../theme';

type Props = {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  /** Padding inferior para la barra de pestañas */
  withTabBarPad?: boolean;
};

export function Screen({
  children,
  scroll,
  padded = true,
  style,
  withTabBarPad = true,
}: Props) {
  const bottomPad = useTabBarPadding();

  const content = (
    <View style={[padded && styles.padded, styles.content, style]}>{children}</View>
  );

  const scrollPad = {
    paddingBottom: withTabBarPad ? bottomPad : spacing.xl,
    paddingTop: spacing.sm,
  };

  return (
    <View style={styles.root}>
      {scroll ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, scrollPad]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.fill, scrollPad]}>{content}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    minHeight: 0,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  fill: {
    flex: 1,
    minHeight: 0,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
  },
  padded: {
    paddingHorizontal: layout.screenPadding,
  },
});
