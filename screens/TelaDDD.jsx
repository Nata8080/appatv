import React, { useState } from 'react';
import { View, Button, Alert, ScrollView } from 'react-native';
import { InputDDD } from '../components/Inputs';
import { CardDDD } from '../components/Cards';
import { getDDD } from '../services/apis';

export default function TelaDDD() {
  const [ddd, setDDD] = useState('');
  const [dados, setDados] = useState(null);

  const buscar = async () => {
    try {
      const res = await getDDD(ddd);
      setDados(res);
      
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível buscar o DDD.');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <InputDDD onChangeText={setDDD} />
      <Button title="Buscar DDD" onPress={buscar} />
      {dados && <CardDDD {...dados} />}
    </ScrollView>
  );
}
