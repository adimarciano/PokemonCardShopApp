import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { CartProvider } from "../context/CartContext";
import { UserCardsProvider } from "../context/UserCardsContext";

export default function RootLayout() {
  return (
    <UserCardsProvider>
    <CartProvider>
      <Tabs
        screenOptions={{
          headerStyle: {
            backgroundColor: "#ef5350",
          },
          headerTintColor: "#fff",
          tabBarActiveTintColor: "#ef5350",
          tabBarInactiveTintColor: "#777",
          tabBarStyle: {
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="products"
          options={{
            title: "Products",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="card-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="cart"
          options={{
            title: "Cart",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cart-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="upload"
          options={{
            title: "Upload",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="camera-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen name="admin" options={{ href: null, tabBarItemStyle: { display: "none" } }} />
      </Tabs>
    </CartProvider>
    </UserCardsProvider>
  );
}
