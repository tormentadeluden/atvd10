// screens/contatosScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';

export default function ContatosScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');

  const salvarContato = async () => {
  if (!nome || !telefone) {
    Alert.alert('Erro', 'Preencha todos os campos!');
    return;
  }

  try {
    const response = await fetch('http://localhost:3001/contato', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, telefone }),
    });

    if (response.ok) {
      Alert.alert('Sucesso', 'Contato salvo com sucesso!');
      setNome('');
      setTelefone('');
    } else {
      Alert.alert('Erro', 'Não foi possível salvar o contato.');
    }
  } catch (error) {
    console.error(error);
    Alert.alert('Erro', 'Falha na conexão com o servidor.');
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Contatos</Text>

      <TextInput
        placeholder="Nome"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        placeholder="Telefone"
        style={styles.input}
        keyboardType="phone-pad"
        value={telefone}
        onChangeText={setTelefone}
      />

      <TouchableOpacity style={styles.botao} onPress={salvarContato}>
        <Text style={styles.textoBotao}>Salvar Contato</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, { backgroundColor: '#555' }]}
        onPress={() => navigation.navigate('lista Contato')}
      >
        <Text style={styles.textoBotao}>Ver Lista de Contatos</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  botao: {
    width: '100%',
    backgroundColor: '#0066cc',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 5,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
