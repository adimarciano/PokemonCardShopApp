import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import CustomButton from "./CustomButton";

export default function CartItem({ item, onRemove }: any) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text>${item.price}</Text>
      </View>
      <View style={styles.buttonBox}>
        <CustomButton title="Remove" onPress={onRemove} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: 70,
    height: 70,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: "bold",
    fontSize: 18,
  },
  buttonBox: {
    width: 110,
  },
});