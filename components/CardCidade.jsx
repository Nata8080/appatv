import { StyleSheet, View, Text } from 'react-native';

// Card para dados de CEP
export const CardCEP = ({ cep, state, city, neighborhood, street }) => (
  <View style={styles.card}>
    <Text style={styles.texto}>CEP: {cep}</Text>
    <Text style={styles.texto}>Estado: {state}</Text>
    <Text style={styles.texto}>Cidade: {city}</Text>
    <Text style={styles.texto}>Bairro: {neighborhood}</Text>
    <Text style={styles.texto}>Rua: {street}</Text>
  </View>
);
export const CardDDD = ({ ddd, estado, cidade }) => (
  <View style={styles.card}>
    <Text style={styles.texto}>DDD: {ddd}</Text>
    <Text style={styles.texto}>Estado: {estado}</Text>
    <Text style={styles.texto}>Cidade: {cidade}</Text>
  </View>
);
// Card para dados de CNPJ
export const CardCNPJ = ({ cnpj, razao_social, nome_fantasia, municipio, uf }) => (
  <View style={styles.card}>
    <Text style={styles.texto}>CNPJ: {cnpj}</Text>
    <Text style={styles.texto}>Razão Social: {razao_social}</Text>
    <Text style={styles.texto}>Nome Fantasia: {nome_fantasia}</Text>
    <Text style={styles.texto}>Cidade: {municipio}</Text>
    <Text style={styles.texto}>UF: {uf}</Text>
  </View>
);

// Card para dados de Banco
export const CardBanco = ({ code, name, fullName, ispb }) => (
  <View style={styles.card}>
    <Text style={styles.texto}>Código: {code}</Text>
    <Text style={styles.texto}>Nome: {name}</Text>
    <Text style={styles.texto}>Nome Completo: {fullName}</Text>
    <Text style={styles.texto}>ISPB: {ispb}</Text>
  </View>
);

// Card para dados de Município IBGE
export const CardIBGE = ({ id, nome, microrregiao }) => (
  <View style={styles.card}>
    <Text style={styles.texto}>Código IBGE: {id}</Text>
    <Text style={styles.texto}>Nome: {nome}</Text>
    {microrregiao && microrregiao.mesorregiao && (
      <>
        <Text style={styles.texto}>Microrregião: {microrregiao.nome}</Text>
        <Text style={styles.texto}>Mesorregião: {microrregiao.mesorregiao.nome}</Text>
      </>
    )}
  </View>
);

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#f8f8f8',
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  texto: {
    fontSize: 16,
    color: '#333',
  }
});
