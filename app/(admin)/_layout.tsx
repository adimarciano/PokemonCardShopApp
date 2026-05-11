import { Stack } from "expo-router";
import React from "react";

export default function AdminLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1a1a2e",
        },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen name="login" options={{ title: "Admin Login" }} />
      <Stack.Screen name="dashboard" options={{ title: "Admin Dashboard" }} />
    </Stack>
  );
}
