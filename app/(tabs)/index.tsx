import { Greeting } from '@/components/greeting';
import { HabitCard } from '@/components/habit-card';
import { ProfileHeader } from '@/components/profile-header';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Habit = {
  id: string;
  title: string;
  streak: number;
  isCompleted?: boolean;
  priority?: 'low' | 'medium' | 'high';
};

const habits: Habit[] = [
  {
    id: 'h1',
    title: 'Beber agua',
    streak: 3,
    isCompleted: true,
    priority: 'high',
  },
  {
    id: 'h2',
    title: 'Hacer ejercicio',
    streak: 1,
    isCompleted: false,
    priority: 'medium',
  },
  {
    id: 'h3',
    title: 'Leer un libro',
    streak: 7,
    isCompleted: false,
    priority: 'low',
  },
];

export default function HomeScreen() {
  const [items, setItems] = useState<Habit[]>(habits);
  const [newItem, setNewItem] = useState('');

  const border = useThemeColor({}, 'border');
  const surface = useThemeColor({}, 'surface');
  const primary = useThemeColor({}, 'primary');
  const onPrimary = useThemeColor({}, 'onPrimary');
  const text = useThemeColor({}, 'text');
  const muted = useThemeColor({}, 'muted');

  const toggle = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((h) => {
        if (h.id === id) {
          const completed = !h.isCompleted;
          const streak = completed ? h.streak + 1 : Math.max(0, h.streak - 1);
          return { ...h, isCompleted: completed, streak };
        }
        return h;
      })
    );
  }, []);

  const addHabit = useCallback(() => {
    const title = newItem.trim();
    if (!title) return;
    setItems((prev) => [
      {
        id: `h${Date.now()}`,
        title,
        streak: 0,
        isCompleted: false,
        priority: 'low',
      },
      ...prev,
    ]);
    setNewItem('');
  }, [newItem]);

  const total = items.length;
  const completed = useMemo(
    () => items.filter((h) => h.isCompleted).length,
    [items]
  );

  return (
    <Screen>
      <SafeAreaView>
        <ProfileHeader name='Oscar' role='dev' />
        <Greeting name='Oscar' />
        <View style={[style.row, { alignItems: 'center' }]}>
          <TextInput
            value={newItem}
            onChangeText={setNewItem}
            onSubmitEditing={addHabit}
            placeholder='Nuevo habito (ej Meditar)'
            style={[
              style.input,
              { backgroundColor: surface, borderColor: border, color: text },
            ]}
          />
          <Pressable
            onPress={addHabit}
            style={[style.addBtn, { backgroundColor: primary }]}
          >
            <ThemedText style={{ color: onPrimary, fontWeight: 'bold' }}>
              Agregar
            </ThemedText>
          </Pressable>
        </View>
        <View style={{ gap: 12 }}>
          {items.map(({ id, ...habit }) => (
            <HabitCard key={id} {...habit} onToggle={() => toggle(id)} />
          ))}
        </View>
      </SafeAreaView>
    </Screen>
  );
}

const style = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
