import React from "react";
import { Image, Modal, StyleSheet, Text, View } from "react-native";
import CustomButton from "./CustomButton";

export default function DetailsModal({ visible, card, onClose }: any) {
  if (!card) {
    return null;
  }

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Image source={{ uri: card.image }} style={styles.image} />
          <Text style={styles.title}>{card.name}</Text>
          <Text>Type: {card.pokemonType}</Text>
          <Text>Rarity: {card.rarity}</Text>
          <Text>Price: ${card.price}</Text>
          <Text style={styles.desc}>{card.description}</Text>
          <CustomButton title="Close" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  box: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
  },
  image: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  desc: {
    marginTop: 10,
    lineHeight: 20,
  },
});
