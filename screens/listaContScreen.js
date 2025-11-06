// screens/listaContScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function ListaContScreen({ navigation }) {
  const [contatos, setContatos] = useState([]);

  const API_URL = 'http://localhost:3001/contato'; // endpoint do json-server

  // Carrega contatos do json-server
  const carregarContatos = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setContatos(data);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível carregar os contatos.');
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', carregarContatos);
    return unsubscribe;
  }, [navigation]);

  // Excluir contato
  const excluirContato = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      carregarContatos();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível excluir o contato.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Contatos</Text>

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.telefone}>{item.telefone}</Text>
            <TouchableOpacity
              style={styles.botaoExcluir}
              onPress={() => excluirContato(item.id)}
            >
              <Text style={styles.textoExcluir}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.navigate('Contato')}
      >
        <Text style={styles.textoBotao}>Cadastrar Contato</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  telefone: {
    fontSize: 16,
    color: '#555',
  },
  botaoExcluir: {
    backgroundColor: '#cc0000',
    padding: 8,
    borderRadius: 5,
    marginTop: 10,
    alignItems: 'center',
  },
  textoExcluir: {
    color: '#fff',
    fontWeight: 'bold',
  },
  botaoVoltar: {
    backgroundColor: '#0066cc',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
