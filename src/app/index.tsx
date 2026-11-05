import * as Device from "expo-device";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SplashScreen from "@/screens/SplashScreen";

export function Home() {
  return (
    <SafeAreaView>
      <SplashScreen />
    </SafeAreaView>
  );
}
