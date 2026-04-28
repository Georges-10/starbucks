import { Pressable, Text } from "react-native";
import Colors from "../../constants/Colors";
export default function Logo({ screenWidth, navigation }) {
  const styles = {
    textH1: {
      fontSize: screenWidth * 0.055,
      color: Colors.primary,
      textTransform: "uppercase",
      textAlign: "center",
      //fontWeight: "bold",
      marginBottom: 16,
      fontFamily: "Montserrat-Black",
    },
  };
  return (
    <Pressable
      onPress={() =>
        navigation.navigate("Places", { fromLogo: true })
      }
    >
      <Text style={styles.textH1}>StartBucks</Text>
    </Pressable>
  );
}
