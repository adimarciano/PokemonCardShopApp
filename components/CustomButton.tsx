import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

export default function CustomButton({ title, onPress }: any) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          opacity: pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.99 : 1 }],
        },
      ]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#ef5350",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#ef5350",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  text: {
    color: "white",
    fontSize: 17,
    fontWeight: "800",
  },
});
