import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

export const Greeting = ({ name }: { name: string }) => {
  const fecha = new Date();
  const horas = fecha.getHours();
  const saludo =
    horas < 12 ? 'Buenos días' : horas < 18 ? 'Buenas tardes' : 'Buenas noches';

  return (
    <View style={styles.container}>
      <ThemedText style={styles.title}>
        {saludo}, {name}.
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Hoy es {fecha.toLocaleDateString()} - {fecha.toLocaleTimeString()}
      </ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 4, marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '700' },
  subtitle: { fontSize: 12, color: '#475569' },
});
