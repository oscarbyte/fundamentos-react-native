import { Greeting } from '@/components/greeting';
import { HabitCard } from '@/components/habit-card';
import { Screen } from '@/components/screen';
import { StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const habits = [
    {
      id: 'h1',
      title: 'Beber agua',
      streak: 3,
      isCompleted: true,
      priority: 'high' as const,
    },
    {
      id: 'h2',
      title: 'Hacer ejercicio',
      streak: 1,
      isCompleted: false,
      priority: 'medium' as const,
    },
    {
      id: 'h3',
      title: 'Leer un libro',
      streak: 7,
      isCompleted: false,
      priority: 'low' as const,
    },
  ];

  return (
    <Screen>
      <View style={styles.container}>
        <Greeting name='Oscar' />
        <View style={{ gap: 12 }}>
          {habits.map(({ id, ...habit }) => (
            <HabitCard key={id} {...habit} />
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F6FF',
    padding: 24,
    gap: 8,
  },
});
