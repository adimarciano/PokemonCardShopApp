import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

export default function CartScreen() {
  const { cartItems, removeFromCart } = useCart();

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart</Text>

      {cartItems.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty.</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item, index) => item.id + index}
            renderItem={({ item }) => (
              <CartItem item={item} onRemove={() => removeFromCart(item.id)} />
            )}
          />
          <Text style={styles.total}>Total: ${totalPrice}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  empty: {
    fontSize: 18,
  },
  total: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 12,
  },
});