import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { PokemonCardType } from "../types/pokemon";
import CustomButton from "./CustomButton";

type Props = {
  card: PokemonCardType;
  onAdd: () => void;
  onDetails: () => void;
};

export default function PokemonCard({ card, onAdd, onDetails }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.name}>{card.name}</Text>
        <View style={styles.priceBadge}>
          <Text style={styles.priceText}>${card.price}</Text>
        </View>
      </View>

      <Image source={{ uri: card.image }} style={styles.image} />

      <View style={styles.tagsRow}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{card.pokemonType}</Text>
        </View>

        <View style={styles.tag}>
          <Text style={styles.tagText}>{card.rarity}</Text>
        </View>
      </View>

      <Text
        style={[styles.stock, { color: card.inStock ? "#2e7d32" : "#c62828" }]}
      >
        {card.inStock ? "In Stock" : "Out of Stock"}
      </Text>

      <Text style={styles.description} numberOfLines={2}>
        {card.description}
      </Text>

      <View style={styles.buttons}>
        <CustomButton title="Details" onPress={onDetails} />
        {card.inStock && <CustomButton title="Add to Cart" onPress={onAdd} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
    flex: 1,
    marginRight: 10,
  },
  priceBadge: {
    backgroundColor: "#ef5350",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  priceText: {
    color: "white",
    fontWeight: "800",
  },
  image: {
    width: "100%",
    height: 150,
    resizeMode: "contain",
    marginVertical: 8,
  },
  tagsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  tag: {
    backgroundColor: "#f1f1f1",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  tagText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#555",
  },
  stock: {
    fontWeight: "800",
    marginBottom: 8,
  },
  description: {
    color: "#666",
    lineHeight: 20,
    marginBottom: 12,
  },
  buttons: {
    marginTop: 4,
  },
});
