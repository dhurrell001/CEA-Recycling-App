import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import { recyclingData } from "../data/recyclingData";
import { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";

const districts = [
  "Erean",
  "Brunad",
  "Bylyn",
  "Docia",
  "Marend",
  "Pryn",
  "Zord",
  "Yaean",
  "Frestin",
  "Stonyam",
  "Ryall",
  "Ruril",
];
export default function DistrictModal({ visible, onClose }) {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalBackground}>
        <View style={styles.modalBox}>
          {selectedDistrict && (
            <View style={styles.resultsBox}>
              <Text style={styles.resultsTitle}>
                Allowed items in {selectedDistrict}
              </Text>

              {recyclingData[selectedDistrict].map((material) => (
                <Text key={material} style={styles.resultText}>
                  ✓ {material}
                </Text>
              ))}
            </View>
          )}
          <Text style={styles.modalTitle}>Select a District</Text>
          <ScrollView
            style={styles.scrollArea}
            contentContainerStyle={styles.scrollContent}
          >
            {districts.map((district) => (
              <Pressable
                style={({ pressed }) => [
                  styles.districtButton,
                  pressed && styles.buttonPressed,
                ]}
                key={district}
                onPress={() => setSelectedDistrict(district)}
              >
                <Text style={styles.buttonText}>{district}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <Text style={styles.subTitle}>Scroll for more districts</Text>

          <Pressable
            style={styles.closeButton}
            onPress={() => {
              setSelectedDistrict(null);
              onClose();
            }}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrollArea: {
    maxHeight: 400,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    width: "85%",
    height: "85%",
    // alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    // fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  subTitle: {
    fontSize: 20,
    textAlign: "center",
    marginTop: 10,
  },
  districtButton: {
    backgroundColor: "#2F5D50",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    width: "80%",
    alignItems: "center",
    // iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.45,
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
    fontSize: 18,
    fontWeight: "bold",
  },
  closeButton: {
    backgroundColor: "#E7ECE8",
    padding: 15,
    borderRadius: 12,
    borderColoor: "SlateGray",
    marginTop: 20,
    alignItems: "center",
    // iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.45,
    shadowRadius: 4,

    // Android
    elevation: 5,
  },
  closeButtonText: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
  },
  //   results box styles
  resultsBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "white",
    borderRadius: 12,
  },

  resultsTitle: {
    fontSize: 20,
    //   fontWeight: "bold",
    marginBottom: 10,
  },

  resultText: {
    fontSize: 20,
    marginBottom: 6,
  },
});
