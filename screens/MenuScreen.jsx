import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

export default function MenuScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Button title="Consultar DDD" onPress={() => navigation.navigate('DDD')} />
      <Button title="Consultar CEP" onPress={() => navigation.navigate('CEP')} />
      <Button title="Consultar CNPJ" onPress={() => navigation.navigate('CNPJ')} />
      <Button title="Consultar Banco" onPress={() => navigation.navigate('Banco')} />
      <Button title="Consultar Município IBGE" onPress={() => navigation.navigate('Município IBGE')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 10
  }
});
