import { useState } from "react";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useDispatch } from "react-redux";
import * as productsActions from "../store/actions/products";
export default function CreationScreen() {
  const [name, setName] = useState("");
  const dispatch = useDispatch();

  const onSubmitPressedHandler = () => {
    Keyboard.dismiss();
    dispatch(productsActions.addProduct(name));
    Alert.alert("heeeee", `Boisson créée : ${name}`);
    setName("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.emoji}>☕🧋🥤</Text>
            <Text style={styles.title}>Nouvelle Boisson</Text>
            <Text style={styles.subtitle}>
              Créez votre boisson Starbucks personnalisée
            </Text>
          </View>

          {/* Card formulaire */}
          <View style={styles.card}>
            <View style={styles.fieldWrapper}>
              <Text style={styles.label}>NOM DE LA BOISSON</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.inputIcon}>🧋</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: Caramel Frappuccino"
                  placeholderTextColor="#6B8F7E"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  //autoCorrect={false}
                  //autoFocus={true}
                  //autoComplete="tel"
                  //keyboardAppearance="dark"
                  //keyboardType="email-address"
                  //maxLength={30}
                  //multiline={true}
                />
              </View>
              <View style={styles.inputUnderline} />
            </View>

            <Pressable
              disabled={!name.trim()}
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
                !name.trim() && styles.buttonDisabled,
              ]}
              onPress={() => onSubmitPressedHandler()}
            >
              <Text style={styles.buttonText}>Créer la boisson</Text>
            </Pressable>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    backgroundColor: "#1c604b",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 36,
  },
  emoji: {
    fontSize: 52,
    marginBottom: 12,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  subtitle: {
    color: "#6B8F7E",
    fontSize: 14,
    textAlign: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#1E3932",
    borderRadius: 20,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
    borderTopWidth: 3,
    borderTopColor: "#00A862",
  },
  fieldWrapper: {
    marginBottom: 28,
  },
  label: {
    color: "#CBA258",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  inputIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    paddingVertical: 8,
  },
  inputUnderline: {
    height: 2,
    backgroundColor: "#00A862",
    marginTop: 6,
    borderRadius: 2,
    opacity: 0.7,
  },
  button: {
    backgroundColor: "#00A862",
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: "center",
  },
  buttonPressed: {
    backgroundColor: "#007A47",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  buttonDisabled: {
    backgroundColor: "#2E5447",
    opacity: 0.5,
  },
});
