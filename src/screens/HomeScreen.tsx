import { View, Text, StyleSheet, Pressable } from "react-native";
import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import { SkeletonList } from "@/components/LoadingSkeleton";
const HomeScreen = () => {
  const [loading, setLoading] = useState(true);
  return (
    <View style={styles.container}>
      <Text style={{ fontWeight: "bold", fontSize: 24 }}>My Tasks</Text>
      {loading === true ? (
        <Text style={{ color: "#a5a5a5" }}>Loading tasks...</Text>
      ) : (
        <Text style={{ color: "#a5a5a5" }}>0 tasks left</Text>
      )}
      <SearchBar />
      <View style={styles.taskStatus}>
        <Pressable>
          <Text style={[styles.statusBorder, styles.statusText]}>All</Text>
        </Pressable>
        <Pressable>
          <Text style={[styles.statusBorder, styles.statusText]}>Active</Text>
        </Pressable>
        <Pressable>
          <Text style={[styles.statusBorder, styles.statusText]}> Done</Text>
        </Pressable>
      </View>
      <SkeletonList count={5} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 10,
  },
  taskStatus: {
    flexDirection: "row",
    gap: 20,
  },
  statusText: {
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  statusBorder: {
    borderBlockColor: "#a9a9a9",
    borderWidth: 1,
    borderRadius: 12,
  },
});

export default HomeScreen;
