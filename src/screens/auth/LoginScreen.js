import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { supabase } from '../../lib/supabase';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin() {
    setError('');
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      setError(error.message);
      return;
    }

    navigation.replace("HomeTabs");
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Login</Text>

      {error !== "" && (
        <Text style={{ color: 'red', marginTop: 10 }}>{error}</Text>
      )}

      <TextInput
        placeholder="Seu email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 12, marginTop: 20 }}
      />

      <TextInput
        placeholder="Sua senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 12, marginTop: 10 }}
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={{ backgroundColor: '#2196f3', padding: 15, marginTop: 20 }}
      >
        <Text style={{ color: '#fff', textAlign: 'center' }}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Register")}
        style={{ marginTop: 20 }}
      >
        <Text style={{ textAlign: 'center' }}>Criar uma conta</Text>
      </TouchableOpacity>
    </View>
  );
}