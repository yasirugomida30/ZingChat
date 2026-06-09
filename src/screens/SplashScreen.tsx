import { useEffect } from "react";
import { Image, StatusBar, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withDelay,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import "../../global.css";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useTheme } from "../theme/ThemeProvider";

type Props = NativeStackNavigationProp<RootStack, "SplashScreen">;

export default function SplashScreen() {
  const navigation = useNavigation<Props>();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.7);

  useEffect(() => {
    // Animate logo fade + scale
    opacity.value = withTiming(1, { duration: 2000 });
    scale.value = withTiming(1, { duration: 2000 });

    // Navigate after splash duration
    const timer = setTimeout(() => {
      navigation.replace("SignUpScreen");
    }, 3500);

    return () => clearTimeout(timer);
  }, [navigation, opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
    };
  });

  const { applied } = useTheme();
  const logo =
    applied === "dark"
      ? require("../../assets/logo-white.png")
      : require("../../assets/logo-black.png");

  return (
    <SafeAreaView className="flex-1">
      <StatusBar hidden={true} />

      {/* Gradient Background */}
      <LinearGradient
        colors={
          applied === "dark"
            ? ["#0f172a", "#1e293b", "#0f172a"]
            : ["#f8fafc", "#e2e8f0", "#f8fafc"]
        }
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        {/* Logo with animation */}
        <Animated.View style={animatedStyle}>
          <Image source={logo} style={{ height: 180, width: 200, marginBottom: 86, }} />
        </Animated.View>

        {/* App Owner & Version Info */}
        <Animated.View
          className="absolute bottom-10"
          style={useAnimatedStyle(() => ({ opacity: opacity.value }))}
        >
          <View className="justify-center items-center">
            <Text className="text-xs font-bold text-slate-700 dark:text-slate-200">
              POWERED BY: {process.env.EXPO_PUBLIC_APP_OWNER}
            </Text>
            <Text className="text-xs font-bold text-slate-700 dark:text-slate-200">
              VERSION: {process.env.EXPO_PUBLIC_APP_VERSION}
            </Text>
          </View>
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

