import Slider from '@react-native-community/slider';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProgressBar } from 'react-native-paper';

export default function ThresholdScreen() {
  const [maxTemp, setMaxTemp] = useState(28.0);
  const [minTemp, setMinTemp] = useState(26.0);
  const [soundSensitivity, setSoundSensitivity] = useState(74);
  const [weightRange, setWeightRange] = useState(5.2);

  const handleSave = () => {
    alert(
      `Saved Settings:\n\nMax Temp: ${maxTemp}°C\nMin Temp: ${minTemp}°C\nSound Sensitivity: ${soundSensitivity} dB\nWeight Range: ${weightRange} kg`
    );
  };

  // helper to decide color (green if below mid, red if above mid)
  const getColor = (value: number, min: number, max: number) => {
    const mid = (min + max) / 2;
    return value >= mid ? 'red' : 'green';
  };

  return (
    <View style={styles.container}>
      {/* Adjust Sensor Button */}
      <TouchableOpacity style={styles.adjustButton}>
        <Text style={styles.adjustButtonText}>Adjust Sensor Threshold</Text>
      </TouchableOpacity>

      {/* Card */}
      <View style={styles.card}>
        {/* Max Temperature */}
        <View style={styles.row}>
          <Text style={styles.label}>Max Temperature</Text>
          <Text style={styles.value}>{maxTemp.toFixed(1)} °C</Text>
        </View>
        <ProgressBar
          progress={maxTemp / 40}
          color={getColor(maxTemp, 20, 40)}
          style={styles.progress}
        />
        <Slider
          style={styles.slider}
          minimumValue={20}
          maximumValue={40}
          step={0.1}
          value={maxTemp}
          onValueChange={setMaxTemp}
          minimumTrackTintColor={getColor(maxTemp, 20, 40)}
          maximumTrackTintColor="#ccc"
        />

        {/* Min Temperature */}
        <View style={styles.row}>
          <Text style={styles.label}>Min Temperature</Text>
          <Text style={styles.value}>{minTemp.toFixed(1)} °C</Text>
        </View>
        <ProgressBar
          progress={minTemp / 40}
          color={getColor(minTemp, 10, 30)}
          style={styles.progress}
        />
        <Slider
          style={styles.slider}
          minimumValue={10}
          maximumValue={30}
          step={0.1}
          value={minTemp}
          onValueChange={setMinTemp}
          minimumTrackTintColor={getColor(minTemp, 10, 30)}
          maximumTrackTintColor="#ccc"
        />

        {/* Sound Sensitivity */}
        <View style={styles.row}>
          <Text style={styles.label}>Sound Sensitivity</Text>
          <Text style={styles.value}>{soundSensitivity} dB</Text>
        </View>
        <ProgressBar
          progress={soundSensitivity / 100}
          color={getColor(soundSensitivity, 0, 100)}
          style={styles.progress}
        />
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          step={1}
          value={soundSensitivity}
          onValueChange={setSoundSensitivity}
          minimumTrackTintColor={getColor(soundSensitivity, 0, 100)}
          maximumTrackTintColor="#ccc"
        />

        {/* Weight Range */}
        <View style={styles.row}>
          <Text style={styles.label}>Weight Range</Text>
          <Text style={styles.value}>{weightRange.toFixed(1)} kg</Text>
        </View>
        <ProgressBar
          progress={weightRange / 10}
          color={getColor(weightRange, 0, 10)}
          style={styles.progress}
        />
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={10}
          step={0.1}
          value={weightRange}
          onValueChange={setWeightRange}
          minimumTrackTintColor={getColor(weightRange, 0, 10)}
          maximumTrackTintColor="#ccc"
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 30,
  },
  adjustButton: {
    backgroundColor: '#0B3C5D',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  adjustButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#0B3C5D',
    padding: 16,
    borderRadius: 12,
    width: '85%',
    marginBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    color: '#fff',
    fontSize: 14,
  },
  value: {
    color: '#fff',
    fontWeight: '600',
  },
  progress: {
    height: 10,
    borderRadius: 5,
    marginBottom: 8,
    backgroundColor: '#eee',
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 14,
  },
  saveButton: {
    backgroundColor: '#32CD32',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
