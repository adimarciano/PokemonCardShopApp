import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';
import { pokemonCards } from '../data/pokemonCards';

type Props = {
  goHome: () => void;
};

export default function ProductsScreen({ goHome }: Props) {
  const [cart, setCart] = useState<string[]>([]);

  function addToCart(name: string) {
    setCart([...cart, name]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pokemon Cards</Text>

      <FlatList
        data={pokemonCards}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text>Type: {item.pokemonType}</Text>
            <Text>Price: ${item.price}</Text>

            <Pressable style={styles.button} onPress={() => addToCart(item.name)}>
              <Text style={styles.buttonText}>Add to Cart</Text>
            </Pressable>
          </View>
        )}
      />

      <Pressable style={styles.homeButton} onPress={goHome}>
        <Text style={styles.buttonText}>Back Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff8ee',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  image: {
    width: 90,
    height: 90,
    alignSelf: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
  },
  button: {
    backgroundColor: '#ef5350',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  homeButton: {
    backgroundColor: '#5c6bc0',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});