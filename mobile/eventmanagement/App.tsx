import { StyleSheet, Text, View } from "react-native";
import "./global.css";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./src/navigation/navigators/RootNavigator";
import { navigationRef, setIsNavigationReady } from "./src/navigation/Navigations";

export default function App() {
  return (
    <NavigationContainer ref={navigationRef} onReady={setIsNavigationReady}>
      <RootNavigator />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
