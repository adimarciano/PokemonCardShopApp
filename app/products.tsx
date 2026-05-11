import React, { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import DetailsModal from "../components/DetailsModal";
import PokemonCard from "../components/PokemonCard";
import PopupModal from "../components/PopupModal";
import SearchBar from "../components/SearchBar";
import { useCart } from "../context/CartContext";
import { useUserCards } from "../context/UserCardsContext";
import { pokemonCards } from "../data/pokemonCards";
import { PokemonCardType } from "../types/pokemon";

export default function ProductsScreen() {
  const { addToCart } = useCart();
  const { userCards } = useUserCards();
  const [search, setSearch] = useState("");
  const [selectedCard, setSelectedCard] = useState<PokemonCardType | null>(
    null,
  );
  const [modalVisible, setModalVisible] = useState(false);
  const [showPopupModal, setShowPopupModal] = useState(false);
  const [addedCardName, setAddedCardName] = useState("");

  const filteredCards = useMemo(() => {
    return [...userCards, ...pokemonCards].filter((card) =>
      card.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, userCards]);

  const openDetails = (card: PokemonCardType) => {
    setSelectedCard(card);
    setModalVisible(true);
  };

  const closeDetails = () => {
    setSelectedCard(null);
    setModalVisible(false);
  };

  const handleAddToCart = (card: PokemonCardType) => {
    addToCart(card);
    setAddedCardName(card.name);
    setShowPopupModal(true);
  };

  const handleClosePopup = () => {
    setShowPopupModal(false);
  };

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
            onDetails={() => openDetails(item)}
            onAdd={() => handleAddToCart(item)}
          />
        )}
        contentContainerStyle={[styles.listContent, { paddingBottom: 40 }]}
        showsVerticalScrollIndicator={false}
      />

      <DetailsModal
        visible={modalVisible}
        card={selectedCard}
        onClose={closeDetails}
      />
      <PopupModal
        show={showPopupModal}
        cardName={addedCardName}
        onClose={handleClosePopup}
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
  listContent: {
    paddingBottom: 20,
  },
});
