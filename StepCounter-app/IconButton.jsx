import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

const IconButton = ({label,onPress,variant="primary"}) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant == "secondary" ? styles.secondary : styles.primary,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.text,
          variant == "secondary" ? styles.textSecondary : styles.textPrimary,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  base: {
    minWidth: 60,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: "#2563eb",
  },
  secondary: {
    backgroundColor: "#e5e7eb",
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  test: {
    fontSize: 16,
    fontWeight: "600",
  },
  textPrimary: {
    color: "white",
  },
  textSecondary: {
    color: "#111827",
  },
});
export default IconButton;
