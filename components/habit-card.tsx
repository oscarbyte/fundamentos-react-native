import type { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

type Props = {
  title: string;
  streak: number;
  isCompleted?: boolean;
  priority: 'low' | 'medium' | 'high';
};

export const HabitCard: FC<Props> = ({
  title,
  streak,
  isCompleted,
  priority = 'medium',
}) => {
  return (
    <View style={[styles.card, isCompleted && styles.cardDone]}>
      <View style={styles.row}>
        <ThemedText style={styles.title}>{title}</ThemedText>
        <ThemedText style={[styles.badge, priorityStyles[priority]]}>
          {priority}
        </ThemedText>
      </View>
      <View style={styles.row}>
        {isCompleted && <ThemedText style={styles.badge}>✓ Hoy</ThemedText>}
        <ThemedText style={styles.streak}> 🔥 {streak} días</ThemedText>
      </View>
    </View>
  );
};

const priorityStyles: Record<Props['priority'], object> = {
  low: { backgroundColor: '#ECFCCB', color: '#3F6212' },
  medium: { backgroundColor: '#FEF9C3', color: '#92400E' },
  high: { backgroundColor: '#EF4444', color: '#9F1239' },
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardDone: { borderColor: '#22C55E', borderWidth: 1 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 16, fontWeight: '600', color: '#0F172A' },
  badge: { fontSize: 12, color: '#16A34A' },
  streak: { fontSize: 12, color: '#475569' },
});
