import React, { useState } from 'react';
import { View, Button, Alert, ScrollView } from 'react-native';
import { InputCEP } from '../components/Inputs';
import { CardCEP } from '../components/Cards';
import { getCEP } from '../services/apis';

export default function TelaCEP() {
  const [cep, setCep] = useState('');
  const [dados, setDados] = useState(null);

  const buscar = async () => {
    try {
      const res = await getCEP(cep);
      setDados(res);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível buscar o CEP.');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <InputCEP onChangeText={setCep} />
      <Button title="Buscar CEP" onPress={buscar} />
      {dados && <CardCEP {...dados} />}
    </ScrollView>
  );
}
