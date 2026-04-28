import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  LayoutAnimation,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  UIManager,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import Product from "../components/product/Product";
import Logo from "../components/UI/Logo";
import Colors from "../constants/Colors";
if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function Home(props) {
  const [viewMenu, setViewMenu] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const products = useSelector((state) => state.products.products);

  const { width: screenWidth } = useWindowDimensions();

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
  useEffect(() => {
    if (viewMenu) {
      setViewModal(true);
    }
  }, [viewMenu]);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff", width: "100%" }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.container}>
          {/* 
        <Modal
        animationType="fade"
        transparent={true}
        visible={viewModal}
        >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              width: "80%",
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 8,
            }}
          >
            <Text>ceci est ma première modal</Text>
            <Pressable
              onPress={() => setViewModal(false)}
              style={{
                backgroundColor: Colors.primary,
                padding: 12,
                borderRadius: 8,
                marginTop: 20,
              }}
            >
              <Text style={{ color: "#fff", textAlign: "center" }}>
                Fermer
              </Text>
            </Pressable>
          </View>
        </View>
        </Modal> */}
          <Image
            source={{
              uri: "https://www.pngall.com/wp-content/uploads/13/Starbucks-Logo-PNG-Images-HD.png",
            }}
            //source={require("./assets/logo.png")}
            style={{
              ...styles.logo,
              width: screenWidth * 0.23,
              height: screenWidth * 0.23,
            }}
          />

          <Logo
            screenWidth={screenWidth}
            navigation={props.navigation}
          />

          <Text style={{ marginBottom: 4 }}>
            {viewMenu
              ? "que soitez vous boire ?"
              : "bienvenue chez StartBucks, votre café préféré !"}
          </Text>

          <Pressable
            onPress={() =>
              Linking.openURL("https://www.starbucks.fr/")
            }
            style={{ marginBottom: 16 }}
          >
            <Text>En savoir plus</Text>
          </Pressable>
          {viewMenu && (
            <FlatList
              data={products}
              keyExtractor={(item, index) => index.toString()}
              style={{ width: screenWidth }}
              renderItem={({ item }) => <Product item={item} />}
            />
          )}
          <View style={{ marginTop: 16 }}>
            <Pressable
              onPress={() => {
                LayoutAnimation.configureNext(
                  LayoutAnimation.Presets.easeInEaseOut,
                );
                setViewMenu((viewMenu) => !viewMenu);
              }}
              style={{
                backgroundColor: Colors.primary,

                padding: 12,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: "#fff" }}>
                {viewMenu ? "cacher menu" : "voir menu"}
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 10,
    paddingBottom: 15,
  },
  logo: {
    maxWidth: 100,
    maxHeight: 100,
    marginBottom: 16,
  },
});
