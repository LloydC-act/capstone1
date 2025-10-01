import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import Toast from 'react-native-toast-message';

const Register = () => {
  const router = useRouter();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    return emailRegex.test(email);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setEmailError(validateEmail(value) ? '' : 'Please enter a valid email');
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setPasswordError(value.length < 6 ? 'Password must be at least 6 characters' : '');
  };

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value);
    if (value.length < 6) {
      setConfirmPasswordError('Password must be at least 6 characters');
    } else if (value !== password) {
      setConfirmPasswordError('Passwords do not match');
    } else {
      setConfirmPasswordError('');
    }
  };

  const validateFields = () => {
    if (!name || !username || !phoneNumber || !email || !password || !confirmPassword) {
      setError('All fields are required');
      return false;
    }
    if (emailError || passwordError || confirmPasswordError) {
      setError('Please fix the errors before submitting');
      return false;
    }
    return true;
  };

  const handleSignUp = () => {
    if (!validateFields()) return;
    setLoading(true);

    // Simulate server delay
    setTimeout(() => {
      setLoading(false);

      // Fake username check (for demo only)
      if (username.toLowerCase() === "taken") {
        Alert.alert("Registration Failed", "Username already taken.");
        return;
      }

      Toast.show({
        type: 'success',
        text1: 'Registration successful!',
      });

      // Navigate to baby registration page
      router.replace('/baby');
    }, 1500);
  };

    const keyboardOffset = Platform.select({ ios: 0, android: 0 });

  return (
    <View style={styles.container}>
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
      <View style={styles.header} >
        <Text style={styles.logoText}>
          SensiCrib
        </Text>
        <Text style={styles.tagline}>
          Smart Care Starts Here.
        </Text>
        <Text variant="headlineMedium" style={styles.registerText}>Create an account</Text>
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TextInput label="Full Name" mode="outlined" style={styles.input} theme={{ roundness: 30 }} value={name} onChangeText={setName} />
      <TextInput label="Username" mode="outlined" style={styles.input} theme={{ roundness: 30 }} value={username} onChangeText={setUsername} />
      <TextInput label="Phone number" mode="outlined" style={styles.input} theme={{ roundness: 30 }} value={phoneNumber} onChangeText={setPhoneNumber} />
      <TextInput
        label="Email"
        mode="outlined"
        style={styles.input}
        theme={{ roundness: 30 }}
        value={email}
        onChangeText={handleEmailChange}
        error={!!emailError}
      />
      {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

      <TextInput
        label="Password"
        mode="outlined"
        secureTextEntry={!showPassword}
        style={styles.input}
        theme={{ roundness: 30 }}
        value={password}
        onChangeText={handlePasswordChange}
        error={!!passwordError}
        right={
          <TextInput.Icon
            icon={showPassword ? 'eye-off' : 'eye'}
            onPress={() => setShowPassword(!showPassword)}
          />
        }
      />
      {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

      <TextInput
        label="Confirm Password"
        mode="outlined"
        secureTextEntry={!showConfirmPassword}
        style={styles.input}
        theme={{ roundness: 30 }}
        value={confirmPassword}
        onChangeText={handleConfirmPasswordChange}
        error={!!confirmPasswordError}
        right={
          <TextInput.Icon
            icon={showConfirmPassword ? 'eye-off' : 'eye'}
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          />
        }
      />
      {confirmPasswordError ? <Text style={styles.errorText}>{confirmPasswordError}</Text> : null}

      <Text style={styles.termsText}>
        By clicking Sign Up, you agree to our{' '}
        <Text style={styles.termsLink}>Terms</Text>,{' '}
        <Text style={styles.termsLink}>Privacy Policy</Text>, and{' '}
        <Text style={styles.termsLink}>Cookies Policy</Text>.
      </Text>

      <Button mode="contained" style={styles.button} labelStyle={{ color: '#000' }} onPress={handleSignUp} disabled={loading}>
        {loading ? "Signing up..." : "Sign Up"}
      </Button>

      <View style={styles.footer}>
        <Text style={styles.linkText1}>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.replace('/login')}>
          <Text style={styles.linkText}>Login</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
      </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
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
  scrollContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  header: {
    alignItems: 'center',
  },
  registerText: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 25,

  },
  input: {
    marginBottom: 10,
    width: 250,
    alignSelf: 'center',
  },
  button: {
    marginBottom: 5,
    width: 120,
    alignSelf: 'center',
    backgroundColor: '#fff'
  },
  footer: {
    flexDirection: 'row',
  },
  linkText: {
    color: '#fff',
    textDecorationLine: 'underline',
  },
  errorText: {
    color: 'red',
    marginBottom: 8,
  },
  termsText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#fff',
    marginVertical: 10,
    marginTop: -5,
  },
  termsLink: {
    color: '#fff',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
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
  linkText1: {
    color: '#fff',
  }
});

export default Register;
