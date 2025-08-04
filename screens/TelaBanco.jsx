import React, { useState } from 'react';
import { View, Button, Alert, ScrollView } from 'react-native';
import { InputBanco } from '../components/Inputs';
import { CardBanco } from '../components/Cards';
import { getBanco } from '../services/apis';

export default function TelaBanco() {
  const [banco, setBanco] = useState('');
  const [dados, setDados] = useState(null);

  const buscar = async () => {
    try {
      const res = await getBanco(banco);
      setDados(res);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível buscar o banco.');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <InputBanco onChangeText={setBanco} />
      <Button title="Buscar Banco" onPress={buscar} />
      {dados && <CardBanco {...dados} />}
    </ScrollView>
  );
}
