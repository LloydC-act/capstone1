import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* SAFE Banner */}
      <View style={styles.safeBanner}>
        <Text style={styles.safeText}>SAFE</Text>
      </View>

      {/* Status Boxes */}
      <View style={styles.statusContainer}>
        <View style={styles.row}>
          <View style={styles.labelBox}>
            <Text style={styles.labelText}>Weight</Text>
          </View>
          <View style={styles.valueBox}>
            <Text style={styles.valueText}>5.2 kg</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.labelBox}>
            <Text style={styles.labelText}>Temperature</Text>
          </View>
          <View style={styles.valueBox}>
            <Text style={styles.valueText}>22.5C</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.labelBox}>
            <Text style={styles.labelText}>Sound Level</Text>
          </View>
          <View style={styles.valueBox}>
            <Text style={styles.valueText}>40 db</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.labelBox}>
            <Text style={styles.labelText}>Movement</Text>
          </View>
          <View style={styles.valueBox}>
            <Text style={styles.valueText}>resting</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center', // <-- centers vertically
  },
  safeBanner: {
    backgroundColor: '#32CD32',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginBottom: 30,
  },
  safeText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  statusContainer: {
    width: '80%',
    gap: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  labelBox: {
    backgroundColor: '#0B3C5D',
    padding: 12,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  labelText: {
    color: '#fff',
    fontWeight: '600',
  },
  valueBox: {
    backgroundColor: '#32CD32',
    padding: 12,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  valueText: {
    color: '#fff',
    fontWeight: '600',
  },
});
