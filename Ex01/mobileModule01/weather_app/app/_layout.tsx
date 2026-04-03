import React from "react";
import { Stack } from "expo-router";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LocationProvider, useLocation } from "../context/location";

function AppBar() {
  const { setLocation } = useLocation();
  const [input, setInput] = React.useState("");

  const handleSearch = () => {
    const value = input.trim();
    if (value.length === 0) return;

    setLocation(value);
    setInput("");
  };

  return (
    <View style={styles.appBar}>
      <TextInput
        placeholder="Search location..."
        style={styles.input}
        value={input}
        onChangeText={setInput}
        onSubmitEditing={handleSearch}
      />

      <TouchableOpacity onPress={() => setLocation("Geolocation")}>
        <Ionicons name="location" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}

export default function RootLayout() {
  return (
    <LocationProvider>
      <View style={{ flex: 1 }}>
        <AppBar />
        <Stack screenOptions={{ headerShown: false }} />
      </View>
    </LocationProvider>
  );
}

const styles = StyleSheet.create({
  appBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2196F3",
    padding: 10,
  },
  input: {
    backgroundColor: "white",
    flex: 1,
    marginRight: 10,
    padding: 6,
    borderRadius: 5,
  },
});