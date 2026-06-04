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
// List of material used to populate modal buttons. Can be generated from recyclingData but hardcoded for simplicity
const materials = [
  "Glass",
  "Metal",
  "Paper/Cardboard",
  "Plastic (PET/E)",
  "Plastic (PVC)",
  "Plastic (HDPE)",
  "Plastic (PP)",
  "Small Household Electricals",
  "Garden Waste",
];
export default function MaterialModal({ visible, onClose }) {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  //   list of districts that accept the selected material. Use Object.keys and filter based on whether the material is
  // in the district's accepted materials list
  const acceptedDistricts = Object.keys(recyclingData).filter((district) =>
    recyclingData[district].includes(selectedMaterial),
  );
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalBackground}>
        <View style={styles.modalBox}>
          {selectedMaterial && (
            // View to display results. Only shows when a material is selected
            <ScrollView
              style={styles.scrollAreaResults}
              showsVerticalScrollIndicator={true}
            >
              <View style={styles.resultsBox}>
                <Text style={styles.resultsTitle}>
                  {selectedMaterial} can be recycled in
                </Text>
                {/* list of districts where the material is accepted */}
                {acceptedDistricts.map((district) => (
                  <Text key={district} style={styles.resultText}>
                    ✓ {district}
                  </Text>
                ))}
              </View>
            </ScrollView>
          )}
          {/* Show location message if a material is selected */}
          {selectedMaterial && (
            <Text style={styles.subTitle}>Scroll for more locations</Text>
          )}
          {/* Show material selection message if no material is selected */}
          {!selectedMaterial && (
            <Text style={styles.modalTitle}>Select a Material</Text>
          )}
          {/* View to show materials button list */}
          <ScrollView
            style={styles.scrollArea}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Material buttons. uses the materials array */}
            {materials.map((material) => (
              <Pressable
                style={({ pressed }) => [
                  styles.districtButton,
                  pressed && styles.buttonPressed,
                ]}
                key={material}
                onPress={() => setSelectedMaterial(material)}
              >
                <Text style={styles.buttonText}>{material}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <Text style={styles.subTitle}>Scroll for more materials</Text>
          {/* close button. resets the selected district and material on close */}
          <Pressable
            style={styles.closeButton}
            onPress={() => {
              setSelectedDistrict(null);
              setSelectedMaterial(null);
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
    marginTop: 10,
  },

  scrollAreaResults: {
    maxHeight: 500,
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
  outerButtonBox: {
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 12,
    maxHeight: 400,
    marginTop: 10,
  },
  modalBox: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    width: "85%",
    height: "90%",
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
    borderColor: "SlateGray",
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
    borderColor: "black",
    borderWidth: 1,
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
