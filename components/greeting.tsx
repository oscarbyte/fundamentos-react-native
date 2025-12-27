import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const Greeting = ({ name }: { name: string }) => {
  const fecha = new Date();
  const horas = fecha.getHours();
  const saludo =
    horas < 12 ? 'Buenos días' : horas < 18 ? 'Buenas tardes' : 'Buenas noches';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {saludo}, {name}.
      </Text>
      <Text style={styles.subtitle}>
        Hoy es {fecha.toLocaleDateString()} - {fecha.toLocaleTimeString()}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text>izquierda</Text>
        <Text>Centro</Text>
        <Text>Derecha</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 4, marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '700' },
  subtitle: { fontSize: 12, color: '#475569' },
});
