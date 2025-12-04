import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../hooks/ThemeContext";

export default function BackButton({ onPress }) {
  const { dark } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: dark ? "#1e293b" : "#e5e7eb" },
      ]}
      onPress={onPress}
    >
      <Ionicons name="arrow-back" size={26} color={dark ? "white" : "black"} />
      <Text style={[styles.text, { color: dark ? "white" : "black" }]}>
        Back
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    top: 40,
    left: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,

  
    zIndex: 9999,
    elevation: 20,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 6,
  },
});
