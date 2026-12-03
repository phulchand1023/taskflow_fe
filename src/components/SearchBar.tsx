import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";

const SearchBar = () => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.textField}
        placeholder="Add a new task..."
      ></TextInput>
      <Pressable style={styles.button}>
        <Text style={styles.btnText}>+ Add</Text>
      </Pressable>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 12,
  },
  textField: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#887f7f",
    borderRadius: 8,
  },
  button: {
    minHeight: 48,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: "#b2b2b2",
  },
  btnText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default SearchBar;
