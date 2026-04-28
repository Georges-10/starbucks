import { useFonts } from "expo-font";
import {
  ActivityIndicator,
  Platform,
  UIManager,
  View,
} from "react-native";
import "react-native-gesture-handler";
import AppNavigator from "./src/Navigation/AppNavigator";
import Colors from "./src/constants/Colors";

//Reducers
import { Provider } from "react-redux";
import { combineReducers, createStore } from "redux";
import PlaceReducer from "./src/store/reducers/places";
import ProductReducer from "./src/store/reducers/products";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const rootReducer = combineReducers({
  places: PlaceReducer,
  products: ProductReducer,
});
const store = createStore(rootReducer);

export default function App() {
  let [fontsLoaded] = useFonts({
    "Montserrat-Regular": require("./assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-Black": require("./assets/fonts/Montserrat-Black.ttf"),
  });

  /*   Alert.alert("Bienvenue chez StartBuck", "Votre café préféré !", [
    {
      text: "tu aimes le café ?",
      style: "cancel",
    },
    { 
      text: "tu n'aimes pas le café ?",
      style: "destructive",
    },
  ]); */

  /*  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      alignItems: "center",
      justifyContent: "center",
      paddingTop: 50,
      paddingBottom: 15,
    },
  }); */

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fff",
        }}
      >
        <ActivityIndicator
          size="large"
          color={Colors.primary}
        />
      </View>
    );
  }
  return (
    <View style={{ flex: 1, backgroundColor: "#fff", width: "100%" }}>
      <Provider store={store}>
        <AppNavigator />
      </Provider>
    </View>
  );
}
