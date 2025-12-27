import type { FC, PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

export const Screen: FC<PropsWithChildren> = ({ children }) => (
  <View style={style.screen}>{children}</View>
);

export const style = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 16,
  },
});
