import React, { useState } from 'react';
import { View, Button, Alert, ScrollView } from 'react-native';
import { InputCNPJ } from '../components/Inputs';
import { Cardcnpj } from '../components/Cards';
import { getcnpj } from '../services/apis';

export default function TelaCNPJ() {
  const [cnpj, setcnpj] = useState('');
  const [dados, setDados] = useState(null);

  const buscar = async () => {
    try {
      const res = await getcnpj(cnpj);
      setDados(res);
      
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível buscar o CNPJ.');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <InputCNPJ onChangeText={setcnpj} />
      <Button title="Buscar CNPJ" onPress={buscar} />
      {dados && <CardCNPJ {...dados} />}
    </ScrollView>
  );
}
