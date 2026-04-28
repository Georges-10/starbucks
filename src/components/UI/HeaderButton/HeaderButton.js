// eslint-disable-next-line import/no-unresolved
import { Ionicons } from "@expo/vector-icons";
import { Platform } from "react-native";
import Colors from "../../../constants/Colors";

import { HeaderButton } from "react-navigation-header-buttons";

function CustomHeaderButton(props) {
  return (
    <HeaderButton
      {...props}
      IconComponent={Ionicons}
      iconSize={23}
      color={Platform.OS === "android" ? "white" : Colors.primary}
    />
  );
}

export default CustomHeaderButton;
