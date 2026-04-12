import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { users } from "../data/user";

export default function ProfileScreen() {
  const currentUser = users[0];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Username: {currentUser.username}</Text>
        <Text style={styles.label}>Email: {currentUser.email}</Text>
        <Text style={styles.label}>
          Favorite Pokémon: {currentUser.favoritePokemon}
        </Text>
      </View>

      <Text style={styles.subtitle}>Users List</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.userRow}>
            <Text style={styles.userText}>
              {item.username} - {item.favoritePokemon}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  label: {
    fontSize: 17,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  userRow: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  userText: {
    fontSize: 16,
  },
});