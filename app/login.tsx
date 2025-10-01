import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { supabase } from '../utils/supabaseclient';

const Login = () => {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isValid = username.trim().length > 0 && password.length > 0;

  const handleLogin = async () => {
    const name = username.trim();
    if (!isValid) {
      Toast.show({ type: 'error', text1: 'Missing fields', text2: 'Please enter username and password' });
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    try {
      const { data: userRow, error: userError } = await supabase
        .from('users')
        .select('email')
        .eq('username', name)
        .single();

      if (userError || !userRow?.email) {
        Toast.show({ type: 'error', text1: 'Login Failed', text2: 'Username not found' });
        setLoading(false);
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: userRow.email,
        password,
      });

      if (error) {
        Toast.show({ type: 'error', text1: 'Login Failed', text2: error.message });
        setLoading(false);
        return;
      }

      if (data?.user) {
        Toast.show({ type: 'success', text1: 'Welcome', text2: `Hello ${data.user.email}` });
        router.replace('/(tabs)');
      } else {
        Toast.show({ type: 'error', text1: 'Login Failed', text2: 'Unknown response from server' });
      }
    } catch (err) {
      console.error(err);
      Toast.show({ type: 'error', text1: 'Error', text2: 'Something went wrong. Try again.' });
    } finally {
      setLoading(false);
    }
  };

  const keyboardOffset = Platform.select({ ios: 0, android: 0 });

  return (
    <SafeAreaView style={styles.container} >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={keyboardOffset}
        style={{ flex: 1, width: '100%' }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
          >
      <View style={styles.h1}>
        <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
      </View>

      <View style={styles.header}>
        <Text style={styles.logoText}>
          SensiCrib
        </Text>
        <Text style={styles.tagline}>
          Smart Care Starts Here.
        </Text>
      </View>

      <TextInput
        label="Username"
        mode="outlined"
        style={styles.input}
        theme={{
        roundness: 30}}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        returnKeyType="next"
      />
      <TextInput
        label="Password"
        mode="outlined"
        secureTextEntry={!showPassword}
        style={styles.input}
        theme={{
        roundness: 30}}
        value={password}
        onChangeText={setPassword}
        textContentType="password"
        returnKeyType="done"
        right={
          <TextInput.Icon
            icon={showPassword ? 'eye-off' : 'eye'}
            onPress={() => setShowPassword(!showPassword)}
          />
        }
      />

      <Button
        mode="contained"
        style={styles.button}
        labelStyle={{ color: '#000' }}
        onPress={handleLogin}
      >
        {loading ? <ActivityIndicator color="#000" /> : 'Login'}
      </Button>

      <View style={styles.footer}>
        <Text style={styles.linkText} onPress={() => router.push('/recovery')}>Forgot Password?</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.linkText1}>Doesn't have an account? </Text>
        <Text style={styles.linkText} onPress={() => router.push('/register')}>Sign up</Text>
      </View>
      <Toast />
      </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#0b4f6c',
  },
  scrollContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginTop: -20,
  },
  input: {
    marginBottom: 16,
    width: '90%',
    alignSelf: 'center',
  },
  button: {
    width: 120,
    alignSelf: 'center',
    marginBottom: 5,
    backgroundColor: '#fff',
  },
  h1: {
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  linkText1: {
    color: '#fff',
  },
  linkText: {
    color: '#fff',
    textDecorationLine: 'underline',
  },
  logo: {
    width: 385,
    height: 289,
    marginBottom: -50,
  },
  logoText: {
    fontSize: 64,
    fontWeight: 'bold',   // ensures bold rendering
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    fontFamily: 'SpicyRice', // ✅ custom font
  },
  tagline: {
    fontSize: 18,
    color: '#fff',
    marginTop: -20,
    fontStyle: 'italic',
    marginBottom: 10
  },
});

export default Login;
