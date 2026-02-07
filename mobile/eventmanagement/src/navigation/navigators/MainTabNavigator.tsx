import { StyleSheet } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MainRoutes, MainTabParamList } from "../Routes";
import HomeScreen from "../../screens/HomeScreen";
import ExploreScreen from "../../screens/ExploreScreen";
import NotificationsScreen from "../../screens/NotificationsScreen";
import MessageScreen from "../../screens/MessageScreen";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator<MainTabParamList>();
const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={MainRoutes.Explore}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";
          if (route?.name == MainRoutes.Home) {
            iconName = "home";
          } else if (route?.name == MainRoutes.Explore) {
            iconName = "search";
          } else if (route?.name == MainRoutes.Notifications) {
            iconName = "notifications";
          } else if (route?.name == MainRoutes.Messages) {
            iconName = "mail";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#14b8a6",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {backgroundColor: '#fff', borderTopWidth: 0},
        tabBarLabelStyle: { fontSize: 12},
      })}
    >
      <Tab.Screen name={MainRoutes.Home} component={HomeScreen} />
      <Tab.Screen name={MainRoutes.Explore} component={ExploreScreen} />
      <Tab.Screen
        name={MainRoutes.Notifications}
        component={NotificationsScreen}
      />
      <Tab.Screen name={MainRoutes.Messages} component={MessageScreen} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;

const styles = StyleSheet.create({});
