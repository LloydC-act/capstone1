import { BarcodeScanningResult, CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function QRScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [qrData, setQrData] = useState<string | null>(null);

  useEffect(() => {
    if (!permission) requestPermission();
  }, [permission]);

  const handleBarCodeScanned = (result: BarcodeScanningResult) => {
    if (scanned) return;
    setScanned(true);
    setQrData(result.data); // store the QR data instead of navigating right away
  };

  const handleConnect = () => {
    if (!qrData) return;
    // Navigate to PairDevice screen with QR data
    router.push({ pathname: "/connect", params: { qrData } });
  };

  if (!permission) {
    return (
      <SafeAreaView style={styles.scannerFallback}>
        <Text style={styles.scannerText}>Requesting camera permission...</Text>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.scannerFallback}>
        <Text style={styles.scannerText}>No access to camera. Please enable permissions.</Text>
        <TouchableOpacity style={styles.smallButton} onPress={requestPermission}>
          <Text style={styles.smallButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.scannerContainer}>
      {!scanned ? (
        <>
          <CameraView
            style={StyleSheet.absoluteFillObject}
            onBarcodeScanned={handleBarCodeScanned}
            barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
          />
          <View style={styles.overlayTop}>
            <Text style={styles.scanTitle}>Scan QR code</Text>
          </View>
        </>
      ) : (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>QR Scanned:</Text>
          <Text style={styles.qrValue}>{qrData}</Text>

          <TouchableOpacity style={styles.connectButton} onPress={handleConnect}>
            <Text style={styles.connectButtonText}>Tap here to connect</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.smallButton, { marginTop: 16 }]}
            onPress={() => {
              setScanned(false);
              setQrData(null);
            }}
          >
            <Text style={styles.smallButtonText}>Scan Again</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.overlayBottom}>
        <TouchableOpacity style={styles.smallButton} onPress={() => router.back()}>
          <Text style={styles.smallButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scannerContainer: { flex: 1, backgroundColor: "black" },
  scannerFallback: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#0E5A6F",
  },
  scannerText: { color: "white", fontSize: 16, marginBottom: 12 },
  overlayTop: { position: "absolute", top: 40, left: 0, right: 0, alignItems: "center" },
  overlayBottom: { position: "absolute", bottom: 40, left: 0, right: 0, alignItems: "center" },
  scanTitle: { color: "white", fontSize: 18, fontWeight: "600" },

  resultContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#0E5A6F",
  },
  resultText: { fontSize: 16, color: "white", marginBottom: 8 },
  qrValue: { fontSize: 14, color: "#FFD700", marginBottom: 20 },

  connectButton: {
    backgroundColor: "#FFD700",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  connectButtonText: { color: "#0E5A6F", fontSize: 16, fontWeight: "700" },

  smallButton: {
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  smallButtonText: { color: "#0E5A6F", fontWeight: "700" },
});
