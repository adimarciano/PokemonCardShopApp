import React, { createContext, useContext, useState, ReactNode } from "react";

type PokemonCardType = {
  id: string;
  name: string;
  pokemonType: string;
  rarity: string;
  price: number;
  image: string;
  inStock: boolean;
  description: string;
};

type CartContextType = {
  cartItems: PokemonCardType[];
  addToCart: (item: PokemonCardType) => void;
  removeFromCart: (id: string) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<PokemonCardType[]>([]);

  const addToCart = (item: PokemonCardType) => {
    setCartItems((prev) => [...prev, item]);
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}