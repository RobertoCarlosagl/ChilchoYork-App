// src/presentation/screens/auth/Register.view.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { AuthStackParamList } from '../../navigation/RootNavigator';
import { useAuthVM } from '../../../viewmodels/auth/useAuthVM';

type Nav = StackNavigationProp<AuthStackParamList, 'Register'>;

export default function RegisterView() {
  const navigation = useNavigation<Nav>();
  const { state, actions } = useAuthVM(); // usamos state.loading/error y actions.signUp(...)
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [domicilio, setDomicilio] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleRegister = async () => {
    setLocalError(null);
    if (!correo || !password || !nombre) {
      setLocalError('Completa los campos obligatorios.');
      return;
    }
    if (password !== confirmPassword) {
      setLocalError('Las contraseñas no coinciden.');
      return;
    }
    // Se asume que actions.signUp devuelve true/false o lanza error; el VM gestionará state.loading/state.error.
    const ok = await actions.signUp({
      email: correo,
      password,
      profile: { name: nombre, phone: telefono, address: domicilio },
    });
    if (ok) navigation.navigate('Login');
  };

  return (
    <ImageBackground
      source={require('../../../../assets/RS.jpg')}
      style={styles.background}
      imageStyle={{ opacity: 0.95 }}
      accessible
      accessibilityLabel="Fondo de pantalla de registro de usuario"
    >
      <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', android: undefined })} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>Registro Usuario</Text>
          </View>

          <View style={styles.inputContainer}>
            <Image source={require('../../../../assets/usuario.jpg')} style={styles.icon} />
            <TextInput
              placeholder="Nombre"
              style={styles.input}
              value={nombre}
              onChangeText={setNombre}
              placeholderTextColor="#000"
              accessibilityLabel="Nombre completo"
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={require('../../../../assets/contacto.png')} style={styles.icon} />
            <TextInput
              placeholder="Número de teléfono"
              style={styles.input}
              value={telefono}
              onChangeText={setTelefono}
              keyboardType="phone-pad"
              placeholderTextColor="#000"
              accessibilityLabel="Número de teléfono"
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={require('../../../../assets/correo.png')} style={styles.icon} />
            <TextInput
              placeholder="Correo Electrónico"
              style={styles.input}
              value={correo}
              onChangeText={setCorreo}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#000"
              accessibilityLabel="Correo electrónico"
              returnKeyType="next"
              textContentType="username"
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={require('../../../../assets/domicilio.png')} style={styles.icon} />
            <TextInput
              placeholder="Domicilio"
              style={styles.input}
              value={domicilio}
              onChangeText={setDomicilio}
              placeholderTextColor="#000"
              accessibilityLabel="Domicilio"
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={require('../../../../assets/seguridad.jpg')} style={styles.icon} />
            <TextInput
              placeholder="Contraseña"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor="#000"
              accessibilityLabel="Contraseña"
              textContentType="newPassword"
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={require('../../../../assets/seguridad.jpg')} style={styles.icon} />
            <TextInput
              placeholder="Confirmar Contraseña"
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              placeholderTextColor="#000"
              accessibilityLabel="Confirmar contraseña"
              textContentType="newPassword"
              returnKeyType="done"
            />
          </View>

          {localError ? <Text style={styles.errorText}>{localError}</Text> : null}
          {state.error ? <Text style={styles.errorText}>{state.error}</Text> : null}

          <TouchableOpacity
            style={[styles.registerButton, state.loading && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={state.loading}
            accessibilityRole="button"
            accessibilityLabel="Registrar Usuario"
          >
            {state.loading ? <ActivityIndicator /> : <Text style={styles.registerText}>Registrar Usuario</Text>}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, resizeMode: 'cover' },
  container: { alignItems: 'center', paddingBottom: 40, paddingTop: 30 },
  headerContainer: {
    backgroundColor: '#2D2D2D',
    padding: 10,
    borderColor: 'black',
    borderWidth: 1,
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
  },
  headerText: { fontSize: 40, color: 'white', fontFamily: 'Itim' },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.4)',
    borderRadius: 40,
    paddingHorizontal: 15,
    width: '85%',
    height: 58,
    marginVertical: 8,
  },
  icon: { width: 42, height: 42, marginRight: 10, borderRadius: 8 },
  input: { flex: 1, fontSize: 18, color: '#000', fontFamily: 'Itim' },
  registerButton: {
    backgroundColor: '#D82727',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 40,
    marginTop: 20,
  },
  buttonDisabled: { opacity: 0.7 },
  registerText: { color: 'white', fontSize: 24, fontFamily: 'Itim' },
  errorText: { color: '#ffdddd', textAlign: 'center', marginTop: 6, paddingHorizontal: 24 },
});
