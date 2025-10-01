import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import Toast from 'react-native-toast-message';

const BabyRegister = () => {
  const router = useRouter();

  const [babyName, setBabyName] = useState('');
  const [gender, setGender] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBabyRegister = async () => {
    if (!babyName || !gender || !birthdate) {
      Toast.show({
        type: 'error',
        text1: 'Missing Fields',
        text2: 'Please fill in all fields before saving.',
      });
      return;
    }

    setLoading(true);

    // Simulate API delay
    setTimeout(() => {
      // Fake success
      Toast.show({
        type: 'success',
        text1: 'Success 🎉',
        text2: 'Baby registered successfully!',
      });

      setLoading(false);

      // Navigate after success
      router.replace('/connect');
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <View style={styles.h1}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <View style={styles.header}>
        <Text style={styles.logoText}>
          SensiCrib
        </Text>
        <Text style={styles.tagline}>
          Smart Care Starts Here.
        </Text>
        <Text variant="headlineMedium" style={styles.registerText}>
          Enter Baby's Info
        </Text>
      </View>

      <TextInput
        label="Baby Name"
        mode="outlined"
        style={styles.input}
        value={babyName}
        onChangeText={setBabyName}
      />

      <TextInput
        label="Gender (Male/Female)"
        mode="outlined"
        style={styles.input}
        value={gender}
        onChangeText={setGender}
      />

      <TextInput
        label="Birthdate (YYYY-MM-DD)"
        mode="outlined"
        style={styles.input}
        value={birthdate}
        onChangeText={setBirthdate}
      />

      <Button
        mode="contained"
        style={styles.button}
        onPress={handleBabyRegister}
        loading={loading}
        disabled={loading}
      >
        Save
      </Button>
      <Toast />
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
  registerText: {
    fontWeight: 'bold',
    color: '#fff',
  },
  input: {
    marginBottom: 16,
    width: 250,
    alignSelf: 'center',
  },
  button: {
    marginBottom: 5,
    width: 120,
    alignSelf: 'center',
  },
  h1: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  logo: {
    width: 285,
    height: 189,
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

export default BabyRegister;
