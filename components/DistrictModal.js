import { Modal, View, Text, Pressable, StyleSheet,ScrollView } from "react-native";

const districts = ["Erean", "Brunad", "Bylyn", "Docia", "Marend","Pryn","Zord","Yaean","Frestin","Stonyam","Ryall","Ruril"];
export default function DistrictModal({
  visible,
  onClose,
}) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalBackground}>
        <View style={styles.modalBox}>
          <Text style={styles.modalTitle}>
            Select a District
          </Text>
        <ScrollView style={styles.scrollArea}>
          {districts.map((district) => (
            <Pressable style={styles.districtButton} key={district}>
              <Text style={styles.buttonText}>{district}</Text>
            </Pressable>
          ))}
            </ScrollView>
          <Text style={styles.subTitle}>Scroll for more districts</Text>
          <Pressable
            style={styles.closeButton}
            onPress={onClose}
          >
            <Text style={styles.closeButtonText}>
              Close
            </Text>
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
  modalBox: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    width: "80%",
    height: "70%",
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  subTitle: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
  },
  districtButton: {
    backgroundColor: "#1f8b23",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center",
    
  },
  buttonText:{
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  closeButton: {
    backgroundColor: "#cccccc",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  closeButtonText: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
  },

});