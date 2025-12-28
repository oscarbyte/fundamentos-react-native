import { useThemeColor } from '@/hooks/use-theme-color';
import type { FC, PropsWithChildren } from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from './themed-view';

export const Screen: FC<PropsWithChildren> = ({ children }) => {
  const bg = useThemeColor({}, 'background');

  return (
    <ThemedView
      style={[style.screen, { backgroundColor: bg, paddingHorizontal: 16 }]}
    >
      {children}
    </ThemedView>
  );
};

export const style = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 16,
  },
});
