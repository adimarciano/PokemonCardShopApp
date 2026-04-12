import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { CartItemType } from "../context/CartContext";
import CustomButton from "./CustomButton";

type Props = {
  item: CartItemType;
  onRemove: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
};

export default function CartItem({
  item,
  onRemove,
  onIncrease,
  onDecrease,
}: Props) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>${item.price} each</Text>
        <Text style={styles.subtotal}>
          Subtotal: ${item.price * item.quantity}
        </Text>

        <View style={styles.quantityRow}>
          <Text style={styles.quantityLabel}>Quantity</Text>

          <View style={styles.counter}>
            <Pressable style={styles.counterButton} onPress={onDecrease}>
              <Text style={styles.counterButtonText}>-</Text>
            </Pressable>

            <Text style={styles.quantityText}>{item.quantity}</Text>

            <Pressable style={styles.counterButton} onPress={onIncrease}>
              <Text style={styles.counterButtonText}>+</Text>
            </Pressable>
          </View>
        </View>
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
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: 72,
    height: 72,
    marginRight: 12,
    resizeMode: "contain",
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: "800",
    fontSize: 18,
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: "#666",
  },
  subtotal: {
    fontSize: 15,
    fontWeight: "800",
    marginTop: 4,
    color: "#ef5350",
  },
  quantityRow: {
    marginTop: 10,
  },
  quantityLabel: {
    fontSize: 14,
    marginBottom: 6,
    color: "#555",
  },
  counter: {
    flexDirection: "row",
    alignItems: "center",
  },
  counterButton: {
    backgroundColor: "#ef5350",
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  counterButtonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "800",
  },
  quantityText: {
    fontSize: 18,
    fontWeight: "800",
    marginHorizontal: 14,
    minWidth: 20,
    textAlign: "center",
  },
  buttonBox: {
    width: 110,
    marginLeft: 8,
  },
});
