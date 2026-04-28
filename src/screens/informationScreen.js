// eslint-disable-next-line import/no-unresolved
import { Ionicons } from "@expo/vector-icons";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Colors from "../constants/Colors";

export default function InformationScreen(props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.container}>
        <Text style={styles.title}>Service consomateur</Text>
        <View
          style={{
            marginTop: 20,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
          }}
        >
          <View style={styles.informations}>
            <Ionicons
              name="call"
              size={22}
              color={Colors.primary}
            />
            <Text style={{ fontSize: 30 }}> +33 1 23 45 67 89</Text>
          </View>
          <Pressable
            style={styles.informations}
            onPress={() =>
              Linking.openURL("mailTo:Bangala@Starbuck.com")
            }
          >
            <Ionicons
              name="mail"
              size={22}
              color={Colors.primary}
            />
            <Text style={{ fontSize: 30 }}>Bangala@Starbuck.com</Text>
          </Pressable>
        </View>
        <Pressable onPress={() => props.navigation.goBack()}>
          <View style={styles.buttonClose}>
            <Ionicons
              name="close"
              size={16}
              color="#fff"
            />
          </View>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    textTransform: "uppercase",
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.primary,
  },
  buttonClose: {
    backgroundColor: Colors.primary,
    padding: 10,
    borderRadius: 10,
    marginTop: 100,
  },
  informations: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
