import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PairDeviceScreen() {
  const { qrData } = useLocalSearchParams<{ qrData?: string }>();
  const [devices, setDevices] = useState<string[]>([]);
  const [connectedDevice, setConnectedDevice] = useState<string | null>(null);

  // When QR is scanned, add to device list
  useEffect(() => {
    if (qrData && !devices.includes(qrData)) {
      setDevices((prev) => [...prev, qrData]);
    }
  }, [qrData]);

  const connectToDevice = (device: string) => {
    console.log("Connecting to", device);
    setConnectedDevice(device);
    // Navigate to tabs after connection
    router.push("/babyinfo");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.logo}>SensiCrib</Text>
        <Text style={styles.subtitle}>Smart Care Starts Here.</Text>

        <Text style={styles.sectionTitle}>Pair device</Text>

        {/* Scan button */}
        <TouchableOpacity style={styles.scanButton} onPress={() => router.push("/qr")}>
          <Text style={styles.scanButtonText}>Scan for ESP32</Text>
        </TouchableOpacity>

        {/* List of devices */}
        <View style={styles.foundBox}>
          <Text style={styles.sectionTitle}>Nearby ESP32</Text>
          {devices.length === 0 ? (
            <Text style={styles.foundLabel}>No devices found yet.</Text>
          ) : (
            <FlatList
              data={devices}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.deviceRow} onPress={() => connectToDevice(item)}>
                  <Text style={styles.deviceText}>{item}</Text>
                  {connectedDevice === item && (
                    <Text style={styles.connectStatus}>✅ Connected</Text>
                  )}
                </TouchableOpacity>
              )}
            />
          )}
        </View>

        <View style={{ flex: 1 }} />

        <TouchableOpacity style={styles.continueButton} disabled={!connectedDevice}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0E5A6F" },
  inner: { paddingHorizontal: 24, paddingTop: 30, flex: 1, alignItems: "center" },
  logo: { fontSize: 36, fontWeight: "800", color: "white" },
  subtitle: { color: "#d8f0f3", fontSize: 12, marginTop: 6, marginBottom: 24 },
  sectionTitle: { color: "white", fontSize: 20, marginBottom: 16 },
  scanButton: { backgroundColor: "white", paddingVertical: 12, paddingHorizontal: 28, borderRadius: 28, marginBottom: 16 },
  scanButtonText: { color: "#0E5A6F", fontWeight: "700", fontSize: 16 },
  foundBox: { marginTop: 8, backgroundColor: "#dff3f5", padding: 16, borderRadius: 8, marginBottom: 18, width: "100%" },
  foundLabel: { color: "#083f45", fontWeight: "600" },
  deviceRow: { paddingVertical: 12, paddingHorizontal: 10, backgroundColor: "white", borderRadius: 8, marginVertical: 4, flexDirection: "row", justifyContent: "space-between" },
  deviceText: { color: "#0E5A6F", fontWeight: "600" },
  connectStatus: { color: "green", marginLeft: 10 },
  continueButton: { backgroundColor: "white", paddingVertical: 12, paddingHorizontal: 26, borderRadius: 28, minWidth: 180, alignItems: "center", marginBottom: Platform.OS === "ios" ? 30 : 16 },
  continueText: { color: "#0E5A6F", fontWeight: "700" },
});
