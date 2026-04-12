import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>⚡ Kanto Collection</Text>
        </View>

        <Text style={styles.title}>Pokemon Card Shop</Text>

        <Text style={styles.subtitle}>
          Discover the first 151 Pokémon cards, build your collection, and shop
          your favorites.
        </Text>

        <Image
          source={{
            uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
          }}
          style={styles.heroImage}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Pokémon</Text>

        <View style={styles.featuredCard}>
          <Image
            source={{
              uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png",
            }}
            style={styles.featuredImage}
          />

          <View style={styles.featuredTextBox}>
            <Text style={styles.featuredName}>Charizard</Text>
            <Text style={styles.featuredText}>
              One of the most iconic Pokémon cards in the collection. Rare,
              powerful, and always in demand.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why you’ll like it</Text>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoEmoji}>🃏</Text>
            <Text style={styles.infoTitle}>151 Cards</Text>
            <Text style={styles.infoText}>
              Classic first generation Pokémon
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoEmoji}>🛒</Text>
            <Text style={styles.infoTitle}>Smart Cart</Text>
            <Text style={styles.infoText}>Add quantity and track totals</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoEmoji}>🔎</Text>
            <Text style={styles.infoTitle}>Search</Text>
            <Text style={styles.infoText}>Find cards quickly by name</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoEmoji}>⭐</Text>
            <Text style={styles.infoTitle}>Clean UI</Text>
            <Text style={styles.infoText}>
              Simple and friendly shopping view
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: "#f7f4ea",
  },
  heroCard: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 24,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#ffe082",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginBottom: 18,
  },
  badgeText: {
    color: "#6d4c41",
    fontWeight: "800",
    fontSize: 15,
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#e53935",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    color: "#555",
    textAlign: "center",
    lineHeight: 26,
    marginBottom: 20,
  },
  heroImage: {
    width: 170,
    height: 170,
    resizeMode: "contain",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#222",
    marginBottom: 14,
  },
  featuredCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    alignItems: "center",
  },
  featuredImage: {
    width: 130,
    height: 130,
    resizeMode: "contain",
    marginBottom: 10,
  },
  featuredTextBox: {
    alignItems: "center",
  },
  featuredName: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 8,
    color: "#222",
  },
  featuredText: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  infoCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  infoEmoji: {
    fontSize: 28,
    marginBottom: 10,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 6,
    color: "#222",
  },
  infoText: {
    color: "#666",
    lineHeight: 20,
  },
});
