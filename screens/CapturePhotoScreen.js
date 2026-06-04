import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  Image,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
// MailComposer is an Expo module that allows you to send emails from the user's device. It opens the devices default email app.
import { Alert } from "react-native";
import * as MailComposer from "expo-mail-composer";
// Location is an Expo module that allows you to access the device's location services.
// It can be used to get the user's current location coordinates.
import * as Location from "expo-location";

export default function CapturePhotoScreen({ onBack }) {
  const [imageUri, setImageUri] = useState(null);
  const [message, setMessage] = useState("");
  const [location, setLocation] = useState("Location: Not Set");
  // Function to handle taking a photo using the device camera. Uses Expo's ImagePicker module to request permissions and launch the camera.
  // The captured image URI is stored in state for preview and later use in the email.
  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Camera permission is required to take a photo.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
      allowsEditing: false,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };
  //   Function to handle sending an email with the captured photo and message. It first checks if the device can send emails,
  //  then composes an email with a predefined recipient, subject, and body. The image URI can be included in the body or
  // as an attachment depending on the email client capabilities (not implemented here for simplicity).
  const sendEmail = async () => {
    const isAvailable = await MailComposer.isAvailableAsync();

    if (!isAvailable) {
      alert("Email is not available on this device");
      return;
    }
    if (!imageUri) {
      Alert.alert("Photo Required", "Please take a photo before sending.");
      return;
    }

    if (!message.trim()) {
      Alert.alert("Message Required", "Please enter a message before sending.");
      return;
    }
    const result = await MailComposer.composeAsync({
      recipients: ["recycling@centrala.cea.com"],
      subject: "Recycling Query",
      body: message,
      attachments: [imageUri],
    });

    if (result.status === "sent") {
      Alert.alert(
        "Email Sent",
        "Your recycling query has been sent successfully.",
      );

      setMessage("");
      setImageUri(null);
      setLocation("Location: Not Set");
    }
  };
  //   getLocation function uses Expo's Location module to request location permissions and get the user's current location coordinates.
  // The coordinates are then displayed in the UI.
  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Location Permission Required",
        "Please allow location access to use this feature.",
      );
      return;
    }

    const currentLocation = await Location.getCurrentPositionAsync({});

    const latitude = currentLocation.coords.latitude.toFixed(5);
    const longitude = currentLocation.coords.longitude.toFixed(5);

    setLocation(`Location: ${latitude}, ${longitude}`);
  };
  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>Send Recycling Query</Text>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={takePhoto}
          >
            <Text style={styles.buttonText}>Take Photo</Text>
          </Pressable>

          {imageUri && (
            <Image source={{ uri: imageUri }} style={styles.previewImage} />
          )}

          <Text style={styles.locationText}>{location}</Text>
          <Pressable
            style={({ pressed }) => [
              styles.GPSButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={getLocation}
          >
            <Text style={styles.buttonText}>Get Location</Text>
          </Pressable>

          <TextInput
            style={styles.messageBox}
            placeholder="Add a message about the item..."
            value={message}
            onChangeText={setMessage}
            multiline
            returnKeyType="done"
            blurOnSubmit={true}
          />

          <Pressable
            style={({ pressed }) => [
              styles.sendButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={sendEmail}
          >
            <Text style={styles.buttonText}>Send Email</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={onBack}
          >
            <Text style={styles.backButtonText}>Back Home</Text>
          </Pressable>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F4F7F2",
  },
  GPSBox: {
    // flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 24,
    color: "#1F2933",
  },
  button: {
    backgroundColor: "#2F5D50",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  GPSButton: {
    backgroundColor: "#2F5D50",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10,
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  locationText: {
    fontSize: 18,
    color: "#1F2933",
  },
  sendButton: {
    backgroundColor: "#2F5D50",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  previewImage: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 20,
  },
  messageBox: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 14,
    minHeight: 120,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "#D6DDD8",
    fontSize: 16,
  },
  backButton: {
    backgroundColor: "#E7ECE8",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 16,
  },
  backButtonText: {
    color: "#1F2933",
    fontSize: 18,
    fontWeight: "bold",
  },
  keyboardContainer: {
    flex: 1,
    backgroundColor: "#F4F7F2",
  },

  scrollContainer: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
  },
});
