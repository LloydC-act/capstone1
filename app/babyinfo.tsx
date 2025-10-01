import { useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

const BabyInfo = () => {
  const { babyName, gender, birthdate } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>Welcome to SensiCrib!</Text>
      <Text style={styles.subtitle}>Hello, Parent!</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Baby's Name: <Text style={styles.value}>{babyName}</Text></Text>
        <Text style={styles.label}>Gender: <Text style={styles.value}>{gender}</Text></Text>
        <Text style={styles.label}>Birthday: <Text style={styles.value}>{birthdate}</Text></Text>
      </View>

      <Text style={styles.footer}>
        System is running and actively monitoring...
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0b4f6c",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    width: 280,
    marginBottom: 20,
  },
  label: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 8,
  },
  value: {
    fontWeight: "normal",
  },
  footer: {
    color: "#fff",
    fontSize: 14,
    marginTop: 10,
  },
});

export default BabyInfo;
