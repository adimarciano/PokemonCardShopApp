import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

export default function CustomButton({ title, onPress }: any) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#ef5350",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  text: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});