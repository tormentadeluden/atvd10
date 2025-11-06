// screens/loginScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleLogin = async () => {
    setMensagem('');

    if (!email || !senha) {
      setMensagem('⚠️ Preencha todos os campos.');
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, senha);
      console.log('Login realizado:', userCredential.user);
      setMensagem('✅ Login realizado com sucesso!');

      // Redireciona para a lista de contatos após 1 segundo
      setTimeout(() => navigation.replace('lista Contato'), 1000);
    } catch (error) {
      console.error('Erro no login:', error);
      let mensagemErro = '❌ Erro ao fazer login.';
      if (error.code === 'auth/invalid-email') mensagemErro = '❌ Email inválido.';
      if (error.code === 'auth/user-not-found') mensagemErro = '❌ Usuário não encontrado.';
      if (error.code === 'auth/wrong-password') mensagemErro = '❌ Senha incorreta.';
      setMensagem(mensagemErro);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      {mensagem !== '' && (
        <Text
          style={[
            styles.mensagem,
            mensagem.includes('sucesso') ? styles.sucesso : styles.erro,
          ]}
        >
          {mensagem}
        </Text>
      )}

      <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
        <Text style={styles.link}>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  button: {
    width: '100%',
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  link: {
    marginTop: 15,
    color: '#007BFF',
  },
  mensagem: {
    marginTop: 15,
    fontSize: 16,
    textAlign: 'center',
  },
  sucesso: {
    color: 'green',
  },
  erro: {
    color: 'red',
  },
});
