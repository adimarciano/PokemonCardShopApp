import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import CustomButton from "./CustomButton";

export default function PokemonCard({ card, onAdd, onDetails }: any) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: card.image }} style={styles.image} />
      <Text style={styles.name}>{card.name}</Text>
      <Text>Type: {card.pokemonType}</Text>
      <Text>Rarity: {card.rarity}</Text>
      <Text>Price: ${card.price}</Text>
      <Text style={{ color: card.inStock ? "green" : "red" }}>
        {card.inStock ? "In Stock" : "Out of Stock"}
      </Text>

      <CustomButton title="View Details" onPress={onDetails} />
      {card.inStock ? <CustomButton title="Add to Cart" onPress={onAdd} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: "center",
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 6,
  },
});