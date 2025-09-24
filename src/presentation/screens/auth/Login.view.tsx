import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { AuthStackParamList } from '../../navigation/RootNavigator';
import { useAuthVM } from '../../../viewmodels/auth/useAuthVM';

type Nav = StackNavigationProp<AuthStackParamList, 'Login'>;

export default function LoginView() {
  const navigation = useNavigation<Nav>();
  const { state, actions } = useAuthVM(); // email, password, loading, error + setEmail, setPassword, signIn
  const [greeting, setGreeting] = useState('Hola');

  useEffect(() => {
    const hora = new Date().getHours();
    if (hora >= 6 && hora < 12) setGreeting('Buenos días');
    else if (hora >= 12 && hora < 18) setGreeting('Buenas tardes');
    else setGreeting('Buenas noches');
  }, []);

  return (
    <ImageBackground
      source={require('../../../../assets/login.jpg')}
      style={styles.background}
      imageStyle={{ opacity: 0.9 }}
      accessible
      accessibilityLabel="Fondo de pantalla de inicio de sesión"
    >
      <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', android: undefined })} style={{ flex: 1 }}>
        <View style={styles.container}>
          <Image source={require('../../../../assets/logo.jpg')} style={styles.logo} />
          <Text style={styles.title}>Login</Text>
          <Text style={styles.greeting}>{greeting}</Text>

          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            placeholderTextColor="#fff"
            keyboardType="email-address"
            autoCapitalize="none"
            value={state.email}
            onChangeText={actions.setEmail}
            textContentType="username"
            accessibilityLabel="Campo de correo electrónico"
          />

          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            placeholderTextColor="#fff"
            secureTextEntry
            value={state.password}
            onChangeText={actions.setPassword}
            textContentType="password"
            accessibilityLabel="Campo de contraseña"
          />

          {state.error ? <Text style={styles.errorText}>{state.error}</Text> : null}

          <TouchableOpacity
            style={[styles.button, state.loading && styles.buttonDisabled]}
            onPress={actions.signIn}
            disabled={state.loading}
            accessibilityRole="button"
            accessibilityLabel="Botón iniciar sesión"
          >
            {state.loading ? <ActivityIndicator /> : <Text style={styles.buttonText}>Iniciar Sesión</Text>}
          </TouchableOpacity>

          {/* TODO: Habilitar cuando exista la ruta ForgotPassword en el AuthStack */}
          {/* <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
          </TouchableOpacity> */}

          <TouchableOpacity onPress={() => navigation.navigate('Register')} accessibilityRole="button">
            <Text style={styles.registerText}>¿No tienes una cuenta? Regístrate</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, justifyContent: 'center' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  logo: { width: 150, height: 150, borderRadius: 50, marginBottom: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  greeting: { fontSize: 20, color: '#fff', marginBottom: 20 },
  input: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 16,
    color: '#fff',
  },
  button: {
    width: '100%',
    backgroundColor: '#f76c6c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 14,
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  forgotText: { color: '#E63946', fontSize: 14, marginBottom: 8 },
  registerText: { color: '#fff', fontSize: 14, textDecorationLine: 'underline' },
  errorText: { color: '#ffdddd', marginBottom: 8, textAlign: 'center' },
});
