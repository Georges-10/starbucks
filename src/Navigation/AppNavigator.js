import { NavigationContainer } from "@react-navigation/native";
import { DrawerNavigator } from "./Navigators";

export default function AppNavigator() {
  return (
    <NavigationContainer>
      {/*       <MainStackNavigator />
       */}
      <DrawerNavigator />
    </NavigationContainer>
  );
}
