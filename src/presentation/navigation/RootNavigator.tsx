// src/presentation/navigation/RootNavigator.tsx
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { auth, onAuthStateChanged, type User } from '../../services/firebase';

// Screens
import LoginView from '../screens/auth/Login.view';
import RegisterView from '../screens/auth/Register.view';
import MenuView from '../screens/menu/Menu.view'; // <- asegúrate que el default export sea MenuView

// Tipos
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppStackParamList = {
  Menu: undefined;
};

const AuthStack = createStackNavigator<AuthStackParamList>();
const AppStack = createStackNavigator<AppStackParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen name="Login" component={LoginView} options={{ title: 'Login' }} />
      <AuthStack.Screen name="Register" component={RegisterView} options={{ title: 'Registro' }} />
    </AuthStack.Navigator>
  );
}

function AppNavigator() {
  return (
    <AppStack.Navigator>
      <AppStack.Screen name="Menu" component={MenuView} options={{ title: 'Menú' }} />
    </AppStack.Navigator>
  );
}

export default function RootNavigator() {
  const [user, setUser] = useState<User | null>(null);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    // 👇 pasar 'auth' como primer argumento
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setBooting(false);
    });
    return unsub;
  }, []);

  if (booting) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return user ? <AppNavigator /> : <AuthNavigator />;
}
