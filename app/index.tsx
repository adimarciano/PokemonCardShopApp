import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { pokemonCards } from "../data/pokemonCards";
import { users } from "../data/user";
import CustomButton from "../components/CustomButton";
import SearchBar from "../components/SearchBar";
import PokemonCard from "../components/PokemonCard";
import CartItem from "../components/CartItem";
import DetailsModal from "../components/DetailsModal";

export default function HomeScreen() {
  const [currentScreen, setCurrentScreen] = useState("home");
  const [search, setSearch] = useState("");
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const filteredCards = pokemonCards.filter((card) =>
    card.name.toLowerCase().includes(search.toLowerCase())
  );

  function addToCart(card: any) {
    setCartItems([...cartItems, card]);
  }

  function removeFromCart(id: string) {
    const updatedCart = [...cartItems];
    const index = updatedCart.findIndex((item) => item.id === id);

    if (index !== -1) {
      updatedCart.splice(index, 1);
      setCartItems(updatedCart);
    }
  }

  function openDetails(card: any) {
    setSelectedCard(card);
    setModalVisible(true);
  }

  function closeDetails() {
    setModalVisible(false);
    setSelectedCard(null);
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  if (currentScreen === "products") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Pokemon Cards</Text>

        <SearchBar value={search} onChangeText={setSearch} />

        <FlatList
          data={filteredCards}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PokemonCard
              card={item}
              onAdd={() => addToCart(item)}
              onDetails={() => openDetails(item)}
            />
          )}
        />

        <CustomButton title="Back Home" onPress={() => setCurrentScreen("home")} />

        <DetailsModal
          visible={modalVisible}
          card={selectedCard}
          onClose={closeDetails}
        />
      </View>
    );
  }

  if (currentScreen === "cart") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>My Cart</Text>

        {cartItems.length === 0 ? (
          <Text style={styles.emptyText}>Your cart is empty.</Text>
        ) : (
          <>
            <FlatList
              data={cartItems}
              keyExtractor={(item, index) => item.id + index}
              renderItem={({ item }) => (
                <CartItem item={item} onRemove={() => removeFromCart(item.id)} />
              )}
            />
            <Text style={styles.totalText}>Total Price: ${totalPrice}</Text>
          </>
        )}

        <CustomButton title="Back Home" onPress={() => setCurrentScreen("home")} />
      </View>
    );
  }

  if (currentScreen === "profile") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Profile</Text>

        <View style={styles.profileBox}>
          <Text style={styles.profileText}>Username: {users[0].username}</Text>
          <Text style={styles.profileText}>Email: {users[0].email}</Text>
          <Text style={styles.profileText}>
            Favorite Pokemon: {users[0].favoritePokemon}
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

        <CustomButton title="Back Home" onPress={() => setCurrentScreen("home")} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Pokemon Card Shop</Text>
      <Text style={styles.subtitleText}>
        Welcome to my fake Pokemon card store
      </Text>

      <CustomButton title="Go to Products" onPress={() => setCurrentScreen("products")} />
      <CustomButton title="Go to Cart" onPress={() => setCurrentScreen("cart")} />
      <CustomButton title="Go to Profile" onPress={() => setCurrentScreen("profile")} />

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>About the App</Text>
        <Text style={styles.infoText}>• View Pokemon cards</Text>
        <Text style={styles.infoText}>• Search for cards</Text>
        <Text style={styles.infoText}>• Add cards to cart</Text>
        <Text style={styles.infoText}>• View a user profile</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f3e8",
    padding: 16,
  },
  mainTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#d62828",
    textAlign: "center",
    marginTop: 80,
    marginBottom: 12,
  },
  subtitleText: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 50,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 18,
    textAlign: "center",
    marginVertical: 20,
  },
  totalText: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 12,
  },
  infoBox: {
    marginTop: 30,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    marginBottom: 6,
  },
  profileBox: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  profileText: {
    fontSize: 17,
    marginBottom: 8,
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