import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { supabase } from '../../lib/supabase';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleRegister() {
    setError('');
    const { error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) {
      setError(error.message);
      return;
    }

    alert("Conta criada! Agora faça login.");
    navigation.goBack();
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Criar conta</Text>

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
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, padding: 12, marginTop: 10 }}
      />

      <TouchableOpacity
        onPress={handleRegister}
        style={{ backgroundColor: 'green', padding: 15, marginTop: 20 }}
      >
        <Text style={{ color: '#fff', textAlign: 'center' }}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}