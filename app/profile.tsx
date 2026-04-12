import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { users } from "../data/user";

export default function ProfileScreen() {
  const currentUser = users[0];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.profileCard}>
        <Text style={styles.profileText}>Username: {currentUser.username}</Text>
        <Text style={styles.profileText}>Email: {currentUser.email}</Text>
        <Text style={styles.profileText}>
          Favorite Pokemon: {currentUser.favoritePokemon}
        </Text>
      </View>

      <Text style={styles.subtitle}>Users List</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Text style={styles.userText}>{item.username}</Text>
            <Text style={styles.userSubtext}>{item.favoritePokemon}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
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
    textAlign: "center",
    marginBottom: 16,
  },
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  profileText: {
    fontSize: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  userCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  userText: {
    fontSize: 17,
    fontWeight: "bold",
  },
  userSubtext: {
    fontSize: 15,
    color: "#555",
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 20,
  },
});
