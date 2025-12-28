import { Greeting } from '@/components/greeting';
import { HabitCard } from '@/components/habit-card';
import { ProfileHeader } from '@/components/profile-header';
import { Screen } from '@/components/screen';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
      <SafeAreaView>
        <ProfileHeader name='Oscar' role='dev' />
        <Greeting name='Oscar' />
        <View style={{ gap: 12 }}>
          {habits.map(({ id, ...habit }) => (
            <HabitCard key={id} {...habit} />
          ))}
        </View>
      </SafeAreaView>
    </Screen>
  );
}
