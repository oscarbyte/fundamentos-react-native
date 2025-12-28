import { useThemeColor } from '@/hooks/use-theme-color';
import type { FC } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { ThemedText } from './themed-text';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: object;
};

export const PrimaryButton: FC<Props> = ({
  title,
  onPress,
  disabled,
  style,
}) => {
  const bg = useThemeColor({}, 'primary');
  const border = useThemeColor({}, 'border');

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={title}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: bg,
          opacity: disabled ? 0.6 : pressed ? 0.9 : 1,
          borderColor: border,
        },
        style,
        pressed && { transform: [{ scale: 0.98 }], elevation: 2 },
      ]}
    >
      <ThemedText style={styles.label}>{title}</ThemedText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    minWidth: 44,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  label: { fontWeight: '700' },
});
