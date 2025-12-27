import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const Greeting = ({ name }: { name: string }) => {
  const fecha = new Date();
  const horas = fecha.getHours();
  const saludo =
    horas < 12 ? 'Buenos días' : horas < 18 ? 'Buenas tardes' : 'Buenas noches';

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        {saludo}, {name}.
      </Text>
      <Text style={styles.fecha}>{fecha.toLocaleDateString()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  titulo: { fontSize: 18, fontWeight: '600' },
  fecha: { color: '#666', marginTop: 4 },
});
