import { StyleSheet } from "react-native";
import React from "react";
import { RootRoutes, RootStackParamList } from "../Routes";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthNavigator from "./AuthNavigator";
import MainStackNavigator from "./MainStackNavigator";

const RootNavigator = () => {
  const Stack = createNativeStackNavigator<RootStackParamList>();
  const isAuthenticated = false;
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Stack.Screen
          name={RootRoutes.MainTabs}
          component={MainStackNavigator}
        />
      ) : (
        <Stack.Screen name={RootRoutes.AuthStack} component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;

const styles = StyleSheet.create({});
