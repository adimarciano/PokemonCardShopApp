import React, { createContext, ReactNode, useContext, useState } from "react";
import { PokemonCardType } from "../types/pokemon";

type UserCardsContextType = {
  userCards: PokemonCardType[];
  addUserCard: (card: PokemonCardType) => void;
};

const UserCardsContext = createContext<UserCardsContextType | undefined>(
  undefined,
);

export function UserCardsProvider({ children }: { children: ReactNode }) {
  const [userCards, setUserCards] = useState<PokemonCardType[]>([]);

  const addUserCard = (card: PokemonCardType) => {
    setUserCards((prev) => [card, ...prev]);
  };

  return (
    <UserCardsContext.Provider value={{ userCards, addUserCard }}>
      {children}
    </UserCardsContext.Provider>
  );
}

export function useUserCards() {
  const context = useContext(UserCardsContext);
  if (!context) {
    throw new Error("useUserCards must be used inside UserCardsProvider");
  }
  return context;
}
