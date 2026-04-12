import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

export default function CartScreen() {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity } =
    useCart();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart</Text>

      {cartItems.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty.</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <CartItem
                item={item}
                onRemove={() => removeFromCart(item.id)}
                onIncrease={() => increaseQuantity(item.id)}
                onDecrease={() => decreaseQuantity(item.id)}
              />
            )}
            contentContainerStyle={styles.listContent}
          />

          <View style={styles.summaryBox}>
            <Text style={styles.summaryText}>Total Items: {totalItems}</Text>
            <Text style={styles.total}>Total Price: ${totalPrice}</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f3e8",
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  empty: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 40,
  },
  listContent: {
    paddingBottom: 20,
  },
  summaryBox: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 18,
    marginBottom: 8,
    textAlign: "center",
  },
  total: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#ef5350",
  },
});
