import type { FC } from 'react';
import { StyleSheet, Text, View } from 'react-native';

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
        <Text style={styles.title}>{title}</Text>
        <Text style={[styles.badge, priorityStyles[priority]]}>{priority}</Text>
      </View>
      <View style={styles.row}>
        {isCompleted && <Text style={styles.badge}>✓ Hoy</Text>}
        <Text style={styles.streak}> 🔥 {streak} días</Text>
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
