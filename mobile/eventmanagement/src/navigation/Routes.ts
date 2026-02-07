import { NavigatorScreenParams } from "@react-navigation/native";

export enum RootRoutes {
  AuthStack = "AuthStack",
  MainTabs = "MainTabs",
}

export enum AuthRoutes {
  Login = "Login",
  Signup = "Signup",
  ForgotPassword = "ForgotPassword",
}

export enum MainRoutes {
  Home = "Home",
  Explore = "Explore",
  Notifications = "Notifications",
  Messages = "Messages",
  EventDetails = "EventDetails",
  GroupDetails = "GroupDetails",
  Calendar = "Calendar",
  Profile = "Profile",
  Group = "Group",
}

export type RootStackParamList = {
  [RootRoutes.AuthStack]: NavigatorScreenParams<AuthStackParamList>;
  [RootRoutes.MainTabs]: NavigatorScreenParams<MainTabParamList>;
};

export type AuthStackParamList = {
  [AuthRoutes.Login]: undefined;
  [AuthRoutes.Signup]: undefined;
  [AuthRoutes.ForgotPassword]: undefined;
};

export type MainTabParamList = {
  [MainRoutes.Home]: undefined;
  [MainRoutes.Explore]: undefined;
  [MainRoutes.Notifications]: undefined;
  [MainRoutes.Messages]: undefined;
};

export type MainStackParamList = {
    MainTabs: NavigatorScreenParams<MainTabParamList>;
  [MainRoutes.EventDetails]: undefined;
  [MainRoutes.GroupDetails]: undefined;
  [MainRoutes.Calendar]: undefined;
  [MainRoutes.Profile]: undefined;
  [MainRoutes.Group]: undefined;
};
