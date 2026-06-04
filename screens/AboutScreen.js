import { View, Text, Pressable, StyleSheet } from "react-native";

export default function AboutScreen({ onBack }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About CEA Recycling</Text>

      <Text style={styles.body}>
        The Centrala Environmental Agency (CEA) provides recycling and waste
        management services across Centrala.
      </Text>

      <Text style={styles.body}>
        This application allows residents to search recycling information,
        locate supported materials and submit recycling queries using
        photographs.
      </Text>

      <Text style={styles.body}>
        The aim of the application is to improve recycling rates and reduce
        contamination in recycling collections.
      </Text>

      <Text style={styles.version}>Version 1.0</Text>

      <Pressable
        style={({ pressed }) => [
          styles.closeButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={onBack}
      >
        <Text style={styles.closeButtonText}>Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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

  body: {
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 20,
    color: "#1F2933",
  },

  version: {
    textAlign: "center",
    marginTop: 20,
    color: "#666",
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
