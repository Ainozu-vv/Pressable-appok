import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
const MenuButton = ({label,isActive,onPress}) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isActive && styles.active,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, isActive && styles.textActive]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: "#ddd",
  },
  active: {
    backgroundColor: "#4f46e5",
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    color: "#111",
    fontWeight: "500",
  },
  textActive: {
    color: "white",
  },
});
export default MenuButton;
