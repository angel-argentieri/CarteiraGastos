import { View, Text, Pressable, StyleSheet } from 'react-native';
import { formatarMoeda } from '../utils/formatador';

export default function GastoItem({ gasto, onExcluir }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.descricao}>{gasto.descricao}</Text>
        <Text style={styles.valor}>{formatarMoeda(gasto.valor)}</Text>
        <Text style={styles.categoria}>{gasto.categoria}</Text>
      </View>
      <Pressable onPress={() => onExcluir(gasto.id)}>
        <Text style={styles.excluir}>Excluir</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#e9ecef', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  descricao: { fontSize: 16, fontWeight: 'bold', color: '#212529' },
  valor: { fontSize: 14, fontWeight: '600', color: '#198754', marginVertical: 2 },
  categoria: { fontSize: 12, color: '#6c757d', fontStyle: 'italic' },
  excluir: { color: '#dc3545', fontWeight: 'bold' }
});