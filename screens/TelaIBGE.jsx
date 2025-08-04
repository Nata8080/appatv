import React, { useState } from 'react';
import { View, Button, Alert, ScrollView } from 'react-native';
import { InputIBGE } from '../components/Inputs';
import { CardIBGE } from '../components/Cards';
import { getMunicipioIBGE} from '../services/apis';

export default function TelaIBGE() {
  const [ibge, setIBGE] = useState('');
  const [dados, setDados] = useState(null);

  const buscar = async () => {
    try {
      const res = await getIBGE(ibge);
      setDados(res);
      
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível buscar o municipio no IBGE.');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <InputIBGE onChangeText={setIBGE} />
      <Button title="Buscar IBGE" onPress={buscar} />
      {dados && <CardIBGE {...dados} />}
    </ScrollView>
  );
}
