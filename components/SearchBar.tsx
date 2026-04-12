import React from "react";
import { TextInput, StyleSheet } from "react-native";

export default function SearchBar({ value, onChangeText }: any) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Search Pokemon card..."
      value={value}
      onChangeText={onChangeText}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
});