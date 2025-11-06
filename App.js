// App.js
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import listaCont from './screens/listaContScreen';
import Cadastro from './screens/cadastroScreen';
import Contato from './screens/contatosScreen';
import LoginScreen from './screens/loginScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="lista Contato"
          component={listaCont}
          options={{ title: 'Lista de Contatos' }}
        />
        <Stack.Screen
          name="Contato"
          component={Contato}
          options={{ title: 'Contato' }}
        />
        <Stack.Screen
          name="Cadastro"
          component={Cadastro}
          options={{ title: 'Contato' }}
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Login' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
