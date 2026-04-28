import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { Image, View } from "react-native";

export default function DrawerContentScreen(props) {
  return (
    <View
      style={{
        flex: 1,
        width: "100%",
      }}
    >
      <DrawerContentScrollView>
        <Image
          source={{
            uri: "https://www.pngall.com/wp-content/uploads/13/Starbucks-Logo-PNG-Images-HD.png",
          }}
          //source={require("./assets/logo.png")}
          style={{
            width: 100,
            alignSelf: "center",
            height: 100,
            marginBottom: 16,
          }}
        />

        <DrawerItemList {...props} />
      </DrawerContentScrollView>
    </View>
  );
}
