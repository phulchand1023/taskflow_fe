import * as Device from "expo-device";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HomeScreen from "@/screens/HomeScreen";
import Demo from "@/components/SearchBar";
export default function Home() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HomeScreen />
    </SafeAreaView>
  );
}

//<HomeScreen />
