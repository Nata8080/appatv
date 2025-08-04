import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Telas
import MenuScreen from './screens/MenuScreen';
import TelaDDD from './screens/TelaDDD';
import TelaCEP from './screens/TelaCEP';
import TelaCNPJ from './screens/TelaCNPJ';
import TelaBanco from './screens/TelaBanco';
import TelaIBGE from './screens/TelaIBGE';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Menu">
        <Stack.Screen name="Menu" component={MenuScreen} />
        <Stack.Screen name="DDD" component={TelaDDD} />
        <Stack.Screen name="CEP" component={TelaCEP} />
        <Stack.Screen name="CNPJ" component={TelaCNPJ} />
        <Stack.Screen name="Banco" component={TelaBanco} />
        <Stack.Screen name="Município IBGE" component={TelaIBGE} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
