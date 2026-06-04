import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";

export default function InstructionsScreen({ onBack }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Instructions</Text>

      <Text style={styles.heading}>Search by District</Text>
      <Text style={styles.body}>
        Select Search by District to choose your district and view the materials
        that can currently be recycled in that area.
      </Text>

      <Text style={styles.heading}>Search by Material</Text>
      <Text style={styles.body}>
        Select Search by Material to choose a material and view the districts
        where that material can be recycled.
      </Text>

      <Text style={styles.heading}>Send a Photo</Text>
      <Text style={styles.body}>
        Use Capture Photo to take a picture of an item if you are unsure whether
        it can be recycled. Add a short message and send it to CEA for advice.
      </Text>

      <Text style={styles.heading}>Location</Text>
      <Text style={styles.body}>
        The Get Location button can be used to record your current GPS location.
        This may help CEA identify the correct district in future versions of
        the app.
      </Text>

      <Text style={styles.heading}>Accessibility</Text>
      <Text style={styles.body}>
        The app uses clear buttons, readable text and simple navigation to make
        the main features easy to access.
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.closeButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={onBack}
      >
        <Text style={styles.closeButtonText}>Home</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
    backgroundColor: "#F4F7F2",
  },

  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 30,
    color: "#1F2933",
  },

  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 18,
    marginBottom: 8,
    color: "#1F2933",
  },

  body: {
    fontSize: 17,
    lineHeight: 26,
    color: "#1F2933",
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
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
});
