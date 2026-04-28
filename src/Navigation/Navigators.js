//Navigators

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";

import { HeaderButtons, Item } from "react-navigation-header-buttons";
// eslint-disable-next-line import/no-unresolved
import { Ionicons } from "@expo/vector-icons";
//Ecrans
import { DrawerActions } from "@react-navigation/native";
import { Platform } from "react-native";
import CustomHeaderButton from "../components/UI/HeaderButton/HeaderButton";
import Colors from "../constants/Colors";
import CreationScreen from "../screens/Creation";
import DrawerContentScreen from "../screens/DrawerContentScreen";
import Home from "../screens/Home";
import Places from "../screens/Places";
import InformationScreen from "../screens/informationScreen";

const headerOptions = {
  headerStyle: {
    backgroundColor:
      Platform.OS === "android" ? Colors.primary : "#fff",
  },
  headerTintColor:
    Platform.OS === "android" ? "#fff" : Colors.primary,
};

//Navigateur principal
const MainStackNavigatorProvider = createStackNavigator();

export function MainStackNavigator({ route }) {
  return (
    <MainStackNavigatorProvider.Navigator>
      <MainStackNavigatorProvider.Screen
        name="Home"
        component={Home}
        options={(props) => ({
          title: "Accueil",
          ...headerOptions,
          headerRight: () => (
            <HeaderButtons HeaderButtonComponent={CustomHeaderButton}>
              <Item
                title="settings"
                iconName="information-circle-outline"
                onPress={() =>
                  props.navigation.navigate("informations")
                }
              />
            </HeaderButtons>
          ),
          //headerShown: false,
        })}
      />
      <MainStackNavigatorProvider.Screen
        name="Places"
        component={Places}
        options={(props) => ({
          title: "Nos Cafées",
          ...headerOptions,
          /*    headerLeft: () => (
            <HeaderButtons HeaderButtonComponent={CustomHeaderButton}>
              <Item
                title="Places"
                iconName="menu"
                onPress={() => console.log("drawler")}
              />
            </HeaderButtons>
          ), */
        })}
      />
    </MainStackNavigatorProvider.Navigator>
  );
}
const PlacesStackNavigatorProvider = createStackNavigator();

export function PlacesStackNavigator() {
  return (
    <PlacesStackNavigatorProvider.Navigator>
      <PlacesStackNavigatorProvider.Screen
        name="PlacesStack"
        component={Places}
        options={({ navigation }) => ({
          title: "Nos Cafés",
          ...headerOptions,
          headerLeft: () => (
            <HeaderButtons HeaderButtonComponent={CustomHeaderButton}>
              <Item
                title="Drawer"
                iconName="menu"
                onPress={() =>
                  navigation.dispatch(DrawerActions.toggleDrawer())
                }
              />
            </HeaderButtons>
          ),
        })}
      />
    </PlacesStackNavigatorProvider.Navigator>
  );
}

// Modal Navigator
const ModalStackNavigatorProvider = createStackNavigator();

export function ModalStackNavigator() {
  return (
    <ModalStackNavigatorProvider.Navigator
      screenOptions={{
        presentation: "modal",
      }}
    >
      <ModalStackNavigatorProvider.Screen
        name="Main"
        component={MainStackNavigator}
        options={{
          //title: "settings",
          ...headerOptions,
          headerShown: false,
        }}
      />
      <ModalStackNavigatorProvider.Screen
        name="informations"
        component={InformationScreen}
        options={{
          headerShown: false,
        }}
      />
    </ModalStackNavigatorProvider.Navigator>
  );
}
// Tab Navigator
const TabNavigatorProvider = createBottomTabNavigator();

const routeToTab = {
  DrawerHome: "TabHome",
  DrawerPlaces: "TabPlaces",
};

export function TabNavigator({ route }) {
  const initialTab = routeToTab[route?.name] ?? "TabHome";
  console.log("Initial Tab:", initialTab); // Debug log to check the initial tab
  return (
    <TabNavigatorProvider.Navigator
      initialRouteName={initialTab}
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: "#ccc",

        tabBarIcon: ({ focused, color, size }) => {
          let iconName = "";
          if (route.name === "TabHome") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "TabPlaces") {
            iconName = focused ? "location" : "location-outline";
          } else if (route.name === "TabCreation") {
            iconName = focused ? "create" : "create-outline";
          }
          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <TabNavigatorProvider.Screen
        name="TabHome"
        component={ModalStackNavigator}
        options={{ headerShown: false, title: "Accueil" }}
      ></TabNavigatorProvider.Screen>
      <TabNavigatorProvider.Screen
        name="TabPlaces"
        component={PlacesStackNavigator}
        options={{ headerShown: false, title: "Nos Cafés" }}
      ></TabNavigatorProvider.Screen>

      <TabNavigatorProvider.Screen
        name="TabCreation"
        component={CreationScreen}
        options={{
          headerShown: true,
          title: "Créez votre café",
          tabBarLabel: "Créer",
          ...headerOptions,
        }}
      ></TabNavigatorProvider.Screen>
    </TabNavigatorProvider.Navigator>
  );
}

// App Drawer Navigator
const DrawerNavigatorProvider = createDrawerNavigator();

export function DrawerNavigator() {
  return (
    <DrawerNavigatorProvider.Navigator
      drawerContent={(props) => <DrawerContentScreen {...props} />}
      screenOptions={({ route }) => ({
        drawerActiveTintColor: Colors.primary,
        drawerInactiveTintColor: "#ccc",
        //drawerPosition: "right",
        //openByDefault: false,
        drawerType: "slide",
        swipeEnabled: false,
        drawerIcon: ({ focused, color, size }) => {
          let iconName = "";
          if (route.name === "DrawerHome") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "DrawerPlaces") {
            iconName = focused ? "location" : "location-outline";
          }
          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <DrawerNavigatorProvider.Screen
        name="DrawerHome"
        options={{
          headerShown: false,
          title: "Accueil",
        }}
      >
        {(props) => <TabNavigator {...props} />}
      </DrawerNavigatorProvider.Screen>
      {/* <DrawerNavigatorProvider.Screen
        name="DrawerPlaces"
        options={{
          headerShown: false,
          title: "Nos Cafés",
        }}
      >
        {(props) => <TabNavigator {...props} />}
      </DrawerNavigatorProvider.Screen> */}
    </DrawerNavigatorProvider.Navigator>
  );
}
