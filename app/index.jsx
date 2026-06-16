import { View, FlatList, Text, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { useState, useCallback } from 'react';
import GastoItem from '../src/components/GastoItem';
import { buscarGastos } from '../src/storage/gastoStorage';
import { formatarMoeda } from '../src/utils/formatador';

export default function Home() {
  const [gastos, setGastos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [])
  );

  async function carregar() {
    const lista = await buscarGastos();
    setGastos(lista);
  }

  async function excluir(id) {
    const novaLista = gastos.filter(item => item.id !== id);
    setGastos(novaLista);
    await salvarGastos(novaLista);
  }

  // Regra do requisito 6 (Totalizador)
  const totalGasto = gastos.reduce((sum, item) => sum + Number(item.valor || 0), 0);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.push('/cadastrar')}>
        <Text style={styles.novoGasto}>+ Novo Gasto</Text>
      </Pressable>

      <View style={styles.cardTotal}>
        <Text style={styles.totalTexto}>Total de registros: {gastos.length}</Text>
        <Text style={styles.totalValor}>Total gasto: {formatarMoeda(totalGasto)}</Text>
      </View>

      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <GastoItem gasto={item} onExcluir={excluir} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 20 },
  novoGasto: { fontSize: 16, color: '#007AFF', fontWeight: 'bold', textAlign: 'right', marginBottom: 20 },
  cardTotal: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#e9ecef' },
  totalTexto: { fontSize: 14, color: '#6c757d' },
  totalValor: { fontSize: 20, fontWeight: 'bold', color: '#212529', marginTop: 4 }
});