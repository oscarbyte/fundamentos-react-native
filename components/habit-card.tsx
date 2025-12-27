import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  streak: number;
  isComplete?: boolean;
};

export default function HabitCard({ title, streak, isComplete }: Props) {
  return (
    <View style={[styles.card, isComplete && styles.cardDone]}>
      <View style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        {isComplete && <Text style={styles.badge}>✓</Text>}
        <Text style={styles.streak}> 🔥 {streak} días</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardDone: { backgroundColor: '#22C55E', borderWidth: 1 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 16, fontWeight: '600', color: '#0F172A' },
  badge: { fontSize: 12, color: '#16A34A' },
  streak: { fontSize: 12, color: '#475569' },
});
