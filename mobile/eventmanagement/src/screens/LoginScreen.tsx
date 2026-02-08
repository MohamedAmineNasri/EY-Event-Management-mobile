import {
  Image,
  Keyboard,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Controller, useForm } from "react-hook-form";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAvoidingView } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { AuthRoutes } from "../navigation/Routes";

type LoginValues = {
  email: string;
  password: string;
};

const LOGO_URI =
  "https://yt3.googleusercontent.com/5KFMcay4PXPESmch7_yr4G2QrO2Zk74MDGDYsDmUdXjwhJLPALKNimVoXvzy0oGE3ciLPSdB=s900-c-k-c0x00ffffff-no-rj";
const GOOGLE_ICON =
  "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg";

const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const { control, handleSubmit, formState } = useForm<LoginValues>({
    defaultValues: { email: "", password: "" },
    mode: "onChange",
  });
  const { errors, isValid } = formState;
  const [showPwd, setShowPwd] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [flexToggle, setFlexToggle] = useState(false);

  useEffect(() => {
    const keyboardShowListener = Keyboard.addListener("keyboardDidShow", () => {
      setFlexToggle(false);
    });

    const keyboardHideListener = Keyboard.addListener("keyboardDidHide", () => {
      setFlexToggle(true);
    });

    return () => {
      keyboardShowListener.remove();
      keyboardHideListener.remove();
    };
  }, []);
  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
        style={
          flexToggle
            ? [{ flexGrow: 1 }, styles.container]
            : [{ flex: 1 }, styles.container]
        }
        enabled={!flexToggle}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 14,
            paddingBottom: 36,
          }}
        >
          <TouchableOpacity className="w-9 h-9 rounded-full items-center justify-center mb-3">
            <Ionicons name="arrow-back-outline" size={20} color="#111827" />
          </TouchableOpacity>
          <View className="items-center mb-6">
            <Image
              source={{ uri: LOGO_URI }}
              className="w-28 h-28 mb-3"
              resizeMode="contain"
            />
          </View>

          <TouchableOpacity className="bg-white rounded-xl border-gray-200 border-2 py-3 mb-3 active:opacity-90">
            <View className="flex-row items-center justify-center">
              <View className="mr-3">
                <Ionicons name="logo-apple" size={20} color="#111827" />
              </View>
              <Text className="font-medium text-base text-gray-800">
                Sign in with Apple
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="bg-white rounded-xl border-gray-200 border-2 py-3 mb-3 active:opacity-90">
            <View className="flex-row items-center justify-center">
              <View className="mr-3">
                <Ionicons name="logo-facebook" size={20} color="#1877F2" />
              </View>
              <Text className="font-medium text-base text-gray-800">
                Sign in with Facebook
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="rounded-xl bg-blue-500 border-gray-200 border-2 py-3 mb-3 active:opacity-90">
            <View className="items-center justify-center">
              <Text className="font-medium text-base text-white">
                Login with google
              </Text>
            </View>
          </TouchableOpacity>

          <Text className="text-center text-gray-400 my-3 font-medium">OR</Text>

          <View className="mb-3">
            <Controller
              control={control}
              name="email"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email",
                },
              }}
              render={({ field: { value, onChange, onBlur } }) => (
                <View>
                  <View className="bg-white rounded-xl border-gray-200 px-4 py-3 border-2 ">
                    <TextInput
                      placeholder="Email"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      className="text-base text-gray-900"
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                  {errors?.email ? (
                    <Text className="text-red-500 text-sm mt-1">
                      {errors?.email?.message}
                    </Text>
                  ) : null}
                </View>
              )}
            />
          </View>
          <View className="mb-3">
            <Controller
              control={control}
              name="password"
              rules={{
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              }}
              render={({ field: { value, onChange, onBlur } }) => (
                <View>
                  <View className="flex-row items-center bg-white rounded-xl border-gray-200 px-4 py-3 border-2 ">
                    <TextInput
                      placeholder="Password"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      className="flex-1 text-base text-gray-900"
                      secureTextEntry={!showPwd}
                      autoCapitalize="none"
                    />
                    <TouchableOpacity
                      onPress={() => setShowPwd((prev) => !prev)}
                      className="ml-2"
                    >
                      <Feather
                        name={showPwd ? "eye" : "eye-off"}
                        size={20}
                        color="#111827"
                      />
                    </TouchableOpacity>
                  </View>
                  {errors?.password ? (
                    <Text className="text-red-500 text-sm mt-1">
                      {errors?.password?.message}
                    </Text>
                  ) : null}
                </View>
              )}
            />
          </View>

          <TouchableOpacity
            className="mb-4 items-end"
            onPress={() => navigation.navigate(AuthRoutes.ForgotPassword)}
          >
            <Text className="text-teal-600 font-semibold">
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`py-4 rounded-full mb-4 items-center ${isValid ? "bg-gray-900" : "bg-gray-200"}`}
          >
            <Text
              className={`text-lg font-semibold ${isValid ? "text-white" : "text-gray-500"}`}
            >
              Log In
            </Text>
          </TouchableOpacity>

          {errorMsg && (
            <Text className="text-red-600 text-center mb-4">{errorMsg}</Text>
          )}

          <View className="items-center mb-6">
            <Text className="text-gray-600 ">
              Don't have an account?{" "}
              <Text
                onPress={() => navigation.navigate(AuthRoutes.Signup)}
                className="text-teal-600 font-medium"
              >
                Sign Up
              </Text>
            </Text>
          </View>
          <View className="border-t border-gray-100 pt-4">
            <Text className="text-gray-500 text-sm leading-5">
              When you log in, you agree to our Meetup's
              <Text className="text-teal-600 underline">Terms of Service</Text>.
              we will manage information about you as described in our
              <Text className="text-teal-600 underline">Privacy Policy</Text>,
              and <Text className="text-teal-600 underline">Cookie Policy</Text>
              .
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {},
});
