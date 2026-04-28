import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Colors from "../../constants/Colors";

export default function Product({ item }) {
  const { width: screenWidth } = useWindowDimensions();

  const handlePress = () => {
    Alert.alert(
      "Désolé",
      "Cette fonctionnalité n'est pas encore disponible",
    );
  };

  const styles = StyleSheet.create({
    card: {
      width: "100%",
      padding: screenWidth < 400 ? 15 : 30,
      borderBottomWidth: 1,
      borderColor: Colors.primary,
    },
  });

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => ({
        width: "100%",
        opacity: pressed ? 0.5 : 1,
        backgroundColor: pressed
          ? Colors.primaryFaded
          : "transparent",
      })}
    >
      <View style={styles.card}>
        <Text>{item.name}</Text>
      </View>
    </Pressable>
  );
}
