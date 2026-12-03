import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import Logo from "../../assets/icons/logo.svg";
import { router } from "expo-router";

import { useEffect, useState } from "react";
export default function SplashScreen() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/home");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoSection}>
        <Logo width={100} height={100} />
        <Text style={styles.title}>TaskFlow</Text>
        <Text style={styles.theme}>Plan it. Do it. Done.</Text>
      </View>
      <View style={styles.loadingSection}>
        <ActivityIndicator />
        <Text style={{ color: "#8a8a92" }}>Loading...</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  logoSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
  },
  theme: {
    color: "#8a8a92",
  },
  loadingSection: {
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
});
