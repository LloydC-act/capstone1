import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';

const Recovery = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const router = useRouter();

  const handleCheckEmail = () => {
    setMessage('');
    setError('');
    setIsEmailVerified(false);

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    // Fake verification
    setIsEmailVerified(true);
    setMessage('Email verified. You can now reset your password.');
  };

  const handlePasswordReset = () => {
    setMessage('');
    setError('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    // Fake password reset action
    setMessage('A password reset link has been sent to your email.');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>
          SensiCrib
        </Text>
        <Text style={styles.tagline}>
          Smart Care Starts Here.
        </Text>
        <Text variant="headlineMedium" style={styles.recoveryText}>
          Reset Your Password
        </Text>
      </View>
      <TextInput
        label="Email"
        mode="outlined"
        style={styles.input}
        theme={{ roundness: 30 }}
        value={email}
        onChangeText={setEmail}
        editable={!isEmailVerified}
      />
      {!isEmailVerified ? (
        <Button mode="contained" style={styles.button} labelStyle={{ color: '#000' }} onPress={handleCheckEmail}>
          Verify Email
        </Button>
      ) : (
        <Button mode="contained" style={styles.button} labelStyle={{ color: '#000' }} onPress={handlePasswordReset}>
          Send Password Reset Link
        </Button>
      )}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      {message ? <Text style={styles.successText}>{message}</Text> : null}
      <View style={styles.footer}>
        <TouchableOpacity onPress={() => router.replace('/login')}>
          <Text style={styles.linkText}>Back to Login</Text>
        </TouchableOpacity>
      </View>
    </View>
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
  header: {
    alignItems: 'center',
    marginTop: -20,
  },
  recoveryText: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 23,
    marginTop: 10,
  },
  input: {
    marginTop: 5,
    marginBottom: 10,
    width: 300,
    alignSelf: 'center',
  },
  button: {
    marginBottom: 16,
    width: 150,
    alignSelf: 'center',
    backgroundColor: '#fff',
    marginTop: 10
  },
  h1: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  footer: {
    flexDirection: 'row',
  },
  linkText: {
    color: '#fff',
    textDecorationLine: 'underline',
  },
  logo: {
    width: 285,
    height: 189,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 8,
  },
  successText: {
    color: 'green',
    textAlign: 'center',
    marginBottom: 8,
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
    marginTop: -15,
    fontStyle: 'italic',
  },
});

export default Recovery;
