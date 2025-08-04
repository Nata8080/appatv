import { StyleSheet, View, TextInput } from 'react-native';

// Input para CEP
export const InputCEP = ({ onChangeText }) => (
  <View style={styles.container}>
    <TextInput
      style={styles.input}
      maxLength={8}
      placeholder="Digite o CEP"
      keyboardType="numeric"
      onChangeText={onChangeText}
    />
  </View>
);

// Input para CNPJ
export const InputCNPJ = ({ onChangeText }) => (
  <View style={styles.container}>
    <TextInput
      style={styles.input}
      maxLength={14}
      placeholder="Digite o CNPJ"
      keyboardType="numeric"
      onChangeText={onChangeText}
    />
  </View>
);

// Input para Código do Banco
export const InputBanco = ({ onChangeText }) => (
  <View style={styles.container}>
    <TextInput
      style={styles.input}
      maxLength={3}
      placeholder="Digite o código do Banco"
      keyboardType="numeric"
      onChangeText={onChangeText}
    />
  </View>
);

// Input para Código IBGE
export const InputIBGE = ({ onChangeText }) => (
  <View style={styles.container}>
    <TextInput
      style={styles.input}
      maxLength={7}
      placeholder="Digite o código IBGE"
      keyboardType="numeric"
      onChangeText={onChangeText}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 10
  },
  input: { 
    height: 40, 
    width: '100%',
    borderColor: 'gray', 
    borderWidth: 1, 
    borderRadius: 5,
    paddingHorizontal: 8,
    marginTop: 5
  }
});
