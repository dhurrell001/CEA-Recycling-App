import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { useState } from "react";
import DistrictModal from "./components/DistrictModal";
import { LinearGradient } from "expo-linear-gradient";

export default function App() {
  const [districtModalVisible, setDistrictModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CEA Recycling</Text>
      <Text style={styles.subtitle}>What can I recycle?</Text>

      <View style={styles.buttonContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.mainButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setDistrictModalVisible(true)}
        >
          <Text style={styles.buttonText}>District Search</Text>
        </Pressable>
        <Text style={styles.subtitle}>
          Find out what you can recycle in your district
        </Text>

        {/* Show District Modal when districtModalVisible is true  */}
        <DistrictModal
          visible={districtModalVisible}
          onClose={() => setDistrictModalVisible(false)}
        />
        <Pressable
          style={({ pressed }) => [
            styles.mainButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Material Search</Text>
        </Pressable>
        <Text style={styles.subtitle}>
          Find out where a material can be recycled
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.mainButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Capture Photo</Text>
        </Pressable>
        <Text style={styles.subtitle}>Item not listed? Send us a photo!</Text>
      </View>

      <View style={styles.bottomNav}>
        <Text style={styles.navText}>Home</Text>
        <Text style={styles.navText}>About</Text>
        <Text style={styles.navText}>Instructions</Text>
        <Text style={styles.navText}>Contact</Text>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 70,
    backgroundColor: "#f4f8f3",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 40,
  },

  buttonContainer: {
    gap: 5,
  },

  mainButton: {
    backgroundColor: "#1f8b23",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    // iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,

    // Android
    elevation: 5,
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  bottomNav: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#cccccc",
    paddingTop: 16,
  },

  navText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
