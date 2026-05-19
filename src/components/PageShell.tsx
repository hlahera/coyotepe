import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';

type Props = {
  header: ReactNode;
  topBar?: ReactNode;
  children: ReactNode;
};

/** Contenedor de pantalla: cabecera fija arriba + contenido que no se solapa */
export function PageShell({ header, topBar, children }: Props) {
  return (
    <View style={styles.root}>
      <View style={styles.headerSlot}>{header}</View>
      {topBar ? <View style={styles.topBarSlot}>{topBar}</View> : null}
      <View style={styles.body}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  headerSlot: {
    zIndex: 10,
  },
  topBarSlot: {
    zIndex: 9,
    backgroundColor: colors.bg,
  },
  body: {
    flex: 1,
    minHeight: 0,
  },
});
